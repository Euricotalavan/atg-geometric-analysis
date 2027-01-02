#!/usr/bin/env python3
"""Check the algebraic zero-framing test. All entries and solves are exact."""

import argparse
from fractions import Fraction
from itertools import product
import json


def inverse(matrix):
    """Gauss-Jordan over Q. Return None for a singular matrix."""
    n = len(matrix)
    rows = [[Fraction(x) for x in row] +
            [Fraction(i == j) for j in range(n)]
            for i, row in enumerate(matrix)]
    for j in range(n):
        pivot = next((i for i in range(j, n) if rows[i][j]), None)
        if pivot is None:
            return None
        rows[j], rows[pivot] = rows[pivot], rows[j]
        a = rows[j][j]
        rows[j] = [x / a for x in rows[j]]
        for i, row in enumerate(rows):
            if i != j and row[j]:
                rows[i] = [x - row[j] * y for x, y in zip(row, rows[j])]
    return [row[n:] for row in rows]


def dot(x, y):
    return sum(a * b for a, b in zip(x, y))


def diagonal(m):
    return [row[i] for i, row in enumerate(m)]


def update(m, a, v):
    return [[x + a * v[i] * v[j] for j, x in enumerate(row)]
            for i, row in enumerate(m)]


def inspect(m):
    """The input is the reduced matrix M. The omitted axis is the last label."""
    if not isinstance(m, list) or len(m) < 4:
        raise ValueError("expected at least four rows in a JSON matrix")
    n = len(m)
    if any(not isinstance(row, list) or len(row) != n or
           any(type(x) is not int for x in row) for row in m):
        raise ValueError("expected a square matrix of integers")
    if any(m[i][j] != m[j][i] for i in range(n) for j in range(i)):
        raise ValueError("expected a symmetric matrix")
    s = list(map(sum, m))
    if sum(s) or set(s) != {-1, 1}:
        raise ValueError("expected balanced row sums of absolute value one")
    f = inverse(m)
    if f is None or any(x.denominator != 1 for row in f for x in row):
        return {"passes": False, "reason": "not unimodular"}
    c = diagonal(m)
    d = list(map(int, diagonal(f)))
    residual = [dot(row, d) - si * ci for row, si, ci in zip(m, s, c)]
    traces = [dot(s, c), dot(s, d)]
    return {"signs": s, "diagonal_inverse": d, "traces": traces,
            "row_residuals": residual,
            "passes": traces == [2, 2] and not any(residual)}


def all_euler_coordinates(m, root):
    """Use a different outer boundary in the full signed relation matrix."""
    labels = [i for i in range(len(m)) if i != root]
    minor = [[m[i][j] for j in labels] for i in labels]
    d = diagonal(inverse(minor))
    return [(1 if i != root else -1) - dot(d, [m[j][i] for j in labels])
            for i in range(len(m))]


def exercise(m):
    """Recompute the changed coordinate by re-rooting after each twist."""
    data = inspect(m)
    n = len(m)
    s = data["signs"]
    full = [row + [-x] for row, x in zip(m, s)] + [[-x for x in s] + [0]]
    old = all_euler_coordinates(full, n)
    assert sum(old) == n - 1
    assert old[n] == data["traces"][1] - 1
    for i in range(n):
        t = -m[i][i]
        twisted = update(full, t, s + [0])
        assert twisted[i][i] == 0
        new = all_euler_coordinates(twisted, i)
        assert new[n] == old[n]
        for j in range(n):
            assert new[j] == old[j] - t * s[j] * old[n]
        if old[n] == 1:
            assert 1 - new[i] == data["row_residuals"][i]
    return data


def paired(q):
    """The signed involution in section 4 and one pair of moved indices."""
    s = [1] * q + [-1] * q
    first = 1 if q % 2 else 2
    second = q + (q % 2)
    p = list(range(2 * q))
    for start, stop in [(first, q), (second, 2 * q)]:
        for i in range(start, stop, 2):
            p[i], p[i + 1] = p[i + 1], p[i]
    m = [[int(j == p[i]) * x for j in range(2 * q)] for i, x in enumerate(s)]
    v = [int(i == first) - int(i == second) for i in range(2 * q)]
    return m, s, v


def self_test():
    if not __debug__:
        raise SystemExit("run without -O so all checks are active")
    # Neither symmetry nor integral balanced row sums imply unimodularity.
    nonunit = [[3, -2, 0, 0], [-2, 3, 0, 0],
               [0, 0, -1, 0], [0, 0, 0, -1]]
    assert inspect(nonunit)["reason"] == "not unimodular"
    assert inverse([[1, 1], [1, 1]]) is None
    matrices = rows = passed = traces_only = 0
    for q in range(3, 7):
        base, s, v = paired(q)
        for a, t in product(range(-3, 4), [-11, 0, 11]):
            m = update(update(base, a, v), t, s)
            data = exercise(m)
            assert data["traces"] == [2, 2]
            assert data["row_residuals"] == [-2 * a * x for x in v]
            assert data["passes"] == (a == 0)
            if t:
                assert min(abs(m[i][j]) for i in range(2 * q)
                           for j in range(i)) >= 2
            matrices += 1
            rows += 2 * q
            passed += int(data["passes"])
            traces_only += int(not data["passes"])
        # A diagonal matrix here has zero row residuals but incorrect traces.
        diag = [[x * int(i == j) for j in range(2 * q)] for i, x in enumerate(s)]
        for t in [-2, 0, 5]:
            m = update(diag, t, s)
            data = exercise(m)
            assert data["traces"] == [2 * q, 2 * q]
            assert data["row_residuals"] == [t * (2 * q - 2) * x for x in s]
            assert not data["passes"]
            matrices += 1
            rows += 2 * q
    print(f"{matrices} unimodular matrices, {rows} changes of root after twisting")
    print(f"{passed} pass both tests, {traces_only} pass the traces but fail the rows")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--matrix", help="reduced matrix M as a JSON array of rows")
    args = parser.parse_args()
    if args.matrix is None:
        self_test()
    else:
        try:
            print(json.dumps(inspect(json.loads(args.matrix))))
        except ValueError as error:
            parser.error(str(error))
