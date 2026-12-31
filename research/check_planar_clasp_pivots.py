"""Replay local page surgeries on signed physical clasp graphs.

The graph must come from an actual planar binding with the stated disks.
No existence of such a binding is inferred from a graph calculation.
Input is JSON with n labelled vertices 0,...,n-1 and signed edges [i,j,s].
The printed moves retain all justified disks and record the actual clasp
multiplicity, even for a pair of opposite signs. 'holes' applies the three-omission test to the retained disks.
"""

import argparse
from collections import Counter
from dataclasses import dataclass
from itertools import combinations, product
import json


def check(value, message):
    if not value:
        raise ValueError(message)


def edge(i, j):
    return min(i, j), max(i, j)


def determinant(matrix):
    """Fraction-free row elimination with pivoting."""
    rows = [list(r) for r in matrix]
    n = len(rows)
    if not n:
        return 1
    scale = sign = 1
    for k in range(n-1):
        p = next((j for j in range(k, n) if rows[j][k]), None)
        if p is None:
            return 0
        if p != k:
            rows[k], rows[p] = rows[p], rows[k]
            sign *= -1
        u = rows[k][k]
        for i in range(k+1, n):
            for j in range(k+1, n):
                v = u*rows[i][j] - rows[i][k]*rows[k][j]
                check(v % scale == 0, "nonintegral elimination")
                rows[i][j] = v // scale
        scale = u
    return sign*rows[-1][-1]


