"""Test the fourth LMO term in branch-replacements-casson-and-the-fourth-lmo-term.md.

Python 3.10+, standard library. Input is JSON with sites, forms, linking.
The local forms are square symmetric matrices. The full symmetric linking
matrix uses the concatenated bases. Its diagonal blocks are ignored.
Use strings such as "1/2" for nonintegral rationals. Omit rank-zero banks.
"""

import argparse
from fractions import Fraction
from itertools import combinations, combinations_with_replacement, permutations, product
import json
from math import prod
from pathlib import Path
from random import Random


def transpose(a):
    return [list(row) for row in zip(*a, strict=True)]


def multiply(a, b):
    cols = transpose(b)
    return [[sum(x*y for x, y in zip(row, col, strict=True)) for col in cols]
            for row in a]


def trace(a):
    return sum(row[i] for i, row in enumerate(a))


def cycles(labels):
    """Hamiltonian cycles without starting point or direction, length >= 2."""
    if len(labels) == 2:
        yield tuple(labels)
        return
    for tail in permutations(labels[1:]):
        if tail[0] < tail[-1]:
            yield (labels[0],) + tail


class System:
    def __init__(self, forms, linking):
        self.b = forms
        self.l = linking
        self.sizes = [len(m) for m in forms]
        if not forms or min(self.sizes) == 0:
            raise ValueError("Supply a nonempty list of positive-rank forms.")
        if len(linking) != sum(self.sizes):
            raise ValueError("Linking matrix has the wrong size.")
        for m in forms + [linking]:
            if any(len(row) != len(m) for row in m) or m != transpose(m):
                raise ValueError("A matrix is not symmetric and square.")
        self.idx = [range(sum(self.sizes[:i]), sum(self.sizes[:i+1]))
                    for i in range(len(forms))]
        self.edges = {}
        for i, j in permutations(range(len(forms)), 2):
            block = [[linking[a][b] for b in self.idx[j]] for a in self.idx[i]]
            self.edges[i, j] = multiply(forms[i], block)

    def weight(self, cycle):
        m = self.edges[cycle[0], cycle[1]]
        for i, j in zip(cycle[1:], cycle[2:] + cycle[:1], strict=True):
            m = multiply(m, self.edges[i, j])
        return trace(m)

    def sum_cycles(self, labels):
        return sum(self.weight(c) for c in cycles(labels))


def exact_matrix(m):
    if not all(type(v) in (int, str) for row in m for v in row):
        raise ValueError("Use integers and strings for exact matrix entries.")
    return [[Fraction(v) for v in row] for row in m]


def physical_violations(system):
    """Equation (6) of alexander-forms-of-clasp-branches.md, with full genera."""
    singles = [j for j, m in enumerate(system.b) if len(m) == 1 and m[0][0]]
    for i, block in enumerate(system.idx):
        for j, k in combinations_with_replacement(singles, 2):
            if i in (j, k):
                continue
            left = [[system.l[system.idx[j][0]][a] for a in block]]
            value = multiply(left, system.edges[i, k])[0][0]
            if value:
                yield ((j, i, k), value)


def analyze(data, physical=False):
    system = System([exact_matrix(m) for m in data["forms"]],
                    exact_matrix(data["linking"]))
    labels = range(len(system.b))
    sites = data["sites"]
    if len(sites) != len(labels) or not all(type(i) in (int, str) for i in sites):
        raise ValueError("Each bank needs one integer or string site label.")
    violations = 0
    if physical:
        for triple, value in physical_violations(system):
            violations += 1
            print('Failed rank-one probe identity', triple, value)
    total = Fraction(0)
    for n in (2, 3, 4):
        for group in combinations(labels, n):
            value = system.sum_cycles(group)
            if not value:
                continue
            if len({sites[i] for i in group}) <= 3:
                violations += 1
                print("Failed necessary identity", group, value)
            else:
                total += value
                print("Four distinct sites", group, value)
    if violations:
        raise SystemExit("The supplied matrices fail the partial-completion tests.")
    print("Fourth-degree cycle sum", total)


def pairings(legs):
    if not legs:
        yield ()
        return
    for i in range(1, len(legs)):
        for rest in pairings(legs[1:i] + legs[i+1:]):
            yield ((legs[0], legs[i]),) + rest


