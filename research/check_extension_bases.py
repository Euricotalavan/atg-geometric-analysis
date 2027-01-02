"""Finite-field basis test for principal page blocks. Python 3.10+, stdlib.

Pipe in JSON with integer weights, symmetric linking (zero diagonal), fixed
zero-based label numbers, prime q and extension size r. Run with --test for
arithmetic checks. No test for actual ball support is made.
"""

from fractions import Fraction
from itertools import combinations, combinations_with_replacement, product
from math import factorial, isqrt
from random import Random
import json
import sys


def page_matrix(m, z):
    n = len(m)
    if len(z) != n or any(len(row) != n for row in z):
        raise ValueError("linking must be square of the size of weights")
    if not all(type(x) is int and x > 0 for x in m):
        raise ValueError("positive integer weights required")
    if any(z[i][i] for i in range(n)) or z != [list(col) for col in zip(*z)]:
        raise ValueError("symmetric linking with zero diagonal required")
    if not all(type(v) is int for row in z for v in row):
        raise ValueError("integer linking required")
    a = [[-m[i] * v for v in row] for i, row in enumerate(z)]
    for i, row in enumerate(z):
        a[i][i] = sum(x * y for x, y in zip(row, m))
    return a


def reduce_fixed(a, m, fixed, q):
    """Symmetrize and split off nonsingular pieces of the fixed restriction."""
    n = len(m)
    b = [[0] * n for _ in m]
    for i, w in enumerate(m):
        if w % q:
            inv = pow(w, -1, q)
            for j in range(n):
                if m[j] % q:
                    b[i][j] = a[i][j] * inv % q
        elif a[i][i] % q:
            b[i][i] = 1
        else:
            raise ValueError(f"unavailable pivot at label {i} modulo {q}")
    outside = [i for i in range(n) if i not in fixed]
    left = list(fixed)
    while True:
        diag = next((i for i in left if b[i][i]), None)
        if diag is not None:
            pivot = [diag]
            pairs = [(diag, diag, pow(b[diag][diag], -1, q))]
        else:
            edge = next(((i, j) for i, j in combinations(left, 2) if b[i][j]), None)
            if edge is None:
                break
            i, j = edge
            inv = pow(b[i][j], -1, q)
            pivot = [i, j]
            pairs = [(i, j, inv), (j, i, inv)]
        left = [i for i in left if i not in pivot]
        active = left + outside
        for i in active:
            for j in active:
                b[i][j] = (b[i][j] - sum(b[i][k] * c * b[l][j]
                                          for k, l, c in pairs)) % q
    return left, outside, b


def columns(h, r, q, top, diagonal):
    n = len(diagonal)
    if h > r:
        return [[0] * r for _ in range(n)]
    if h == r:
        return [list(t) for t in zip(*top)]
    if q == 2 and h == r - 1:
        return [list(t) for t in zip(*top, diagonal)]
    return None


def analyze(weights, linking, fixed, q, r):
    if type(q) is not int or q < 2 or any(q % i == 0 for i in range(2, isqrt(q) + 1)):
        raise ValueError("q must be prime")
    n = len(weights)
    if not all(type(i) is int and 0 <= i < n for i in fixed) or len(set(fixed)) != len(fixed):
        raise ValueError("fixed labels must be different and in range")
    if type(r) is not int or not 1 <= r <= n - len(fixed):
        raise ValueError("invalid extension size")
    a = page_matrix(weights, linking)
    left, outside, b = reduce_fixed(a, weights, fixed, q)
    h = len(left)
    vectors = columns(h, r, q, [[b[i][j] for j in outside] for i in left],
                      [b[i][i] for i in outside])
    result = {"nullity": h, "labels": outside, "vectors": vectors}
    if vectors is None:
        result["status"] = "below the nullity threshold for this test"
        return result
    count = sum(any(v) for v in vectors)
    bound = Fraction(count ** r, factorial(r))
    for j in range(r):
        bound *= Fraction(q ** r - q ** j, q ** r - 1)
    result["basis_upper_bound"] = int(bound)
    result["status"] = "no nonsingular extension" if h > r else "basis test applies"
    return result


def invertible(square, q):
    """Direct row elimination, independent of the congruence calculation."""
    rows = [list(row) for row in square]
    for i in range(len(rows)):
        k = next((j for j in range(i, len(rows)) if rows[j][i] % q), None)
        if k is None:
            return False
        rows[k], rows[i] = rows[i], rows[k]
        inv = pow(rows[i][i], -1, q)
        for j in range(i + 1, len(rows)):
            c = rows[j][i] * inv % q
            rows[j] = [(v - c * w) % q for v, w in zip(rows[j], rows[i])]
    return True


def test():
    if not __debug__:
        raise SystemExit("Enable assertions to run the tests.")
    # Exhaust both residual binary forms up to r=3, and h=r over F3 to r=2.
    checked = 0
    for q, r, h in [(2, r, h) for r in range(1, 4) for h in (r-1, r)] + [(3, 1, 1), (3, 2, 2)]:
        upper = list(combinations_with_replacement(range(r), 2))
        for data in product(range(q), repeat=h*r + len(upper)):
            v = [list(data[j*r:(j+1)*r]) for j in range(h)]
            b = [[0]*r for _ in range(r)]
            for (i, j), value in zip(upper, data[h*r:]):
                b[i][j] = b[j][i] = value
            residual = [[0]*h + row for row in v]
            residual += [[v[i][j] for i in range(h)] + b[j] for j in range(r)]
            vec = columns(h, r, q, v, [b[i][i] for i in range(r)])
            assert invertible(residual, q) == invertible(vec, q)
            checked += 1
    print("residual blocks", checked)

    rng = Random(731)
    tests = rows = 0
    for q in (2, 3, 5):
        for _ in range(6000):
            n = rng.randrange(6, 11)
            fixed = rng.sample(range(n), rng.randrange(5))
            r = rng.randrange(1, min(4, n-len(fixed))+1)
            m = [rng.randrange(1, 8) for _ in range(n)]
            z = [[0] * n for _ in range(n)]
            for i, j in combinations(range(n), 2):
                z[i][j] = z[j][i] = rng.randrange(-3, 4)
            a = page_matrix(m, z)
            if any(not (w % q or a[i][i] % q) for i, w in enumerate(m)):
                continue
            result = analyze(m, z, fixed, q, r)
            if result["vectors"] is None:
                continue
            vs = dict(zip(result["labels"], result["vectors"]))
            count = 0
            for d in combinations(vs, r):
                ids = fixed + list(d)
                actual = invertible([[a[i][j] for j in ids] for i in ids], q)
                assert actual == invertible([vs[i] for i in d], q)
                count += actual
                tests += 1
            assert count <= result["basis_upper_bound"]
            rows += 1
    print("input matrices", rows, "principal minors", tests)


if __name__ == "__main__":
    if sys.argv[1:] == ["--test"]:
        test()
    else:
        print(json.dumps(analyze(**json.load(sys.stdin)), indent=2))
