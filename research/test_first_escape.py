"""Test first escape for two pure disk braids in an annular strip.

Words of half twists are in chronological order. A letter in a reduced
free word is a pair (integer position, exponent sign). No truncation is
used. Large iterates can require substantial time and memory.
"""

from functools import cache
from itertools import permutations
import json
import sys


def reversed_braid(word):
    return tuple(-g for g in reversed(word))


def inverse(word):
    return tuple((i, -s) for i, s in reversed(word))


def append(stack, word):
    for i, sign in word:
        if stack and stack[-1] == (i, -sign):
            stack.pop()
        else:
            stack.append((i, sign))


def disk_automorphism(n, braid):
    """Images on slots 1,...,n for the Artin action, checking purity."""
    images = [((i, 1),) for i in range(1, n + 1)]
    perm = list(range(n))
    for g in braid:
        if type(g) is not int or not 0 < abs(g) < n:
            raise ValueError("invalid half twist")
        i, j = abs(g), abs(g) + 1
        perm[i - 1], perm[j - 1] = perm[j - 1], perm[i - 1]
        if g > 0:
            change = {i: ((i, 1), (j, 1), (i, -1)), j: ((i, 1),)}
        else:
            change = {i: ((j, 1),), j: ((j, -1), (i, 1), (j, 1))}
        for k, w in enumerate(images):
            result = []
            for x, sign in w:
                chunk = change.get(x, ((x, 1),))
                append(result, chunk if sign == 1 else inverse(chunk))
            images[k] = tuple(result)
    if perm != list(range(n)):
        raise ValueError("each disk braid must be pure")
    return images


def action(n, offset, images):
    @cache
    def image(i, sign):
        cell, slot = divmod(i - offset - 1, n)
        block = images[slot]
        if sign == -1:
            block = inverse(block)
        return tuple((x + offset + n * cell, s) for x, s in block)

    def apply(w):
        result = []
        for i, sign in w:
            append(result, image(i, sign))
        return tuple(result)

    return apply


def cyclic_core(word):
    i, j = 0, len(word)
    while i < j and word[i] == (word[j - 1][0], -word[j - 1][1]):
        i += 1
        j -= 1
    return word[i:j]


def check_disk(n, size, images):
    # The set R lies last in the b slit, on slots n-size+1,...,n.
    r = tuple((i, 1) for i in range(n - size + 1, n + 1))
    v = cyclic_core(action(n, 0, images)(r))
    if not any(v == r[j:] + r[:j] for j in range(size)):
        raise ValueError("the G braid does not preserve the enclosing circle")
    for w in images[:n - size]:
        j = 0
        while j < len(w):
            if w[j][0] <= n - size:
                j += 1
            elif w[j:j + size] in (r, inverse(r)):
                j += size
            else:
                raise ValueError("an exterior path violates the one-word condition")


def first(n, size, h, g):
    H = action(n, 0, disk_automorphism(n, h))
    images = disk_automorphism(n, g)
    check_disk(n, size, images)
    G = action(n, size, images)
    w = tuple((i, 1) for i in range(1, size + 1))
    for j in range(1, n):
        w = G(H(w))
        if any(i > n for i, _ in w):
            return j
    raise ValueError("no escape by n-1, check the geometric hypotheses")


def endpoints(n, size, h, g):
    if type(n) is not int or type(size) is not int or not 1 <= size < n:
        raise ValueError("expected 1 <= size < n")
    p = first(n, size, h, g)
    q = first(n, size, reversed_braid(h), reversed_braid(g))
    if p + q > n:
        raise ValueError("endpoint sum exceeds n, check the hypotheses")
    return {"phi_minus_s_eta": {"left_open": -q, "right_open": p}}


def cycle(order):
    """Edge n is last. H acts on slots 1,...,n and G on 2,...,n+1."""
    n = len(order) + 1
    h = [i * (-1) ** (i - 1) for i in order for _ in range(2)]
    g = [-(n - 1)] * 2
    t = [order.index(i) for i in range(1, n)] + [n - 1]
    d = sum(t[i] < t[i - 1] for i in range(n))
    answer = endpoints(n, 1, h, g)["phi_minus_s_eta"]
    assert answer == {"left_open": d - n, "right_open": d}
    return answer


def tests():
    for order in permutations((1, 2, 3)):
        cycle(order)
    cycle((1, 3, 5, 2, 4))
    # Formal word checks, without any assumption on dynamical type.
    for g in [(2, 3) * 3, (2, 3, 3, 2), (-2, -3) * 3]:
        a = endpoints(4, 2, (1, 1, 3, 3, 2, 2), g)
        b = endpoints(4, 2, (1, 1, 2, 2, 3, 3), g)
        assert a["phi_minus_s_eta"] == {"left_open": -1, "right_open": 2}
        assert b["phi_minus_s_eta"] == {"left_open": -2, "right_open": 1}
    w = ((-3, 1), (-1, -1), (1, 1), (0, -1), (5, -1), (6, 1))
    h = (2, -1, 3, 2, 2, -3, 1, 2)
    for offset in range(4):
        f = action(4, offset, disk_automorphism(4, h))
        rev = action(4, offset, disk_automorphism(4, reversed_braid(h)))
        assert rev(f(w)) == f(rev(w)) == w
    for bad in [(4, 1, [], []), (4, 1, [1], []), (4, 1, [4], []),
                (4, 2, [], [2, 2]), (4, 4, [], [])]:
        try:
            endpoints(*bad)
        except ValueError:
            continue
        raise AssertionError(bad)
    print("7 cycle orders, 6 larger-disk word tests, 4 inverses, 5 rejections")


if __name__ == "__main__":
    if sys.argv[1:] == ["--test"]:
        if not __debug__:
            raise SystemExit("Run with assertions enabled.")
        tests()
    else:
        data = json.load(sys.stdin)
        print(json.dumps(endpoints(data["n"], data["size"], data["H"], data["G"])))
