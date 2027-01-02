"""Reproduce the cost-15 four-hole calculation with Python 3.10+.

The surgery inputs are mathematical hypotheses. This script checks all
integer steps, starting with signed linking tuples and ending with the
comparison of the Alexander moment at vertex 0 in two different ways.
Run as a script, with assertions enabled. No external packages or files.
"""

from collections import Counter, defaultdict
from fractions import Fraction
from itertools import combinations, permutations
from math import comb, gcd, prod


VERTICES = range(4)
EDGES = tuple(combinations(VERTICES, 2))
INNER = (1, 2, 3)


def signed_rows(budget, prefix=()):
    """Every edge has positive cost. Cancellation to zero costs two."""
    left = 6 - len(prefix)
    if not left:
        if not budget:
            yield prefix
        return
    for n in range(1, budget - left + 2):
        for z in ((-2, 0, 2) if n == 2 else (-n, n)):
            yield from signed_rows(budget - n, prefix + (z,))


def matrix(row):
    m = [[0]*4 for _ in VERTICES]
    for (i, j), z in zip(EDGES, row, strict=True):
        m[i][j] = m[j][i] = -z
        m[i][i] += z
        m[j][j] += z
    return m


def cofactor(m):
    a, b, c = m[1][1:]
    d, e = m[2][2:]
    f = m[3][3]
    return a*d*f + 2*b*c*e - a*e*e - d*c*c - f*b*b


def pants(m):
    """Row x gives the three coefficients n[x][i], indexed by i != x."""
    tau = cofactor(m)
    assert abs(tau) == 1
    n = [{} for x in VERTICES]
    for x in VERTICES:
        for i in VERTICES:
            if i == x:
                continue
            j, k = (v for v in VERTICES if v not in (i, x))
            n[x][i] = tau*(m[x][j]*m[x][k] - m[x][x]*m[j][k])
        assert sum(a*b for a, b in combinations(n[x].values(), 2)) == tau*m[x][x]
    return n


def old_exclusion(order, triple):
    """The four previous exclusions in Fifteen clasps, Section 4."""
    if order <= 4 and min(map(abs, triple)) <= 1:
        return True
    for a, b, c in permutations(triple):
        if abs(a) == 2 and (
            (2*b == -3*a and 1 <= order <= 5)
            or (b == -2*a and 2*c == -5*a and order == 2)
            or (b == -a and abs(c) > 5 and order == 4)
        ):
            return True
    return False


def frontier():
    survivors = Counter()
    for cost in range(6, 16):
        total = 0
        for row in signed_rows(cost):
            total += 1
            m = matrix(row)
            if abs(cofactor(m)) != 1:
                continue
            n = pants(m)
            if any(old_exclusion(abs(m[x][x]), tuple(n[x].values()))
                   for x in VERTICES):
                continue
            assert cost == 15
            rep = min(tuple(s*m[p[i]][p[j]] for i, j in EDGES)
                      for p in permutations(VERTICES) for s in (-1, 1))
            survivors[rep] += 1
        # Coefficient of (2t/(1-t) + t^2)^6, including the all-zero row.
        expected = sum(comb(6, j)*2**(6-j)*comb(cost-2*j-1, 5-j)
                       for j in range(6) if cost >= 6+j) + (cost == 12)
        assert total == expected
    assert len(survivors) == 12 and set(survivors.values()) == {48}
    return sorted(survivors)


def lens(p):
    return abs(p) or 2


def pants_upper(slopes):
    assert all(gcd(a, b) == 1 for a, b in slopes)
    return min(abs(a)*lens(c*f + e*d) + abs(b)*lens(c)*lens(e)
               for (a, b), (c, d), (e, f) in permutations(slopes)
               if c % 2 or e % 2)


