"""Replay the weight reduction and the two graph bounds.

Only numerical and graph assertions are tested. No realization by a
planar filling or embedded disks is inferred. Use Python 3.10 or newer.
"""

from collections import Counter
from itertools import combinations, combinations_with_replacement
from math import gcd


def check(ok, data):
    if not ok:
        raise AssertionError(data)


def arithmetic():
    descents = caps = gaps = 0
    for u in range(1, 41):
        for L in range(-64, 65):
            if gcd(u, L) != 1:
                continue
            # Find the optimum by checking a whole interval, without
            # using the nearest-residue formula from the proof.
            b = min(range(-66, 67), key=lambda i: abs(L+i*u))
            a = abs(L+b*u)
            check(2*a <= u and (a == 0) == (u == 1), (u, L, b))
            for sign in (-1, 1):
                # Restore the peripheral coordinates using the two rows.
                for x, y in ((1, 0), (0, 1), (-2, 5)):
                    left = sign*y
                    right = sign*x - b*y
                    check((b*left + sign*right, sign*left) == (x, y),
                          (u, L, sign, x, y))
            for v in range(1, 41):
                tail = [1, u, v, 7, 7, 17]
                for z in (0, 1, v, 3*v+1, 10000):
                    before = sorted(tail + [u, v])
                    after = sorted(tail + [r for r in (a, z) if r])
                    descends = (len(after), after) < (len(before), before)
                    if u <= v or a < v:
                        check(descends, (u, L, b, v, z))
                    if descends:
                        descents += 1
                        caps += len(after) < len(before)
                    else:
                        check(2*v <= u, (u, L, b, v, z))
                        gaps += 1
    return descents, caps, gaps


def components(rows, keep):
    # A bitmask in each row records the neighbors present.
    while keep:
        todo = keep & -keep
        seen = 0
        while todo:
            bit = todo & -todo
            seen |= bit
            todo = (todo | (rows[bit.bit_length()-1] & keep)) & ~seen
        keep &= ~seen
        yield seen


def connected(rows):
    return next(components(rows, (1 << len(rows))-1)) == (1 << len(rows))-1


def small_ranks(single, double, omit, limit):
    keep = ((1 << len(single))-1) ^ omit
    for part in components([s | d for s, d in zip(single, double)], keep):
        vals = ((s & part).bit_count() + 2*(d & part).bit_count()
                for i, (s, d) in enumerate(zip(single, double)) if part >> i & 1)
        rank = sum(vals)//2 - part.bit_count() + 1
        if rank > limit:
            return False
    return True


def allowed(single, double):
    # A pair is forbidden only if both ends see no repeated edges
    # and their individual physical neighbor sets are disjoint.
    simple = [i for i, d in enumerate(double) if not d]
    return all(not (single[i] >> j & 1) or single[i] & single[j]
               for i, j in combinations(simple, 2))


def subcubic_rows(n):
    # Construct all labeled rows with degrees 2, 3 and multiplicities
    # 0, 1, 2. Triple edges cannot occur in a connected example for n>2.
    degree, single, double = [0]*n, [0]*n, [0]*n

    def recur(i):
        if i == n:
            yield tuple(single), tuple(double)
            return
        for t in (2, 3):
            c = t - degree[i]
            if c < 0:
                continue
            for nbr in combinations_with_replacement(range(i+1, n), c):
                if c == 3 and nbr[0] == nbr[-1]:
                    continue
                if any(degree[j]+nbr.count(j) > 3 for j in nbr):
                    continue
                changes = []
                for j in set(nbr):
                    mult = nbr.count(j)
                    row = single if mult == 1 else double
                    degree[j] += mult
                    row[i] |= 1 << j
                    row[j] |= 1 << i
                    changes.append((row, j, mult))
                yield from recur(i+1)
                for row, j, mult in changes:
                    degree[j] -= mult
                    row[i] ^= 1 << j
                    row[j] ^= 1 << i

    yield from recur(0)


def subcubic():
    results = Counter()
    for n in range(3, 8):
        for s, d in subcubic_rows(n):
            if not connected(s):
                continue
            results["odd connected"] += 1
            if not allowed(s, d):
                continue
            results["remaining"] += 1
            kind = n, sum(r.bit_count() for r in d)//2
            results[kind] += 1
            check(n <= 6, (s, d))
            check(any(small_ranks(s, d, (1 << i)+(1 << j), 0)
                      for i, j in combinations(range(n), 2)), (s, d))
    return dict(results)


def simple():
    results = Counter()
    for n in range(3, 8):
        d = (0,)*n
        edges = list(combinations(range(n), 2))
        # Enumerate simple labeled graphs in binary reflected Gray order.
        rows = [0]*n
        for k in range(1, 1 << len(edges)):
            i, j = edges[(k & -k).bit_length()-1]
            rows[i] ^= 1 << j
            rows[j] ^= 1 << i
            if any(x.bit_count() < 2 for x in rows) or not connected(rows):
                continue
            results["connected"] += 1
            if not allowed(rows, d):
                continue
            results["remaining"] += 1
            high = sum(1 << i for i, x in enumerate(rows) if x.bit_count() >= 4)
            if not high:
                check(n <= 4, rows)
                continue
            check(all((x & ~high).bit_count() <= 2
                      for i, x in enumerate(rows) if not (high >> i & 1)), rows)
            check(small_ranks(rows, d, high, 1), rows)
            if high.bit_count() <= 3:
                results["one to three high"] += 1
    return dict(results)


if __name__ == "__main__":
    w = arithmetic()
    check(w == (597804, 146280, 30396), w)
    print("Weights", w, flush=True)
    c = subcubic()
    check(c == {"odd connected": 88828, "remaining": 251,
                (3, 0): 1, (3, 1): 3, (4, 0): 7, (5, 1): 60, (6, 1): 180}, c)
    print("Subcubic", c, flush=True)
    s = simple()
    check(s == {"connected": 1064765, "remaining": 375719,
                "one to three high": 133993}, s)
    print("Simple", s, flush=True)
