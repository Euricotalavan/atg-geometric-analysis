"""Natural forests on a triangulated sheet with simple PL height.

With no arguments, run the disk examples and all DAGs in fixed order on
one through six vertices. With a JSON file, print a band-route certificate.
Input: heights (distinct integers or rational strings), faces (triangles
of zero-based vertex indices). No coordinates, embedding or 3-manifold
are certified. The companion note describes the required geometric input.
"""

import argparse
from collections import defaultdict
from bisect import bisect_left
from fractions import Fraction
from itertools import combinations, permutations
import json


def require(ok, why):
    if not ok:
        raise ValueError(why)


def components(edges, points=()):
    """Connected components of an undirected graph, including singletons."""
    adj = {v: set() for v in points}
    for a, b in edges:
        adj.setdefault(a, set()).add(b)
        adj.setdefault(b, set()).add(a)
    seen = set()
    for v in adj:
        if v in seen:
            continue
        stack = [v]
        part = set()
        while stack:
            w = stack.pop()
            if w in part:
                continue
            part.add(w)
            stack.extend(adj[w] - part)
        seen.update(part)
        yield part


def validate(h, faces):
    """Check manifold vertex links and simple height events."""
    n = len(h)
    require(n and len(set(h)) == n, "heights must be distinct")
    seen = set()
    links = [defaultdict(set) for _ in h]
    for tri in faces:
        require(len(tri) == 3 and all(type(x) is int and 0 <= x < n for x in tri),
                "invalid triangle indices")
        key = frozenset(tri)
        require(len(key) == 3 and key not in seen, "repeated vertex or face")
        seen.add(key)
        for i in tri:
            a, b = sorted(key - {i})
            links[i][a].add(b)
            links[i][b].add(a)
    for i, link in enumerate(links):
        require(link and all(len(ns) <= 2 for ns in link.values()),
                f"not a surface at vertex {i}")
        edges = [(a, b) for a in link for b in link[a] if a < b]
        require(len(list(components(edges))) == 1, f"disconnected link at {i}")
        boundary = any(len(ns) == 1 for ns in link.values())
        changes = sum((h[a] > h[i]) != (h[b] > h[i]) for a, b in edges)
        require(changes <= (2 if boundary else 4), f"multiple saddle at {i}")


def slice_components(h, faces, t):
    """Join section endpoints in each triangle. A vertex token is (i,i)."""
    points, segments = set(), []
    for tri in faces:
        cut = set()
        for x, y in combinations(tri, 2):
            if h[x] == t:
                cut.add((x, x))
            elif h[y] == t:
                cut.add((y, y))
            elif (h[x] < t) != (h[y] < t):
                cut.add(tuple(sorted((x, y))))
        points.update(cut)
        if len(cut) == 2:
            segments.append(tuple(cut))
    return sorted(components(segments, sorted(points)), key=min)


def sweep(h, faces, leads):
    """Subdivide the directed Reeb graph at every vertex height."""
    validate(h, faces)
    values = sorted(h)
    levels, down, minimum = [], [], {}
    anchored = [None] * len(leads)
    requested = defaultdict(list)
    used = set()
    for j, lead in enumerate(leads):
        a, b = lead["edge"]
        require(all(type(x) is int and 0 <= x < len(h) for x in [a, b]),
                "invalid lead indices")
        z = rational(lead["height"])
        token = tuple(sorted((a, b)))
        require(z not in h and min(h[a], h[b]) < z < max(h[a], h[b]),
                "a lead must start on the interior of an edge at a regular height")
        require((token, z) not in used, "repeated lead")
        used.add((token, z))
        requested[values[bisect_left(values, z)]].append((j, token))

    def events(t):
        index = {}
        for part in slice_components(h, faces, t):
            i = len(levels)
            levels.append(t)
            down.append([])
            for token in part:
                index[token] = i
            if len(part) == 1:
                a, b = min(part)
                if a == b:
                    minimum[i] = a
        return index

    def limit(part, index, t):
        targets = set()
        for a, b in part:
            token = (a, a) if h[a] == t else (b, b) if h[b] == t else (a, b)
            targets.add(index[token])
        require(len(targets) == 1, "a band does not have a unique endpoint")
        return targets.pop()

    low = events(values[0])
    for x, y in zip(values, values[1:]):
        high = events(y)
        for part in slice_components(h, faces, (x+y)/2):
            # Parallel bands are retained in the order of their least token.
            end = limit(part, low, x)
            down[limit(part, high, y)].append(end)
            for j, token in requested[y]:
                if token in part:
                    anchored[j] = end
        low = high
    require(None not in anchored, "lead edge missing from the mesh")
    minima = {i: minimum[i] for i, out in enumerate(down) if not out}
    return levels, down, minima, anchored


def forest(down, sink_rank=None):
    """Nodes have bottom-up indices. Return label, preferred edge, first fork."""
    if sink_rank is None:
        sink_rank = range(len(down))
    color, preferred, fork = [], [], {}
    for v, out in enumerate(down):
        require(all(0 <= w < v for w in out), "not in bottom-up order")
        if not out:
            color.append(v)
            preferred.append(None)
            continue
        j = min(range(len(out)), key=lambda i: sink_rank[color[out[i]]])
        preferred.append(j)
        color.append(color[out[j]])
        for i, w in enumerate(out):
            if color[w] != color[v]:
                fork.setdefault(color[w], (v, i))
    return color, preferred, fork


def rational(x):
    require(type(x) in (str, int), "use integers or rational strings")
    return Fraction(x)


