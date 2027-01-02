"""Replay the small zero-pair equality cases in the weighted pair lemma.

Run with Python 3.10 or newer. The only symmetry used is to fix a zero pair
as vertices 0,1 and put the optional auxiliary vertex last. Counts refer to
these labelled arrays, with no division by automorphisms.
"""
from itertools import combinations, product


def compositions(total, length):
    """All ordered nonnegative tuples with the prescribed sum."""
    if length == 1:
        yield (total,)
        return
    for first in range(total + 1):
        for rest in compositions(total - first, length - 1):
            yield (first,) + rest


def binary_rank(rows):
    basis = {}
    for row in rows:
        while row:
            bit = row.bit_length() - 1
            if bit not in basis:
                basis[bit] = row
                break
            row ^= basis[bit]
    return len(basis)


def maximum_rank(n, auxiliary):
    """Return None for a forbidden array, else the largest compatible rank."""
    m = len(n)
    vertices = range(m)
    diag = [None] * m
    if auxiliary is not None and any(n[i][auxiliary] == 0
                                     for i in vertices if i != auxiliary):
        return None
    for i, j, k in combinations(vertices, 3):
        edges = [(i, j), (i, k), (j, k)]
        values = sorted(n[a][b] for a, b in edges)
        for a, b in edges:
            if n[a][b] == 0:
                x = i + j + k - a - b
                total = n[x][a] + n[x][b]
                if total < 3 or (total == 3 and x != auxiliary
                                 and values != [0, 0, 3]):
                    return None
        if values == [1, 1, 1]:
            if auxiliary in (i, j, k):
                return None
            forced, value = (i, j, k), 0
        elif values == [0, 0, 3]:
            forced = next((a, b) for a, b in edges if n[a][b] == 3)
            value = 1
        else:
            continue
        for v in forced:
            if diag[v] is not None and diag[v] != value:
                return None
            diag[v] = value
    for quad in combinations(vertices, 4):
        if all(n[i][j] == 1 for i, j in combinations(quad, 2)):
            return None
    forced_rows = []
    for i in vertices:
        if diag[i] is not None:
            row = diag[i] << i
            for j in vertices:
                if i != j:
                    row |= (n[i][j] & 1) << j
            forced_rows.append(row)
    # The lemma imposes no constraints on the remaining rows.
    return binary_rank(forced_rows) + diag.count(None)


def check(m, has_auxiliary):
    auxiliary = m - 1 if has_auxiliary else None
    # At W=f(m) for m=4,5,6, the zero pair costs exactly m.
    # The remaining m-2 vertices attain W=f(m-2).
    f = [0, 0, 2, 3, 6, 8, 12]
    assert f[m] == m + f[m - 2]
    choices = [[(0, 3), (3, 0)] if x != auxiliary else [(1, 2), (2, 1)]
               for x in range(2, m)]
    residual = list(combinations(range(2, m), 2))
    total = 2 * len(residual) - f[m - 2]
    n = [[0] * m for _ in range(m)]
    tested = kept = 0
    best = None
    for assignment in product(*choices):
        for x, (a, b) in enumerate(assignment, 2):
            n[0][x] = n[x][0] = a
            n[1][x] = n[x][1] = b
        for entries in compositions(total, len(residual)):
            for (i, j), entry in zip(residual, entries):
                n[i][j] = n[j][i] = entry
            tested += 1
            assert sum(2 - n[i][j] for i, j in combinations(range(m), 2)) == f[m]
            rank = maximum_rank(n, auxiliary)
            if rank is not None:
                kept += 1
                if rank >= m - 1:
                    raise AssertionError((m, auxiliary, rank, n))
                best = rank if best is None else max(rank, best)
    return tested, kept, best


if __name__ == "__main__":
    print("m  auxiliary  tested  admissible  max_rank")
    for size in range(4, 7):
        for aux in (False, True):
            print(size, aux, *check(size, aux))
