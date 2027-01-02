"""Alexander forms of signed clasp branches. Python 3.10+, standard library.

A branch has n vertices numbered 0,...,n-1. 'weights' lists their positive
meridian degrees, 'diagonal' the FULL longitude degrees before isolating
the branch, and 'edges' the directed triples [tail, head, sign], including
parallel edges separately. Optional 'tree' lists spanning tree edge IDs.
Use --example or read alexander-forms-of-clasp-branches.md for examples.
"""

import argparse
from fractions import Fraction
from itertools import combinations, permutations, product
import json
from math import gcd, prod
from pathlib import Path
from random import Random


def inverse_det(mat):
    """Gauss-Jordan, returning the inverse and signed determinant."""
    n = len(mat)
    rows = [[Fraction(x) for x in row] +
            [Fraction(i == j) for j in range(n)] for i, row in enumerate(mat)]
    det = Fraction(1)
    for i in range(n):
        j = next((j for j in range(i, n) if rows[j][i]), None)
        if j is None:
            return None, 0
        if i != j:
            rows[i], rows[j] = rows[j], rows[i]
            det = -det
        d = rows[i][i]
        det *= d
        rows[i] = [x/d for x in rows[i]]
        for j in range(n):
            if j != i and (a := rows[j][i]):
                rows[j] = [x-a*y for x, y in zip(rows[j], rows[i], strict=True)]
    return [row[n:] for row in rows], det


def tree_indices(n, edges, requested=None):
    parts = list(range(n))
    chosen = []
    for i in range(len(edges)) if requested is None else requested:
        if type(i) is not int or not 0 <= i < len(edges):
            raise ValueError("Invalid tree edge ID.")
        u, v, _ = edges[i]
        a, b = parts[u], parts[v]
        if a == b:
            if requested is not None:
                raise ValueError("Cycle or repeated edge in requested tree.")
            continue
        chosen.append(i)
        parts = [b if x == a else x for x in parts]
    if len(chosen) != n-1:
        raise ValueError("No spanning tree with the supplied edges.")
    return chosen


def matrix(m, c, edges):
    mat = [[d if i == j else 0 for j in range(len(m))] for i, d in enumerate(c)]
    for u, v, sign in edges:
        mat[u][v] -= sign*m[u]
        mat[v][u] -= sign*m[v]
    return mat


def form(m, c, edges, tree=None):
    n = len(m)
    if not n or len(c) != n or any(type(x) is not int for x in m + c):
        raise ValueError("Supply equally long nonempty integer lists.")
    if any(x <= 0 or gcd(x, y) != 1 for x, y in zip(m, c, strict=True)):
        raise ValueError("Use positive weights and primitive slopes.")
    for u, v, sign in edges:
        if (any(type(x) is not int for x in (u, v, sign)) or u == v or
                min(u, v) < 0 or max(u, v) >= n or abs(sign) != 1):
            raise ValueError("Invalid signed edge.")
    tree = tree_indices(n, edges, tree)
    skip = set(tree)
    chords = [i for i in range(len(edges)) if i not in skip]
    g, det = inverse_det(matrix(m, c, edges))
    if abs(det) != 1:
        raise ValueError(f"Branch determinant {det} is not a unit.")

    # Each first derivative has two entries. For the second derivative
    # in the same variable the reverse entry changes sign.
    first, second = [], []
    for k in chords:
        u, v, sign = edges[k]
        first.append(((u, v, -sign*m[u]), (v, u, sign*m[v])))
        second.append(-sign*(g[v][u]*m[u] + g[u][v]*m[v]))
    result = []
    for i, x in enumerate(first):
        row = []
        for j, y in enumerate(first):
            tr = sum(a*b*g[t][u]*g[v][s] for u, v, a in x for s, t, b in y)
            value = ((second[i] if i == j else 0) - tr)/2
            assert value.denominator == 1
            ends = {k for p, q, _ in x+y for k in (p, q)}
            assert value % prod(m[k] for k in ends) == 0
            row.append(int(value))
        result.append(row)
    return {"det": int(det), "tree": tree, "chords": chords, "form": result}


def analyze(item):
    return form(item["weights"], item["diagonal"], item["edges"], item.get("tree"))


def sample():
    return {"weights": [1, 1], "diagonal": [2, 1],
            "edges": [[0, 1, -1], [0, 1, 1], [0, 1, 1]]}