def certificate(raw):
    h = raw["heights"]
    leads = raw.get("leads", [])
    levels, down, minima, anchors = sweep(list(map(rational, h)), raw["faces"], leads)
    color, preferred, fork = forest(down)

    def route(v, j):
        path = []
        while j is not None:
            path.append([v, j])
            v = down[v][j]
            j = preferred[v]
        return path

    twigs = []
    for m, (v, j) in sorted(fork.items()):
        twigs.append({"child": minima[m], "parent": minima[color[v]],
                      "peak_infimum": str(levels[v]),
                      "to_child": route(v, j), "to_parent": route(v, preferred[v])})
    targets = []
    for lead, v in zip(leads, anchors):
        m = color[v]
        item = {"minimum": minima[m], "first_lower_event": v,
                "route": route(v, preferred[v])}
        if "below" in lead:
            item["below"] = levels[m] < rational(lead["below"])
        targets.append(item)
    return {"roots": [minima[m] for m in sorted(minima) if m not in fork],
            "leads": targets,
            "twigs": twigs,
            "events": [{"height": str(z), "down": down[i],
                        "lowest_minimum": minima[color[i]]} for i, z in enumerate(levels)]}


def profile(f, flip=False):
    """Triangulated graph with six samples along the central line."""
    g = [Fraction("1/7"), 0, Fraction("1/3")]
    h = [str(x+y) for y in g for x in f]
    tri = []
    for j in (0, 6):
        for i in range(j, j+5):
            if flip:
                tri.extend([[i, i+1, i+6], [i+1, i+7, i+6]])
            else:
                tri.extend([[i, i+1, i+7], [i, i+7, i+6]])
    return {"heights": h, "faces": tri}


def strip(repaired=False):
    raw = profile([0, 4, Fraction("1/2") if repaired else 2, 5, 1, 3])
    raw["leads"] = [{"edge": [8, 9], "height": "7/2", "below": 1}]
    return raw


def trace(result):
    """Follow the printed route indices without recomputing preferred edges."""
    for twig in result["twigs"]:
        for side in ["child", "parent"]:
            route = twig["to_" + side]
            v = route[0][0]
            require(twig["peak_infimum"] == result["events"][v]["height"], twig)
            for u, j in route:
                require(v == u, "route jumps between events")
                v = result["events"][v]["down"][j]
            land = result["events"][v]
            require(not land["down"] and land["lowest_minimum"] == twig[side],
                    "route does not end at specified sink")
    return result["roots"], [(t["child"], t["parent"], t["peak_infimum"])
                             for t in result["twigs"]]


def profile_replay():
    """For integer profiles a one-peak twig can only join adjacent valleys."""
    count = 0
    for f in permutations(range(6)):
        minima = [i for i in range(6) if (not i or f[i-1] > f[i])
                  and (i == 5 or f[i+1] > f[i])]
        expected = {}
        for j, i in enumerate(minima):
            options = []
            for adj in (j-1, j+1):
                if 0 <= adj < len(minima) and f[minima[adj]] < f[i]:
                    a, b = sorted((i, minima[adj]))
                    options.append(max(f[a:b+1]))
            expected[i+6] = str(min(options)) if options else None
        result = certificate(profile(f))
        require(trace(result) == trace(certificate(profile(f, flip=True))),
                (f, "opposite diagonals disagree"))
        actual = {m: None for m in result["roots"]}
        actual.update((t["child"], t["peak_infimum"]) for t in result["twigs"])
        require(expected == actual, (f, expected, actual))
        count += 1
    return count


def exhaustive():
    """Independent check via all reachable sinks at each possible peak."""
    count = 0
    for n in range(1, 7):
        pairs = [(i, j) for i in range(n) for j in range(i)]
        for mask in range(1 << len(pairs)):
            down = [[] for _ in range(n)]
            for bit, (v, w) in enumerate(pairs):
                if mask & (1 << bit):
                    down[v].append(w)
            color, preferred, fork = forest(down)
            sinks = set()
            expected = {}
            for v, out in enumerate(down):
                if not out:
                    sinks.add(v)
                todo, found = [v], set()
                while todo:
                    x = todo.pop()
                    if x not in found:
                        found.add(x)
                        todo.extend(down[x])
                ends = found & sinks
                require(min(ends) == color[v], (mask, v, "wrong color"))
                for m in ends - {min(ends)}:
                    expected.setdefault(m, v)
            require({m: v for m, (v, _) in fork.items()} == expected,
                    (n, mask, "wrong first fork"))
            for m, (v, i) in fork.items():
                require(color[down[v][i]] == m and color[down[v][preferred[v]]] < m,
                        (n, mask, "wrong descent"))
            count += 1
    return count


def replay():
    for repair, roots, wanted in [(False, [6, 10], [(8, 6, "4")]),
                                  (True, [6], [(8, 6, "4"), (10, 8, "5")])]:
        answer = certificate(strip(repair))
        found, links = trace(answer)
        require((found, links) == (roots, wanted), answer)
        lead = answer["leads"][0]
        require(lead["minimum"] == 8 and lead["below"] == repair, lead)
        print("Lowered" if repair else "Original", "roots", roots, "twigs", links)
    print("Ordered DAGs through six vertices checked:", exhaustive())
    print("Integer profiles checked with both diagonals:", profile_replay())


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mesh", nargs="?", help="JSON triangulation")
    parser.add_argument("--example", choices=["original", "lowered"])
    args = parser.parse_args()
    if args.example:
        if args.mesh:
            parser.error("supply a mesh or use --example")
        print(json.dumps(strip(args.example == "lowered")))
    elif args.mesh:
        with open(args.mesh, encoding="utf-8") as fh:
            print(json.dumps(certificate(json.load(fh)), indent=2))
    else:
        replay()
