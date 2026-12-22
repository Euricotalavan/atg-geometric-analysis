"""Interval certificate for seven hyperbolic points in four Euclidean pages.

Run with Python 3 (standard library only). All decisions use integers or
rational numbers. The program takes no numerical input and performs no
floating-point search. Coordinates are in the order A, B, P-, P+, Q-, Q+, D.
"""

from fractions import Fraction as Q
from itertools import combinations, combinations_with_replacement
from math import factorial

S = 10**60
N = 13
PAGE = (0, 0, 1, 1, 2, 2, 3)
LABELS = range(7)
OTHER = (2, 3, 4, 5)
ANCHORS = (0, 1, 6)
# Spine abscissas (except the fixed p_A = 0), then all seven heights.
CENTER = (
    "0.0274594981956620", "3.1811289581451331",
    "2.8093847884351879", "0.0990436721004691",
    "0.0781753164347369", "0.4728091212874422",
    "1.5155174775040984", "0.2448727049665409",
    "1.6502387316843934", "1.3737764531974833",
    "0.8411085827249229", "0.3783023264239531",
    "0.044",
)
PARAMETERS = ("0.9", "1", "0.044")
RADIUS = Q("1e-10")
PARAM_RADIUS = Q("1e-13")


def require(test, message):
    if not test:
        raise ArithmeticError(message)


def floor(q):
    return q.numerator // q.denominator


def ceil(q):
    return -floor(-q)


