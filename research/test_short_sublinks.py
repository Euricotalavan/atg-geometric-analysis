"""Exact Alexander width obstructions for actual signed path sublinks.

Run with Python 3.10+ and assertions enabled. Labels start at 1. The last
coordinate of a homology row is the disk time T. All arithmetic is integral.
"""

from collections import defaultdict
from itertools import combinations
from math import isqrt


def scale(x, a):
    return tuple(a * u for u in x)


def add(x, y):
    return tuple(a + b for a, b in zip(x, y))


def difference(x, y):
    return tuple(a - b for a, b in zip(x, y))


def dot(x, y):
    return sum(a * b for a, b in zip(x, y))


def extend(poly, other, sign=1):
    result = dict(poly)
    for u, a in other.items():
        result[u] = result.get(u, 0) + sign * a
        if not result[u]:
            del result[u]
    return result


def product(left, right):
    result = defaultdict(int)
    for u, a in left.items():
        for v, b in right.items():
            result[add(u, v)] += a * b
    return {u: a for u, a in result.items() if a}


def divide_by_time_minus_one(poly):
    groups = defaultdict(dict)
    for u, a in poly.items():
        groups[u[:-1]][u[-1]] = a
    result = {}
    for x, terms in groups.items():
        value = 0
        for i in range(min(terms), max(terms) + 1):
            value -= terms.get(i, 0)
            if value:
                result[x + (i,)] = value
        assert value == 0
    return result


def determinants(p):
    values = [1, p[0]]
    for a in p[1:]:
        values.append(a * values[-1] - values[-2])
    return values


