"""Exact homology filters for pants and two-torus support.

Python 3.10+, standard library. No output establishes the existence of
an embedded pair of pants. See the accompanying norm-one notes.
"""
import argparse
from fractions import Fraction
from itertools import combinations, product
import json
from math import gcd
import sys


def dot(row, vec):
    return sum(x*y for x, y in zip(row, vec))


def time_row(a, b):
    """Return r,s with ar+bs=1. Here a>0, b can have either sign."""
    if gcd(a, b) != 1:
        raise ValueError("nonprimitive torus restriction")
    s = pow(b, -1, a)
    return (1-b*s)//a, s


def inverse(matrix):
    n = len(matrix)
    a = [[Fraction(v) for v in row]+[Fraction(i == j) for j in range(n)]
         for i, row in enumerate(matrix)]
    for i in range(n):
        j = next((j for j in range(i, n) if a[j][i]), None)
        if j is None:
            raise ValueError("singular rim and time matrix")
        a[i], a[j] = a[j], a[i]
        mult = a[i][i]
        a[i] = [x/mult for x in a[i]]
        for j in range(n):
            if j != i and a[j][i]:
                a[j] = [x-a[j][i]*y for x, y in zip(a[j], a[i])]
    if any(v.denominator != 1 for row in a for v in row[n:]):
        raise ValueError("rim and time rows are not a lattice basis")
    return [[int(v) for v in row[n:]] for row in a]


