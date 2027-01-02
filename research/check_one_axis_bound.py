"""Check a relaxation of the one-axis clasp count. Requires SciPy >=1.9.

Usage: python3 check_one_axis_bound.py 6 7 8
No tests for topological realization. The analytic proof does not need SciPy.
"""

from itertools import combinations, product
import sys

import numpy as np
from scipy.optimize import Bounds, LinearConstraint, milp


def solve(p, a, h):
    # Heavy labels are all off the axis, whose own label is omitted.
    A, B, H = range(a), range(a, p), range(a, a + h)
    objective, inequalities, upper = [], [], []

    def new(cost):
        objective.append(cost)
        return len(objective) - 1

    def at_most(terms, rhs):
        inequalities.append(list(terms))
        upper.append(rhs)

    def exactly_one(ids):
        at_most([(j, 1) for j in ids], 1)
        at_most([(j, -1) for j in ids], -1)

    # A dirty vertex here means one in B with a positive (even) axis count.
    # The omitted axis contributes a on A, 2 per dirty vertex, and any extras.
    threshold = 2 * ((p - 1) // 2)  # round G+1 up to an even integer
    dirty = {x: new(2) for x in B}
    more = {x: [new(2) for _ in range(threshold // 2 - 1)] for x in H}
    for x in H:
        for k in more[x]:
            at_most([(k, 1), (dirty[x], -1)], 0)
    extra_axis = {i: new(2) for i in A}
    # For lower bounds the count types can be truncated. Within one side,
    # 3 preserves every surcharge and may add odd edges, unless parity
    # forces 4. Cross counts above 3 only matter at a heavy for (5), where
    # zero elsewhere in the row forces the count to that heavy to be even.
    edge = {}
    for i, j in combinations(range(p), 2):
        if i in A and j in B:
            allowed = [0, 1, 2, 3] + (list(range(4, threshold + 1, 2)) if j in H else [])
        elif i in H or j in H:
            allowed = [2, 4]
        else:
            allowed = [2, 3]
        edge[i, j] = {count: new(count) for count in allowed}
        exactly_one(edge[i, j].values())

    def odd(i, j):
        return [idx for n, idx in edge[min(i, j), max(i, j)].items() if n % 2]

    # r[i,x] allows a nonzero algebraic link between i and a heavy x.
    for i, x in product(A, H):
        r = new(0)
        at_most([(idx, 1) for idx in odd(i, x)] + [(r, -1)], 0)
        at_most([(r, 1), (edge[i, x][0], 1)], 1)
        for y in B:
            if y != x or h == 1:
                at_most([(r, 1), (edge[i, y][0], 1), (edge[i, y][1], 1)], 1)
        if h == 1:
            at_most([(edge[i, x][0], 1), (edge[i, x][1], 1)], 0)

    if a >= 3:
        # With one clasp at i to the axis, a common zero x off the axis
        # forces G+1 passages to a heavy label, necessarily an even number.
        for i in A:
            large = {y: new(0) for y in H}
            for y in H:
                at_most([(large[y], threshold), (dirty[y], -2)]
                        + [(k, -2) for k in more[y]]
                        + [(v, -n) for n, v in edge[i, y].items()], 0)
            for x in B:
                at_most([(edge[i, x][0], 1), (dirty[x], -1), (extra_axis[i], -1)]
                        + [(k, -1) for k in large.values()], 0)

    for x, y in combinations(B, 2):
        for i in A:
            at_most([(edge[i, x][0], 1), (edge[i, y][0], 1),
                     (dirty[x], -1), (dirty[y], -1), (edge[x, y][2], 1)], 2)
        for i, j in combinations(A, 2):
            cross = [(edge[u, v][0], 1) for u, v in product((i, j), (x, y))]
            at_most(cross + [(edge[i, j][2], 1), (edge[x, y][2], 1)], 5)

    # Each nonempty set disjoint from the connected axis and its neighbors
    # must have an odd edge leaving it. The axis has no odd edge to B.
    for k in range(1, len(B) + 1):
        for subset in combinations(B, k):
            at_most([(idx, -1) for x in subset for y in range(p)
                     if y not in subset for idx in odd(x, y)], -1)

    matrix = np.zeros((len(upper), len(objective)))
    for i, row in enumerate(inequalities):
        for j, val in row:
            matrix[i, j] += val
    result = milp(objective, integrality=1, bounds=Bounds(0, 1),
                  constraints=LinearConstraint(matrix, -np.inf, upper),
                  options={"mip_rel_gap": 0.0})
    if not result.success:
        raise RuntimeError(result.message)
    chosen = np.rint(result.x).astype(int)
    total = int(chosen @ objective)
    if (np.any(matrix @ chosen > upper) or np.any((chosen < 0) | (chosen > 1))
            or abs(total - result.fun) > 1e-5
            or abs(total - result.mip_dual_bound) > 1e-5):
        raise ValueError("solver checks failed")
    return a + total


def run(p):
    if p < 6:
        raise ValueError("p must be at least six")
    bound = (p * (3 * p + 1) + 4) // 5 + 6
    best = None
    for a in range(2, p):
        results = [solve(p, a, h) for h in range(1, p - a + 1)]
        print(f"p={p}, a={a}, from one to {p-a} heavy labels: {results}", flush=True)
        best = min(results) if best is None else min(best, *results)
    if best < bound:
        raise AssertionError((p, best, bound))
    print(f"minimum {best}, theorem {bound}", flush=True)


if __name__ == "__main__":
    for size in sys.argv[1:] or ["6", "7"]:
        run(int(size))