def leibniz(m, c, edges, h):
    """Independent Laurent expansion by choosing one entry in every row."""
    n = len(m)
    a = [[[] for _ in m] for _ in m]
    for i, d in enumerate(c):
        a[i][i].append((d, 0))
    for (u, v, sign), voltage in zip(edges, h, strict=True):
        a[u][v].append((-m[u]*sign, voltage))
        a[v][u].append((-m[v]*sign, -voltage))
    coeffs = {}
    for perm in permutations(range(n)):
        sign = (-1)**sum(i > j for i, j in combinations(perm, 2))
        for data in product(*(a[i][j] for i, j in enumerate(perm))):
            degree = sum(d for x, d in data)
            coeffs[degree] = coeffs.get(degree, 0) + sign*prod(x for x, d in data)
    return {k: v for k, v in coeffs.items() if v}


def cycle_moment(m, c, edges, h):
    """Sum over all connected 2-regular physical edge subsets."""
    n = len(m)
    a = matrix(m, c, edges)
    total = 0
    for size in range(2, n+1):
        for ids in combinations(range(len(edges)), size):
            star = [[] for _ in m]
            for i in ids:
                u, v, _ = edges[i]
                star[u].append((i, v, h[i]))
                star[v].append((i, u, -h[i]))
            if any(len(row) not in (0, 2) for row in star):
                continue
            start = u = edges[ids[0]][0]
            previous, voltage, used = None, 0, 0
            while True:
                previous, u, delta = next(t for t in star[u] if t[0] != previous)
                used += 1
                voltage += delta
                if u == start:
                    break
            if used != size:
                continue
            complement = [i for i in range(n) if not star[i]]
            _, det = inverse_det([[a[i][j] for j in complement] for i in complement])
            total -= (prod(m[i] for i in range(n) if star[i]) *
                      prod(edges[i][2] for i in ids) * det * voltage**2)
    return total


def test_case(rng, m, c, edges):
    data = form(m, c, edges)
    tree = data["tree"]
    h = [0 if i in tree else rng.randint(-4, 4) for i in range(len(edges))]
    xi = [h[i] for i in data["chords"]]
    det = data["det"]
    q = sum(v*xi[i]*xi[j] for i, row in enumerate(data["form"])
            for j, v in enumerate(row))
    p = leibniz(m, c, edges, h)
    assert sum(p.values()) == det
    assert p == {-k: v for k, v in p.items()}
    assert sum(k*k*v for k, v in p.items()) == 2*det*q
    assert cycle_moment(m, c, edges, h) == det*q
    heights = [rng.randint(-3, 3) for _ in m]
    hh = [x+heights[u]-heights[v] for x, (u, v, _) in zip(h, edges, strict=True)]
    assert leibniz(m, c, edges, hh) == p


def tests():
    rng = Random(2048)
    assert analyze(sample())["form"] == [[0, 1], [1, 0]]
    assert form([1], [-1], [])["form"] == []
    pair = [(0, 1, 1), (0, 1, -1)]
    assert form([2, 3], [1, 1], pair)["form"] == [[6]]
    assert form([1]*3, [2, 1, 0], pair+[(0, 2, 1)])["form"] == [[0]]
    for n in range(2, 6):
        count = 0
        for _ in range(80000):
            m = [rng.choice((1, 1, 1, 2, 3)) for _ in range(n)]
            c = [rng.choice([y for y in range(-2, 3) if gcd(x, y) == 1]) for x in m]
            edges = [(i, rng.randrange(i), rng.choice((-1, 1))) for i in range(1, n)]
            for _ in range(rng.randint(1, 4)):
                u, v = rng.sample(range(n), 2)
                edges.append((u, v, rng.choice((-1, 1))))
            rng.shuffle(edges)
            if abs(inverse_det(matrix(m, c, edges))[1]) == 1:
                test_case(rng, m, c, edges)
                count += 1
                if count == 100:
                    break
        assert count == 100
        print(n, "vertices,", count, "Hessians, cycle sums and Laurent tests passed")


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("Run with assertions enabled.")
    parser = argparse.ArgumentParser(description=__doc__)
    action = parser.add_mutually_exclusive_group()
    action.add_argument("--input", type=Path)
    action.add_argument("--example", action="store_true")
    opts = parser.parse_args()
    if opts.input:
        print(json.dumps(analyze(json.loads(opts.input.read_text(encoding="utf-8")))))
    elif opts.example:
        print(json.dumps(sample()))
    else:
        tests()
