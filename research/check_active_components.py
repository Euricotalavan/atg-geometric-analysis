"""Check compatibility of the R832 active components for up to three omissions.

With no arguments run the finite checks.  With --graph FILE use a symmetric
JSON matrix of physical multiplicities, indexed from zero, with diagonal zero.
The output tests necessary graph conditions only.  Python 3.10+, no packages.
"""

import argparse
from itertools import combinations, product, permutations
from fractions import Fraction
import json
from pathlib import Path


def bits(mask):
    while mask:
        bit = mask & -mask
        yield bit.bit_length() - 1
        mask ^= bit


def root_sets(n):
    for size in range(min(n, 3) + 1):
        for labels in combinations(range(n), size):
            yield sum(1 << v for v in labels)


def components(adj, mask):
    while mask:
        frontier = mask & -mask
        mask ^= frontier
        component = frontier
        while frontier:
            step = frontier & -frontier
            frontier ^= step
            new = adj[step.bit_length() - 1] & mask
            mask ^= new
            frontier |= new
            component |= new
        yield component


def check_matrix(m):
    n = len(m)
    if not n or any(len(row) != n for row in m):
        raise ValueError("supply a nonempty square matrix")
    for u, row in enumerate(m):
        for v, z in enumerate(row):
            if type(z) is not int or z < 0 or z != m[v][u] or (u == v and z):
                raise ValueError("expected undirected loopless edge counts")
    a = [sum(1 << i for i, e in enumerate(row) if e) for row in m]
    if len(list(components(a, (1 << n)-1))) != 1:
        raise ValueError("the graph must be connected")
    return a


def rank(m, mask):
    """Cycle rank of a nonempty connected induced subgraph."""
    vs = list(bits(mask))
    return 1 - len(vs) + sum(m[i][j] for i, j in combinations(vs, 2))


def exact_cover(rows):
    """Each candidate is the mask of ALL roots where that component occurs."""
    columns = {}
    for j, row in enumerate(rows):
        if not row:
            return None
        for part in row:
            columns[part] = columns.get(part, 0) | (1 << j)
    order = sorted(range(len(rows)), key=lambda j: len(rows[j]))
    dead = set()

    def search(todo):
        if not todo:
            return ()
        if todo in dead:
            return None
        best = None
        for j in order:
            if not todo & (1 << j):
                continue
            legal = [c for c in rows[j] if not columns[c] & ~todo]
            if not legal:
                dead.add(todo)
                return None
            if best is None or len(legal) < len(best):
                best = legal
                if len(best) == 1:
                    break
        for c in best:
            tail = search(todo ^ columns[c])
            if tail is not None:
                return (c,) + tail
        dead.add(todo)
        return None

    answer = search((1 << len(rows)) - 1)
    if answer is not None:
        assert all(sum(c in answer for c in row) == 1 for row in rows)
    return answer


def analyze(m, g):
    """Evaluate the independent rank test, its refinement and compatibility."""
    adj = check_matrix(m)
    n = len(m)
    roots = list(root_sets(n))
    full = (1 << n) - 1
    rows = [tuple(components(adj, full ^ r)) for r in roots]
    ranks = {c: rank(m, c) for c in set().union(*rows)}
    observed = [max((ranks[c] for c in row), default=-1) for row in rows]
    independent = min(observed) >= g
    strengthened = all(z >= g + 2*(3-r.bit_count())
                       for z, r in zip(observed, roots))
    # Filter by rank alone, with the SAME test at all occurrences of a part.
    allowed = [tuple(c for c in row if ranks[c] >= g) for row in rows]
    sol = exact_cover(allowed)
    if sol is not None:
        assert strengthened
        selected = [next(c for c in row if c in sol) for row in rows]
        assert all(ranks[c] >= g + 2*(3-r.bit_count())
                   for r, c in zip(roots, selected))
    return dict(rank=ranks[full], independent=independent,
                strengthened=strengthened, compatible=sol is not None,
                active_sets=None if sol is None else [list(bits(c)) for c in sol])


def width_two(adj):
    """Independent recognition by vertex deletion and degree-two suppression."""
    adj = list(adj)
    live = (1 << len(adj)) - 1
    while live:
        for u in bits(live):
            ns = adj[u] & live
            if ns.bit_count() <= 2:
                live ^= 1 << u
                for v in bits(ns):
                    adj[v] |= ns ^ (1 << v)
                break
        else:
            return False
    return True


