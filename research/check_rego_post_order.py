"""Order and height witnesses for descending posts on cut sheets.

Run with no arguments for exact replays. Use --example free|forced|choice
for a JSON input. A mesh encodes the sheet's directed incidences. The
geometric post options must be supplied in the original ambient picture.
"""

import argparse
from fractions import Fraction
from itertools import combinations_with_replacement, product
import json

from check_rego_trees import forest, rational, require, strip, sweep


def schedule(bounds, requirements, avoid=()):
    """A clause for v needs at least one earlier position in that clause."""
    sites = sorted(bounds)
    clauses = {v: [set(c) for c in requirements[v]] for v in sites}
    for v in sites:
        lo, hi = bounds[v]
        require(lo <= hi, f"empty interval for {v}")
        require(all(c <= bounds.keys() for c in clauses[v]), f"unknown site for {v}")
        for u in sites:
            if u != v and bounds[u][1] <= lo:
                clauses[v].append({u})
    remaining = set(sites)
    order = []
    while remaining:
        blocked = {}
        for v in sorted(remaining):
            witness = next((c for c in clauses[v] if c <= remaining), None)
            if witness is None:
                order.append(v)
                remaining.remove(v)
                break
            blocked[v] = sorted(witness)
        else:
            return {"prefix": order, "blocked": blocked}

    marks = sorted({x for b in bounds.values() for x in b})
    gap = min((y-x for x, y in zip(marks, marks[1:])), default=Fraction(1))
    delta = Fraction(gap) / (len(order)+1)
    avoid = set(avoid)
    while True:
        h = {}
        for j, v in enumerate(order, 1):
            lo, hi = bounds[v]
            level = lo if j == 1 else max(level, lo)
            h[v] = hi if lo == hi else level+j*delta
        if all(h[v] not in avoid for v in sites if bounds[v][0] < bounds[v][1]):
            break
        delta /= 2

    for u, v in zip(order, order[1:]):
        require(h[u] < h[v], "assigned levels out of order")
    for v in sites:
        lo, hi = bounds[v]
        require(h[v] == lo == hi or lo < h[v] <= hi, "height outside interval")
        require(all(any(h[u] < h[v] for u in c) for c in clauses[v]),
                "unsatisfied clause")
    return {"order": order, "heights": {v: str(h[v]) for v in order}}


def sheet_data(spec, bounds, clauses, avoid, used):
    raw = spec["mesh"]
    leads = raw.get("leads", [])
    original = list(map(rational, raw["heights"]))
    avoid.update(original)
    avoid.update(rational(s["height"]) for s in leads)
    levels, down, sinks, starts = sweep(original, raw["faces"], leads)
    names = spec["minima"]
    require(set(names) == {str(i) for i in sinks.values()}, "wrong minimum indices")
    root = spec["root"]
    require(root in names.values(), "missing root")
    by_sink = {}
    for v, i in sinks.items():
        name = names[str(i)]
        require(name in bounds and name not in used, "unknown or repeated minimum")
        require(bounds[name][1] == original[i], "wrong original minimum height")
        by_sink[v] = name
        used.add(name)
    seen = []
    adj = {m: set() for m in by_sink.values()}
    for v, out in enumerate(down):
        ends = set().union(*(seen[u] for u in out)) if out else {by_sink[v]}
        seen.append(ends)
        for m in ends:
            adj[m].update(ends-{m})
    for m in sorted(adj):
        if m != root:
            clauses[m].append(adj[m])
    thresholds = spec.get("ceilings", [None]*len(starts))
    require(len(thresholds) == len(starts), "one ceiling entry per start")
    for lead, start, ceiling in zip(leads, starts, thresholds):
        require("below" not in lead or ceiling is not None,
                "supply a ceiling site for each numerical threshold")
        if ceiling is not None:
            require(ceiling in bounds, "unknown ceiling")
            if "below" in lead:
                require(bounds[ceiling] == (rational(lead["below"]),)*2,
                        "numerical threshold must match a fixed ceiling")
            clauses[ceiling].append(seen[start])
    return levels, down, by_sink, starts, root


def finish_sheet(data, rank):
    levels, down, names, starts, root = data
    costs = {s: rank[m] for s, m in names.items()}
    labels, _, fork = forest(down, costs)
    require({names[v] for v in names if v not in fork} == {root}, "wrong roots")
    twigs = []
    for v, (x, _) in sorted(fork.items()):
        child = names[v]
        parent = names[labels[x]]
        require(rank[parent] < rank[child], "twig order")
        twigs.append([child, parent, str(levels[x])])
    return {"root": root, "twigs": twigs,
            "lead_targets": [names[labels[v]] for v in starts]}


