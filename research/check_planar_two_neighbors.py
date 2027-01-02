"""Check the two-neighbor calculation on genuine pants products.

The rows of the actual meridians are expressed in (time, page X, page Y).
The check obtains linkings by row replacement, independently of the
formula from orders. No assertion about a larger chart is tested here.
"""

from itertools import permutations, product
from math import gcd


def check(ok, msg):
    if not ok:
        raise ValueError(msg)


def det(rows):
    """Six-term determinant of three rows."""
    (a, b, c), (d, e, f), (g, h, i) = rows
    return a*(e*i-f*h) - b*(d*i-f*g) + c*(d*h-e*g)


def coords(rows, vector):
    """Integer coordinates in the meridian basis by Cramer's rule."""
    den = det(rows)
    check(abs(den) == 1, "not an integral homology sphere filling")
    return tuple(det(rows[:i]+[vector]+rows[i+1:])//den for i in range(3))


def pants(weights, twists):
    a, b, c = weights
    e, p, q = twists
    check(min(weights) > 0 and all(gcd(w, n) == 1 for w, n in zip(weights, twists)),
          "bad cap weights or slopes")
    check(abs(e) == 1 and min(abs(p), abs(q)) >= 2, "need regular K and two cones")
    rows = [(a, -e, -e), (b, p, 0), (c, 0, q)]
    if abs(det(rows)) != 1:
        return None
    rims = [(0, -1, -1), (0, 1, 0), (0, 0, 1)]
    mat = [coords(rows, u) for u in rims]
    links = {}
    for i, j in permutations(range(3), 2):
        value, rem = divmod(mat[i][j], weights[i])
        check(rem == 0, "nonintegral linking")
        links[i, j] = value
    for i, j in permutations(range(3), 2):
        check(links[i, j] == links[j, i], "asymmetric linking")
    x, y = links[0, 1], links[0, 2]
    H = coords(rows, (1, 0, 0))[0]
    check(H == -x*p == -y*q and a*H == 1+e*(x*b+y*c), "peripheral identity")
    check(abs(H) == abs(p*q) and gcd(x, y) == 1, "bad orders")
    check(x == -det(rows)*q and y == -det(rows)*p, "wrong linking signs")
    check(a*abs(x*y) == abs(1+e*(x*b+y*c)), "bad signed weight equation")
    bound = 3*max(b, c)+2*min(b, c)+1
    check(6*a <= bound, "sharp bound")
    if 6*a == bound:
        check(sorted((e*x, e*y)) == [2, 3], "wrong equality row")
    if a >= max(b, c):
        check(weights == (1, 1, 1), "nonunit maximum")
    return x, y


def enumerate_products(limit):
    total = hits = sharp = 0
    ordinary = set()
    caps = [(w, n) for w in range(1, limit+1) for n in range(-limit, limit+1)
            if abs(n) >= 2 and gcd(w, n) == 1]
    for a, e, (b, p), (c, q) in product(range(1, limit+1), (-1, 1), caps, caps):
        total += 1
        answer = pants((a, b, c), (e, p, q))
        if answer is not None:
            hits += 1
            sharp += 6*a == 3*max(b, c)+2*min(b, c)+1
            if a == b == c == 1:
                ordinary.add(answer)
    check(ordinary == {(2, 3), (3, 2), (-2, -3), (-3, -2)}, "ordinary rows")
    return total, hits, sharp


def families():
    count = 0
    for j in range(1001):
        weights = (5*j+1, 6*j+1, 6*j+1)
        check(pants(weights, (1, -3, -2)) == (2, 3), "equality example")
    for r, s, a in product(range(2, 31), range(2, 31), range(1, 26)):
        if gcd(r, s) != 1:
            continue
        b = next(t for t in range(1, s) if (r*t+1) % s == 0)
        c = (a*r*s-r*b-1)//s
        check(pants((a, b, c), (1, -s, -r)) == (r, s), "general example")
        count += 1
    return 1001, count


if __name__ == "__main__":
    print("Primitive rows, unit determinants, equality:", enumerate_products(12))
    print("Equality and general product examples:", families())
