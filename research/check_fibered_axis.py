"""Arithmetic certificates for a fibered axis in a four-holed book.

Python 3.10+, standard library.  Axis 0 first.  Matrix input a b c x y z
means rows (a,x,y), (x,b,z), (y,z,c).  Words use ordinary signed Artin
generators, read from top to bottom.  A blank list represents the identity.
"""

import argparse
from collections import Counter
from itertools import product


def det(m):
    a, b, c = m[0]
    d, e, f = m[1]
    g, h, i = m[2]
    return a*(e*i-f*h) - b*(d*i-f*g) + c*(d*h-e*g)


def matrix(entries):
    a, b, c, x, y, z = entries
    return ((a, x, y), (x, b, z), (y, z, c))


def vector(i):
    return tuple(int(i == j) for j in (1, 2, 3))


def axis_data(entries):
    """Recompute F in each basis, matching labels by a double transposition."""
    m = matrix(entries)
    a, b, c, x, y, z = entries
    q = x + y + z
    expected = (q, q+3*(a-x-y), q+3*(b-x-z), q+3*(c-y-z))
    result = []
    for w in range(4):
        # XOR by w acts as the matching double transposition (identity at 0).
        # Column i is e_{i XOR w} - e_w, with e_0 zero.
        v = [tuple(u-t for u, t in zip(vector(i ^ w), vector(w)))
             for i in (1, 2, 3)]
        mv = [[sum(m[j][k]*col[k] for k in range(3)) for j in range(3)]
              for col in v]
        g = [[sum(s*t for s, t in zip(row, col)) for col in mv] for row in v]
        assert det(v) in (-1, 1) and det(g) == det(m)
        off = (g[0][1], g[0][2], g[1][2])
        assert len({u-t for u, t in zip(off, (x, y, z))}) == 1
        assert sum(off) == expected[w]
        result.append(sum(off))
    if det(m) % 2:
        assert {q % 2 for q in result} == {0, 1}
    return tuple(result)


# The letter 0 denotes the involution D. Letters 1,2 denote A and A^2.
def inverse(word):
    return tuple((-x) % 3 for x in reversed(word))


def reduced(word):
    stack = []
    for x in word:
        if stack and (stack[-1] == 0) == (x == 0):
            y = stack.pop()
            if (x+y) % 3:
                stack.append((x+y) % 3)
        else:
            stack.append(x)
    return tuple(stack)


def cyclic_length(word):
    w = reduced(word)
    while len(w) > 1 and (w[0] == 0) == (w[-1] == 0):
        w = reduced(w[1:] + w[:1])
    return len(w)


def image(word):
    # sigma_1 = D A^{-1} and sigma_2 = A^{-1} D in the quotient.
    letters = {1: (0, 2), 2: (2, 0), -1: (1, 0), -2: (0, 1)}
    return reduced(t for s in word for t in letters[s])


def linking(word):
    strands = [1, 2, 3]
    total = {(1, 2): 0, (1, 3): 0, (2, 3): 0}
    for s in word:
        if abs(s) not in (1, 2):
            raise ValueError("Use Artin letters from {-2,-1,1,2}.")
        j = abs(s)-1
        pair = tuple(sorted(strands[j:j+2]))
        total[pair] += 1 if s > 0 else -1
        strands[j], strands[j+1] = strands[j+1], strands[j]
    if strands != [1, 2, 3]:
        raise ValueError("The input must be a pure three-braid.")
    assert all(t % 2 == 0 for t in total.values())
    return tuple(t//2 for t in total.values())


def certify(entries, word):
    if abs(det(matrix(entries))) != 1:
        raise ValueError("The surgery matrix must be unimodular.")
    cross = linking(word)
    if cross not in (tuple(entries[3:]), tuple(-z for z in entries[3:])):
        raise ValueError("The three linkings disagree with the off-diagonal entries.")
    length = cyclic_length(image(word))
    q = axis_data(entries)
    guaranteed = [i for i, n in enumerate(q) if 4*abs(n) != length]
    assert guaranteed
    print("Half-exponents up to global sign", q)
    print("Cyclic length", length)
    print("Certified fibered axes", guaranteed)
    return guaranteed


def tests():
    assert image((1, 2, 1)) == image((2, 1, 2)) == (0,)
    assert image((2, 1)*3) == ()
    bands = ((1,), (2,), (2, 1, -2))
    for i in range(3):
        assert image(bands[i] + bands[i-1]) == (1,)
    checked = 0
    for n in range(1, 13):
        for steps in product((0, 1), repeat=n):
            if sum(steps) % 3:
                continue
            i = 0
            word = ()
            for step in steps:
                word += bands[i]
                i = (i+step) % 3
            for projected in (image(word), inverse(image(word))):
                assert cyclic_length(projected) == 2*n
            checked += 1
    print("Cyclic words starting at band 1 through length 12", checked)
    patterns = Counter()
    for entries in product(range(-3, 4), repeat=6):
        d = det(matrix(entries))
        if d % 2 == 0:
            continue
        q = axis_data(entries)
        tag = "unit" if abs(d) == 1 else "other odd"
        patterns[tag, sum(t % 2 for t in q)] += 1
    for key, count in sorted(patterns.items()):
        print(*key, count)
    print("Example with exactly one fibered axis in the braid orientations")
    sample = bands[0]*2 + bands[1]*2 + bands[2]*2
    assert certify((2, 2, 1, 1, 1, 1), sample) == [3]


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("Run with assertions enabled.")
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--matrix", type=int, nargs=6)
    parser.add_argument("--word", type=int, nargs="*")
    args = parser.parse_args()
    if args.matrix is None and args.word is None:
        tests()
    elif args.matrix is None or args.word is None:
        parser.error("Provide --matrix and --word together.")
    else:
        certify(args.matrix, args.word)