def choices(m, n):
    """Odd two-vertex characters and integral surgery rank bounds."""
    for x, y in permutations(VERTICES, 2):
        z = -m[x][y]
        if not z % 2 or m[x][x] % 2:
            continue
        if not all((r[x] + r[y]) % 2 for r in m):
            continue
        old = pants_upper([(a, 1) for a in n[x].values()])
        for eps in (-1, 1):
            d = eps - m[x][x]
            u = d*n[y][x] + 1
            b, c = (a for j, a in n[y].items() if j != x)
            order = abs(u*(b + c) + d*b*c)
            assert order == abs(m[y][y] - eps*z*z) and order % 2
            new = pants_upper([(u, d), (b, 1), (c, 1)])
            yield 8*(old + abs(d) + new) - 2, x, y, d, old, new


def opposite_links(m, n):
    """F[j,k] indexed by the remaining inner vertex i."""
    links = {i: n[i][0] for i in INNER}
    for i in INNER:
        j, k = (v for v in INNER if v != i)
        assert links[i] == cofactor(m)*(m[i][j]*m[i][k] - m[i][i]*m[j][k])
    assert len(set(links.values())) == 3  # excludes powers of a single type
    return links


def gaps(values):
    a, b, c = sorted(values)
    return tuple(sorted((b-a, c-b)))


