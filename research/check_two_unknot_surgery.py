#!/usr/bin/env python3
"""Small exact checks for the two-unknot sphere-product surgery proof."""

from collections import Counter
from itertools import combinations, product
from math import gcd


def chains(d):
    """Fix the first adjacent pair by signed permutation. Test every next root."""
    roots = []
    for i, j in combinations(range(d), 2):
        for x, y in product((-1, 1), repeat=2):
            v = [0] * d
            v[i], v[j] = x, y
            roots.append(tuple(v))

    def dot(v, w):
        return sum(x*y for x, y in zip(v, w))

    adjacent = {v: {w for w in roots if dot(v, w) == -1} for v in roots}
    orthogonal = {v: {w for w in roots if dot(v, w) == 0} for v in roots}

    def paths(depth, last, allowed):
        if depth == d:
            return 1
        choices = allowed & adjacent[last]
        keep = allowed & orthogonal[last]
        return sum(paths(depth+1, v, keep) for v in choices)

    first = (1, -1) + (0,)*(d-2)
    second = (0, 1, -1) + (0,)*(d-3)
    return paths(2, second, orthogonal[first])


def lens_parameters(bound):
    """Reduce the sign and inversion possibilities independently."""
    checked = 0
    for m in range(2, bound+1):
        for a in range(2, bound+1):
            order = m*a*a
            for q in range(1, a):
                if gcd(a, q) != 1:
                    continue
                for k in (-m, m):
                    r = (1 + k*a*q) % order
                    s = (1 - k*a*q) % order
                    assert r*s % order == 1
                    # These are all unoriented second parameters.
                    assert min(r, order-r, s, order-s) > m
                    checked += 1
    return checked


def braid_permutation(w, d, t):
    """Evaluate both short words before cancellation."""
    p = list(range(w))
    for i in range(d, 0, -1):
        p[i], p[i-1] = p[i-1], p[i]
    if t == -1:
        for i in range(1, w):
            p[i], p[i-1] = p[i-1], p[i]
    seen = set()
    x = 0
    while x not in seen:
        seen.add(x)
        x = p[x]
    return len(seen)


def check_braids(bound):
    cases = 0
    for w in range(3, bound+1):
        for d in range(1, w-1):
            for t in range(-bound, bound+1):
                if abs(d+t*(w-1)) <= w-1:
                    assert t in (-1, 0)
                    assert braid_permutation(w, d, t) < w
                cases += 1
    return cases


def cable_orders(bound):
    orders = Counter()
    for w in range(2, bound+1):
        for q, d1, d2 in product((-w, w), (-1, 1), (-1, 1)):
            for m1, m2 in product(range(1, bound+1), repeat=2):
                c1, c2 = d1 - q*m1, d2 - q*m2
                det = abs(c1*c2 - m1*m2*w*w)
                z = d1*m1+d2*m2
                assert det == abs(1-q*z)
                if det in (1, 2):
                    assert q*z in (0, 2, 3)
                    if det == 2:
                        assert w == 3
                    if m1 == m2 == 1:
                        assert c1+c2 == -2*q and abs(c1-c2) == 2
                    orders[det] += 1
    return dict(orders)


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("run without -O so all checks are active")
    counts = [chains(d) for d in range(3, 10)]
    assert counts == [1, 0, 0, 0, 0, 0, 0]
    print("normalized chain counts for ranks 3 through 9", counts)
    print("lens parameters", lens_parameters(64))
    print("braid words", check_braids(64))
    print("cable cases of order one and two", cable_orders(32))