def connected(pairs, n):
    seen = {0}
    for _ in range(n):
        for p, q in pairs:
            i, j = p//2, q//2
            if i in seen or j in seen:
                seen.update((i, j))
    return len(seen) == n


def direct(system):
    """Index summation over all connected gluings of two legs per bank."""
    n = len(system.b)
    matches = [p for p in pairings(tuple(range(2*n))) if connected(p, n)]
    total = 0
    for coords in product(*(range(s) for s in system.sizes for _ in range(2))):
        value = prod(b[coords[2*i]][coords[2*i+1]] for i, b in enumerate(system.b))
        if not value:
            continue
        ids = [system.idx[k//2][v] for k, v in enumerate(coords)]
        total += value*sum(prod(system.l[ids[a]][ids[b]] for a, b in p)
                           for p in matches)
    return len(matches), total


def sample():
    # Only the 0-1-2-3-0 cycle can contribute. The two indefinite forms
    # pair isotropic coordinate lines. These are not asserted to be realizable.
    h = [[0, 1], [1, 0]]
    forms = [h, [[1]], h, [[1]]]
    linking = [[0]*6 for _ in range(6)]
    for i, j in [(0, 2), (2, 3), (4, 5), (5, 1)]:
        linking[i][j] = linking[j][i] = 1
    return {"sites": list(range(4)), "forms": forms, "linking": linking}


def basis_change(system):
    """Simultaneous independent unimodular shears and sign changes."""
    d = len(system.l)
    c = [[int(i == j) for j in range(d)] for i in range(d)]
    new = []
    for b, block in zip(system.b, system.idx, strict=True):
        if len(b) == 1:
            c[block[0]][block[0]] = -1
            new.append(b)
        else:
            assert len(b) == 2
            c[block[0]][block[1]] = 2
            inv = [[1, -2], [0, 1]]
            new.append(multiply(multiply(inv, b), transpose(inv)))
    return System(new, multiply(multiply(transpose(c), system.l), c))


def symmetric(rng, d):
    m = [[rng.randrange(-3, 4) for _ in range(d)] for _ in range(d)]
    return [[m[min(i, j)][max(i, j)] for i in range(d)] for j in range(d)]


def tests():
    rng = Random(8066)
    for n, count in ((2, 2), (3, 8), (4, 48)):
        for _ in range(100):
            forms = [symmetric(rng, rng.choice((1, 2))) for _ in range(n)]
            system = System(forms, symmetric(rng, sum(map(len, forms))))
            labels = tuple(range(n))
            value = system.sum_cycles(labels)
            assert basis_change(system).sum_cycles(labels) == value
            assert direct(system) == (count, (2 if n == 2 else 2**n)*value)
            for c in cycles(labels):
                assert system.weight(c) == system.weight(c[::-1])
        print(n, "banks,", count, "connected pairings, 100 systems verified")
    data = sample()
    system = System(data["forms"], data["linking"])
    assert all(system.sum_cycles(t) == 0 for n in (2, 3)
               for t in combinations(range(4), n))
    assert system.sum_cycles(tuple(range(4))) == 1 and direct(system) == (48, 16)
    assert list(physical_violations(system)) == [((1, 0, 3), 1), ((1, 2, 3), 1)]
    # Give every bank two handles. Each link uses different isotropic
    # coordinates at its ends. Only the full four-cycle contributes.
    a = [[0]*8 for _ in range(8)]
    for i in range(4):
        j, k = 2*i+1, (2*i+2) % 8
        a[j][k] = a[k][j] = 1
    high = System([[[0, 1], [1, 0]]]*4, a)
    assert not list(physical_violations(high))
    assert all(high.sum_cycles(t) == 0 for n in (2, 3)
               for t in combinations(range(4), n))
    assert high.sum_cycles(tuple(range(4))) == 1
    analyze(data)


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("Run with assertions enabled.")
    parser = argparse.ArgumentParser(description=__doc__)
    action = parser.add_mutually_exclusive_group()
    action.add_argument("--input", type=Path)
    action.add_argument("--example", action="store_true")
    parser.add_argument("--physical", action="store_true",
                        help="Also test (6) when the matrix sizes are the full physical genera.")
    opts = parser.parse_args()
    if opts.physical and not opts.input:
        parser.error("--physical requires --input")
    if opts.input:
        analyze(json.loads(opts.input.read_text(encoding="utf-8")), opts.physical)
    elif opts.example:
        print(json.dumps(sample(), indent=2))
    else:
        tests()
