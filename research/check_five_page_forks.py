"""Exhaust the ordered five-fork tables in the original-page note.

Standard library alone suffices. A fork is labelled by the two sections
that take its short branch. Positions in the tuple encode time order.
"""

from collections import Counter
from itertools import combinations, product


def reduce_table(table):
    """Return (cycle length, P, Q) or None for a disconnected graph."""
    adj = [set() for _ in range(5)]
    for j, pair in enumerate(table):
        for i in pair:
            adj[i].add(j)
    seen = {0}
    for _ in range(4):
        seen.update(w for v in tuple(seen) for j in adj[v] for w in table[j])
    if len(seen) != 5:
        return None

    # A processed branch generator is t**powers[j].
    powers = {}
    while True:
        rem = [edges - powers.keys() for edges in adj]
        leaf = next((v for v in range(5) if len(rem[v]) == 1), None)
        if leaf is None:
            break
        j, = rem[leaf]
        powers[j] = 1 - sum(powers[q] for q in adj[leaf] - {j})

    length = 5 - len(powers)
    assert all(len(row) in (0, 2) for row in rem)
    assert length in (2, 3, 4, 5)
    v = next(i for i in range(5) if rem[i])
    start = (v, min(rem[v]))
    v, incoming = start
    p = q = 0
    for _ in range(length):
        outgoing, = rem[v] - {incoming}
        lo, hi = sorted((incoming, outgoing))
        total = sum(powers[j] for j in adj[v] - rem[v])
        inside = sum(powers[j] for j in adj[v] if lo < j < hi)
        a, b = -inside, 1 - total + inside
        if incoming > outgoing:
            a, b = b, a
        # The next generator is t**a times the inverse of the last
        # expression times t**b. Inversion swaps the two outside powers.
        p, q = a - q, b - p
        incoming = outgoing
        v, = set(table[incoming]) - {v}
    assert (v, incoming) == start
    return length, p, q


def enumerate_tables():
    counts = Counter()
    pairs = list(combinations(range(5), 2))
    for table in product(pairs, repeat=5):
        item = reduce_table(table)
        if item is None:
            counts["disconnected"] += 1
            continue
        length, p, q = item
        if length % 2:
            assert abs(q - p) in (1, 3)
            counts[length, abs(q - p)] += 1
        else:
            if abs(p + q) != 1:
                counts[length, "torsion"] += 1
            elif p * q == 0:
                counts[length, "cyclic"] += 1
            else:
                counts[length, "nonreciprocal"] += 1
    assert sum(counts.values()) == 100000
    return counts


if __name__ == "__main__":
    result = enumerate_tables()
    assert result == Counter({
        "disconnected": 43360,
        (2, "cyclic"): 28200,
        (2, "torsion"): 1200,
        (2, "nonreciprocal"): 600,
        (3, 1): 16800,
        (3, 3): 1200,
        (4, "cyclic"): 6600,
        (4, "nonreciprocal"): 600,
        (5, 1): 1320,
        (5, 3): 120,
    })
    for outcome, size in result.items():
        print(outcome, size)
