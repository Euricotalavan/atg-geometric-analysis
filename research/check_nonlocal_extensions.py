#!/usr/bin/env python3
"""Lower bounds on nonlocal extensions, plus exact arithmetic replays."""

import argparse
from collections import Counter
from fractions import Fraction
from itertools import combinations, product
from math import comb


def ceil_div(a, b):
    return (a + b - 1) // b


def bounds(genus, rims, nonunits):
    """table[r, w] bounds extensions of a fixed r-set with w nonunit labels."""
    s = rims - genus - 1
    if genus < 3 or s < 2 or not 0 <= nonunits <= rims:
        raise ValueError("need G >= 3, b >= G+3, and 0 <= nonunits <= b")
    p = genus + 3
    table = {}
    for r in range(s - 2, -1, -1):
        for w in range(max(0, r - (rims - nonunits)), min(nonunits, r) + 1):
            outside = nonunits - w
            units = rims - r - outside
            if r == s - 2:
                if genus % 2 or outside >= 2:
                    value = ceil_div(p, 2)
                elif outside == 1:
                    value = ceil_div(p - 1, 2)
                else:
                    value = 2
            else:
                incidences = 0
                if outside:
                    incidences += outside * table[r + 1, w + 1]
                if units:
                    incidences += units * table[r + 1, w]
                value = ceil_div(incidences, s - r)
            table[r, w] = value
    return table


def det(m):
    """Fraction-free elimination with row pivoting."""
    a = [list(row) for row in m]
    n = len(a)
    sign = scale = 1
    for j in range(n - 1):
        if a[j][j] == 0:
            pivot = next((i for i in range(j + 1, n) if a[i][j]), None)
            if pivot is None:
                return 0
            a[j], a[pivot] = a[pivot], a[j]
            sign = -sign
        for i in range(j + 1, n):
            for k in range(j + 1, n):
                num = a[j][j] * a[i][k] - a[i][j] * a[j][k]
                assert num % scale == 0
                a[i][k] = num // scale
        scale = a[j][j]
    return sign * a[-1][-1]


def delete(m, i, j):
    return [[v for y, v in enumerate(row) if y != j]
            for x, row in enumerate(m) if x != i]


def degree_graphs(degrees):
    """All simple labeled graphs with the specified degree at each vertex."""
    if not degrees:
        yield []
        return
    d = degrees[0]
    others = [j for j in range(1, len(degrees)) if degrees[j] > 0]
    for choice in combinations(others, d):
        remaining = [degrees[j] - int(j in choice) for j in range(1, len(degrees))]
        if any(x < 0 or x >= len(remaining) for x in remaining):
            continue
        for edges in degree_graphs(remaining):
            yield [(0, j) for j in choice] + [(i + 1, j + 1) for i, j in edges]


def single_endpoint(n):
    """Fix the exceptional neighbor h=0 and its set of positive neighbors."""
    half = (n - 1) // 2
    degrees = [half - 2] * half + [half - 1] * half
    summary = Counter()
    for edges in degree_graphs(degrees):
        m = [[0 if i == j else -1 for j in range(n)] + [1] for i in range(n)]
        m.append([1] * n + [-2])
        for j in range(1, half + 1):
            m[0][j] = m[j][0] = 1
        for i, j in edges:
            m[i + 1][j + 1] = m[j + 1][i + 1] = 1
        assert list(map(sum, m)) == [1] + [-1] * (n - 1) + [n - 2]
        # Compute the two columns and diagonal independently by minors.
        den = det(m)
        assert den % 2 == 1

        def inv(i, j):
            return Fraction((-1)**(i + j) * det(delete(m, j, i)), den)

        fh = [inv(i, 0) for i in range(n + 1)]
        fa = [inv(i, n) for i in range(n + 1)]
        diag = [inv(i, i) for i in range(n + 1)]
        assert all(2*x + (n - 4)*y == 1 + (i == n)
                   for i, (x, y) in enumerate(zip(fh, fa)))
        assert diag != [2*y for y in fa]
        summary[den] += 1
    return summary


def check_small_blocks():
    # The last two vectors in the nullity-two argument.
    for x, y, z, w in product((-1, 1), repeat=4):
        assert abs(x*w - y*z) != 1
    for size in (3, 4):
        positions = list(combinations(range(size), 2))
        for signs in product((-1, 1), repeat=len(positions)):
            m = [[0] * size for _ in range(size)]
            for (i, j), v in zip(positions, signs):
                m[i][j] = m[j][i] = v
            if size == 3:
                assert abs(det(m)) == 2
            else:
                assert det(m) % 2 == 1


def test_counts():
    # Compare the refined recurrence with the direct unweighted incidence bound.
    cases = improved = 0
    for genus in range(3, 16):
        for rims in range(genus + 3, genus + 14):
            s = rims - genus - 1
            for nonunits in range(rims + 1):
                table = bounds(genus, rims, nonunits)
                bottom = min(v for (r, _), v in table.items() if r == s - 2)
                direct = ceil_div(bottom * comb(rims, s - 2), comb(s, 2))
                assert direct <= table[0, 0] <= comb(rims, s)
                improved += int(direct < table[0, 0])
                cases += 1
    print(f"{cases} counting examples, {improved} strict improvements")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--bound", type=int, nargs=3, metavar=("G", "B", "NONUNITS"))
    args = parser.parse_args()
    if args.bound:
        try:
            g, b, m = args.bound
            minimum = bounds(g, b, m)[0, 0]
            size = b - g - 1
            print(f"at least {minimum} of {comb(b, size)} sets of size {size} are nonlocal")
        except ValueError as error:
            parser.error(str(error))
    else:
        if not __debug__:
            raise SystemExit("run without -O so all checks are active")
        check_small_blocks()
        test_counts()
        for order in (5, 9):
            result = single_endpoint(order)
            print(f"n={order}, {sum(result.values())} sign blocks, determinant counts")
            print(sorted(result.items()))
