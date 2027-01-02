"""Exact branch compression tests. Python 3.10+, standard library.

The input has one 'sites' entry and one signed 'branches' entry per bank.
The 'linking' matrix uses the concatenated fundamental cycles, oriented
along the non-tree edges in input order. See --example and the proof
in compressing-branch-interfaces-with-cyclic-cover-torsion.md.
"""

import argparse
from dataclasses import dataclass
from fractions import Fraction as Q
from itertools import combinations, permutations
import json
from pathlib import Path
from random import Random

from check_branch_alexander import analyze, leibniz, sample


def add(p, key, value):
    if value:
        p[key] = p.get(key, 0) + value
        if not p[key]:
            del p[key]


def dot(a, b):
    return sum(x*y for x, y in zip(a, b, strict=True))


def apply(rows, v):
    return tuple(dot(x, v) for x in rows)


def span(rows, n):
    """A reduced row basis with the list of pivot columns."""
    a = [[Q(x) for x in row] for row in rows]
    piv = []
    for k in range(n):
        r = len(piv)
        i = next((j for j in range(r, len(a)) if a[j][k]), None)
        if i is None:
            continue
        a[r], a[i] = a[i], a[r]
        a[r] = [v/a[r][k] for v in a[r]]
        for j in range(len(a)):
            if j != r and (x := a[j][k]):
                a[j] = [v-x*y for v, y in zip(a[j], a[r], strict=True)]
        piv.append(k)
    return a[:len(piv)], piv


def axes(n, ids):
    return [[int(j == i) for j in range(n)] for i in ids]


def determinant(item, data):
    """Subset determinant over the group algebra of the fundamental cycles."""
    m, c = item["weights"], item["diagonal"]
    n, g = len(m), len(data["chords"])
    zero = (0,)*g
    basis = dict(zip(data["chords"], axes(g, range(g)), strict=True))
    a = [[{} for _ in m] for _ in m]
    for j, v in enumerate(c):
        add(a[j][j], zero, v)
    for k, (i, j, s) in enumerate(item["edges"]):
        h = tuple(basis.get(k, zero))
        add(a[i][j], h, -m[i]*s)
        add(a[j][i], tuple(-x for x in h), -m[j]*s)
    partial = {0: {zero: data["det"]}}
    for i in range(n):
        new = {}
        for mask, p in partial.items():
            for j in range(n):
                if not a[i][j] or mask & (1 << j):
                    continue
                sign = (-1)**((mask >> (j+1)).bit_count())
                out = new.setdefault(mask | (1 << j), {})
                for u, v in p.items():
                    for w, y in a[i][j].items():
                        add(out, tuple(b+d for b, d in zip(u, w, strict=True)), v*y*sign)
        partial = new
    p = partial[(1 << n)-1]
    assert sum(p.values()) == 1
    assert p == {tuple(-x for x in u): v for u, v in p.items()}
    return p


def moment(p, g):
    return [[Q(sum(w*x[i]*x[j] for x, w in p.items()), 2)
             for j in range(g)] for i in range(g)]


@dataclass
class Bank:
    form: list
    poly: dict | None

    def __len__(self):
        return len(self.form)

    def support(self):
        return self.form if self.poly is None else self.poly.keys()

    def project(self, rows):
        temp = [apply(self.form, y) for y in rows]
        form = [[dot(x, t) for t in temp] for x in rows]
        if self.poly is None:
            return Bank(form, None)
        p = {}
        for x, w in self.poly.items():
            add(p, apply(rows, x), w)
        assert sum(p.values()) == 1 and moment(p, len(rows)) == form
        return Bank(form, p)


def branch(item, quadratic):
    data = analyze(item)
    p = None if quadratic else determinant(item, data)
    form = data["form"]
    if p is not None:
        assert moment(p, len(form)) == form
    return Bank(form, p)


