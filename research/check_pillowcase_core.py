"""Exact arithmetic for the dense surgery core and cyclic-cover notes.

Requires only Python 3.9+. Run without arguments to check the bounds.
Use --trefoil for a separate check against explicit peripheral holonomies.
Use --slope P Q [--degree M] for a primitive slope on the degree-M cover.
Grid hits are possible obstructions, never assertions of realization.
"""

import argparse
from fractions import Fraction
from math import gcd


def bins(p, q):
    """Return indices of guaranteed dense core-angle intervals, in units pi."""
    if not p or q < 1 or gcd(p, q) != 1:
        raise ValueError("need a nonzero reduced slope with positive denominator")
    p = abs(p)
    if p > 2 * q:
        return set()  # Each open interval contains a horizontal point.
    excluded = set()

    def remove(t):
        position = q * t
        if position.denominator != 1:  # A dividing endpoint spoils neither bin.
            excluded.add(int(position))

    for i in range(1, (p + 1) // 2):
        remove(Fraction(2 * i, p))
    for n in (2, 3, 4, 5):
        if n == 4 and p % 2:
            continue  # No octahedral quotient for odd p.
        for a in range(1, n):
            remove(Fraction(a, n))
    return set(range(q)) - excluded


def grid():
    """The peripheral grid in turns. Merge repeats by rational coordinates."""
    points = {}
    for n in (2, 3, 4, 5):
        for a in range(1, n):
            for b in range(1, 2 * n):
                if n == 4 and b % 2:
                    continue  # Longitude in the second derived subgroup.
                points[Fraction(a, 2*n), Fraction(b, 2*n)] = (a, b, n)
    return tuple(points.values())


GRID = grid()


def blocked(P, q, step):
    """All integral hits with 0 <= k <= 2q-P, including both reflections."""
    hits = set()
    for a, b, n in GRID:
        k, remainder = divmod(q*b - P*a, n)
        if not remainder and 0 <= k <= 2*q - P and k % step == 0:
            hits.add(k)
    return hits


def count(m, p, q):
    """Use only the guaranteed sign twists. Higher mod-two rank can help."""
    if m < 1 or not p or q < 1 or gcd(p, q) != 1:
        raise ValueError("need m,q positive and p/q nonzero and reduced")
    P, step = m * abs(p), gcd(2, p)
    width = 2*q - P
    if width < 0:
        return 0
    hits = blocked(P, q, step)
    removed = sum(2*k <= width for k in hits)
    return step * (width // (2*step) + 1 - removed)


def r824(p, q):
    """Earlier bound with its slope-dependent finite subgroup subtraction."""
    loss = sum(cost for d, cost in [(3, 1), (4, 1), (5, 2), (6, 1), (8, 2), (10, 2)]
               if p % d and (2*q) % d)
    return max(0, q - abs(p)//2 - 1 - loss)


def check(condition, case):
    if not condition:
        raise AssertionError(case)


def trefoil_cores(p, q):
    """Find certified core numerators r at angles r*pi/d, d = 6q-p.

    Enumerate the trefoil arc first, independently of the predicted bins.
    The caller supplies a reduced slope with 0 < abs(p) <= 2*q.
    """
    d = 6*q - p
    A = pow(q, -1, abs(p))
    B = (q*A - 1) // p
    cores = set()
    # alpha/pi = n/d lies strictly between 1/6 and 5/6.
    for n in range(d//6 + 1, (5*d-1)//6 + 1):
        ell = d - 6*n  # beta/pi = ell/d
        if (p*n + q*ell) % (2*d) or ell % (2*d) == 0:
            continue  # Wrong slope holonomy or trivial longitude.
        raw = (A*n + B*ell) % (2*d)
        check((q*raw-n) % (2*d) == 0 and (p*raw+ell) % (2*d) == 0, (p, q, n))
        r = min(raw, 2*d - raw)
        order = 2*d // gcd(r, 2*d)
        if order not in (1, 2, 3, 4, 5, 6, 8, 10):
            cores.add(r)
    return cores


def replay_trefoil():
    total = predicted = 0
    for q in range(1, 121):
        for p in range(-2*q, 2*q + 1):
            if not p or gcd(p, q) != 1:
                continue
            d = 6*q - p
            cores = trefoil_cores(p, q)
            if q >= 5:
                check(3 in cores and (p < 0 or 1 in cores), (p, q, "trefoil ends"))
            actual = {q*r//d for r in cores if q*r % d}
            chosen = bins(p, q)
            check(chosen <= actual, (p, q, chosen - actual))
            total += 1
            predicted += len(chosen)
    print(f"Right trefoil, 1 <= q <= 120: {total} signed primitive slopes. "
          f"All {predicted} predicted intervals have an explicit witness.")


def replay():
    check(len(GRID) == 55, "peripheral grid")
    # Allowed-grid congruences depend only on residues modulo 120.
    # Test the bound on pairs, before identifying coincident levels.
    for step, limit in [(1, 55), (2, 23)]:
        maximum = max(
            sum((q*b - P*a) % (step*n) == 0 for a, b, n in GRID)
            for P in range(0, 120, step) for q in range(120) if gcd(q, step) == 1
        )
        check(maximum == limit, ("maximum compatible pairs", step, maximum))
    check(bins(9, 5) == {0} and bins(-8, 5) == {0, 4}, "endpoints at q=5")
    check(count(5, 7, 20) == 0 and count(35, 1, 21) > 0, "covered boundary")
    for p, q in [(1, 3), (1, 4), (3, 4)]:
        # Possible exceptional core orders at the two ends for odd numerator.
        end_orders = []
        for j in (0, q-1):
            check(not any(j*p < 2*i*q < (j+1)*p for i in range(1, p)), (p, q, j))
            end_orders.append({2*n // gcd(a, 2*n) for n in (2, 3, 5)
                               for a in range(1, n) if j*n < a*q < (j+1)*n})
        check(end_orders == [{10}, {5}], (p, q, end_orders))

    total = improved = 0
    for q in range(1, 121):
        for p in range(1, 2*q + 1):
            if gcd(p, q) != 1:
                continue
            chosen = bins(p, q)
            lower = count(1, p, q)
            check(len(chosen) == lower >= r824(p, q), (p, q, chosen, lower))
            if q >= 5:
                check(0 in chosen, (p, q, "first interval"))
            total += 1
            improved += lower > r824(p, q)
    print(f"Base, 1 <= q <= 120: {total} primitive positive slopes. "
          f"Both counts agree. Strict gains over R824: {improved}.")

    # Every possible (P,q,step) occurs with p=step and m=P/step.
    # The proof bounds any inconclusive strict-wedge row by q <= 20.
    for step in (1, 2):
        misses = []
        for q in range(1, 121):
            if gcd(q, step) != 1:
                continue
            for P in range(step, 2*q, step):
                width = 2*q - P
                hits = blocked(P, q, step)
                check({width-k for k in hits} == hits, (P, q, step, hits))
                good = set(range(0, width+1, step)) - hits
                orbits = {min(k, width-k) for k in good}
                lower = count(P//step, step, q)
                check(lower == step*len(orbits), (P, q, step, lower))
                g = gcd(P, q)
                if 0 in hits:
                    check(q//g <= 4, (P, q, "zero"))
                if step in hits:
                    check(g <= 5, (P, q, "next"))
                if lower == 0:
                    misses.append((P, q))
        expected = (42, 20) if step == 1 else (6, 15)
        check((len(misses), max(q for P, q in misses)) == expected, misses)
        print(f"Step {step}: {len(misses)} inconclusive (P,q) pairs in 0 < P < 2q.")
        print(" ".join(f"({P},{q})" for P, q in misses))
    print("Arithmetic checks passed. No representation variety was computed.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--slope", nargs=2, type=int, metavar=("P", "Q"))
    mode.add_argument("--trefoil", action="store_true")
    parser.add_argument("--degree", type=int, default=1)
    args = parser.parse_args()
    if args.slope is None:
        if args.degree != 1:
            parser.error("--degree needs --slope")
        if args.trefoil:
            replay_trefoil()
        else:
            replay()
    else:
        p, q = args.slope
        try:
            lower = count(args.degree, p, q)
        except ValueError as exc:
            parser.error(str(exc))
        print(f"Degree {args.degree}, slope {p}/{q}. Dense SU(2) class bound: {lower}.")
        if not lower:
            print("Inconclusive. This does not prove absence of dense images.")
        if args.degree == 1 and q <= 1000:
            print("Guaranteed core interval indices:", sorted(bins(p, q)))
