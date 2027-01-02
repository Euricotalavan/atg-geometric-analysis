"""Exact checks accompanying Four-holed books through cost 40.

Use Python 3.10+ with assertions. Without arguments, reconstruct the targets
and check each listed marking. Pass the path to the compiled four_holed_words
to run the exhaustive word search as well. No Python dependencies.
"""

import csv
import io
import subprocess
import sys
from collections import defaultdict
from fractions import Fraction
from itertools import combinations, combinations_with_replacement, permutations
from math import gcd, prod
from pathlib import Path

LABELS = range(4)
INNER = (1, 2, 3)
EDGES = tuple(combinations(LABELS, 2))
EDGE_PERMS = [
    tuple(EDGES.index(tuple(sorted((p[i], p[j])))) for i, j in EDGES)
    for p in permutations(LABELS)
]
TABLE = Path(__file__).with_name("four_holed_markings_through_40.csv")
HEADER = ("stage,id,cost,z01,z02,z03,z12,z13,z23,F11,F12,F13,F22,F23,F33,"
          "trace,runs,tips,eta,twist,x,degree,norm,cap,moment")


def matrix(row):
    m = [[0]*4 for _ in LABELS]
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
    tau = cofactor(m)
    assert abs(tau) == 1
    n = [{} for _ in LABELS]
    for x, i in permutations(LABELS, 2):
        j, k = (v for v in LABELS if v not in (x, i))
        n[x][i] = tau*(m[x][j]*m[x][k] - m[x][x]*m[j][k])
    for x in LABELS:
        assert sum(a*b for a, b in combinations(n[x].values(), 2)) == tau*m[x][x]
    return n


def inverse_entries(m, n):
    entries = []
    for i, j in combinations_with_replacement(INNER, 2):
        if i == j:
            k, h = (x for x in INNER if x != i)
            entries.append(cofactor(m)*(m[k][k]*m[h][h] - m[k][h]**2))
        else:
            entries.append(n[6-i-j][0])
    a, b, c, d, e, f = entries
    F = ((a, b, c), (b, d, e), (c, e, f))
    for i, j in ((i, j) for i in INNER for j in INNER):
        assert sum(m[i][k]*F[k-1][j-1] for k in INNER) == int(i == j)
    return entries


def old_exclusion(order, triple):
    """A through D in Fifteen clasps, Section 4."""
    if order <= 4 and min(map(abs, triple)) <= 1:
        return True
    return any(abs(a) == 2 and (
        (2*b == -3*a and 1 <= order <= 5)
        or (b == -2*a and 2*c == -5*a and order == 2)
        or (b == -a and abs(c) > 5 and order == 4)
    ) for a, b, c in permutations(triple))


def cost(v):
    return abs(v) or 2


def canonical(row):
    return all(tuple(s*row[i] for i in order) >= row
               for order in EDGE_PERMS for s in (-1, 1))


