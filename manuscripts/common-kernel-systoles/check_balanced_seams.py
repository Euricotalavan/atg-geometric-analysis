"""Finite diagnostic for Lemma 4.1, Python 3.9+ standard library.

Count based seam words starting in one specified hexagon. There is no
quotient by cyclic permutation, reversal or permutation of seam labels.
The proof for arbitrary lengths is in the paper.
"""
from itertools import product


def multiply(m, n):
    a, b, c, d = m
    e, f, g, h = n
    return a*e+b*g, a*f+b*h, c*e+d*g, c*f+d*h


I = (1, 0, 0, 1)
U = (0, -1, 1, 1)
D = (-1, 0, 0, 1)
U_INV = (1, 1, -1, 0)
L = (1, 1, 0, 1)
R = (1, 0, 1, 1)


def reflect(m):
    return multiply(multiply(U, m), U_INV)


SEAMS = (D, reflect(D), reflect(reflect(D)))


def traces(w):
    """Compute the limiting trace directly and from the binary word."""
    raw = binary = I
    for k, i in enumerate(w):
        raw = multiply(raw, SEAMS[i])
        step = (w[(k+1) % len(w)] - i) % 3
        binary = multiply(binary, L if step == 1+k%2 else R)
    return abs(raw[0]+raw[3]), binary[0]+binary[3]


def balanced_words(n):
    for start in range(3):
        for steps in product((1, -1), repeat=n-1):
            w = [start]
            for step in steps:
                w.append((w[-1]+step) % 3)
            if w[-1] != start and sorted(w[::2]) == sorted(w[1::2]):
                yield w


def audit(n):
    count, minimum = 0, None
    for w in balanced_words(n):
        raw, binary = traces(w)
        if raw != binary:
            raise ArithmeticError(("trace mismatch", w, raw, binary))
        if n < 6 or (n == 6 and (w[:3] != w[3:] or raw != 18)):
            raise ArithmeticError(("unexpected short word", w, raw))
        if n > 6 and raw < 19:
            raise ArithmeticError(("trace gap", w, raw))
        count += 1
        minimum = raw if minimum is None else min(minimum, raw)
    return count, minimum


if __name__ == "__main__":
    print("length  balanced  minimum absolute trace")
    for length in range(2, 17, 2):
        number, least = audit(length)
        if length == 6 and number != 6:
            raise ArithmeticError("missing label permutations")
        print(f"{length:6}  {number:8}  {least if least is not None else '-'}")
