#!/usr/bin/env python3
"""Integral tests for the time congruence on a pure planar bundle.

Input on stdin is one JSON object with "weights", "linking", "class" and "D".
The geometric input is assumed. Passing the arithmetic tests proves no fibration.
Only the Python 3.10+ standard library is needed.
"""

from itertools import combinations_with_replacement
from math import gcd
import json
import sys


def require(condition, message):
    if not condition:
        raise ValueError(message)


def det(matrix):
    """Bareiss elimination over the integers, with row pivots."""
    a = [list(row) for row in matrix]
    order = len(a)
    if order == 0:
        return 1
    sign = previous = 1
    for i in range(order - 1):
        pivot_row = next((r for r in range(i, order) if a[r][i]), None)
        if pivot_row is None:
            return 0
        if pivot_row != i:
            a[i], a[pivot_row] = a[pivot_row], a[i]
            sign = -sign
        pivot = a[i][i]
        for r in range(i + 1, order):
            for c in range(i + 1, order):
                x = a[r][c] * pivot - a[r][i] * a[i][c]
                a[r][c], remainder = divmod(x, previous)
                require(remainder == 0, "inexact Bareiss division")
        previous = pivot
    return sign * a[-1][-1]


def filling(vector, z, check_minors=False):
    """Peripheral multiplicities and absolute torsion order, for rank b-1."""
    b = len(vector)
    c = [sum(a * x for a, x in zip(row, vector)) for row in z]
    g = [gcd(x, y) for x, y in zip(vector, c)]
    require(gcd(*vector) == 1 and min(g) > 0, "primitive full support required")
    matrix = [[(int(i == j) * c[i] - vector[i] * z[i][j]) // g[i]
               for j in range(b)] for i in range(b)]

    def minor(i, j):
        return det([row[:j] + row[j+1:] for r, row in enumerate(matrix) if r != i])

    # The adjugate is a scalar times the primitive column v times the row g.
    i = next(j for j, x in enumerate(vector) if x)
    order, remainder = divmod(abs(minor(i, i)), g[i] * abs(vector[i]))
    require(order > 0 and not remainder, "rank drop or inexact cofactor")
    if check_minors:
        assert order == gcd(*(minor(i, j) for i in range(b) for j in range(b)))
    return g, order


def multiply_interval(v, step, length):
    """Multiply by 1 + t^step + ... + t^((length-1)step) cyclically."""
    d = len(v)
    require(0 < length < d and gcd(step, d) == 1, "invalid interval")
    result = [0] * d
    total = sum(v[(-step * i) % d] for i in range(length))
    result[0] = total
    for j in range(1, d):
        r = (j * step) % d
        total += v[r] - v[(r - length * step) % d]
        result[r] = total
    return result


def polynomial_residue(g, k, d):
    """Return one cyclic representative of [k]^(b-2) / product [g_j]."""
    require(d >= 2 and gcd(k, d) == 1 and len(g) >= 3, "invalid congruence")
    require(all(x > 0 and gcd(x, d) == 1 for x in g), "nonunit restriction")
    r = [1] + [0] * (d - 1)
    for _ in range(len(g) - 2):
        r = multiply_interval(r, 1, k % d)
    for x in g:
        r = multiply_interval(r, x % d, pow(x, -1, d))
    return r