@dataclass
class State:
    # M includes EVERY surviving component. Only good has retained disks.
    M: dict
    good: set
    count: Counter

    def verify(self):
        vertices = sorted(self.M)
        check(self.good <= self.M.keys(), "missing disk vertex")
        for i in vertices:
            check(sum(self.M[i].values()) == 0, "wrong page coefficients")
            for j in vertices:
                check(self.M[i][j] == self.M[j][i], "asymmetric matrix")
        for i, j in combinations(sorted(self.good), 2):
            n, s = self.count[i, j], self.M[i][j]
            check(n >= abs(s) and (n-s) % 2 == 0, "bad signed multiplicity")
        minor = [[self.M[i][j] for j in vertices[:-1]] for i in vertices[:-1]]
        check(abs(determinant(minor)) == 1, "not a unit principal cofactor")

    def description(self):
        return {"vertices": sorted(self.M), "disks": sorted(self.good),
                "matrix": [[self.M[i][j] for j in sorted(self.M)] for i in sorted(self.M)],
                "physical": [[i, j, (n+self.M[i][j])//2, (n-self.M[i][j])//2]
                             for (i, j), n in sorted(self.count.items()) if n]}

    def small_banks(self, omitted, max_rank=2):
        if not (self.M.keys() - set(omitted)) <= self.good:
            return False
        parent = {i: i for i in self.good-set(omitted)}

        cycles = {i: 0 for i in parent}

        def find(x):
            while parent[x] != x:
                x = parent[x]
            return x

        for (i, j), n in self.count.items():
            if n and i in parent and j in parent:
                x, y = find(i), find(j)
                if x == y:
                    cycles[y] += n
                else:
                    parent[x] = y
                    cycles[y] += cycles[x]+n-1
                if cycles[y] > max_rank:
                    return False
        return True

    def terminal(self):
        lost = self.M.keys() - self.good
        for size in range(max(0, 1-len(lost)), 4-len(lost)):
            for extra in combinations(sorted(self.good), size):
                holes = sorted(lost | set(extra))
                if self.small_banks(holes):
                    return holes
        return None

    def schur(self, pivots):
        M = self.M
        if len(pivots) == 1:
            v, = pivots
            check(abs(M[v][v]) == 1, "not a unit")
            inverse = [[M[v][v]]]
        else:
            u, v = pivots
            a, b, e = M[u][u], M[v][v], M[u][v]
            d = a*b-e*e
            check(self.count[edge(u, v)] == 1 and abs(d) == 1, "not a legal pair")
            inverse = [[d*b, -d*e], [-d*e, d*a]]
        rest = sorted(M.keys()-set(pivots))
        return {i: {j: M[i][j] - sum(M[i][x]*inverse[r][s]*M[y][j]
                                    for r, x in enumerate(pivots)
                                    for s, y in enumerate(pivots)) for j in rest}
                for i in rest}

    def pivot(self, pivots, restore=False):
        """Compute M' algebraically and replay the strip twists separately.

        For a pair put the zero first or, when the product is two, the unit
        second. The special restore rule keeps all disks missed by the first.
        """
        M = self.M
        check(len(set(pivots)) == len(pivots) in (1, 2), "bad pivot indices")
        check(set(pivots) <= self.good and len(pivots) < len(M), "missing disks or page")
        new = self.schur(pivots)
        keep = self.good-set(pivots)
        if restore:
            check(len(pivots) == 2 and M[pivots[0]][pivots[0]] == 0, "need zero first")
            keep = {i for i in keep if not self.count[edge(i, pivots[0])]}
        else:
            keep = {i for i in keep if sum(self.count[edge(i, u)] for u in pivots) <= 1}
        twists = []
        if not restore and len(pivots) == 1:
            v, = pivots
            twists.append((-M[v][v], {i: M[v][i] for i in keep}))
        if not restore and len(pivots) == 2:
            u, v = pivots
            a, b, e = M[u][u], M[v][v], M[u][v]
            check(a == 0 or (a*b == 2 and abs(b) == 1), "reverse the pair")
            eta = 1 if b >= 0 else -1
            x = {i: M[u][i] for i in keep}
            y = {i: M[v][i] for i in keep}
            w = {i: x[i]-eta*e*y[i] for i in keep}
            check(abs(a-eta) == 1 and all(abs(z) <= 1 for z in w.values()), "second pivot")
            twists = [(b-eta, x), (-eta, y), (eta-a, w)]

        counts = Counter()
        for i, j in combinations(sorted(keep), 2):
            changes = [k*z[i]*z[j] for k, z in twists]
            check(M[i][j]+sum(changes) == new[i][j], "strip signs disagree with surgery")
            n = self.count[i, j] + sum(map(abs, changes))
            if n:
                counts[i, j] = n
        result = State(new, keep, counts)
        result.verify()
        return result

    def options(self):
        for v in sorted(self.good):
            if abs(self.M[v][v]) == 1 and len(self.M) > 1:
                yield [v], False
        for i, j in combinations(sorted(self.good), 2):
            if self.count[i, j] != 1 or len(self.M) <= 2:
                continue
            a, b = self.M[i][i], self.M[j][j]
            if a*b == 2:
                yield ([i, j] if abs(b) == 1 else [j, i]), False
            if a*b == 0:
                for u, v in [(i, j), (j, i)]:
                    if not self.M[u][u]:
                        yield [u, v], True
                        yield [u, v], False


def initial(raw):
    n = raw["n"]
    check(type(n) is int and n > 0, "need vertices")
    M = {i: dict.fromkeys(range(n), 0) for i in range(n)}
    counts = Counter()
    for i, j, s in raw["edges"]:
        check(type(i) is type(j) is type(s) is int and i in M and j in M and i != j
              and abs(s) == 1, "use two distinct vertices and a sign")
        M[i][j] += s
        M[j][i] += s
        M[i][i] -= s
        M[j][j] -= s
        counts[edge(i, j)] += 1
    state = State(M, set(M), counts)
    state.verify()
    return state


def search(state, depth):
    holes = state.terminal()
    if holes is not None:
        return [{"holes": holes}]
    if depth == 0:
        return None
    for pivots, restore in state.options():
        successor = state.pivot(pivots, restore)
        if len(successor.M)-len(successor.good) > 3:
            continue
        tail = search(successor, depth-1)
        if tail is not None:
            return [{"pivots": pivots, "restore": restore}] + tail
    return None


def verify_steps(state, steps):
    trace = [state.description()]
    for step in steps:
        if "holes" in step:
            ids = step["holes"]
            check(1 <= len(set(ids)) <= 3 and set(ids) <= state.M.keys()
                  and state.small_banks(ids), "invalid three-omission termination")
            check(step is steps[-1], "steps after stop")
            trace.append({"holes": ids})
        else:
            state = state.pivot(step["pivots"], step.get("restore", False))
            trace.append({**step, **state.description()})
    return trace


def double_star(e, X, Y):
    edges = [[0, 1, e]]
    for v, signs in [(0, X), (1, Y)]:
        for sign in signs:
            edges.append([v, len(edges)+1, sign])
    return {"n": len(edges)+1, "edges": edges}


def family(h):
    """The genuinely realizable family of Section 8."""
    check(h >= 1, "use a positive number of groups")
    edges, steps = [], []
    for i in range(h):
        u, v = 1+8*i, 2+8*i
        edges.extend([[0, u, 1], [u, v, -1]])
        for j in range(3):
            x, y = v+1+2*j, v+2+2*j
            edges.extend([[v, x, 1], [x, y, -1], [y, v, 1]])
        steps.append({"pivots": [u, v], "restore": True})
    steps.append({"holes": [0]})
    return {"n": 1+8*h, "edges": edges, "steps": steps}


def family_test():
    for h in (4, 5, 8):
        data = family(h)
        state = initial(data)
        check(state.terminal() is None, "unexpected direct triple")
        trace = verify_steps(state, data["steps"])
        final = trace[-2]
        check(len(final["physical"]) == 3*h and len(final["disks"]) == 6*h,
              "wrong residual graph")
        check(all(p == 0 and n == 1 for _, _, p, n in final["physical"]),
              "changed residual signs")
        print(h, "groups, rank", 3*h, "reduced to", 3*h, "separate edges")


def replay():
    totals = Counter()
    # Test arbitrary signs within each family of at most five external strands.
    for e in (-1, 1):
        for m, n in product(range(6), repeat=2):
            if not m+n:
                continue
            for signs in product((-1, 1), repeat=m+n):
                a, b = -e-sum(signs[:m]), -e-sum(signs[m:])
                if not (abs(a) == 1 or abs(b) == 1 or a*b == 0):
                    continue
                state = initial(double_star(e, signs[:m], signs[m:]))
                for v, diag in enumerate((a, b)):
                    if abs(diag) == 1:
                        single = state.pivot([v])
                        check(len(single.good) == len(state.good)-1, "unit lost a disk")
                        totals["unit"] += 1
                if a == 0 or (a*b == 2 and abs(b) == 1):
                    pair = state.pivot([0, 1])
                    check(len(pair.good) == m+n, "pair lost a disk")
                    totals["zero" if a == 0 else "product_two"] += 1
                    if a == 0:
                        same = state.pivot([0, 1], restore=True)
                        check(pair.M == same.M and not same.count, "wrong restoration")
                        totals["restored"] += 1
    sample = initial(double_star(1, (-1, -1, 1), (-1, -1, 1)))
    result = sample.pivot([0, 1])
    check(result.count[2, 3] == result.count[5, 6] == 2 and result.M[2][3] == 0
          and result.M[5][6] == 0 and result.count[2, 5] == 1,
          "opposite physical clasps were lost")
    print("Double-star trials:", dict(totals))
    print("Two zero coefficients: 2 opposite contacts within each block, 1 across.")
    family_test()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("graph", nargs="?", help="input JSON, with optional steps")
    parser.add_argument("--depth", type=int, default=2, help="search if steps absent")
    parser.add_argument("--family", type=int, help="emit a Section 8 example")
    parser.add_argument("--summary", action="store_true", help="print only checked steps")
    args = parser.parse_args()
    if args.family is not None:
        if args.graph:
            parser.error("--family produces a sample and takes no input file")
        print(json.dumps(family(args.family)))
    elif args.graph:
        with open(args.graph, encoding="utf-8") as f:
            problem = json.load(f)
        check(args.depth >= 0, "use a nonnegative depth")
        state = initial(problem)
        steps = problem.get("steps")
        if steps is None:
            steps = search(state, args.depth)
        if steps is None:
            print("No three-omission certificate in the specified search. Inconclusive.")
        else:
            trace = verify_steps(state, steps)
            print(json.dumps(steps if args.summary else trace, indent=2))
    else:
        replay()
