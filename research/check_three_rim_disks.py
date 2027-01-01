"""Exact verification for six contacts on three rims with disk regions.

Python 3.10+, standard library. Run without arguments for the summary.
Use --show to print the surviving records and their geometric certificates.
"""
from collections import Counter
from functools import lru_cache
from itertools import combinations, combinations_with_replacement, permutations, product
from math import gcd
import sys


def check(condition, *details):
    if not condition:
        raise AssertionError(details)


def cycles(p):
    left = set(range(len(p)))
    parts = []
    while left:
        x = min(left)
        part = []
        while x in left:
            left.remove(x)
            part.append(x)
            x = p[x]
        parts.append(tuple(part))
    return tuple(parts)


def inv(p):
    return tuple(p.index(i) for i in range(len(p)))


def rename(p, r):
    """Carry the matching p by relabeling each slot i as r[i]."""
    q = [None] * len(p)
    for x, y in enumerate(p):
        q[r[x]] = r[y]
    return tuple(q)


def det(u, v, w):
    return (u[0] * (v[1]*w[2] - v[2]*w[1])
            + u[1] * (v[2]*w[0] - v[0]*w[2])
            + u[2] * (v[0]*w[1] - v[1]*w[0]))


def dot(u, v):
    return sum(x*y for x, y in zip(u, v))


def order(rows):
    # Zero stands for an infinite quotient.
    return gcd(*(det(*r) for r in combinations(set(rows), 3)))


