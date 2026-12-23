"""Uniform non-extension test for Sections 8 and 9 of Hyperbolic configurations
in Euclidean books (rev. 1.2). Python 3.9+ standard library, no input.
Section 9 explains the proof. The two radial charts build on R151e.
Only necessary equations for adding a point to an actual joint realization
are tested. The original seven points are assumed realizable in both spaces.
"""
from fractions import Fraction
from functools import lru_cache
from itertools import product
from math import isqrt, factorial

S = 10**32  # A closed interval [a/S,b/S] is stored as an integer pair.


def require(test, why):
    if not test:
        raise ArithmeticError(why)


def point(x):
    n = S*Fraction(x)
    require(n.denominator == 1, "value off grid")
    return n.numerator, n.numerator


Z, O, TWO = map(point, (0, 1, 2))


def add(x, y):
    return x[0]+y[0], x[1]+y[1]


def sub(x, y):
    return x[0]-y[1], x[1]-y[0]


def mul(x, y):
    a, b = x
    c, d = y
    p = (a*c, a*d, b*c, b*d)
    return min(p)//S, -(-max(p)//S)


def div(x, y):
    a, b = x
    c, d = y
    require(c > 0, "division by nonpositive interval")
    return a*S//(c if a < 0 else d), -((-b*S)//(d if b < 0 else c))


def half(x):
    return x[0]//2, -(-x[1]//2)


