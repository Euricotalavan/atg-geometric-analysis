"""Rooted tree page fillings on actual marked planar binding data.

Use the same n, edges format as check_planar_clasp_pivots.py.
For a tree step list its vertices with the root first. The replay
tests the pivot conditions and reports which disks can still be used.
"""

import argparse
from collections import Counter
from fractions import Fraction
from itertools import combinations, product
import json
from math import gcd, prod

from check_planar_clasp_pivots import State, check, determinant, edge, initial


def diagonal_tree(diag, children, root):
    """The child order is arbitrary. Returns root (determinant, cofactor)."""
    terms = [diagonal_tree(diag, children, v) for v in children[root]]
    check(sum(abs(p) != 1 for p, _ in terms) <= 1, "two nonunit child numerators")
    q = prod(p for p, _ in terms)
    p = diag[root]*q - sum(d*prod(a for j, (a, _) in enumerate(terms) if i != j)
                            for i, (_, d) in enumerate(terms))
    check(gcd(p, q) == 1, "nonprimitive slopes")
    return p, q


def chart(state, tree):
    block = set(tree)
    check(bool(tree) and len(block) == len(tree) and block <= state.good
          and len(block) < len(state.M), "bad or unavailable vertices")
    root = tree[0]
    children = {v: [] for v in block}
    stack = [(root, None)]
    seen = set()
    while stack:
        v, parent = stack.pop()
        check(v not in seen, "cycle")
        seen.add(v)
        for u in block-{v, parent}:
            n = state.count[edge(u, v)]
            check(n <= 1, "parallel edges in tree")
            if n:
                children[v].append(u)
                stack.append((u, v))
    check(seen == block, "disconnected")
    return diagonal_tree({v: state.M[v][v] for v in block}, children, root)


def eliminate(matrix, tree):
    """Independent rational elimination of the entire principal submatrix."""
    keys = tree + sorted(matrix.keys()-set(tree))
    rows = [[Fraction(matrix[v][w]) for w in keys] for v in keys]
    n = len(tree)
    for i in range(n):
        j = next(j for j in range(i, n) if rows[j][i])
        rows[i], rows[j] = rows[j], rows[i]
        z = rows[i][i]
        rows[i] = [w/z for w in rows[i]]
        for j in range(i+1, len(rows)):
            z = rows[j][i]
            if z:
                rows[j] = [a-z*b for a, b in zip(rows[j], rows[i])]
    check(all(x.denominator == 1 for row in rows[n:] for x in row[n:]),
          "nonintegral update")
    return {v: {w: int(rows[i][j]) for j, w in enumerate(keys[n:], n)}
            for i, v in enumerate(keys[n:], n)}


def perform(state, tree):
    p, q = chart(state, tree)
    check(abs(p) == 1, "tree does not restore the source by a unit filling")
    k, root = q//p, tree[0]
    keep = {v for v in state.good-set(tree)
            if not any(state.count[edge(v, u)] for u in tree[1:])
            and (not k or state.count[edge(v, root)] <= 1)}
    M = eliminate(state.M, tree)
    contacts = Counter()
    for i, j in combinations(sorted(keep), 2):
        change = -k*state.M[i][root]*state.M[root][j]
        check(state.M[i][j]+change == M[i][j], "root twist disagrees with elimination")
        n = state.count[i, j]+abs(change)
        if n:
            contacts[i, j] = n
    out = State(M, keep, contacts)
    out.verify()
    return out, [p, q]


def bands(state, u, v):
    """The Section 7 operation. Counts treat every physical strand separately."""
    M = state.M
    check({u, v} <= state.good and u != v and len(M) > 2 and M[u][u] == 0,
          "need distinct retained disks and zero first")
    b, e = M[v][v], M[u][v]
    new = state.schur([u, v])
    rest = state.good-{u, v}
    x = {i: state.count[edge(i, u)] for i in rest}
    y = {i: state.count[edge(i, v)] for i in rest}
    keep = {i for i in rest if not x[i] or (not y[i] and (not b or x[i] == 1))}
    counts = Counter()
    for i, j in combinations(sorted(keep), 2):
        delta = b*M[i][u]*M[u][j] - e*(M[i][u]*M[v][j]+M[i][v]*M[u][j])
        check(new[i][j] == M[i][j]+delta, "band signs inconsistent")
        n = state.count[i, j] + abs(b)*x[i]*x[j] + x[i]*y[j] + y[i]*x[j]
        if n:
            counts[i, j] = n
    out = State(new, keep, counts)
    out.verify()
    return out


def parallel_tests():
    """Signed paths with odd physical multiplicities at the outside pairs."""
    count = 0
    for m, n, e, s in product((1, 3, 5), (1, 3, 5), (-1, 1), (-1, 1)):
        es = [[0, 1, e]] + [[0, 2, -e*(-1)**i] for i in range(m)]
        es.extend([1, 3, s*(-1)**i] for i in range(n))
        original = initial({"n": 4, "edges": es})
        updated = bands(original, 0, 1)
        if m == 1 or s == -e:
            check(updated.good == {2, 3} and updated.count[2, 3] == m*n
                  and updated.M[2][3] == s, "wrong parallel bands")
        else:
            check(updated.good == {3}, "a self-clasp would be possible")
        count += 1
    return count