def unpack(data, quadratic):
    sites = data["sites"]
    banks = [branch(b, quadratic) for b in data["branches"]]
    if (not banks or len(banks) != len(sites) or
            any(type(s) not in (str, int) for s in sites)):
        raise ValueError("Give a site (integer or string) for each branch.")
    a = data["linking"]
    d = sum(map(len, banks))
    if len(a) != d or any(len(r) != d for r in a):
        raise ValueError("Wrong linking matrix dimensions.")
    if any(type(x) is not int or a[j][i] != x
           for i, r in enumerate(a) for j, x in enumerate(r)):
        raise ValueError("Expected a symmetric integer matrix.")
    ranges, k = [], 0
    for bank in banks:
        ranges.append(range(k, k+len(bank)))
        k += len(bank)
    links = {(i, j): [[a[u][v] for v in ranges[j]] for u in ranges[i]]
             for i, j in permutations(range(len(banks)), 2)}
    return banks, links


def moves(banks, links):
    for i, b in banks.items():
        if not b:
            continue
        opts = (("restrict", b.support()),
                ("quotient", (row for j in banks if j != i for row in links[j, i])))
        for kind, rows in opts:
            basis, piv = span(rows, len(b))
            if len(piv) < len(b):
                coords = axes(len(b), piv)
                if kind == "restrict":
                    yield i, kind, coords, basis
                else:
                    yield i, kind, basis, coords


def reduce_banks(system, ids, *, rng=None, verbose=False):
    """rows projects vectors. The rows of section lift new basis vectors."""
    original, blocks = system
    banks = {i: original[i] for i in ids}
    links = dict(blocks)
    while True:
        options = moves(banks, links)
        if rng:
            candidates = list(options)
            move = rng.choice(candidates) if candidates else None
        else:
            move = next(options, None)
        if move is None:
            return [len(banks[i]) for i in ids]
        i, kind, rows, section = move
        if verbose:
            print(kind, i, len(banks[i]), "->", len(rows))
        banks[i] = banks[i].project(rows)
        for j in banks:
            if i != j:
                links[i, j] = [list(apply(links[j, i], x)) for x in section]
                links[j, i] = [[r[k] for r in links[i, j]] for k in range(len(banks[j]))]


def check(data, quadratic=False, verbose=False):
    system = unpack(data, quadratic)
    sites = data["sites"]
    groups = list(dict.fromkeys(sites))
    bad = []
    for group in combinations(groups, min(3, len(groups))):
        ids = [i for i, site in enumerate(sites) if site in group]
        dims = reduce_banks(system, ids, verbose=verbose)
        if any(dims):
            bad.append((group, ids, dims))
    if bad:
        for group, ids, dims in bad:
            print("Failed necessary test for sites", group, "branches", ids, "dimensions", dims)
        raise SystemExit("The supplied data fail the three-site tests.")
    dims = reduce_banks(system, range(len(sites)), verbose=verbose)
    print("Three-site tests passed. Full residual dimensions", dims)
    return dims


def example(kind):
    b = sample()
    if kind == "higher":
        b = {"weights": [1]*4, "diagonal": [4, 1, 4, 1],
             "edges": [[0, 1, 1], [0, 1, 1], [0, 2, 1], [2, 3, 1], [2, 3, 1]]}
    a = [[0]*8 for _ in range(8)]
    for i in range(4):
        u, v = 2*i+1, (2*i+2) % 8
        a[u][v] = a[v][u] = 1
    return {"branches": [b]*4, "sites": list(range(4)), "linking": a}


def bound_data(ring):
    """The total dimensions six (path) and seven (four-cycle) in §6."""
    one = {"weights": [1, 1], "diagonal": [1, 1],
           "edges": [[0, 1, 1], [0, 1, -1]]}
    banks = [one, sample(), sample(), sample() if ring else one]
    d = 7 if ring else 6
    a = [[0]*d for _ in range(d)]
    for u in ([0, 2, 4, 6] if ring else [0, 2, 4]):
        v = (u+1) % d
        a[u][v] = a[v][u] = 1
    return {"branches": banks, "sites": list(range(4)), "linking": a}