def sq(x):
    a, b = x
    return (0 if a <= 0 <= b else min(a*a, b*b)//S), -(-max(a*a, b*b)//S)


def root(x):
    require(x[0] >= 0, "square root domain")
    return isqrt(x[0]*S), isqrt(x[1]*S)+1


def dot(a, b):
    require(len(a) == len(b), "dot product shape")
    result = Z
    for x, y in zip(a, b):
        result = add(result, mul(x, y))
    return result


@lru_cache(maxsize=65536)
def exp_at(m):
    """Enclose exp(m/S). For m/S <= -128 use e > 2."""
    if m <= -128*S:
        require(S < 2**128, "tail bound")
        return 0, 1
    if m < 0:
        return div(O, exp_at(-m))
    require(m <= 128*S, "exp domain")
    # Scale to [0,1/2], use the degree-24 series then square eight times.
    a, b = m//256, -(-m//256)
    lo = hi = S
    for k in range(24, 0, -1):
        lo = S + (lo*a)//(S*k)
        hi = S - ((-hi*b)//(S*k))
    hi += 1  # 2*(1/2)^25 / 25! < 1/S
    for _ in range(8):
        lo = lo*lo//S
        hi = -(-hi*hi//S)
    return lo, hi


def exp(x):
    require(x[0] <= x[1], "empty interval")
    return exp_at(x[0])[0], exp_at(x[1])[1]


def decay(t):
    """Monotone extension of exp(-2/t) to t=0."""
    a, b = t
    return (exp_at((-2*S*S)//a)[0] if a else 0,
            exp_at(-(2*S*S//b))[1] if b else 0)


def cosh(x):
    return half(add(exp(x), exp(sub(Z, x))))


def sinhc(x):
    """sinh(x)/x with value 1 at 0. Use terms k=0,...,28."""
    a, b = sq(x)
    require(b <= 36*S, "sinhc domain")
    lo = hi = S
    for k in range(28, 0, -1):
        den = S*(2*k)*(2*k+1)
        lo = S + lo*a//den
        hi = S - ((-hi*b)//den)
    return lo, hi+1  # 2*6^58/59! < 1/S


require(2*S < 2**25 * factorial(25), "exp remainder")
require(2*S*6**58 < factorial(59), "sinhc remainder")

# Rows are A,B,D,P-,P+,Q-,Q+. The abscissa of A is fixed.
DATA = (
    ("0",                  "1.5155174775040984"),
    ("0.0274594981956620", "0.2448727049665409"),
    ("0.4728091212874422", "0.0440000000000000"),
    ("3.1811289581451331", "1.6502387316843934"),
    ("2.8093847884351879", "1.3737764531974833"),
    ("0.0990436721004691", "0.8411085827249229"),
    ("0.0781753164347369", "0.3783023264239531"),
)
PAGES = (0, 0, 3, 1, 1, 2, 2)
R = S//10**10


def box(s):
    a, b = point(s)
    return a-R, b+R


P = [Z] + [box(p) for p, h in DATA[1:]]
H = [box(h) for p, h in DATA]
require(min(h[0] for h in H) > 0, "open pages")


def pairing(i, j):
    if i == j:
        return O
    vertical = (sub if PAGES[i] == PAGES[j] else add)(H[i], H[j])
    return cosh(root(add(sq(sub(P[i], P[j])), sq(vertical))))


def det(columns):
    a, b, c = columns
    def minor(i, j):
        return sub(mul(b[i], c[j]), mul(b[j], c[i]))
    return dot(a, [minor(1, 2), minor(2, 0), minor(0, 1)])


# Recover each companion as a linear combination of A,B,D by Cramer's rule.
cols = [[pairing(i, j) for i in range(3)] for j in range(7)]
G = cols[:3]
denom = det(G)
require(denom[0] > 0, "nondegenerate anchor block")
weights = [[div(det(G[:j]+[c]+G[j+1:]), denom) for j in range(3)] for c in cols[3:]]
# Unfold against D. Only distances from the new point are needed.
offset = [(sub(P[2], P[i]), add(H[2], H[i])) if i != 2 else (Z, Z)
          for i in range(7)]
length2 = [add(sq(a), sq(b)) for a, b in offset]
length = [root(s) if i != 2 else Z for i, s in enumerate(length2)]
require(max(x[1] for x in length) < 6*S, "distance cap")


def direction(k, signs):
    a = sq(k)
    v = (div(sub(O, a), add(O, a)), div(mul(TWO, k), add(O, a)))
    return tuple(x if s > 0 else sub(Z, x) for x, s in zip(v, signs))


def rejected(radius, k, signs, near):
    v = direction(k, signs)
    anchor = []
    if not near:
        damping = decay(radius)
    for i, a in enumerate(offset):
        twice = mul(TWO, dot(a, v))
        if near:
            # radius = r. Cancel the trivial solution E=D exactly.
            u = root(add(sq(add(a[0], mul(radius, v[0]))),
                         sq(add(a[1], mul(radius, v[1]))))) if i != 2 else radius
            b = length[i]
            value = mul(half(add(twice, radius)),
                        mul(sinhc(half(add(u, b))), sinhc(half(sub(u, b)))))
        else:
            # radius = t = 1/r. Normalize all cosh values by 2*exp(-r).
            norm = root(add(sq(add(v[0], mul(radius, a[0]))),
                            sq(add(v[1], mul(radius, a[1])))))
            delta = div(add(twice, mul(radius, length2[i])), add(O, norm))
            u = exp((max(-6*S, delta[0]), min(6*S, delta[1])))
            value = add(u, div(damping, u))
        if i < 3:
            anchor.append(value)
        else:
            lo, hi = sub(value, dot(weights[i-3], anchor))
            if hi < 0 or lo > 0:
                return True
    return False


def cover(signs, near):
    pending = [((0, S//4 if near else 4*S), (0, S))]
    count = 0
    while pending:
        u, k = pending.pop()
        if rejected(u, k, signs, near):
            count += 1
            continue
        first = u[1]-u[0] > k[1]-k[0]
        a, b = u if first else k
        require(b-a > S//10**7, f"unresolved: {signs} {near} {u} {k}")
        mid = (a+b)//2
        for half_box in ((a, mid), (mid, b)):
            pending.append((half_box, k) if first else (u, half_box))
    return count


if __name__ == "__main__":
    for near in (True, False):
        for signs in product((-1, 1), repeat=2):
            print("near" if near else "far ", signs, cover(signs, near), flush=True)
    print("PASS: every sector excluded on the Section 8 coordinate box.")

