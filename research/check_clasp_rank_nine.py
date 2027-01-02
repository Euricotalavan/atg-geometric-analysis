"""Finite checks for opposite multiple clasps and the leaf-pair sum.

All tests are on signed graphs. They neither construct a planar book
nor certify disks or the topological longitude transfer.
"""

from fractions import Fraction
from itertools import combinations, product

from check_planar_clasp_pivots import check, determinant, initial


def zero_pair_tests():
    """0 and 1 are pivots. Their outside neighbors are joined by a path."""
    total = coincident = 0
    for length in range(7):
        for k in range(1, 5):
            for signs in product((-1, 1), repeat=length+2):
                e = [(0, 1, s) for s in [-1, 1]*k]
                e.extend([(0, 2, signs[0]), (1, 2+length, signs[-1])])
                e.extend((2+i, 3+i, signs[i+1]) for i in range(length))
                state = initial({"n": 3+length, "edges": e})
                out = state.pivot([0])
                check(out.M.keys()-out.good == {1}, "unexpected set of lost disks")
                check(all(out.M[1][i] == state.M[1][i] for i in out.M),
                      "zero algebraic entry changed the other row")
                check(out.M[1][2+length] == signs[-1], "lost outside linking")
                if length:
                    check(out.M[1][2] == 0, "other label needs zero linking")
                total += 1
                coincident += length == 0
    return total, coincident


def cofactor(n, edges):
    """Signed tree sum, with the last vertex grounded."""
    a = [[0]*n for _ in range(n)]
    for u, v, sign in edges:
        a[u][u] += sign
        a[v][v] += sign
        a[u][v] -= sign
        a[v][u] -= sign
    return determinant([row[:-1] for row in a[:-1]])


def leaf_pairs():
    """Compare an expanded integer cofactor with the positive sum formula.

    The core has at most four vertices. Each of two artificial edges is
    distinguished from every core edge, including at repeated endpoints.
    """
    total = tight = 0
    for n in range(1, 5):
        possible = list(combinations(range(n), 2))
        for mask in range(1 << len(possible)):
            core = [(u, v, 1) for i, (u, v) in enumerate(possible) if mask >> i & 1]
            base = cofactor(n, core)
            if not base:
                continue
            for a, b, c, d in product(range(n), repeat=4):
                parents = [(a, b), (c, d)]
                # Count small trees using exactly a specified subset of
                # the two new edges by direct connectivity of n-1 edges.
                counts = []
                for subset in range(4):
                    required = [p for i, p in enumerate(parents) if subset >> i & 1]
                    slots = n-1-len(required)
                    count = 0
                    if slots >= 0:
                        for choice in combinations(core, slots):
                            pairs = required+[(u, v) for u, v, _ in choice]
                            seen = {0}
                            for _ in range(n-1):
                                for u, v in pairs:
                                    if u in seen or v in seen:
                                        seen.update((u, v))
                            count += len(seen) == n
                    counts.append(count)
                check(counts[0] == base, "bad core count")
                for t, s in product((-1, 1), repeat=2):
                    actual = list(core)
                    for j, ((u, v), sign) in enumerate(zip(parents, (t, s))):
                        x, y = n+2*j, n+2*j+1
                        actual.extend([(u, x, 1), (x, y, sign), (x, y, sign), (y, v, 1)])
                    tau = cofactor(n+4, actual)
                    p, q = 1+4*t, 1+4*s
                    r, w = Fraction(2*t, p), Fraction(2*s, q)
                    predicted = p*q*(base + r*counts[1]+w*counts[2]+r*w*counts[3])
                    check(tau == predicted and abs(tau) >= 9*base, "wrong leaf pair sum")
                    tight += abs(tau) == 9*base
                    total += 1
    return total, tight


def positive_parts(n, smallest=1):
    """Every ordered-by-size list of positive component ranks of total n."""
    if n == 0:
        yield ()
        return
    for i in range(smallest, n+1):
        for tail in positive_parts(n-i, i):
            yield (i,)+tail


def cost(parts):
    return sum((j-1)//2 for j in parts)


def omission_tests():
    partitions = [list(positive_parts(t)) for t in range(30)]
    counts = [0, 0]
    for k in range(2, 15):
        r = 2*k+1
        for left in range(r-1):
            for parts in partitions[left]:
                if left <= r-3 or len(parts) >= 2:
                    check(1+cost(parts) <= k-1, "overspent a vertex deletion")
                    counts[0] += 1
        for a in range(1, k):
            odd = r-2*a
            for left in range(odd+1):
                for parts in partitions[left]:
                    if left < odd or len(parts) >= 2:
                        check(1+cost((2*a,)+parts) <= k-1, "overspent a bridge cut")
                        counts[1] += 1
    return tuple(counts)


if __name__ == "__main__":
    print("Zero-linking tests, including coincident neighbors:", zero_pair_tests())
    print("Leaf pairs, including equality:", leaf_pairs())
    print("Deletion and bridge budgets:", omission_tests())