def words(limit):
    """Cyclic list of positive run pairs. Start at a longest U run."""
    runs = []
    cross = [0, 0, 0]

    def extend(a, b, c, d, i, j, k):
        # Conjugate the matrices at -1 by the coordinate swap. The
        # first run adds u times column one to column two, and the
        # next adds v times the new column two to column one.
        max_u = (limit - a - d - b) // (a + c)
        if runs:
            max_u = min(max_u, runs[0])
        for u in range(1, max_u + 1):
            B, D = b + u*a, d + u*c
            x, y = (j, i) if u % 2 else (i, j)
            cross[k] += u
            runs.append(u)
            for v in range(1, (limit - a - D) // B + 1):
                A, C = a + v*B, c + v*D
                y1, z1 = (k, y) if v % 2 else (y, k)
                cross[x] -= v
                runs.append(v)
                if x == 0 and y1 == 1 and z1 == 2:
                    yield A+D, tuple(cross), tuple(runs)
                if A+D+B+A+C <= limit:
                    yield from extend(A, B, C, D, x, y1, z1)
                runs.pop()
                cross[x] += v
            runs.pop()
            cross[k] -= u
    yield from extend(1, 0, 0, 1, 0, 1, 2)


def markings(links, crossing_counts):
    """Conjugation permutes the labels, a full twist adds one to all links."""
    for perm in permutations(INNER):
        for sign in (-1, 1):
            shifts = {sign*links[i] - v//2
                      for i, v in zip(perm, crossing_counts, strict=True)}
            if len(shifts) == 1:
                yield perm, sign, shifts.pop()

# A tuple stores the actual derivatives of orders 0 through 4 at h = 0.
def exponential(w):
    return tuple(w**i for i in range(5))


def add(a, b, factor=1):
    return tuple(x+factor*y for x, y in zip(a, b, strict=True))


def shift(a, w):
    """Multiply a Taylor expansion by exp(w h) via Leibniz."""
    e = exponential(w)
    return tuple(sum(comb(i, j)*a[j]*e[i-j] for j in range(i+1))
                 for i in range(5))


def derivatives(m, runs, mark, v):
    """D for character e_0 + v e_1. All computations are over Z."""
    perm, sign, twists = mark
    p, q, r = (sign*(m[i][0]+v*m[i][1]) for i in perm)
    start = p, q, r
    time = 1 + twists*(p+q+r)
    det_power = 2*time
    a = d = exponential(0)
    b = c = (0,)*5
    assert sum(runs) % 2 == 0
    for i, length in enumerate(runs):
        for _ in range(length):
            if i % 2 == 0:
                # New first column is column two minus exp(qh) times column one.
                a, c = add(b, shift(a, q), -1), add(d, shift(c, q), -1)
                det_power += q
                p, q = q, p
            else:
                # New second column is column one minus exp(-qh) times column two.
                b, d = add(a, shift(b, -q), -1), add(c, shift(d, -q), -1)
                det_power -= q
                q, r = r, q
    assert (p, q, r) == start
    unit_terms = add(exponential(0), exponential(det_power))
    return add(unit_terms, shift(add(a, d), time), -1)


def fox_moment(m, runs, mark):
    if m[0][3]:
        assert all(m[0][i] for i in INNER)
        t = derivatives(m, runs, mark, 0)
        magnitude = abs(prod(m[0][i] for i in INNER))
    else:
        # Twelve times the derivative in v at zero. The coefficient of
        # h^j has degree at most j in v, so this is exact through j = 4.
        t = (0,)*5
        for v, factor in ((-2, 1), (-1, -8), (1, 8), (2, -1)):
            t = add(t, derivatives(m, runs, mark, v), factor)
        magnitude = 12*abs(m[3][1]*m[0][1]*m[0][2])
    zero, one, two, three, four = t
    assert zero == one == 0 and abs(two) == 2*magnitude > 0
    squares = sum(m[0][i]**2 for i in INNER)
    moment = (Fraction(four, 12*two) - Fraction(three**2, 18*two**2)
              - Fraction(squares-1, 24))
    assert moment.denominator == 1
    return int(moment)


def sgn(k):
    return (k > 0) - (k < 0)


def surgery_moments(m, n):
    """Both permitted orientation signs, in the same Casson normalization."""
    a, b, c = n[0].values()
    D = a*b + b*c + c*a
    p = abs(D)
    assert p == abs(m[0][0]) > 0 and min(abs(a), abs(b), abs(c)) > 1
    sigma = sgn(a)+sgn(b)+sgn(c)-sgn(D*a*b*c)
    lam = Fraction((a+b+c-3*sigma)*D + a*b*c + 2*(a+b+c), 24*D)
    return {Fraction((p-1)*(p-2), 24) + s*p*lam for s in (-1, 1)}


def main():
    if not __debug__:
        raise RuntimeError("Run with assertions enabled.")
    rows = frontier()
    targets = defaultdict(list)
    cases = []
    for i, row in enumerate(rows):
        m = matrix(row)
        n = pants(m)
        option = min(choices(m, n))
        links = opposite_links(m, n)
        targets[gaps(links.values())].append(i)
        cases.append((m, option, links, surgery_moments(m, n)))

    # A genuine pass of the moment test outside the trace window.
    m, option, links, allowed = cases[5]
    control = (47, 1, 3, 1, 7, 1, 6, 2)
    a, b, c, d = 1, 0, 0, 1
    labels, cross = [0, 1, 2], [0, 0, 0]
    for i, length in enumerate(control):
        if i % 2:
            a, c = a + length*b, c + length*d
            cross[labels[0]] -= length
        else:
            b, d = b + length*a, d + length*c
            cross[labels[2]] += length
        j = i % 2
        if length % 2:
            labels[j], labels[j+1] = labels[j+1], labels[j]
    assert labels == [0, 1, 2] and a+d == 31370 > option[0]
    mark, = markings(links, cross)
    assert fox_moment(m, control, mark) == -200 in allowed

    counted = Counter()
    pure = 0
    for trace, cross, runs in words(max(case[1][0] for case in cases)):
        pure += 1
        a, b, c = sorted(cross)
        assert a % 2 == b % 2 == c % 2 == 0
        key = min(b-a, c-b)//2, max(b-a, c-b)//2
        for i in targets.get(key, ()):
            m, option, links, allowed = cases[i]
            if trace > option[0]:
                continue
            # Both gaps are positive and unequal here, hence a unique marking.
            mark, = markings(links, cross)
            moment = fox_moment(m, runs, mark)
            assert moment not in allowed, (rows[i], trace, runs, mark, moment)
            counted[i] += 1

    print("row    z                            x y d   old new   trace   tested")
    for i, (row, case) in enumerate(zip(rows, cases, strict=True)):
        bound, x, y, d, old, new = case[1]
        print(f"{i+1:2}  {str(row):28}    {x} {y} {d:2}  {old:3} {new:4}  "
              f"{bound:5}    {counted[i]:4}")
    assert pure == 2_149_663
    assert [counted[i] for i in range(12)] == [
        296, 620, 6, 73, 14, 2192, 68, 44, 43, 80, 243, 52]
    print(f"{pure} pure lists, {counted.total()} marked tests, zero matches.")


if __name__ == "__main__":
    main()
