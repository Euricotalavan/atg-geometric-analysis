"""Check the exchange count on finite incidence data, independent of topology.

Run with Python 3.10+ and assertions enabled. A heavy component is either
selected in full or entirely omitted together with its unit neighborhood.
A candidate local set must also omit a heavy label. We allow every set
passing these tests. Any further obstructions can only raise the count.
"""

from functools import lru_cache
from itertools import combinations, combinations_with_replacement
from math import comb


def partitions(total, minimum=1):
    if total == 0:
        yield ()
    for size in range(minimum, total + 1):
        for tail in partitions(total - size, size):
            yield (size,) + tail


def incidence(sizes, units):
    """Keep units labeled, sorting equal-size components by neighborhood."""
    blocks = []
    h = 0
    for size in sorted(set(sizes)):
        count = sizes.count(size)
        blocks.append((h, size, count))
        h += size * count

    def extend(i):
        if i == len(blocks):
            yield ()
            return
        start, size, count = blocks[i]
        labels = (1 << size) - 1
        for adj in combinations_with_replacement(range(1, 1 << units), count):
            block = tuple((labels << (start + j * size), a << h)
                          for j, a in enumerate(adj))
            for tail in extend(i + 1):
                yield block + tail

    yield from extend(0)


def check(b):
    # The bit at position x records the subset with label mask x.
    masks = [[sum(1 << i for i in seq) for seq in combinations(range(b), s)]
             for s in range(b + 1)]
    supersets = [sum(1 << x for x in range(1 << b) if (x & y) == y)
                 for y in range(1 << b)]
    by_size = [sum(1 << x for x in sets) for sets in masks]

    @lru_cache(None)
    def forbidden(component, neighbors):
        # EITHER select the component OR avoid it and all of its neighbors.
        return sum(1 << x for x in range(1 << b)
                   if (x & component) != component and x & (component | neighbors))

    tests = {}
    for s in range(1, b - 3):
        tests[s] = [(comb(b - t - 1, s - t - 1),
                     [by_size[s] & supersets[r] for r in masks[t]])
                    for t in range(1, s)]
    count = extensions = near = 0
    for h in range(1, b):
        for sizes in partitions(h):
            for graph in incidence(sizes, b - h):
                count += 1
                excluded = supersets[(1 << h) - 1]
                for c, a in graph:
                    excluded |= forbidden(c, a)
                for s, families in tests.items():
                    excess = (excluded & by_size[s]).bit_count() - comb(b - 1, s - 1)
                    assert excess >= 0
                    if s >= 2 and excess < min(s, b - s):
                        assert all(c.bit_count() == 1 and a.bit_count() == 1
                                   and a == graph[0][1] for c, a in graph)
                        assert h >= s + (excess == 0)
                        near += 1
                    for threshold, families_at_t in families:
                        for family in families_at_t:
                            assert (excluded & family).bit_count() >= threshold
                        extensions += len(families_at_t)
    return count, extensions, near


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Enable assertions to run this check.")
    print("labels incidence_data nonempty_fixed_sets near_equality_cases")
    for n in range(5, 10):
        print(n, *check(n), flush=True)
