"""Check the short admissible tetrahedron walks in the veering area estimate.

Use Python 3, with no dependencies. Each step visits either a truncation
corner or an ordinary edge. Faces are named by their omitted vertex.
Area units are pi/16. The four red/blue diagonal assignments are independent.
This checks local inequalities only, not the existence of the layering.
"""

from collections import Counter
from itertools import product

VERTICES = frozenset(range(4))
EDGE = -1


def edge(i, j):
    return frozenset((i, j))


def colors(first, second):
    return {
        edge(0, 1): 0, edge(2, 3): 0,
        edge(1, 2): 1, edge(0, 3): 1,
        edge(0, 2): first, edge(1, 3): second,
    }


def exterior(unordered, color):
    """Exterior angle of an ordinary edge."""
    if unordered in (edge(0, 2), edge(1, 3)):
        return 8
    a, b = color[edge(0, 2)], color[edge(1, 3)]
    if a != b:
        return 12
    return 8 if color[unordered] == a else 16


def permitted(prev_face, face, next_face, incoming, outgoing):
    """Apply the same-side and adjacency exclusions in an original face."""
    if incoming == outgoing == EDGE:
        return prev_face != next_face
    if incoming == EDGE:
        return outgoing == prev_face
    if outgoing == EDGE:
        return incoming == next_face
    return incoming != outgoing


def walks(length):
    """All based oriented walks, including repetitions and all starting faces."""
    for faces in product(range(4), repeat=length):
        pairs = tuple(zip(faces, faces[1:] + faces[:1]))
        if any(i == j for i, j in pairs):
            continue
        options = [(EDGE, *sorted(VERTICES - edge(i, j))) for i, j in pairs]
        for steps in product(*options):
            if all(permitted(faces[i-1], a, b, steps[i-1], steps[i])
                   for i, (a, b) in enumerate(pairs)):
                yield faces, steps


def height(v, face, other, color):
    """Twice the local height on a side of the cusp triangle at v."""
    if other != EDGE:
        return 2 * color[edge(v, other)]
    return sum(color[edge(v, j)] for j in VERTICES - edge(v, face))


def check(faces, steps, color):
    n = len(faces)
    k = n - steps.count(EDGE)
    area = 16 * (k - 2)
    changes = []
    for i, step in enumerate(steps):
        a, b = faces[i], faces[(i+1) % n]
        if step == EDGE:
            area += exterior(VERTICES - edge(a, b), color)
        else:
            left = height(step, a, steps[i-1], color)
            right = height(step, b, steps[(i+1) % n], color)
            changes.append(abs(left - right))
    assert area >= 4 * sum(changes)
    if area:
        assert area >= sum(max(4, 3 * change) for change in changes)
        if k == n == 3:
            assert sorted(changes) == [0, 2, 2]
        else:
            assert area >= sum(max(4, 4 * change) for change in changes)
    elif k == 1:
        assert n == 3
        i = next(i for i, v in enumerate(steps) if v != EDGE)
        a, b = faces[i], faces[(i+1) % n]
        cut_corner = VERTICES - edge(a, b)
        assert exterior(cut_corner, color) == 16
    elif k:
        assert k == n == 2 and steps[0] != steps[1]
    return k, n-k, area == 0


def main():
    totals = Counter()
    palettes = [colors(a, b) for a, b in product(range(2), repeat=2)]
    # Every step costs at least pi/2 before subtracting 2*pi.
    # For the long walks use the separate k,r bounds of the proof.
    for n in range(2, 6):
        for faces, steps in walks(n):
            for color in palettes:
                totals[check(faces, steps, color)] += 1
    for key, count in sorted(totals.items()):
        print("corners=%d ordinary=%d zero=%d" % key, count)
    print("verified", sum(totals.values()), "colored based walks")


if __name__ == "__main__":
    main()