def change_basis(p, omitted):
    """Invert the tridiagonal linking matrix, then check every entry."""
    n = len(p)
    left = determinants(p)
    right = determinants(p[::-1])[::-1]
    assert abs(left[-1]) == 1
    assert all(abs(left[i]) == 1 or abs(right[i + 1]) == 1 for i in range(n))
    diagonal = [(-1) ** ((i + 1) // 2) for i in range(n)]
    inverse = [
        [left[min(i, j)] * right[max(i, j) + 1] * left[-1] *
         diagonal[i] * diagonal[j] for j in range(n)]
        for i in range(n)
    ]
    for i in range(n):
        for j in range(n):
            v = p[i] * inverse[i][j]
            if i > 0:
                v += (-1) ** (i - 1) * inverse[i - 1][j]
            if i < n - 1:
                v += (-1) ** i * inverse[i + 1][j]
            assert v == int(i == j)
    basis = [tuple(a for i, a in enumerate(row, 1) if i not in omitted)
             + (-sum(row),) for row in inverse]
    basis.append((0,) * (n - len(omitted)) + (1,))
    return basis


def inverse_word(word):
    return [-x for x in reversed(word)]


def meridian_words(p):
    n = len(p)
    # P_0 and P_n are both empty.
    pairs = [[]] + [[i, i + 1] for i in range(1, n)] + [[]]
    for i, framing in enumerate(p, 1):
        odd, even = (i, i - 1) if i % 2 else (i - 1, i)
        b = inverse_word(pairs[even])
        a = pairs[odd]
        q = framing - int(bool(a)) + int(bool(b))
        yield b + [n + 1] + a + [i if q >= 0 else -i] * abs(q)


def fox_row(word, basis):
    """Differentiate the literal word before dropping the time column."""
    prefix = (0,) * len(basis[-1])
    row = [{} for _ in basis]
    for letter in word:
        j = abs(letter) - 1
        if letter < 0:
            prefix = difference(prefix, basis[j])
        sign = 1 if letter > 0 else -1
        row[j] = extend(row[j], {prefix: sign})
        if letter > 0:
            prefix = add(prefix, basis[j])
    assert not any(prefix)
    return row[:-1]


def alexander(p, omitted):
    basis = change_basis(p, omitted)
    rows = []
    for i, w in enumerate(meridian_words(p), 1):
        word = w if i in omitted else w + [i] + inverse_word(w) + [-i]
        row = fox_row(word, basis)
        assert all(not col for j, col in enumerate(row, 1) if abs(i - j) > 1)
        rows.append(row)
    before = {(0,) * len(basis[-1]): 1}
    current = rows[0][0]
    for i in range(1, len(p)):
        diag = product(current, rows[i][i])
        off = product(rows[i][i - 1], rows[i - 1][i])
        before, current = current, extend(diag, product(before, off), -1)
    return divide_by_time_minus_one(current), basis


def matching_polynomial(basis):
    """Projected reduced determinant, independently of any relator words."""
    n = len(basis) - 1
    time = basis[-1]
    one = {(0,) * len(time): 1}
    old, current = {}, one
    for j in range(n - 1):
        pair = add(basis[j], basis[j + 1])
        if j % 2 == 0:
            mono = extend({add(time, pair): 1}, one, -1)
        else:
            mono = extend({time: 1}, {pair: 1}, -1)
        after = product(current, mono)
        if j:
            dimer = product(extend(one, {basis[j - 1]: 1}, -1),
                            extend(one, {basis[j + 1]: 1}, -1))
            dimer = product(dimer, {add(time, basis[j]): 1})
            after = extend(after, product(old, dimer))
        old, current = current, after
    return current


def normalize(poly):
    origin = min(poly)
    sign = 1 if poly[origin] > 0 else -1
    return {difference(u, origin): sign * a for u, a in poly.items()}


def compare(poly, basis, omitted):
    projected = matching_polynomial(basis)
    restored = poly
    for i in omitted:
        restored = extend(restored, product(restored, {basis[i - 1]: 1}), -1)
    assert normalize(restored) == normalize(projected)


def exact(a, b):
    q, r = divmod(a, b)
    assert not r
    return q


def ellipsoid(rows, bound):
    """All integral y with sum of the squares of row evaluations <= bound."""
    t = len(rows[0])
    gram = [[sum(x[i] * x[j] for x in rows) for j in range(t)]
            for i in range(t)]
    steps = []
    prior = 1
    while gram:
        row = gram[0]
        pivot = row[0]
        assert pivot > 0
        steps.append((row, prior))
        gram = [[exact(pivot * x - r[0] * y, prior)
                 for x, y in zip(r[1:], row[1:])] for r in gram[1:]]
        prior = pivot

    def extend_vector(i, tail, budget):
        if i == -1:
            yield tail
            return
        row, previous = steps[i]
        pivot, c = row[0], dot(row[1:], tail)
        amount = previous * budget
        h = isqrt(amount)
        for x in range(-((h + c) // pivot), (h - c) // pivot + 1):
            left = exact(amount - (pivot * x + c) ** 2, pivot)
            yield from extend_vector(i - 1, (x,) + tail, left)

    yield from extend_vector(t - 1, (), bound * prior)


def support(poly):
    center_twice = add(min(poly), max(poly))
    t = len(center_twice)
    assert all(poly.get(difference(center_twice, x)) == a * (-1) ** t
               for x, a in poly.items())
    rows = sorted(difference(scale(x, 2), center_twice)
                  for x in poly if scale(x, 2) > center_twice)
    return center_twice, rows


def possible(rows, y, width):
    hits = 0
    for x in rows:
        value = abs(dot(x, y))
        if value > width:
            return False
        if value == width:
            hits += 1
            if hits > 1:
                return False
    return hits == 1


def exclude(poly):
    k, rows = support(poly)
    width = len(k) - 2
    bound = (len(rows) - 1) * (width - 2) ** 2 + width ** 2
    count = 0
    for y in ellipsoid(rows, bound):
        count += 1
        if dot(k, y) % 2 == width % 2:
            assert not possible(rows, y, width), y
    return count


def check_ellipsoid():
    """Small independent brute force comparison for the ellipsoid recursion."""
    from itertools import product as tuples
    for t in range(2, 5):
        rows = [tuple(int(i == j) for i in range(t)) for j in range(t)]
        rows += [tuple((-1) ** i * (i + 2) for i in range(t)),
                 tuple(i + 1 for i in range(t))]
        for b in (1, 9, 13):
            h = isqrt(b)
            direct = {v for v in tuples(range(-h, h + 1), repeat=t)
                      if sum(dot(v, x) ** 2 for x in rows) <= b}
            assert direct == set(ellipsoid(rows, b))


def check_group(p, high, expected):
    n = len(p)
    full, basis = alexander(p, ())
    compare(full, basis, ())
    _, rows = support(full)
    assert possible(rows, (1,) * (n + 1), n - 1)
    for num, target in enumerate(expected, 1):
        totals = []
        for omitted in combinations(high, num):
            poly, basis = alexander(p, omitted)
            compare(poly, basis, omitted)
            totals.append(exclude(poly))
        print(p, "omitted", num, "sublinks", len(totals), "points", sum(totals))
        assert totals and sum(totals) == target


def main():
    if not __debug__:
        raise SystemExit("Run with assertions enabled.")
    check_ellipsoid()
    check_group((1, 2, 3, 1), (2, 3), (2, 7))
    check_group((1, 3, 2, 2, 2, 1), range(2, 6), (552, 28, 4, 3))
    check_group((1, 3, 2, 2, 2, 2, 2, 1), range(2, 8),
                (275932, 19777, 802, 51, 6, 3))
    check_group((0, 3, 1, 0, -1, 3), (2, 6), (194, 1))
    print("All support tests passed.")


if __name__ == "__main__":
    main()
