"""Exact finite check for fifteen-clasps-in-a-four-vertex-center.md.

Use Python 3.10+ with assertions enabled. No packages or diagram data needed.
The printed frontier is algebraic. The topological exclusions are inputs.
"""

from collections import Counter
from itertools import combinations, permutations
from math import comb, prod


LABELS = tuple(range(4))
PAIRS = tuple(combinations(LABELS, 2))
TREES = tuple(
    edges for edges in combinations(range(6), 3)
    if len(set().union(*(PAIRS[e] for e in edges))) == 4
)
# A simple graph on four vertices with three edges and no isolated vertex
# is a tree. A cycle would consume all three edges on three vertices.
assert len(TREES) == 16


def rows(cost, prefix=()):
    """Exhaust each exact positive composition, then its allowed signed labels."""
    left = 6 - len(prefix)
    if not left:
        if cost == 0:
            yield prefix
        return
    costs = (cost,) if left == 1 else range(1, cost - left + 2)
    for d in costs:
        for z in ((-2, 0, 2) if d == 2 else (-d, d)):
            yield from rows(cost - d, prefix + (z,))


def minor(a, i, j):
    return [[v for l, v in enumerate(row) if l != j]
            for k, row in enumerate(a) if k != i]


def det(a):
    if len(a) == 1:
        return a[0][0]
    return sum((-1)**j * v * det(minor(a, 0, j))
               for j, v in enumerate(a[0]))


def markings(row, tau):
    """Compute the actual inverse with root 3 and independently check all n."""
    m = [[0]*4 for _ in LABELS]
    for (i, j), z in zip(PAIRS, row, strict=True):
        m[i][i] += z
        m[j][j] += z
        m[i][j] = m[j][i] = -z
    reduced = minor(m, 3, 3)
    assert det(reduced) == tau
    h = [[0]*4 for _ in LABELS]
    for i in range(3):
        for j in range(3):
            h[i][j] = (-1)**(i+j)*det(minor(reduced, j, i))//tau
    # h is padded by a zero row and column. Changing the root from 3 to k
    # amounts to taking pairings of differences with the k-th vector.
    for x in LABELS:
        c = m[x][x]
        triple = []
        for i in LABELS:
            if i == x:
                continue
            j, k = (v for v in LABELS if v not in (x, i))
            n = h[i][i] - h[i][j] - h[i][k] + h[j][k]
            assert n == tau*(-c*m[j][k] + m[x][j]*m[x][k])
            triple.append(n)
        a, b, d = triple
        assert a*b + a*d + b*d == tau*c
        yield abs(c), tuple(triple)


def first_test(p, triple):
    if p <= 4 and min(map(abs, triple)) <= 1:
        return 1
    for u, v, w in permutations(triple):
        if abs(u) != 2:
            continue
        sign = u//2
        if v == -3*sign and 1 <= p <= 5:
            return 2
        if (v, w) == (-4*sign, -5*sign) and p == 2:
            return 3
        if v == -u and abs(w) > 5 and p == 4:
            return 4
    return 5


def classify(row):
    tau = sum(prod(row[e] for e in tree) for tree in TREES)
    if abs(tau) != 1:
        return 0
    return min(first_test(p, t) for p, t in markings(row, tau))


def representative(row):
    z = dict(zip(PAIRS, row, strict=True))
    return min(tuple(sign*z[tuple(sorted((p[i], p[j])))] for i, j in PAIRS)
               for p in permutations(LABELS) for sign in (-1, 1))


EXPECTED = {
    6:  (64, 0, 0, 0, 0, 0),
    7:  (576, 0, 0, 0, 0, 0),
    8:  (1992, 552, 0, 0, 0, 0),
    9:  (6544, 1040, 0, 0, 0, 0),
    10: (16356, 1368, 0, 0, 0, 0),
    11: (33516, 1944, 0, 0, 0, 0),
    12: (61529, 2280, 96, 48, 0, 0),
    13: (103428, 3144, 384, 48, 96, 0),
    14: (166368, 2712, 336, 48, 96, 0),
    15: (251924, 3744, 432, 48, 96, 576),
}


def main():
    if not __debug__:
        raise RuntimeError("Run with assertions enabled.")
    frontier = Counter()
    print("cost nonunit A B C D remaining")
    for cost, expected in EXPECTED.items():
        counts = [0]*6
        for row in rows(cost):
            test = classify(row)
            counts[test] += 1
            if test == 5:
                frontier[representative(row)] += 1
        # Coefficients of (2t/(1-t)+t^2)^6 give a separate total.
        total = sum(comb(6, j)*2**(6-j)*comb(cost-2*j-1, 5-j)
                    for j in range(6) if cost >= 6+j)
        assert sum(counts) == total + (cost == 12)
        assert tuple(counts) == expected, (cost, counts)
        print(cost, *counts, flush=True)
    assert classify((-1, -1, -4, -6, -1, 2)) == 5
    assert len(frontier) == 12 and set(frontier.values()) == {48}
    print("Remaining at cost 15 up to relabelling and global reversal")
    for row in sorted(frontier):
        print(row, frontier[row])


if __name__ == "__main__":
    main()