def candidates(g, k, d, order):
    """All normalized reductions compatible with symmetry and evaluation at 1."""
    v = polynomial_residue(g, k, d)
    # Symmetry of t^j times this unit forces 2j + exponent = 0 mod d.
    exponent = (len(g) - 2) * (k - 1) - sum(x - 1 for x in g)
    result = set()
    for sign in [1, -1]:
        shift, rem = divmod(order - sign * sum(v), d)
        if rem:
            continue
        for j in range(d):
            if (2 * j + exponent) % d:
                continue
            w = tuple(sign * v[(i-j) % d] + shift for i in range(d))
            if d % 2 == 0 and w[d//2] % 2:
                continue
            if all(w[i] == w[-i] for i in range(1, d)):
                result.add(w)
    return sorted(result)


def radius(w):
    return max(min(j, len(w)-j) for j, x in enumerate(w) if x)


def evaluate(m, z, u, d):
    """Conditional genus and norm bounds, with actual meridian coordinates."""
    require(isinstance(m, list) and len(m) >= 3 and len(m) == len(u), "bad size")
    b = len(m)
    require(len(z) == b and all(len(row) == b for row in z), "bad matrix shape")
    require(all(type(x) is int for x in [d, *u, *m, *(x for row in z for x in row)]),
            "integer data required")
    require(d >= 2 and gcd(*m) == 1 and gcd(*u) == 1, "bad modulus or gcd")
    require(all(z[i][i] == 0 and all(z[i][j] == z[j][i] for j in range(b))
                for i in range(b)), "linking matrix must be symmetric with zero diagonal")
    require(filling(m, z) == ([1] * b, 1), "original rim lattice fails")
    k = next((a for a in range(1, d) if gcd(a, d) == 1 and
              all((v - a * y) % d == 0 for v, y in zip(u, m))), None)
    require(k is not None, "class is not a unit multiple of the time mod D")
    g, order = filling(u, z)
    require(gcd(order, d) == 1, "torsion not coprime to D")
    vectors = candidates(g, k, d, order)
    require(vectors, "no normalized symmetric reduction")
    h = min(map(radius, vectors))
    return {"D": d, "unit": k, "rim_counts": g, "torsion_order": order,
            "reductions": vectors, "genus_at_least": h,
            "norm_at_least": sum(g) - 2 + 2 * h}


def brute_candidates(g, k, d, order):
    """Independent direct multiplication and all shifts, for small checks."""
    v = [1] + [0] * (d - 1)
    for step, length in ([(1, k % d)] * (len(g)-2) +
                         [(x, pow(x, -1, d)) for x in g]):
        v = [sum(v[(i-j*step) % d] for j in range(length)) for i in range(d)]
    out = set()
    for j in range(d):
        for s in [1, -1]:
            a = [s * x for x in v[j:] + v[:j]]
            shift, remainder = divmod(order - sum(a), d)
            if remainder:
                continue
            a = [x + shift for x in a]
            if a[1:] == a[:0:-1] and (d % 2 or a[d//2] % 2 == 0):
                out.add(tuple(a))
    return sorted(out)


def orbit_link(p, q, b):
    """Axes w=0, z=0, then b-2 regular orbits of the (p,q) circle action."""
    return [[0 if i == j else 1 if max(i, j) == 1 else q if min(i, j) == 0
             else p if min(i, j) == 1 else p*q for j in range(b)]
            for i in range(b)]


def torus_polynomial(p, q, d):
    """Symmetric reduction by counting exponents in <p,q> up to its conductor."""
    degree = (p - 1) * (q - 1)
    semigroup = {i * p + j * q for i in range(degree//p + 1)
                 for j in range(degree//q + 1)}
    v = [0] * d
    for e in range(degree + 1):
        v[(e - degree//2) % d] += int(e in semigroup) - int(e-1 in semigroup)
    return tuple(v)


def test():
    comparisons = examples = 0
    for d in range(2, 17):
        reps = [a for a in range(1, d//2 + 1) if gcd(a, d) == 1]
        for b in range(3, 6):
            for g in combinations_with_replacement(reps, b):
                for k in reps:
                    v = candidates(g, k, d, 1)
                    assert v == brute_candidates(g, k, d, 1)
                    assert any(radius(w) == 0 for w in v) == (g == (1, 1) + (k,)*(b-2))
                    comparisons += 1

    for b in range(3, 7):
        for p in range(1, 6):
            for q in range(1, 8):
                if gcd(p, q) != 1:
                    continue
                z = orbit_link(p, q, b)
                for d in range(2, 22):
                    if gcd(p*q, d) != 1:
                        continue
                    a = pow(p*q, -1, d)
                    # Choose the first regular orbit as exceptional.
                    target = (1-p*q*a)//d - (b-3)*p*q
                    x = (target * pow(q, -1, p)) % p if p > 1 else 0
                    x += 20 * p
                    y = (target - q*x)//p
                    m = [d*x, d*y, a] + [d]*(b-3)
                    u = [0, 0, 1] + [0]*(b-3)
                    assert m[0]*q + m[1]*p + sum(m[2:])*p*q == 1
                    record = evaluate(m, z, u, d)
                    assert record["torsion_order"] == 1
                    assert torus_polynomial(p, q, d) in record["reductions"]
                    assert record["genus_at_least"] <= (p-1)*(q-1)//2
                    if d == 7:
                        filling(m, z, check_minors=True)
                        filling(u, z, check_minors=True)
                    examples += 1

    a = evaluate([2, -35, 5, 5], orbit_link(1, 3, 4), [1, 0, 0, 0], 5)
    assert a["rim_counts"] == [1, 1, 3, 3] and a["norm_at_least"] == 6
    keychain = [[int((i == 0) != (j == 0)) for j in range(5)] for i in range(5)]
    h = evaluate([1]*5, keychain, [3, 10, 10, 10, 10], 7)
    assert h["torsion_order"] == 27 and h["genus_at_least"] == 3
    assert h["reductions"] == [(7, 6, 3, 1, 1, 3, 6)]
    print(f"coefficient checks: {comparisons}, orbit examples: {examples}")
    print(json.dumps(h))


if __name__ == "__main__":
    if sys.argv[1:] == ["--test"]:
        test()
    else:
        data = json.load(sys.stdin)
        print(json.dumps(evaluate(data["weights"], data["linking"],
                                  data["class"], data["D"]), indent=2))