def simultaneous_tests():
    """Three assigned copies and three outside disks, varying the framing."""
    count = 0
    for e, t, a, c, d in product((-1, 1), repeat=5):
        left, right = [t, -t, -e], [a, c, d]
        edges = [[0, 1, e]] + [[0, i, s] for i, s in enumerate(left, 2)]
        edges.extend([1, i, s] for i, s in enumerate(right, 5))
        initial_state = initial({"n": 8, "edges": edges})
        updated = bands(initial_state, 0, 1)
        b = -e-sum(right)
        check(updated.good == set(range(2, 8)), "lost a disjoint disk")
        for i, j in combinations(range(2, 8), 2):
            if j < 5:
                delta = b*left[i-2]*left[j-2]
            elif i >= 5:
                delta = 0
            else:
                delta = -e*left[i-2]*right[j-5]
            check(updated.M[i][j] == delta and updated.count[i, j] == abs(delta),
                  "disjoint bands have the wrong count or signs")
        count += 1
    # Shared outside disk at an opposite-sign triangle. The embedding test
    # deliberately makes no assertion about a disk for that component.
    tri = initial({"n": 3, "edges": [[0, 1, 1], [0, 2, -1], [1, 2, 1]]})
    check(not bands(tri, 0, 1).good, "shared disk not excluded")
    # Algebraic linking one between the pivots is insufficient.
    tri.count[0, 1] += 2
    tri.verify()
    try:
        bands(tri, 0, 1)
    except ValueError as err:
        check(str(err) == "not a legal pair", err)
    else:
        raise AssertionError("accepted three contacts as one")
    return count


def replay_steps(raw):
    state = initial(raw)
    trace = []
    for i, step in enumerate(raw["steps"]):
        if "holes" in step:
            holes = set(step["holes"])
            check(i == len(raw["steps"])-1 and holes <= state.M.keys() and
                  1 <= len(holes) <= 3 and state.small_banks(holes), "invalid terminal")
            trace.append({"holes": sorted(holes)})
        elif "bands" in step:
            state = bands(state, *step["bands"])
            trace.append({"bands": step["bands"], **state.description()})
        else:
            state, pq = perform(state, step["tree"])
            trace.append({"tree": step["tree"], "slope": pq, "retained": sorted(state.good)})
    return trace


def examples(h):
    check(h >= 1, "need at least one group")
    edges, steps = [], []
    for i in range(h):
        v = 1 + 10*i
        path = [v, v+1, v+2, v+3, 0]
        edges.extend([u, w, s] for u, w, s in zip(path, path[1:], (1, 1, -1, -1)))
        for j in range(3):
            x, y = v+4+2*j, v+5+2*j
            edges.extend([[v, x, 1], [x, y, -1], [y, v, 1]])
        steps.append({"tree": path[:-1]})
    steps.append({"holes": [0]})
    return {"n": 1+10*h, "edges": edges, "steps": steps}


def paths():
    count = balanced = 0
    for m in range(1, 11):
        for signs in product((-1, 1), repeat=m):
            edges = [[i, i+1, s] for i, s in enumerate(signs)]
            # Two extra retained neighbors at the root, with opposite signs.
            edges.extend([[0, m+1, 1], [0, m+2, -1]])
            state = initial({"n": m+3, "edges": edges})
            after, (p, q) = perform(state, list(range(m)))
            check(p == (-1)**m*prod(signs) and q == -p*sum(signs), "wrong path formula")
            check(after.count[m+1, m+2] == abs(q), "wrong twist count")
            count += 1
            balanced += q == 0
    return count, balanced


def small_trees():
    count = admitted = 0
    for n in range(1, 6):
        for parents in product(*(range(i) for i in range(1, n))):
            branches = [[] for _ in range(n)]
            for i, parent in enumerate(parents, 1):
                branches[parent].append(i)
            for diag in product(range(-2, 3), repeat=n):
                count += 1
                rows = [[0]*n for _ in range(n)]
                for i, a in enumerate(diag):
                    rows[i][i] = a
                for i, parent in enumerate(parents, 1):
                    rows[parent][i] = rows[i][parent] = (-1)**i
                # Check all subtree eligibility conditions by direct minors.
                blocks = [[i] for i in range(n)]
                for i in range(n-1, 0, -1):
                    blocks[parents[i-1]].extend(blocks[i])

                def minor(indices):
                    return determinant([[rows[i][j] for j in indices] for i in indices])
                ok = all(sum(abs(minor(blocks[c])) != 1 for c in children) <= 1
                         for children in branches)
                try:
                    pq = diagonal_tree(diag, branches, 0)
                except ValueError as err:
                    check(not ok and str(err) == "two nonunit child numerators", err)
                    continue
                check(ok and pq == (determinant(rows), minor(range(1, n))), "bad subtree")
                admitted += 1
    return count, admitted


def replay():
    print("Signed paths, balanced:", paths())
    print("Rooted matrices, admitted:", small_trees())
    print("Parallel contact tests:", parallel_tests())
    print("Six outside disks:", simultaneous_tests())
    sample = examples(4)
    state = initial(sample)
    check(state.terminal() is None, "unexpected direct triple")
    trace = replay_steps(sample)
    check(all(step["slope"][1] == 0 for step in trace[:-1]), "wrong meridian")
    print("Balanced connectors:", [step["slope"] for step in trace[:-1]])


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", nargs="?", help="JSON with tree steps")
    parser.add_argument("--family", type=int, help="emit a balanced connector example")
    args = parser.parse_args()
    if args.family is not None:
        if args.input:
            parser.error("--family requires no input file")
        print(json.dumps(examples(args.family)))
    elif args.input:
        with open(args.input, encoding="utf-8") as f:
            print(json.dumps(replay_steps(json.load(f)), indent=2))
    else:
        replay()