def solve(raw):
    bounds = {v: (rational(a), rational(b)) for v, (a, b) in raw["bounds"].items()}
    clauses = {v: [] for v in bounds}
    for u, v in raw.get("before", []):
        require(u in bounds and v in bounds, "unknown comparison")
        clauses[v].append({u})
    posts = raw.get("posts", {})
    for v, choices in posts.items():
        require(v in bounds, "unknown post site")
        require(all(w in bounds and bounds[w][1] < bounds[v][1] for w in choices),
                "post endpoints must start strictly lower")
        clauses[v].append(set(choices))
    avoid, used = set(), set()
    sheets = [sheet_data(s, bounds, clauses, avoid, used) for s in raw["sheets"]]
    require(all(m in posts for m in used if bounds[m][0] < bounds[m][1]),
            "a movable minimum needs a post")
    require(set(posts) <= used, "a sending site must be a sheet minimum")
    require(all(q in used or bounds[q][0] == bounds[q][1]
                for options in posts.values() for q in options),
            "external post anchors must be fixed")
    result = schedule(bounds, clauses, avoid)
    if "order" in result:
        rank = {v: j for j, v in enumerate(result["order"])}
        result["posts"] = {v: min(options, key=rank.get) for v, options in posts.items()}
        result["sheets"] = [finish_sheet(s, rank) for s in sheets]
    return result


def example(kind):
    choices = {"free": ["base"], "forced": ["n"], "choice": ["n", "base"]}
    return {"bounds": {"base": [-1, -1], "r": [0, 0], "n": [1, 1], "m": [0, 2]},
            "posts": {"n": ["base"], "m": choices[kind]},
            "sheets": [{"root": "r", "mesh": strip(),
                        "minima": {"6": "r", "8": "m", "10": "n"},
                        "ceilings": ["n"]}]}


def exhaustive():
    """Compare to actual assignments on a quarter grid, with three sites."""
    sites = "abc"
    intervals = list(combinations_with_replacement(range(3), 2))
    policies = []
    for v in sites:
        u, w = [x for x in sites if x != v]
        policies.append([[], [{u}], [{w}], [{u, w}], [{u}, {w}], [set()]])
    count = ok = 0
    for spans in product(intervals, repeat=3):
        bounds = dict(zip(sites, spans))
        # Four subdivisions in a unit gap allow three strictly interior points.
        grid = [range(4*a+(a < b), 4*b+1) for a, b in spans]
        orders = set()
        for heights in product(*grid):
            if len(set(heights)) == 3:
                h = dict(zip(sites, heights))
                orders.add(tuple(sorted(sites, key=h.get)))
        for choices in product(*policies):
            clauses = dict(zip(sites, choices))
            def valid(order):
                return all(c.intersection(order[:i]) for i, v in enumerate(order)
                           for c in clauses[v])
            possible = any(valid(o) for o in orders)
            answer = schedule(bounds, clauses)
            require(("order" in answer) == possible, (bounds, clauses, answer))
            if possible:
                ok += 1
                require(tuple(answer["order"]) in orders, "order not on the grid")
            else:
                # Reconstruct the predecessor test independently of schedule().
                core = set(answer["blocked"])
                require(bool(core), "empty obstruction")
                for v, reason in answer["blocked"].items():
                    c = set(reason)
                    implied = any(c == {u} and u != v and bounds[u][1] <= bounds[v][0]
                                  for u in sites)
                    require(c <= core and (c in clauses[v] or implied), "invalid block")
            count += 1
    return count, ok


def replay():
    for kind in ("free", "forced", "choice"):
        answer = solve(example(kind))
        if kind == "forced":
            require(answer["blocked"] == {"m": ["n"], "n": ["m"]}, answer)
            print(kind, answer)
            continue
        require(answer["order"] == ["base", "r", "m", "n"], answer)
        require(answer["posts"] == {"n": "base", "m": "base"}, answer)
        require(answer["sheets"] == [{"root": "r", "lead_targets": ["m"],
                                      "twigs": [["n", "m", "5"], ["m", "r", "4"]]}],
                answer)
        print(kind, answer)
    bare = example("forced")
    bare["sheets"][0]["mesh"]["leads"] = []
    bare["sheets"][0]["ceilings"] = []
    require(solve(bare)["blocked"] == {"m": ["n"], "n": ["m"]},
            "the order conflict does not require a lead")
    print("Interval and predecessor instances, feasible:", exhaustive())


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", nargs="?", help="JSON order problem with sheet meshes")
    parser.add_argument("--example", choices=["free", "forced", "choice"])
    args = parser.parse_args()
    if args.example:
        if args.input:
            parser.error("supply an input or use --example")
        print(json.dumps(example(args.example), indent=2))
    elif args.input:
        with open(args.input, encoding="utf-8") as f:
            print(json.dumps(solve(json.load(f)), indent=2))
    else:
        replay()
