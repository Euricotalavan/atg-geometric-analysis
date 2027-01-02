"""Exact arithmetic and plane-curve checks for the common-sign note.

Uses no representation variety and makes no realizability claim for a model.
Run with Python 3.9+ from the repository root.
"""

from fractions import Fraction as F
from math import ceil, floor


def check(test, data):
    if not test:
        raise AssertionError(data)


def exceptional():
    # The pair comes from one finite cyclic group of order d.
    # For d=8 its longitude has order dividing four.
    return {(F(2*a, d), F(2*b, d))
            for d in (4, 6, 8, 10)
            for a in range(1, d//2) for b in range(1, d)
            if d != 8 or b % 2 == 0}


GRID = exceptional()


def cells(z):
    # Integer labels of all closed unit intervals containing z.
    return range(ceil(z)-1, floor(z)+1)


def can_cross(P, q, D, Q):
    """Overestimate possible passage from v=0 to v=2.

    Use cells in the two phase coordinates (qv-Pu, (Qv+Du)/2).
    Two cells may communicate at a grid point in both closures.
    """
    adjacency = {}
    for u, v in GRID:
        x, y = q*v-P*u, (Q*v+D*u)/2
        if x.denominator != 1 and y.denominator != 1:
            continue
        touched = {(i, j) for i in cells(x) for j in cells(y)}
        for node in touched:
            adjacency.setdefault(node, set()).update(touched)

    def touches(node, v):
        i, j = node
        lo = max(F(q*v-i-1, P), F(2*j-Q*v, D))
        hi = min(F(q*v-i, P), F(2*j+2-Q*v, D))
        return hi > 0 and lo < 1 and lo <= hi

    # No one cell can span both ends: the total variation of v in
    # a closed cell is at most (D+2P)/(qD+QP) < 2.
    found = {node for node in adjacency if touches(node, 0)}
    todo = list(found)
    while todo:
        node = todo.pop()
        if touches(node, 2):
            return True
        unseen = adjacency[node] - found
        found.update(unseen)
        todo.extend(unseen)
    return False


def mixed():
    # Below 2/5 the even phase cannot cross. The odd phase must
    # traverse more than 2q/5, at least two consecutive integers.
    early = {(u, v) for u, v in GRID if v < F(2, 5)}
    check(len(early) == 6 and {v for u, v in early} == {F(1, 3), F(1, 5)}, early)
    # For q=5, 5 does not divide P: no hit at a fifth, at most one
    # integral value at a third. This depends just on P modulo 15.
    for P in range(1, 16):
        if P % 5:
            check(sum((5*v-P*u).denominator == 1 for u, v in early) <= 1, P)

    tested = 0
    for q in range(6, 18):  # >2q/5 of phase change with <=6 hits
        # Consecutive levels have 1=q*dv-P*du. Here |dv|<=2/15,
        # |du|>=1/15, as no two different heights share a u.
        for P in range(1, 2*q+16):
            # At v=1/5 the odd phase has risen by <=1 while the
            # even phase has risen by <2. Thus D(q-5)<P(10-Q).
            for Q in (5, 7, 9):
                for D in range(4, (P*(10-Q)-1)//(q-5)+1, 2):
                    if Q == 5 and D % 5 == 0:
                        continue
                    check(not can_cross(P, q, D, Q), (P, q, D, Q))
                    tested += 1
    print(f"Mixed parity: {tested} bounded cases, no crossing in the cell graph.")


def model(points, P, q, D, Q):
    """Both indicated slopes have odd numerator upstairs."""
    observed = set()
    for (u, v), (x, y) in zip(points, points[1:]):
        for sign, a, b in [(1, P, q), (-1, D, Q)]:
            start, end = b*v-sign*a*u, b*y-sign*a*x
            if start == end:
                check(start.denominator > 1, (u, v, x, y))
                continue
            for k in range(ceil(min(start, end)), floor(max(start, end))+1):
                t = (k-start)/(end-start)
                pt = (u+t*(x-u), v+t*(y-v))
                if 0 < pt[1] < 2:
                    check(pt in GRID, (sign, k, pt))
                    observed.add(pt)
    return len(observed)


if __name__ == "__main__":
    check(len(GRID) == 55, "cyclic pairs")
    mixed()
    arc = [(F(a, 10), F(b, 5)) for a, b in
           [(9, 0), (8, 1), (2, 4), (2, 5), (8, 5), (8, 6), (2, 9), (1, 10)]]
    vertical = [(F(1, 5), F(0)), (F(1, 5), F(2))]
    check(model(arc, 1, 4, 5, 4) == 12, "denominator four")
    check(model(vertical, 5, 5, 5, 5) == 9, "degree five")
    print("Both abstract obstruction models passed. Neither is asserted to be a knot.")