def tests():
    rng = Random(963)
    from check_branch_contractions import System

    for ring, expected in [(False, [1, 2, 2, 1]), (True, [1, 2, 2, 2])]:
        bounds = bound_data(ring)
        for use_tensor in (True, False):
            assert check(bounds, use_tensor) == expected
        forms = [analyze(b)["form"] for b in bounds["branches"]]
        walk = (0, 1, 2, 3) if ring else (0, 1, 2, 3, 2, 1)
        assert System(forms, bounds["linking"]).weight(walk) == 1

    for name in ("quadratic", "higher"):
        data = example(name)
        assert check(data) == [2]*4
        assert check(data, True) == ([0]*4 if name == "higher" else [2]*4)
        b = data["branches"][0]
        p = branch(b, False).poly
        for u in range(-4, 5):
            for v in range(-4, 5):
                info = analyze(b)
                h = [0]*len(b["edges"])
                for j, x in zip(info["chords"], (u, v), strict=True):
                    h[j] = x
                values = leibniz(b["weights"], b["diagonal"], b["edges"], h)
                spec = {}
                for coord, value in p.items():
                    add(spec, dot(coord, (u, v)), info["det"]*value)
                assert spec == values

    # Trace-zero pair with a nonzero trace on a walk using both banks twice.
    a = [[0, 0, 1, 0], [0, 0, 0, 1], [1, 0, 0, 0], [0, 1, 0, 0]]
    b = {"weights": [1]*3, "diagonal": [1, 1, 1],
         "edges": [[0, 1, 1], [0, 1, -1], [0, 2, 1], [0, 2, -1]]}
    assert analyze(b)["form"] == [[1, 0], [0, 1]]
    system = unpack({"sites": [0, 1], "branches": [sample(), b], "linking": a}, False)
    assert reduce_banks(system, [0, 1]) == [2, 2]
    pair = System([bank.form for bank in system[0]], a)
    assert pair.weight((0, 1)) == 0 and pair.weight((0, 1, 0, 1)) == 2

    # Test many allowed orders. Polynomial data can be abstract, and the
    # random projections need not have integral entries.
    for _ in range(120):
        banks = []
        for i in range(4):
            g = rng.randrange(1, 4)
            p = {(0,)*g: 1}
            for _ in range(rng.randrange(g+2)):
                x = tuple(rng.randrange(-2, 3) for _ in range(g))
                w = rng.choice((-1, 1))
                add(p, x, w)
                add(p, tuple(-k for k in x), w)
                add(p, (0,)*g, -2*w)
            banks.append(Bank(moment(p, g), p))
        ids = range(len(banks))
        links = {}
        for i, j in combinations(ids, 2):
            u = [rng.randrange(-1, 2) for _ in banks[i].form]
            v = [rng.randrange(-1, 2) for _ in banks[j].form]
            links[i, j] = [[x*y for y in v] for x in u]
            links[j, i] = [[x*y for x in u] for y in v]
        full = reduce_banks((banks, links), ids)
        fast = [Bank(b.form, None) for b in banks]
        weak = reduce_banks((fast, links), ids)
        assert all(x >= y for x, y in zip(full, weak, strict=True))
        for _ in range(4):
            assert reduce_banks((banks, links), ids, rng=rng) == full
            assert reduce_banks((fast, links), ids, rng=rng) == weak
    print("162 specializations and 120 systems with randomized move orders verified.")


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("Run with assertions enabled.")
    parser = argparse.ArgumentParser(description=__doc__)
    action = parser.add_mutually_exclusive_group()
    action.add_argument("--input", type=Path)
    action.add_argument("--example", choices=("quadratic", "higher"))
    parser.add_argument("--quadratic", action="store_true",
                        help="Use only the moment matrices to save determinant expansion.")
    parser.add_argument("--trace", action="store_true", help="Print all reduction steps.")
    opts = parser.parse_args()
    if opts.input:
        check(json.loads(opts.input.read_text(encoding="utf-8")), opts.quadratic, opts.trace)
    elif opts.example:
        print(json.dumps(example(opts.example), indent=2))
    else:
        tests()