def check_simple(n):
    edges = list(combinations(range(n), 2))
    full = (1 << n) - 1
    roots = list(root_sets(n))
    connected = narrow = compatible = 0
    for mask in range(1 << len(edges)):
        if mask.bit_count() < n-1:
            continue
        adj = [0]*n
        for j in bits(mask):
            x, y = edges[j]
            adj[x] |= 1 << y
            adj[y] |= 1 << x
        if next(components(adj, full)) != full:
            continue
        connected += 1
        small = width_two(adj)
        narrow += small
        rows = [tuple(components(adj, full ^ r)) for r in roots]
        yes = exact_cover(rows) is not None
        compatible += yes
        assert small != yes
    return connected, narrow, compatible


def example():
    m = [[0]*10 for _ in range(10)]

    def edge(i, j, count):
        m[i][j] = m[j][i] = count

    for i in range(8):
        edge(i, (i+1) % 8, 7 if i % 2 == 0 else (2 if i == 7 else 1))
    for i, j in [(1, 8), (8, 9)]:
        edge(i, j, 1)
    for i, j in [(2, 8), (1, 9), (2, 9)]:
        edge(i, j, 2)
    return m


def k4():
    """Count the spanning trees of every odd support of a physical K4."""
    edges = list(combinations(range(4), 2))
    trees = []
    for triple in combinations(range(6), 3):
        covered = set().union(*(set(edges[i]) for i in triple))
        if len(covered) == 4:   # The sole disconnected type is a triangle.
            trees.append(sum(1 << i for i in triple))
    assert len(trees) == 16
    odd = [0]*7
    for deleted in range(64):
        count = sum(1 for t in trees if not t & deleted)
        if count % 2 == 1:
            d = deleted.bit_count()
            odd[d] += 1
            assert d >= 2
            if d == 2:
                a, b = bits(deleted)
                assert set(edges[a]) & set(edges[b])
    return odd


def forest_replay():
    count = tight = 0
    for n in range(2, 5):
        pairs = list(combinations(range(n), 2))
        full = (1 << n) - 1
        for weights in product(range(4), repeat=len(pairs)):
            odd = [0]*n
            m = [[0]*n for _ in range(n)]
            for (u, v), w in zip(pairs, weights):
                m[u][v] = m[v][u] = w
                if w % 2:
                    odd[u] |= 1 << v
                    odd[v] |= 1 << u
            if next(components(odd, full)) != full:
                continue
            count += 1
            graph = check_matrix(m)

            def forest(mask):
                return all(rank(m, c) == 0 for c in components(graph, mask))

            f = max(mask.bit_count() for mask in range(1, full+1) if forest(mask))
            lhs = (2*rank(m, full) + 3*n-2)*f
            assert lhs >= 2*n*n
            tight += lhs == 2*n*n
            total = orders = 0
            for order in permutations(range(n)):
                kept = sum(1 << v for i, v in enumerate(order)
                           if sum(m[v][u] for u in order[:i]) <= 1)
                assert forest(kept)
                total += kept.bit_count()
                orders += 1
            predicted = Fraction(0)
            for row in m:
                d = sum(w > 0 for w in row)
                p = Fraction(d+row.count(1), d*(d+1))
                assert p*(sum(row)+1) >= 2
                predicted += p
            assert Fraction(total, orders) == predicted
    return count, tight


def replay():
    totals = []
    for n in range(1, 7):
        counts = check_simple(n)
        totals.append(counts)
        print("order", n, "connected, width <= 2, compatible", counts)
    print("totals", tuple(map(sum, zip(*totals))))
    print("K4 odd counts by number of even pairs", k4())
    m = example()
    assert not width_two(check_matrix(m))
    value = analyze(m, 3)
    assert value == dict(rank=32, independent=True, strengthened=True,
                         compatible=False, active_sets=None)
    print("ten vertices", value)
    for n in range(5, 10):
        for g in range(3, 9):
            # Every surviving set is connected and the smallest has rank at least g.
            complete = [[0 if a == b else g+1 for a in range(n)] for b in range(n)]
            assert analyze(complete, g)["compatible"]
    print("30 positive multiple-edge checks")
    print("odd-connected multigraphs, forest bound tight", forest_replay())


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--graph", type=Path)
    parser.add_argument("--genus", type=int, default=3)
    args = parser.parse_args()
    if args.genus < 3:
        parser.error("genus must be at least three")
    if args.graph is None:
        replay()
    else:
        print(json.dumps(analyze(json.loads(args.graph.read_text()), args.genus)))
