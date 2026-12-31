"""Exact tests and a small partition checker for the torus cut criterion.

A list of all minimal nonlocal sets is an antichain on labels 0,...,b-1.
The checker only filters candidate partitions. It cannot decide which
sublinks are local, or construct a torus from a surviving partition.
Python 3.10 or newer, standard library only.
"""

import argparse
from itertools import product
from math import comb
import json


def check(ok, data):
    if not ok:
        raise AssertionError(data)


def rectangular(family, mask):
    left, right = set(), set()
    crossings = 0
    for edge in family:
        a, b = edge & mask, edge & ~mask
        if a and b:
            crossings += 1
            left.add(a)
            right.add(b)
    # Each crossing has a different ordered pair of traces.
    return crossings == len(left) * len(right)


def partitions(n, family):
    # Keep the label zero on the first side to avoid double counting.
    for mask in range(1, 1 << n, 2):
        if 2 <= mask.bit_count() <= n-2 and rectangular(family, mask):
            yield mask


def parse(n, labels):
    if n < 4:
        raise ValueError("at least four labels are required")
    ans = set()
    for sub in labels:
        if (not isinstance(sub, list) or not sub
                or any(type(j) is not int or not 0 <= j < n for j in sub)
                or len(set(sub)) != len(sub)):
            raise ValueError(f"invalid set {sub}")
        mask = sum(1 << j for j in sub)
        if any(mask & x in (x, mask) for x in ans):
            raise ValueError("sets must form an antichain with no repetitions")
        ans.add(mask)
    return ans


def monotone(n):
    """All increasing truth tables, in bit mask order, by last variable."""
    if n == 0:
        return [(0,), (1,)]
    prev = monotone(n-1)
    return [a+b for a in prev for b in prev
            if all(u <= v for u, v in zip(a, b))]


def minimal(table):
    ans = set()
    for s, bit in enumerate(table):
        if not bit:
            continue
        h = s
        while h:
            if table[s ^ (h & -h)]:
                break
            h &= h-1
        else:
            ans.add(s)
    return ans


def counts(n, table):
    ans = [0]*(n+1)
    for s, bit in enumerate(table):
        ans[s.bit_count()] += bit
    return ans


def mult(a, b):
    c = [0]*(len(a)+len(b)-1)
    for i, x in enumerate(a):
        for j, y in enumerate(b):
            c[i+j] += x*y
    return c


def test():
    # A has three labels, the replacement contributes one more, B has four.
    funcs = monotone(4)
    check(len(funcs) == 168, len(funcs))
    ntests = crossed = active = projected = 0
    for new, essential in product(funcs, repeat=2):
        if new[0] or not new[-1] or not essential[-1]:
            continue
        ntests += 1
        without = new[:8]
        with_core = new[8:]
        # Evaluate the two rows directly, then search all single deletions.
        old = tuple((with_core if e else without)[i]
                    for e in essential for i in range(8))
        family = minimal(old)
        check(rectangular(family, 7), (new, essential))
        cross = {s for s in family if s & 7 and s >> 3}
        predicted = {i | (j << 3) for i in minimal(with_core)
                     for j in minimal(essential)
                     if i and j and not without[i]}
        check(cross == predicted, (family, predicted))
        crossed += bool(cross)
        delta = tuple(b-a for a, b in zip(without, with_core))
        # Compute nonlocal counts directly and by polynomial substitution.
        actual = counts(7, old)
        bases = mult(counts(3, without), [comb(4, i) for i in range(5)])
        other = mult(counts(3, delta), counts(4, essential))
        check(actual == [a+b for a, b in zip(bases, other)], (new, essential))
        check(all(a >= b for a, b in zip(actual, bases)), actual)
        reps = [1 << v for v in range(4) if essential[1 << v]]
        if not reps:
            continue
        active += 1
        bound = mult(counts(4, new), [1, 3, 3, 1])
        check(all(a >= b for a, b in zip(actual, bound)), (actual, bound))
        for r in reps:
            projected += 1
            for i in range(8):
                check(old[i | (r << 3)] == with_core[i], (new, essential, i, r))

    # Test the partition filter separately on cycles and complete graphs.
    trials = 0
    for n in range(5, 13):
        cycle = parse(n, [[i, (i+1) % n] for i in range(n)])
        check(not list(partitions(n, cycle)), n)
        complete = parse(n, [[i, j] for j in range(n) for i in range(j)])
        valid = list(partitions(n, complete))
        check(len(valid) == (1 << (n-1))-n-1, n)
        trials += 2*len(valid)
    check((ntests, crossed, active, projected, trials) ==
          (27722, 21414, 8964, 13280, 8008), "replay counts changed")
    print("Rules, with crossings, with a representative, representatives:",
          ntests, crossed, active, projected)
    print("Cycle and complete graph partitions:", trials)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--ports", type=int)
    parser.add_argument("--minimal", type=json.loads)
    opts = parser.parse_args()
    if opts.ports is None and opts.minimal is None:
        test()
    elif opts.ports is None or opts.minimal is None:
        parser.error("--ports and --minimal are used together")
    else:
        edges = parse(opts.ports, opts.minimal)
        print(json.dumps([[i for i in range(opts.ports) if (mask >> i) & 1]
                          for mask in partitions(opts.ports, edges)]))
