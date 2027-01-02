"""One-sided height elimination and cyclic-cover rank from a finite presentation.

Read JSON on stdin. For conventions and hypotheses see
actual-sublinks-by-height-elimination.md. Normal operation and --test use
only the standard library. --find uses the optional z3-solver package.
"""
import argparse
from collections import Counter
from fractions import Fraction
from itertools import product
from math import gcd
import json
import sys


def validate(data, find=False):
    if not isinstance(data, dict):
        raise ValueError("expected a JSON object")
    t = data["tori"]
    words = data["relations"]
    if type(t) is not int or t < 3 or not isinstance(words, list):
        raise ValueError("need tori >= 3 and a list of relations")
    if find:
        n = data["generators"]
    else:
        deg = data["degrees"]
        if not isinstance(deg, list) or any(type(d) is not int for d in deg) or not any(deg):
            raise ValueError("need nonzero list of integer degrees")
        n = len(deg)
    if type(n) is not int or n < t:
        raise ValueError("need at least as many generators as tori")
    for word in words:
        if not isinstance(word, list) or any(type(g) is not int or not 1 <= abs(g) <= n
                                             for g in word):
            raise ValueError("use nonzero signed generator indices, starting at 1")
    return t, words, n


def orientation(deg, words):
    """Invert negative-degree generators, divide by the common divisor."""
    div = gcd(*deg)
    d = [x//div for x in deg]
    w = [abs(x) for x in d]
    rel = [[g if d[abs(g)-1] >= 0 else -g for g in row] for row in words]
    return d, w, rel


def heights(w, row):
    """Edge triples (label, lower endpoint, sign), after translating the bottom to 0."""
    level = 0
    steps = []
    for g in row:
        i = abs(g)-1
        sign = 1 if g > 0 else -1
        nxt = level + sign*w[i]
        steps.append((i, min(level, nxt), sign))
        level = nxt
    if level:
        raise ValueError("a relator has nonzero degree")
    low = min((h for _, h, _ in steps), default=0)
    steps = [(i, h-low, s) for i, h, s in steps]
    high = max((h+w[i] for i, h, _ in steps), default=0)
    top = Counter(i for i, h, _ in steps if h+w[i] == high)
    return high, top, steps


def resolve(w, info):
    """Choose one incoming edge, then eliminate a new top edge at each step."""
    for anchor, degree in enumerate(w):
        if not degree:
            continue
        seen = {anchor}
        order = []
        while len(seen) < len(w):
            choices = []
            for r, (h, top, _) in enumerate(info):
                pending = top.keys() - seen
                if len(pending) == 1:
                    i = next(iter(pending))
                    if top[i] == 1:
                        choices.append((h, i, r))
            if not choices:
                break
            h, i, r = min(choices)
            order.append((i, r, h))
            seen.add(i)
        if len(seen) == len(w):
            return anchor, order
    return None


def reduce_row(row, basis, image=None):
    """Sparse rational elimination. Optionally apply operations to a paired vector."""
    for i in sorted(basis):
        if i in row:
            pivot, target = basis[i]
            coeff = row[i]
            add(row, pivot, -coeff)
            if image is not None:
                add(image, target, -coeff)
    return row


def add(row, v, a=1):
    for j, value in v.items():
        x = row.get(j, 0) + a*value
        if x:
            row[j] = x
        else:
            row.pop(j, None)


def insert(basis, row, image=None):
    reduce_row(row, basis, image)
    if not row:
        return False
    i = min(row)
    scale = Fraction(1, 1)/row[i]
    basis[i] = ({j: scale*x for j, x in row.items()},
                {j: scale*x for j, x in (image or {}).items()})
    return True


def apply(matrix, row):
    out = {}
    for j, a in row.items():
        add(out, matrix[j], a)
    return out


def dimension(matrix, kill):
    """Dimension of a stationary two-sided system: z*u = T*u, z invertible."""
    n = len(matrix)
    dead = {}
    todo = list(kill)
    while todo:
        v = todo.pop()
        if insert(dead, v):
            todo.append(apply(matrix, v))
    base = len(dead)
    for i in matrix:
        v = {i: 1}
        for _ in range(n):
            v = apply(matrix, v)
        insert(dead, v)
    return len(dead)-base


def strip_rank(w, info, anchor):
    """Graph-cycle coordinates for two width-H strips, shifted by one."""
    H = max(2*max(w), max((h for h, _, _ in info), default=0))
    # A tree in 0..H-1, extended at the last level by the anchor.
    adjacent = [[] for _ in range(H+1)]
    for i, step in enumerate(w):
        if step:
            for a in range(H-step):
                b = a + step
                adjacent[a].append((b, i))
                adjacent[b].append((a, i))
    paths = {0: {}}
    queue = [0]
    tree = set()
    for a in queue:
        for b, i in adjacent[a]:
            if b in paths:
                continue
            edge = (i, min(a, b))
            tree.add(edge)
            paths[b] = {**paths[a], edge: 1 if a < b else -1}
            queue.append(b)
    if len(paths) != H:
        raise ArithmeticError("disconnected overlap")
    tree.add((anchor, H-w[anchor]))
    extra = [(i, a) for i, step in enumerate(w)
             for a in range(H+1-step) if (i, a) not in tree]
    index = {e: j for j, e in enumerate(extra)}

    def project(chain, shift=0):
        return {index[i, a+shift]: v for (i, a), v in chain.items()
                if (i, a+shift) in index}

    rels = {}
    for h, _, steps in info:
        for offset in range(H+1-h):
            row = {}
            for i, a, s in steps:
                if (i, a+offset) in index:
                    add(row, {index[i, a+offset]: s})
            insert(rels, row)
    free = [i for i in range(len(extra)) if i not in rels]
    pairs = {}
    kill = []
    for i, a in extra:
        b = a+w[i]
        if b == H:
            continue
        cycle = {(i, a): 1}
        add(cycle, paths[a])
        add(cycle, paths[b], -1)
        q = reduce_row(project(cycle), rels)
        s = reduce_row(project(cycle, 1), rels)
        if not insert(pairs, q, s):
            kill.append(s)
    if set(free) != set(pairs):
        raise ArithmeticError("bottom map is not onto")
    matrix = {}
    for i in free:
        row = {i: 1}
        image = {}
        if reduce_row(row, pairs, image):
            raise ArithmeticError("missing pivot")
        matrix[i] = {j: -v for j, v in image.items()}
    return H, len(free), dimension(matrix, kill)


def check(data):
    t, words, n = validate(data)
    d, w, rel = orientation(data["degrees"], words)
    info = [heights(w, row) for row in rel]
    witness = resolve(w, info)
    result = {"tori": t, "primitive": d}
    if witness is None:
        return {**result, "status": "no elimination in this list"}
    anchor, order = witness
    bound = 1 + sum(h for _, _, h in order)-sum(w)
    H, strip, rank = strip_rank(w, info, anchor)
    if not rank <= strip <= bound:
        raise ArithmeticError("rank and strip bounds disagree")
    if rank == t-1:
        status = "pure planar under hypotheses"
    elif rank > t-1:
        status = "fibered with excess rank under hypotheses"
    else:
        status = "inconsistent with exterior hypotheses"
    return {**result, "status": status, "anchor": anchor+1,
            "steps_generator_relation_width": [[i+1, r+1, h] for i, r, h in order],
            "rank_bound": bound, "strip_width": H, "strip_rank": strip,
            "cyclic_rank": rank}


def find(data):
    """Exact integer search for a tight width bound, with arbitrary signed degrees."""
    try:
        import z3 as z
    except ImportError:
        raise SystemExit("--find requires z3-solver")
    t, words, n = validate(data, True)
    solver = z.SolverFor("QF_LIA")
    w = [z.Int(f"w{i}") for i in range(n)]
    order = [z.Int(f"o{i}") for i in range(n)]
    cost = [z.Int(f"c{i}") for i in range(n)]
    rules = [[] for _ in range(n)]
    solver.add(z.Distinct(order))
    for r, row in enumerate(words):
        pos = [z.IntVal(0)]
        for g in row:
            pos.append(pos[-1] + (w[g-1] if g > 0 else -w[-g-1]))
        solver.add(pos[-1] == 0)
        high, low = z.Int(f"hi{r}"), z.Int(f"lo{r}")
        for b in pos:
            solver.add(b <= high, b >= low)
        solver.add(z.Or([b == high for b in pos]), z.Or([b == low for b in pos]))
        counts = {}
        for j, g in enumerate(row):
            i = abs(g)-1
            top = z.Or(pos[j] == high, pos[j+1] == high)
            counts.setdefault(i, []).append(z.If(top, 1, 0))
        counts = {i: z.Sum(v) for i, v in counts.items()}
        for i in counts:
            earlier = [z.Or(counts[k] == 0, order[k] < order[i]) for k in counts if k != i]
            rules[i].append(z.And(counts[i] == 1, cost[i] == high-low, *earlier))
    for i in range(n):
        solver.add(order[i] >= 0, order[i] < n)
        root = z.And(order[i] == 0, w[i] != 0, cost[i] == 0)
        step = z.And(order[i] > 0, z.Or(rules[i]))
        solver.add(z.Or(root, step))
    solver.add(z.Sum(cost)-z.Sum([z.If(x < 0, -x, x) for x in w]) <= t-2)
    answer = solver.check()
    if answer == z.unsat:
        return {"status": "no tight width certificate in this list"}
    if answer != z.sat:
        return {"status": "solver inconclusive"}
    model = solver.model()
    candidate = [model.eval(x).as_long() for x in w]
    # Verify the reported order, then run an independent greedy elimination.
    _, weights, rel = orientation(candidate, words)
    heights_list = [heights(weights, row) for row in rel]
    perm = sorted(range(n), key=lambda i: model.eval(order[i]).as_long())
    seen = {perm[0]}
    certificate = []
    if not weights[perm[0]]:
        raise ArithmeticError("invalid anchor")
    for i in perm[1:]:
        h, r = min((h, j) for j, (h, top, _) in enumerate(heights_list)
                   if top[i] == 1 and top.keys()-seen == {i})
        certificate.append([i+1, r+1, h])
        seen.add(i)
    if sum(a[2] for a in certificate)-sum(weights) > t-2:
        raise ArithmeticError("width budget not met")
    result = check({**data, "degrees": candidate})
    return {**result, "tight_anchor": perm[0]+1, "tight_steps": certificate}


def test():
    if not __debug__:
        raise SystemExit("enable assertions for --test")
    tested = resolved = 0
    for n, star, size in [(3, False, 2), (4, True, 2), (5, False, 1), (5, True, 1)]:
        edges = [(1 if star else i, i+1) for i in range(1, n)]
        degree = Counter(g for e in edges for g in e)
        words = [[a, b, -a, -b] for a, b in edges]
        for d in product(range(-size, size+1), repeat=n):
            if not any(d):
                continue
            tested += 1
            result = check({"tori": n, "relations": words, "degrees": list(d)})
            active = all(d[i-1] for i in degree if degree[i] > 1)
            assert ("cyclic_rank" in result) == active
            if active:
                resolved += 1
                expected = 1 + sum((degree[i]-1)*abs(d[i-1]) for i in degree)//gcd(*d)
                assert result["cyclic_rank"] == result["rank_bound"] == expected
    print("tree characters", tested, "resolved", resolved)

    base = [[1, 2, -1, -2], [2, 3, -2, -3]]
    for r in range(1, 10):
        new = [1]*r+[4]+[-1]*r
        data = {"tori": 3, "relations": base+[new], "degrees": [1, 1, -1, 0]}
        out = check(data)
        assert out["rank_bound"] == out["strip_rank"] == 2+r
        assert out["cyclic_rank"] == 2
        data["relations"] = base+[new+[-4], [1]*r+[4, 4]+[-1]*r,
                                  [1]*r+[4, 4, 4]+[-1]*r]
        out = check(data)
        assert out["cyclic_rank"] == 2
        assert out["strip_rank"] < out["rank_bound"]
    assert dimension({0: {1: 1}, 1: {2: 1}, 2: {0: 1}, 3: {3: 1}}, [{2: 1}]) == 1
    assert dimension({0: {1: 1}, 1: {2: 1}, 2: {}, 3: {3: 1}}, []) == 1
    for bad in ({"tori": 3, "relations": [[1]], "degrees": [1, 1, 1]},
                {"tori": 3, "relations": base, "degrees": [0, 0, 0]},
                {"tori": 3, "relations": [[4, 0]], "degrees": [1, 1, 1]}):
        try:
            check(bad)
        except ValueError:
            continue
        raise AssertionError("invalid input accepted")
    print("18 redundant presentations, shift and input checks passed")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--test", action="store_true")
    mode.add_argument("--find", action="store_true")
    args = parser.parse_args()
    if args.test:
        test()
    else:
        try:
            obj = json.load(sys.stdin)
            print(json.dumps(find(obj) if args.find else check(obj)))
        except (ValueError, KeyError, TypeError) as err:
            parser.error(str(err))