def unit_rows(budget):
    """Solve the cofactor equation for the sixth entry, including slope 0."""
    for a in range(5-budget, 0):
        for b in range(a, 1-a):
            for c in range(b, 1-a):
                left = budget + a - cost(b) - cost(c)
                if left < 3:
                    continue
                for d in range(b, 1-a):
                    for e in range(b, 1-a):
                        last = left - cost(d) - cost(e)
                        if last < 1:
                            continue
                        x, y = a+b+c, a+d+e
                        A = x*y - a*a
                        B = A*(b+d) - x*d*d - y*b*b - 2*a*b*d
                        if A:
                            options = [(s-B)//A for s in (-1, 1) if (s-B) % A == 0]
                        elif abs(B) == 1:
                            options = range(-last, last+1)
                        else:
                            continue
                        for f in options:
                            if abs(f) <= -a and cost(f) <= last:
                                yield a, b, c, d, e, f


def frontier():
    groups = defaultdict(list)
    for row in unit_rows(40):
        if not canonical(row):
            continue
        m = matrix(row)
        n = pants(m)
        if any(old_exclusion(abs(m[i][i]), n[i].values()) for i in LABELS):
            continue
        groups[sum(map(cost, row))].append(row)
    assert min(groups) == 15 and len(groups[15]) == 12
    for k, rows in sorted(groups.items()):
        assert len(rows) == len(set(rows)) < 1000
        for index, row in enumerate(sorted(rows), 1):
            yield 1000*k + index, row


def upper(slopes):
    """Pants rank bound with one variable leaf."""
    assert all(gcd(a, b) == 1 for a, b in slopes)
    return min(abs(a)*cost(c*f + e*d) + abs(b)*cost(c)*cost(e)
               for (a, b), (c, d), (e, f) in permutations(slopes)
               if c % 2 or e % 2)


def cap(n, i):
    return upper([(v, 1) for v in n[i].values()])


def trace_limits(m, n):
    for x in LABELS:
        if all(r[x] % 2 for r in m):
            yield 8*(1 + cap(n, x)) - 2
    for x, y in permutations(LABELS, 2):
        z, c = -m[x][y], m[x][x]
        if not z % 2 or c % 2 or not all((r[x]+r[y]) % 2 for r in m):
            continue
        assert m[y][y] % 2 == 0
        b, h = (v for i, v in n[y].items() if i != x)
        for d in {-1-c, 1-c, -3, -1, 1, 3}:
            if gcd(c+d, z) != 1:
                continue
            u = 1 + d*n[y][x]
            order = abs(u*(b+h) + d*b*h)
            assert order == abs((c+d)*m[y][y] - z*z) and order % 2
            new = upper([(u, d), (b, 1), (h, 1)])
            yield 8*(cap(n, x) + abs(d) + new) - 2


def sign(x):
    return (x > 0) - (x < 0)


def surgery_values(c, triple):
    a, b, d = triple
    D = a*b + a*d + b*d
    p = abs(c)
    assert p == abs(D) > 0
    S = sign(a) + sign(b) + sign(d) - sign(D*a*b*d)
    L = Fraction((a+b+d-3*S)*D + a*b*d + 2*(a+b+d), 24*D)
    return {Fraction((p-1)*(p-2), 24) + s*p*L for s in (-1, 1)}


def gaps(values):
    x, y, z = sorted(values)
    return sorted((y-x, z-y))


def quadratic(p, r):
    return sum((p[j]-p[k])**2*r[i]**2 + 2*(p[k]-p[j])*(p[k]-p[i])*r[i]*r[j]
               for i, j, k in ((1, 2, 3), (2, 3, 1), (3, 1, 2)))


def parameters(row):
    """Keep axis 0 even when testing the Alexander moment of another root."""
    m = matrix(row)
    tau, n = cofactor(m), pants(m)
    p = {i: n[i][0] for i in INNER}
    a, b = gaps(p.values())
    C0 = Fraction(a*b*(a*b+1), 12)
    common = None
    moments = {}
    for x in LABELS:
        r = [line[x] for line in m]
        L = 2*int(x == 0) + sum((sum(p.values())-p[i])*r[i] for i in INNER)
        Q = quadratic(p, r)
        z = [-m[x][j] for j in LABELS if j != x]
        assert L*L - Q == 4*tau*prod(z)
        base = Fraction(L*L + Q - 2*(sum(t*t for t in z)-1), 48)
        c = m[x][x]
        moments[x] = (base - tau*c*C0, tau*c)
        if c:
            allowed = set()
            for A in surgery_values(c, n[x].values()):
                N = C0 + tau*(A-base)/c
                if N.denominator == 1:
                    allowed.add(int(N))
            common = allowed if common is None else common & allowed
    assert common is not None and len(common) == 1
    N, = common
    A = [u + v*N for u, v in moments.values()]
    assert all(x.denominator == 1 for x in A)
    excluded = any(m[x][x] and min(map(abs, n[x].values())) <= 1 and A[x] < 2
                   for x in LABELS)
    return (a, b, min(trace_limits(m, n)), N), list(map(int, A)), excluded


def add(f, g, shift=0, factor=1):
    """Sparse Laurent addition f(t) + factor*t^shift*g(t)."""
    out = f.copy()
    for power, coef in g.items():
        power += shift
        out[power] = out.get(power, 0) + factor*coef
        if out[power] == 0:
            del out[power]
    return out


def fox(runs, weights):
    a = d = {0: 1}
    b = c = {}
    exponent = 0
    p, q, r = weights
    for j, length in enumerate(runs):
        for _ in range(length):
            if j % 2 == 0:
                a, c = add(b, a, q, -1), add(d, c, q, -1)
                exponent += q
                p, q = q, p
            else:
                b, d = add(a, b, -q, -1), add(c, d, -q, -1)
                exponent -= q
                q, r = r, q
    assert (p, q, r) == tuple(weights)
    return add(a, d), exponent


def check_invariants(runs, target, trace):
    """Check all C++ output in the integers and compute opposite linkings."""
    a, b, limit, N = target
    assert 2 < trace <= limit and len(runs) % 2 == 0
    assert min(runs) > 0 and not sum(runs) % 2
    i, j, k = 0, 1, 2
    counts = [0, 0, 0]
    for u, v in zip(runs[::2], runs[1::2], strict=True):
        counts[k] += u
        if u % 2:
            i, j = j, i
        counts[i] -= v
        if v % 2:
            j, k = k, j
    assert (i, j, k) == (0, 1, 2) and all(x % 2 == 0 for x in counts)
    links = [x//2 for x in counts]
    assert gaps(links) == [a, b]
    polynomial, exponent = fox(runs, (1, 1, 1))
    assert sum(v*(-1 if i % 2 else 1) for i, v in polynomial.items()) == trace
    assert (2+4*a*b+16*N) % 64 in (trace % 64, -trace % 64)
    fourth = sum(v*(2*i-exponent)**4 for i, v in polynomial.items())
    assert fourth == 32*(a*a+a*b+b*b)**2 + 96*a*b*(a*b+1) - 1152*N
    return links


def corrections(n, links):
    for order in permutations(INNER):
        for eta in (-1, 1):
            k = {eta*n[i][0]-v for i, v in zip(order, links, strict=True)}
            if len(k) == 1:
                yield order, eta, k.pop()


def alexander(m, runs, correction, x):
    """Apply the knot torsion formula when the three core values are nonzero."""
    order, eta, twist = correction
    weights = tuple(eta*m[i][x] for i in order)
    time = int(x == 0) + twist*sum(weights)
    tr, det = fox(runs, weights)
    D = add(add({0: 1}, {2*time+det: 1}), tr, time, -1)
    top = add(D, D, 1, -1)
    # Remove the overall shift and divide successively by (1-t^n).
    coefficients = [top.get(i, 0) for i in range(min(top), max(top)+1)]
    for j in LABELS:
        if j == x:
            continue
        n = abs(m[x][j])
        assert 0 < n < len(coefficients)
        for i in range(len(coefficients)-n):
            coefficients[i+n] += coefficients[i]
        assert not any(coefficients[-n:])
        del coefficients[-n:]
    assert coefficients == coefficients[::-1] and len(coefficients) % 2 == 1
    unit = sum(coefficients)
    assert abs(unit) == 1
    h = len(coefficients)//2
    A = unit*sum(i*i*c for i, c in enumerate(coefficients[h:]))
    return h, sum(map(abs, coefficients)), A


def verify_obstruction(index, x, m, n, stats):
    h, norm, moment = stats
    triple = tuple(n[x].values())
    order = abs(m[x][x])
    if index == 17003:  # Extra small control before the moment exclusion.
        assert triple == (-7, -2, 1) and order == 5 and moment == 1
    elif index == 29012:
        assert triple == (5, -1, 4) and order == 11 and 2*h-1 > order
    elif index == 37382:
        assert triple == (3, -4, -9) and order == 3 and norm > 2*7+1
    elif index == 39428:
        assert triple == (-46, 3, -3) and order == 9 and norm > 2*9+1
    else:
        assert norm > 2*cap(n, x)+1


def table_lines(data, results):
    controls = [(17003, 46, (2, 22)), (17003, 46, (22, 2))]
    for index, trace, runs in sorted(results + controls, key=lambda r: (r[0], r[2])):
        row, target, moments, excluded = data[index]
        assert excluded == (index == 17003)
        m = matrix(row)
        n = pants(m)
        links = check_invariants(runs, target, trace)
        marks = list(corrections(n, links))
        assert marks
        for mark in marks:
            order, eta, twist = mark
            stats = {}
            for i in LABELS:
                if all(m[i][j] for j in LABELS if i != j):
                    stats[i] = alexander(m, runs, mark, i)
                    assert moments[i] == stats[i][2]
            x = {17003: 1, 29012: 1, 37382: 2, 39428: 1}.get(index)
            if x is None:
                x = next(i for i, s in stats.items() if s[1] > 2*cap(n, i)+1)
            verify_obstruction(index, x, m, n, stats[x])
            h, norm, moment = stats[x]
            yield ["control" if excluded else "screen", index, index//1000,
                   *row, *inverse_entries(m, n), trace, " ".join(map(str, runs)),
                   "".join(map(str, order)), eta, twist, x, h, norm,
                   2*cap(n, x)+1, moment]


def main():
    if not __debug__ or len(sys.argv) > 2:
        raise SystemExit("Use Python with assertions and optionally a word binary path.")
    data = {i: (row, *parameters(row)) for i, row in frontier()}
    targets = [(i, *t) for i, (_, t, _, excluded) in data.items() if not excluded]
    assert len(data) == 5113 and len(targets) == 5030
    assert max(t[3] for t in targets) == 331390
    print(f"{len(data)} rows, {len(targets)} trace targets", flush=True)
    table = TABLE.read_text(encoding="ascii")
    if len(sys.argv) == 2:
        text = "".join(" ".join(map(str, t)) + "\n" for t in targets)
        output = subprocess.run([sys.argv[1]], input=text, stdout=subprocess.PIPE,
                                text=True, check=True).stdout
        results = []
        for line in output.splitlines():
            i, T, *runs = map(int, line.split())
            results.append((i, T, tuple(runs)))
        print("Exhaustive word search completed.")
    else:
        print("Checking the listed words only. Supply a binary for the full search.")
        results = [(int(t["id"]), int(t["trace"]), tuple(map(int, t["runs"].split())))
                   for t in csv.DictReader(io.StringIO(table)) if t["stage"] == "screen"]
    assert len(results) == 20 and len({i for i, _, _ in results}) == 12
    out = io.StringIO()
    out.write(HEADER + "\n")
    csv.writer(out, lineterminator="\n").writerows(table_lines(data, results))
    assert out.getvalue() == table
    print("12 matrices, 20 screen rows, 2 controls. CSV reproduced exactly.")
    print("All 20 fail the stated necessary surgery or coefficient bounds.")


if __name__ == "__main__":
    main()
