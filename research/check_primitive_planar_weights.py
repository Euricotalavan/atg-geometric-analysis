"""Exact checks of the weighted planar binding identities.

Recompute cofactors by integer determinants and trees by Prufer codes.
The signed matrices need not be realized by links or fibrations.
Run with Python 3.10 or newer. No external packages.
"""

from functools import lru_cache
from itertools import combinations, product
from math import gcd, prod


def check(ok, data):
    if not ok:
        raise AssertionError(data)


def det(a):
    n = len(a)
    if not n:
        return 1
    if n == 1:
        return a[0][0]
    if n == 2:
        return a[0][0] * a[1][1] - a[0][1] * a[1][0]
    if n == 3:
        (b, c, d), (e, f, g), (h, i, j) = a
        return b * (f*j - g*i) - c * (e*j - g*h) + d * (e*i - f*h)
    return sum((-1)**i * x * det([r[:i] + r[i+1:] for r in a[1:]])
               for i, x in enumerate(a[0]) if x)


@lru_cache(None)
def tree_terms(n):
    terms = []
    for word in product(range(n), repeat=n-2):
        # Label multiplicity in the code equals degree minus one.
        pool, edges = set(range(n)), []
        for index, u in enumerate(word):
            v = min(pool.difference(word[index:]))
            edges.append((u, v))
            pool.remove(v)
        edges.append(tuple(sorted(pool)))
        terms.append((word, edges))
    return terms


def trees(vertices, w, link):
    total = 0
    for word, edges in tree_terms(len(vertices)):
        value = 1
        for a, b in edges:
            value *= link[vertices[a]][vertices[b]]
            if not value:
                break
        if value:
            total += value * prod(w[vertices[i]] for i in word)
    return total


def parts(vertices, link, modulus=None):
    todo = set(vertices)
    answer = []
    while todo:
        seen = [todo.pop()]
        for i in seen:
            adj = [j for j in todo if (link[i][j] if modulus is None
                                       else link[i][j] % modulus)]
            seen.extend(adj)
            todo.difference_update(adj)
        answer.append(seen)
    return answer


def test(w, link, counts, complete=False):
    n = len(w)
    vs = tuple(range(n))
    data = w, link
    sums = [sum(e * x for e, x in zip(row, w)) for row in link]
    mat = [[-sums[i] if i == j else w[i] * link[i][j]
            for j in vs] for i in vs]
    value = trees(vs, w, link)
    counts["matrices"] += 1
    for i in vs:
        rows = mat[:i] + mat[i+1:]
        for j in vs if complete else [i]:
            minor = det([row[:j] + row[j+1:] for row in rows])
            check((-1)**(n-1+i+j) * minor == w[j]*value, (data, i, j))
            counts["cofactors"] += 1

    # Check the deletion formula even away from the unit locus.
    for mask in range(1, (1 << n)-1):
        removed = [i for i in vs if mask >> i & 1]
        d = gcd(*(w[i] for i in removed))
        if d == 1:
            continue
        keep = [i for i in vs if i not in removed]
        num = prod(sums[i] for i in removed)
        if len(keep) == 1:
            residue = w[keep[0]] * value - num
        else:
            residue = value - num * trees(keep, w, link)
        check(residue % d == 0, (data, mask, residue))
        counts["congruences"] += 1
        c = len(parts(keep, link))
        if c > 1:
            check(value % d**(c-1) == 0, (data, mask, c))
            counts["separators"] += 1

    if abs(value) != 1:
        return
    counts["units"] += 1
    check(gcd(*w) == 1 or n == 2, data)
    for i in vs:
        if len(parts([v for v in vs if v != i], link)) > 1:
            check(w[i] == 1, data)
            counts["unit_cuts"] += 1
            for part in parts([v for v in vs if v != i], link):
                sub = [[mat[a][b] for b in part] for a in part]
                check(abs(det(sub)) == 1, (data, part))
    # For n = 2 the tree has no weight factors, so both weights
    # can be even in a formal unit row. Test only primitive vectors.
    if gcd(*w) != 1:
        return
    for i in vs:
        check(gcd(w[i], sums[i]) == 1, data)
    for p in (2, 3, 5, 7):
        good = [i for i in vs if w[i] % p]
        check(len(parts(good, link, p)) == 1, (data, p))
        for i in vs:
            if i not in good:
                check(any(link[i][j] % p for j in good), (data, p, i))
        counts["prime_tests"] += 1
    check(len(parts(vs, link)) == 1, data)


def families():
    for n, cap, limit in [(2, 7, 6), (3, 5, 3), (4, 4, 1)]:
        edges = list(combinations(range(n), 2))
        for vals in product(range(-limit, limit+1), repeat=len(edges)):
            a = [[0]*n for _ in range(n)]
            for (i, j), k in zip(edges, vals):
                a[i][j] = a[j][i] = k
            for w in product(range(1, cap+1), repeat=n):
                yield w, a, n <= 3
    # Stars test powers d^(n-2), including a composite d.
    for n in range(4, 8):
        for d in (2, 3, 4, 6):
            for e in (1, -1):
                a = [[0]*n for _ in range(n)]
                for i in range(1, n):
                    a[0][i] = a[i][0] = e**i
                w = (d,) + (1,)*(n-1)
                check(abs(trees(tuple(range(n)), w, a)) == d**(n-2), w)
                yield w, a, True


def main():
    keys = ("matrices", "cofactors", "congruences", "separators",
            "units", "unit_cuts", "prime_tests")
    counts = dict.fromkeys(keys, 0)
    for w, link, complete in families():
        test(w, link, counts, complete)
    check(tuple(counts.values()) == (
        230168, 1135927, 1149662, 276524, 10310, 7916, 41128), counts)
    print(counts)


if __name__ == "__main__":
    main()
