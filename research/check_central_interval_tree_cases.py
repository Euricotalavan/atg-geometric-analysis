"""Check the marked-tree case split of one-more-central-interval-in-a-star.md.

Run with Python 3.10+ and NetworkX (tested with 3.7). No input files.
Only the abstract tree classification for 3 <= p = G <= 6 is checked.
The proof of exclusion, including the sphere cycles, is in the two notes.
"""

from collections import Counter
from itertools import combinations, product

import networkx as nx


def marked_trees(tree, p, f):
    """All mark choices containing all leaves, with pair distances >= f."""
    leaves = {v for v, degree in tree.degree if degree == 1}
    if len(leaves) > p:
        return
    dist = dict(nx.all_pairs_shortest_path_length(tree))
    if any(dist[v][w] < f for v, w in combinations(leaves, 2)):
        return
    eligible = [
        v for v in tree if all(dist[v][w] >= f for w in leaves)
    ]
    for extra in combinations(eligible, p - len(leaves)):
        if any(dist[v][w] < f for v, w in combinations(extra, 2)):
            continue
        marks = leaves.union(extra)
        inner = tree.subgraph(set(tree) - marks)
        parts = list(nx.connected_components(inner))
        color = nx.bipartite.color(inner)
        # Removing marks may disconnect the tree. Try each coloring.
        for signs in product(range(2), repeat=len(parts)):
            dark = {
                v for bit, part in zip(signs, parts)
                for v in part if color[v] == bit
            }
            yield marks, dark, set(inner) - dark, dist


def close_pairs_connected(marks, dist, f):
    graph = nx.Graph()
    graph.add_nodes_from(marks)
    graph.add_edges_from(
        (v, w) for v, w in combinations(marks, 2) if dist[v][w] == f
    )
    return nx.is_connected(graph)


def classify(tree, p, f, c, marks, dark, light, dist):
    if f == 4 and c == 2:
        assert len(dark) == p and all(tree.degree(v) == 2 for v in dark)
        assert sum(tree.degree(v) for v in dark) == tree.size()
        return "all pairs"

    assert c == 1
    if f in (3, 4):
        assert len(dark) == p
        unused = [(v, w) for v, w in tree.edges if v not in dark and w not in dark]
        assert len(unused) <= 1
        reduced = tree
        if unused:
            v, w = unused[0]
            if w in marks:
                v, w = w, v
            assert v in marks and w in light
            reduced = nx.contracted_nodes(tree, v, w, self_loops=False)
            light = light - {w}
        triples = [v for v in dark if tree.degree(v) == 3]
        assert all(tree.degree(v) in (2, 3) for v in dark)
        assert len(triples) == len(light) - 1
        assert all(reduced.degree(v) == 1 for v in marks)
        assert all(len(set(reduced[v]) & marks) == 1 for v in dark)
        assert min(reduced.degree(v) for v in light) < p
        if len(triples) == 1:
            a, = set(reduced[triples[0]]) & marks
            assert all(nx.shortest_path_length(reduced, a, b) == 4 for b in marks - {a})
            return "one triple and extra" if unused else "one triple"
        assert len(triples) == 2 and not unused
        assert close_pairs_connected(marks, dist, f)
        return "two triples"

    if p == 3:
        assert all(tree.degree(v) == 1 for v in marks)
        center, = [v for v in tree if tree.degree(v) > 2]
        assert tree.degree(center) == 3
        lengths = sorted(dist[center][b] for b in marks)
        assert lengths[-1] > 3 or lengths == [3, 3, 3]
        return "long chain" if lengths[-1] > 3 else "three equal"

    assert p == 4 and min(tree.degree(v) for v in light) == 2
    assert close_pairs_connected(marks, dist, f)
    return "close marks"


def main():
    if not __debug__:
        raise RuntimeError("Assertions must be enabled")
    cases = Counter()
    total = 0
    # From f <= 4(p-1)/(p-2), c >= 1 and f >= 2c, group by edge count.
    by_size = {}
    for p in range(3, 7):
        for f in range(3, 1 + 4 * (p - 1) // (p - 2)):
            for c in range(1, f // 2 + 1):
                by_size.setdefault(2 * p + f - 2 * c, []).append((p, f, c))
    for r, params in sorted(by_size.items()):
        for tree in nx.nonisomorphic_trees(r + 1):
            total += 1
            for p, f, c in params:
                for marks, dark, light, dist in marked_trees(tree, p, f):
                    if len(dark) < p - c + 1:
                        continue
                    if c == 1 and all(tree.degree(v) % 2 == 0 for v in dark):
                        continue
                    case = classify(tree, p, f, c, marks, dark, light, dist)
                    cases[p, f, c, case] += 1
    print("Unmarked trees examined", total)
    print("Mark and color choices counted with multiplicity")
    for key, count in sorted(cases.items()):
        print(*key, count)
    print("Total choices passing preliminary tests", sum(cases.values()))


if __name__ == "__main__":
    main()