class Chart:
    def __init__(self, m, z):
        b = len(m)
        if b < 4 or any(type(a) is not int or a <= 0 for a in m):
            raise ValueError("need at least four positive integer weights")
        if (len(z) != b or any(len(row) != b for row in z)
                or any(type(z[i][j]) is not int or z[i][j] != z[j][i]
                       or (i == j and z[i][j] != 0) for i in range(b) for j in range(b))):
            raise ValueError("linking matrix must be symmetric integral with zero diagonal")
        self.labels = set(range(b))
        self.m, self.z = list(m), z
        c = self.c = [dot(row, m) for row in z]
        self.rims = [[(c[i] if j == i else -m[i]*z[i][j]) for j in range(b)]
                     for i in range(b)]
        self.time = []
        for i in range(b):
            r, s = time_row(m[i], c[i])
            self.time.append([(r if i == j else s*z[i][j]) for j in range(b)])
        self.solve = inverse(self.rims[:-1]+[self.time[0]])

    def restrictions(self, u):
        return [(a, dot(row, u)) for a, row in zip(u, self.z)]

    def recover(self, rim_values, spare):
        """The unique character with this rim data and time zero at the spare."""
        y = [rim_values.get(l, 0) for l in range(len(self.m))]
        if sum(y):
            raise ValueError("rim sum")
        u = [dot(r, y[:-1]+[0]) for r in self.solve]
        shift = dot(self.time[spare], u)
        u = [a-shift*b for a, b in zip(u, self.m)]
        assert [dot(row, u) for row in self.rims] == y
        assert not dot(self.time[spare], u)
        return u

    def two(self):
        for i, j in combinations(sorted(self.labels), 2):
            spare = self.labels-{i, j}
            u = self.recover({i: 1, j: -1}, min(spare))
            if any(x != (0, 0) for k, x in enumerate(self.restrictions(u)) if k in spare):
                continue
            yield {"ends": [i, j], "direction": u, "signed_shear_to_kill":
                   {str(k): -u[k]*self.m[k] for k in (i, j) if abs(u[k]) == 1}}

    def partition(self, i, j, k, sign, u):
        """Recover the two necessary component classes of phi-u in type (1,1,2)."""
        parts = []
        vecs = []
        for a, b in [(i, j), (j, i)]:
            v = self.recover({a: -sign, k: sign}, b)
            vecs.append(v)
            block = []
            for l, (x, y) in enumerate(self.restrictions(v)):
                if l == b:
                    if x or y:
                        return None
                elif l in (a, k):
                    d = 2 if l == k else 1
                    if (d*x, d*y) != (self.m[l]-u[l], self.c[l]-dot(self.z[l], u)):
                        return None
                elif (x, y) == (self.m[l], self.c[l]):
                    block.append(l)
                elif x or y:
                    return None
            if not block:
                return None
            parts.append(block)
        if any(a+b+c != m for a, b, c, m in zip(*vecs, u, self.m)):
            return None
        assert set(parts[0]).isdisjoint(parts[1])
        assert set(parts[0]+parts[1]) == self.labels-{i, j, k}
        return parts


    def pants(self):
        for triple in combinations(sorted(self.labels), 3):
            spare = self.labels-set(triple)
            for k in triple:
                i, j = sorted(set(triple)-{k})
                for a, b in product((-1, 1), repeat=2):
                    y = {i: a, j: b, k: -a-b}
                    u = self.recover(y, min(spare))
                    parts = self.restrictions(u)
                    if any(parts[l] != (0, 0) for l in spare):
                        continue
                    if any(gcd(*parts[l]) != 1 for l in triple):
                        continue
                    out = {"ends": [i, j, k], "candidate": u, "rim_values": [a, b, -a-b]}
                    if a != b:
                        if parts[k] != (self.m[k], self.c[k]):
                            continue
                        out["arrow"] = [i, j] if a == 1 else [j, i]
                    else:
                        split = self.partition(i, j, k, a, u)
                        if split is None:
                            continue
                        out["outside_partition"] = split
                    slopes = {}
                    for l in triple:
                        d = abs(y[l])
                        if d:
                            p = self.c[l]+(d-1)*parts[l][1]
                            q = -self.m[l]-(d-1)*u[l]
                            assert gcd(p, q) == d
                            assert abs(p*u[l]+q*parts[l][1]) == d
                            if abs(u[l]) == 1 and any(u[h] == 0 for h in triple):
                                slopes[str(l)] = [p//d, q//d]
                    out["conditional_twist_caps"] = slopes
                    yield out


def report(m, z):
    chart = Chart(m, z)
    directions = list(chart.two())
    candidates = list(chart.pants())
    matches = []
    for (r, v), (s, w) in combinations(enumerate(candidates), 2):
        if "arrow" not in v or "arrow" not in w or v["ends"][2] != w["ends"][2]:
            continue
        if not any(x == y for x, y in zip(v["arrow"], w["arrow"])):
            continue
        delta = [x-y for x, y in zip(v["candidate"], w["candidate"])]
        assert any(delta == row["direction"] or delta == [-x for x in row["direction"]]
                   for row in directions)
        matches.append([r, s])
    return {"indexing": "zero-based", "two_torus": directions,
            "pants_candidates_only": candidates, "conditional_arrow_pairs": matches}


def direct_pairs(m, z):
    n = len(m)
    for a, b in combinations(range(n), 2):
        outside = [l for l in range(n) if l != a and l != b]
        if all(z[i][a]*z[j][b] == z[i][b]*z[j][a] for i, j in combinations(outside, 2)):
            yield a, b


def test():
    if not __debug__:
        raise SystemExit("enable assertions for --test")
    tried = kept = pairs = pants = splits = matched = 0
    for n, weights, alphabet in [(4, [(1, 1, 1, 1), (1, 2, 1, 1), (3, 1, 2, 1)], (-1, 0, 1)),
                                 (5, [(1, 1, 1, 1, 1), (2, 1, 1, 1, 3)], (0, 1))]:
        edges = list(combinations(range(n), 2))
        for values in product(alphabet, repeat=len(edges)):
            z = [[0]*n for _ in range(n)]
            for (i, j), v in zip(edges, values):
                z[i][j] = z[j][i] = v
            for m in weights:
                tried += 1
                try:
                    chart = Chart(m, z)
                except ValueError:
                    continue
                out = report(m, z)
                kept += 1
                assert [tuple(p["ends"]) for p in out["two_torus"]] == list(direct_pairs(m, z))
                pairs += len(out["two_torus"])
                matched += len(out["conditional_arrow_pairs"])
                recorded = set()
                for r in out["pants_candidates_only"]:
                    pants += 1
                    splits += "outside_partition" in r
                    # At most one orientation survives for each ordered profile.
                    i, j, k = r["ends"]
                    key = (i, j, k, "arrow" in r)
                    assert key not in recorded
                    recorded.add(key)
                    u = r["candidate"]
                    hits = [dot(chart.rims[l], u) for l in range(n)]
                    assert [hits[l] for l in (i, j, k)] == r["rim_values"]
                    assert [l for l in range(n) if hits[l]] == sorted(
                        [i, j] if "arrow" in r else [i, j, k])
    print("tried", tried, "lattice inputs", kept, "pairs", pairs)
    print("candidates", pants, "partitions", splits, "matched pairs", matched)
    z = [[int(abs(i-j) == 1) for i in range(5)] for j in range(5)]
    sample = report([1]*5, z)["pants_candidates_only"]
    assert any(p["candidate"] == [0, 0, 1, 0, 0] and p["outside_partition"] == [[0], [4]]
               and p["conditional_twist_caps"] == {"2": [1, -1]} for p in sample)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--test", action="store_true")
    args = parser.parse_args()
    if args.test:
        test()
    else:
        try:
            data = json.load(sys.stdin)
            print(json.dumps(report(data["weights"], data["linking"]), indent=2))
        except (KeyError, TypeError, ValueError, IndexError) as err:
            parser.error(str(err))