@lru_cache(None)
def weights(rows):
    """Return None for insufficient rank, () for failure at any rank.

    Otherwise return the possibilities for a single inverse section.
    """
    if any(gcd(*r) > 1 for r in rows):
        return ()
    for u, v in combinations(rows, 2):
        if gcd(*(u[i]*v[j] - u[j]*v[i] for i, j in combinations(range(3), 2))) > 1:
            return ()
    basis = None
    for triple in combinations(sorted(rows), 3):
        d = det(*triple)
        if abs(d) > 1:
            return ()
        if d:
            basis = triple
    if basis is None:
        return None
    possibilities = []
    for y in product((0, 1), repeat=3):
        w = tuple(det(*(r[:i] + (c,) + r[i+1:] for r, c in zip(basis, y)))
                  // det(*basis) for i in range(3))
        if all(dot(r, w) in (0, 1) for r in rows):
            possibilities.append(w)
    return tuple(possibilities)


def admissible(rows, m):
    choices = weights(rows)
    if choices is None:
        return True
    choices = [w for w in choices if dot(w, m) == 1]
    return bool(choices) and all(any(dot(r, w) for w in choices)
                                 for r in rows if sum(r) == 1)


class Movie:
    def __init__(self, m):
        self.m = m
        self.n = sum(m)
        self.start = (0, m[0], m[0] + m[1])
        self.label = tuple(i for i in range(3) for _ in range(m[i]))
        self.tau = self.rotate((1, 1, 1))
        self.rotations = [self.rotate(shifts) for shifts in product(*(range(h) for h in m))]
        self.returns = [r for r in self.rotations if all(
            gcd(r[i] - i, h) == 1 for i, h in zip(self.start, m))]
        self.saddles = tuple(combinations(range(self.n), 2))
        self.levels = {}
        self.count = Counter()

    def rotate(self, shifts):
        return tuple(self.start[a] + (i - self.start[a] + shifts[a]) % self.m[a]
                     for i, a in enumerate(self.label))

    def row(self, part):
        v = [0, 0, 0]
        for i in part:
            v[self.label[i]] += 1
        return tuple(v)

    def seeds(self):
        """Generates starts with maximal inside count, modulo rim rotations."""
        n = self.n
        lower = (n + 1) // 2
        p = list(range(n))
        candidates = set()

        def complete(unused, have):
            if have + len(unused) // 2 < lower:
                return
            if not unused:
                t = tuple(p)
                if self.profile(t) is not None:
                    candidates.add(min(rename(t, r) for r in self.rotations))
                return
            x = unused[0]
            for length in (2, 3, 4):
                if have + 1 + (len(unused) - length) // 2 < lower:
                    break
                for rest in permutations(unused[1:], length - 1):
                    part = (x,) + rest
                    # A repeated label in a two-slot inside disk is not primitive.
                    if length == 2 and self.label[x] == self.label[rest[0]]:
                        continue
                    for i, j in zip(part, part[1:] + (x,)):
                        p[i] = j
                        if self.tau[i] == j:  # Outside singleton
                            break
                    else:
                        complete(tuple(z for z in unused if z not in part), have + 1)

        for size in range(3):
            for fixed in combinations(self.start, size):
                for i in fixed:
                    p[i] = i
                complete(tuple(i for i in range(n) if i not in fixed), size)
        return sorted(candidates)

    def profile(self, p):
        if p in self.levels:
            return self.levels[p]
        self.levels[p] = None
        if any(p[i] == j for i, j in enumerate(self.tau)):
            return None
        touched = {self.label[i] for i, j in enumerate(p) if self.label[i] != self.label[j]}
        if len(touched) != 3:  # A connected graph on three rim vertices is needed.
            return None
        q = inv(p)
        B = tuple(self.row(c) for c in cycles(p))
        C = tuple(self.row(c) for c in cycles(tuple(q[j] for j in self.tau)))
        if len(B) + len(C) != self.n - 1:
            return None
        singles = [r for r in B if sum(r) == 1]
        if len(set(singles)) != len(singles):
            return None
        if not admissible(frozenset(B), self.m):
            return None
        self.levels[p] = len(B), frozenset(B), frozenset(C)
        return self.levels[p]

    def short_gaps(self, path, moves, R):
        # R sends a moving slot to its name on the initial page after one turn.
        hits = [[] for _ in range(2*self.n)]
        for step, (p, (x, y)) in enumerate(zip(path, moves)):
            for u in (x, y):
                hits[u].append(step)
                hits[self.n+p[u]].append(step)
        back = inv(R)
        for j, events in enumerate(hits):
            if events:
                continue
            x = j % self.n
            following = hits[j-x+R[x]]
            previous = hits[j-x+back[x]]
            if not previous or not following or following[0] >= previous[-1]:
                return False
        return True

    def search(self, seed, show):
        high, b0, c0 = self.profile(seed)
        for R in self.returns:
            goal = rename(seed, inv(R))
            self.walk(high, R, goal, (seed,), (), b0, c0, show)

    def walk(self, high, R, goal, path, moves, B, C, show):
        p = path[-1]
        left = 4 - len(moves)
        if sum(x != y for x, y in zip(p, goal)) > 2*left:
            return
        if not left:
            if not self.short_gaps(path, moves, R):
                return
            if weights(B) is None:
                return
            index = order(C)
            if index == 1:
                self.count["trivial"] += 1
                return
            result = self.certificate(path, moves, R, B)
            check(result, self.m, path, moves, R)
            self.count[index, result[0]] += 1
            if show:
                print("record", self.m, index, "R", R, "states", path,
                      "moves", moves, "certificate", result)
            return

        for x, y in self.saddles:
            q = list(p)
            q[x], q[y] = q[y], q[x]
            q = tuple(q)
            if sum(i != j for i, j in zip(q, goal)) > 2*(left-1):
                continue
            data = self.profile(q)
            if not data:
                continue
            height, inside, outside = data
            if height > high or height + left - 1 < high:
                continue
            if not admissible(B | inside, self.m):
                continue
            self.walk(high, R, goal, path+(q,), moves+((x, y),),
                      B | inside, C | outside, show)

    def certificate(self, path, moves, R, rows):
        choices = [w for w in weights(rows) if dot(w, self.m) == 1]
        for step in range(4):
            p = path[0]
            parts = cycles(p)
            size = 2 if self.m == (1, 1, 2) else 3
            if size == 3 or len(parts) == 2:
                for chosen in combinations(parts, size):
                    totals = [self.row(part) for part in chosen]
                    if size == 3 and abs(det(*totals)) != 1:
                        continue
                    if size == 2 and totals[0] == totals[1]:
                        continue
                    S = tuple(x for part in chosen for x in part)
                    if len({self.label[x] for x in S}) != 3:
                        continue
                    if not all(sum(dot(w, u) for u in totals) == 1 for w in choices):
                        continue
                    links = self.feet(S, path, moves, R)
                    if all(self.full_image(S, p, edges) for edges in links):
                        return size, step, chosen, links

            # Move the time cut across one saddle in the moving names.
            back = inv(R)
            path = path[1:] + (rename(path[1], back),)
            moves = moves[1:] + (tuple(back[i] for i in moves[0]),)
        return None

    def feet(self, S, path, moves, R):
        start = path[0]
        back = inv(R)
        links = ([], [])
        for i, (x, y) in enumerate(moves):
            p = path[i]
            split = any(x in c and y in c for c in cycles(p))
            pair = []
            for z in (x, y):
                if split:
                    # Follow the slot start forward from a split.
                    v = R[p[z]]
                    while v not in S:
                        v = R[v]
                    pair.append(start.index(v))
                else:
                    # Follow the slot end backward from a merge.
                    while z not in S:
                        z = back[z]
                    pair.append(z)
            links[int(split)].append(tuple(pair))
        return links

    def full_image(self, S, p, links):
        # Vertices index the arcs *after* the slots.
        classes = {x: x for x in S}

        def join(x, y):
            a, b = classes[x], classes[y]
            if a == b:
                return False
            for i in S:
                if classes[i] == b:
                    classes[i] = a
            return True

        for x, y in links:
            join(x, y)
        # The graph must be connected even before the labeled folds.
        components = classes.copy()
        for x in S:
            join(x, p[x])
        if len(set(classes.values())) != 1:
            return False
        classes = components
        changed = True
        while changed:
            changed = False
            for x, y in combinations(S, 2):
                if self.label[p[x]] != self.label[p[y]]:
                    continue
                if classes[x] == classes[y]:
                    changed |= join(p[x], p[y])
                if classes[p[x]] == classes[p[y]]:
                    changed |= join(x, y)
        return len(set(classes.values())) == 1


def main(show):
    totals = Counter()
    before = after = starts = 0
    for m in combinations_with_replacement(range(1, 12), 3):
        if sum(x//2 for x in m) > 5:
            continue
        before += 1
        if gcd(*m) != 1:
            continue
        after += 1
        if sum(m) == 3:
            continue
        algorithm = Movie(m)
        seeds = algorithm.seeds()
        starts += len(seeds)
        for seed in seeds:
            algorithm.search(seed, show)
        if algorithm.count:
            print(m, dict(algorithm.count), flush=True)
        totals.update(algorithm.count)
    print("degree triples", before, after, "seeds", starts)
    print("totals", dict(totals))


if __name__ == "__main__":
    main("--show" in sys.argv)