class Interval:
    """Bounds [lo/S, hi/S] with outward rounding at every product."""

    __slots__ = ("lo", "hi")

    def __init__(self, lo, hi):
        require(lo <= hi, "inverted interval")
        self.lo, self.hi = lo, hi

    def __neg__(self):
        return Interval(-self.hi, -self.lo)

    def __add__(self, other):
        return Interval(self.lo + other.lo, self.hi + other.hi)

    def __sub__(self, other):
        return self + (-other)

    def __mul__(self, other):
        t = (self.lo*other.lo, self.lo*other.hi,
             self.hi*other.lo, self.hi*other.hi)
        return Interval(min(t)//S, -((-max(t))//S))

    def divide_int(self, n):
        require(n > 0, "nonpositive divisor")
        return Interval(self.lo//n, -((-self.hi)//n))

    def abs_upper(self):
        return Q(max(self.hi, -self.lo), S)

    def abs_lower(self):
        return Q(max(0, self.lo, -self.hi), S)


def box(x, radius=0):
    return Interval(floor(S*(Q(x)-radius)), ceil(S*(Q(x)+radius)))


ZERO, ONE, TWO = map(box, (0, 1, 2))


class Jet:
    """An interval value and the thirteen partial derivatives in book coordinates."""

    __slots__ = ("val", "grad")

    def __init__(self, val, grad=(ZERO,)*N):
        self.val, self.grad = val, grad

    def __add__(self, other):
        return Jet(self.val + other.val, tuple(a+b for a, b in zip(self.grad, other.grad)))

    def __sub__(self, other):
        return Jet(self.val - other.val, tuple(a-b for a, b in zip(self.grad, other.grad)))

    def __mul__(self, other):
        return Jet(self.val * other.val,
                   tuple(a*other.val + self.val*b for a, b in zip(self.grad, other.grad)))


def sq(x):
    return x*x


def cosh_sqrt(x):
    """Enclose cosh(sqrt(s)) and its derivative with respect to s, then chain."""
    s = x.val
    require(0 <= s.lo and s.hi <= 25*S, "series domain")
    power, value, slope = ONE, ONE, ZERO
    for k in range(1, 41):
        denom = factorial(2*k)
        slope = slope + (box(k)*power).divide_int(denom)
        power = power*s
        value = value + power.divide_int(denom)
    # For both tails all ratios after the first omitted term are below 1/2.
    value = value + Interval(0, 2*(power*s).divide_int(factorial(82)).hi)
    slope = slope + Interval(0, 2*(box(41)*power).divide_int(factorial(82)).hi)
    return Jet(value, tuple(slope*d for d in x.grad))


def det(a):
    """Laplace expansion for square matrices of intervals or jets of order <= 4."""
    if len(a) == 1:
        return a[0][0]
    for j, item in enumerate(a[0]):
        term = item * det([row[:j]+row[j+1:] for row in a[1:]])
        if j == 0:
            result = term
        else:
            result = result-term if j % 2 else result+term
    return result


def subdet(a, rows, cols):
    return det([[a[i][j] for j in cols] for i in rows])


def system(radius, param_radius):
    x = [Jet(box(s, radius), tuple(ONE if i == j else ZERO for j in range(N)))
         for i, s in enumerate(CENTER)]
    require(len(x) == N, "coordinate count")
    p, h = [Jet(ZERO)] + x[:6], x[6:]
    u, v, w = [Jet(box(a, param_radius)) for a in PARAMETERS]
    s = [[Jet(ZERO) for j in LABELS] for i in LABELS]
    c = [[Jet(ONE) for j in LABELS] for i in LABELS]
    for i, j in combinations(LABELS, 2):
        y = h[i]-h[j] if PAGE[i] == PAGE[j] else h[i]+h[j]
        s[i][j] = s[j][i] = sq(p[i]-p[j]) + sq(y)
        require(s[i][j].val.lo > 0, "coincident points")
        c[i][j] = c[j][i] = cosh_sqrt(s[i][j])

    # Ten bordered minors, followed by the three prescribed parameters.
    f = [subdet(c, ANCHORS+(i,), ANCHORS+(j,))
         for i, j in combinations_with_replacement(OTHER, 2)]
    a, b = c[0][2]+c[0][3], c[1][2]+c[1][3]
    num = a*c[0][1]-b
    den2 = (sq(c[0][1])-Jet(ONE))*(sq(a)-Jet(TWO)*(Jet(ONE)+c[2][3]))
    require(num.val.lo > 0 and den2.val.lo > 0 and u.val.lo > 0, "bearing branch")
    require(v.val.lo > 0, "length ratio branch")
    f.extend((sq(num)-sq(u)*den2, s[4][5]-sq(v)*s[2][3], h[6]-w))
    return f, [t.val for t in p], [t.val for t in h], [
        [z.val for z in row] for row in s], [[z.val for z in row] for row in c]


def inverse_midpoint(f):
    """Exact rational inversion, including the midpoint and all eliminations."""
    a = [[Q(g.lo+g.hi, 2*S) for g in row.grad] +
         [Q(int(i == j)) for j in range(N)] for i, row in enumerate(f)]
    for j in range(N):
        k = max(range(j, N), key=lambda i: abs(a[i][j]))
        a[j], a[k] = a[k], a[j]
        pivot = a[j][j]
        require(pivot != 0, "singular midpoint")
        a[j] = [x/pivot for x in a[j]]
        for i in range(N):
            if i != j:
                m = a[i][j]
                a[i] = [x-m*y for x, y in zip(a[i], a[j])]
    return [[box(t) for t in row[N:]] for row in a]


def dot(row, col):
    require(len(row) == len(col) == N, "matrix size")
    return sum((x*y for x, y in zip(row, col)), ZERO)


def contraction():
    m = inverse_midpoint(system(0, 0)[0])
    vals = [r.val for r in system(0, PARAM_RADIUS)[0]]
    full, *data = system(RADIUS, PARAM_RADIUS)
    columns = list(zip(*(row.grad for row in full)))
    shift = max(dot(row, vals).abs_upper() for row in m)
    error = max(sum(((ONE if i == j else ZERO)-dot(row, col)).abs_upper()
                    for j, col in enumerate(columns)) for i, row in enumerate(m))
    require(error < Q("0.107") and shift < Q("0.065")*RADIUS, "contraction")
    print("||I - M*DF||_inf < 0.107,  ||M*F(center)||_inf < 0.065 * 10^-10")
    return data


def geometry(p, h, s, c):
    require(min(t.lo for t in h) > 0 and p[1].lo > 0, "normalization")
    triples = [subdet(c, t, t) for t in combinations(LABELS, 3)]
    require(len(triples) == 35 and min(t.lo for t in triples) > S//25000,
            "hyperbolic triple determinant")

    allowed = {(0, 1, 2, 3), (0, 1, 4, 5), (2, 3, 4, 5)}
    excluded = []
    for quartet in combinations(LABELS, 4):
        if quartet in allowed:
            continue
        i, *rest = quartet
        g = [[s[i][j]+s[i][k]-s[j][k] for k in rest] for j in rest]
        excluded.append(det(g).abs_lower())
    require(len(excluded) == 32 and min(excluded) > Q(1, 4000), "page partition")

    # Unfold each of the other pages against AB. Compare with reflection in AB.
    eta = {i: p[1]*(-h[i]-h[0]) - (h[1]-h[0])*p[i] for i in range(2, 7)}
    require(min(t.lo for t in eta.values()) > 0, "orientation")
    area = (p[3]-p[2])*(h[2]-h[4]) - (h[2]-h[3])*(p[4]-p[2])
    require(area.abs_lower() > Q(1, 2), "three raw positions")

    def flipped(i, j):
        return s[0][1]*h[i]*h[j] - eta[i]*eta[j]

    d = flipped(2, 6)
    pq = det([[flipped(i, j) for j in (4, 5)] for i in (2, 3)])
    require(d.hi < -2*S and pq.hi < -S//125, "reflected orientations")


if __name__ == "__main__":
    geometry(*contraction())
    print("35 triple determinants > 1/25000, 32 absolute quartet determinants > 1/4000")
    print("All signed areas eta > 0, absolute raw determinant > 1/2")
    print("Reflection tests < -2 and < -1/125")
    print("PASS: uniform contraction and reconstruction inequalities.")
