"""Check the labelled splittings for the side ratio a:b:c = 2:3:4.

Run this script with Python 3 and mpmath (tested with 1.3.0).  By default
it prints one example.  Run with --all to test both cycles, all eight
tangency sign triples and all eight choices of half-angle signs.

All tests use floating-point arithmetic.  They provide numerical checks,
not interval certificates or proofs of existence or exhaustiveness.
"""

import argparse
from itertools import combinations, product

from mpmath import mp


LABELS = ("A", "B", "C", "A'", "B'", "C'")
FORWARD_SIGNS = (-1, -1, 1)  # signs of the book determinants for A -> B -> C
PAIRS = tuple(combinations(range(6), 2))
TRIPLES = tuple(combinations(range(6), 3))


def require(condition, message):
    if not condition:
        raise ArithmeticError(message)


def h(q):
    """Analytic extension of q / sinh(q)."""
    return q / mp.sinh(q) if q else mp.mpf(1)


def calibration(t):
    x, y, z = (mp.mpf(p) / 2 for p in (5, 3, 1))
    return h(t*x) + h(t*y) - h(t*z) - h(t*(x+y+z))


def angle(d, e, f):
    """Hyperbolic angle between sides d and e, opposite f."""
    return mp.acos((mp.cosh(d)*mp.cosh(e) - mp.cosh(f)) /
                   (mp.sinh(d)*mp.sinh(e)))


def tilt(d, q, beta):
    """Signed Euclidean comparison angle, stable even at beta = 0."""
    length = mp.acosh(mp.cosh(d)*mp.cosh(q) -
                      mp.cos(beta)*mp.sinh(d)*mp.sinh(q))
    # Factoring cosh(length) - cosh(d-q) as a product of two sinh terms
    # avoids division by q and by 1 - cos(beta), including for signed q.
    J = h((length+d-q)/2) * h((length-d+q)/2) / (h(d)*h(q))
    return 2 * mp.asin(mp.sqrt(J)*mp.sin(beta/2))


def model(t, beta, q, cycle, sigma, kappa):
    """Compute the angles and four scalar equations used in the proof."""
    a, b, c = sides = (2*t, 3*t, 4*t)  # opposite A, B, C respectively
    theta = [angle(sides[j], sides[k], sides[i]) for i, j, k in cycle]
    gamma = [theta[i]-beta[i] for i in range(3)]
    B = [kappa[i]*tilt(sides[k], q[i], beta[i]) for i, j, k in cycle]
    delta = [tilt(sides[j], q[i], gamma[i]) for i, j, k in cycle]
    phi = [B[i]+delta[i] for i in range(3)]
    u = sum(phi)/2
    v, w = u-phi[0], u-phi[1]
    equations = [c*mp.sin(u) - b*mp.sin(v) - a*mp.sin(w)]
    for i, j, k in cycle:
        D = sides[k]
        E = ((D - q[i]*mp.cos(B[i]) - q[j]*mp.cos(delta[j]))**2 +
             (sigma[i]*q[i]*mp.sin(B[i]) + sigma[j]*q[j]*mp.sin(delta[j]))**2)
        ci, cj = mp.cosh(q[i]), mp.cosh(q[j])
        si, sj = mp.sinh(q[i]), mp.sinh(q[j])
        W = (mp.cosh(D)*(ci*cj + si*sj*mp.cos(beta[i])*mp.cos(gamma[j]))
             - mp.sinh(D)*(si*cj*mp.cos(beta[i]) + ci*sj*mp.cos(gamma[j]))
             - si*sj*mp.sin(beta[i])*mp.sin(gamma[j]))
        equations.append((E - mp.acosh(W)**2)/(q[i]*q[j]))
    return equations, theta, B, (u, v, w)


def shift(p, z):
    """Poincare disk isometry taking p to 0, evaluated at z."""
    return (z-p)/(1-mp.conj(p)*z)


def unit(z):
    return z/abs(z)


def det(z, w):
    return mp.im(mp.conj(z)*w)


def coordinates(t, beta, q, cycle, sigma, direction, angles):
    """Keep A, B, C counterclockwise in the disk even for the reverse cycle."""
    theta, B, (u, v, w) = angles
    a, b, c = 2*t, 3*t, 4*t
    disk = [mp.mpc(0), mp.mpc(mp.tanh(c/2)), mp.tanh(b/2)*mp.expj(theta[0])]
    AB, AC, BC = c*mp.cos(u), b*mp.cos(v), a*mp.cos(w)
    heights = ((AB+AC-BC)/2, (AB+BC-AC)/2, (AC+BC-AB)/2)
    abscissas = (0, c*mp.sin(u), b*mp.sin(v))
    book = [mp.mpc(x, y) for x, y in zip(abscissas, heights)]
    for i, j, _ in cycle:
        ray = unit(shift(disk[i], disk[j]))
        local = ray*mp.tanh(q[i]/2)*mp.expj(direction*beta[i])
        disk.append(shift(-disk[i], local))
        ray = unit(mp.conj(book[j])-book[i])  # unfold page j into page i
        book.append(book[i] + ray*q[i]*mp.expj(sigma[i]*B[i]))
    return disk, book


def check_directions(disk, book, cycle, epsilon, kappa, verbose):
    """Recover the discrete choices from the coordinates, vertex by vertex."""
    for i, j, k in cycle:
        # Find the nearest of four limiting rays in the disk without using
        # either the prescribed successor or its prescribed tangency sign.
        rays = {l: unit(shift(disk[i], disk[l])) for l in range(3) if l != i}
        partner = unit(shift(disk[i], disk[i+3]))
        _, successor, sign = min((abs(partner-s*ray), l, s)
                                 for l, ray in rays.items() for s in (-1, 1))
        require((successor, sign) == (j, epsilon[i]), "incorrect disk ray")
        # Compare signed angular displacements relative to the incoming ray.
        # This recovers kappa without the prescribed orientation conventions.
        disk_sign = det(rays[j], rays[k])*det(rays[j], sign*partner)
        outgoing = mp.conj(book[j])-book[i]
        incoming = mp.conj(book[k])-book[i]
        p = book[i+3]-book[i]
        book_sign = det(outgoing, incoming)*det(outgoing, sign*p)
        require(mp.sign(disk_sign*book_sign) == kappa[i], "incorrect tilt sign")

        # Intersect i + mu*(i'-i) with j + lam*(j'-j) in the unfolded plane.
        reflected = mp.conj(book[j+3]-book[j])
        mu = det(outgoing, reflected)/det(p, reflected)
        lam = det(outgoing, p)/det(p, reflected)
        require(0 < lam < 1 and (mu < 0 or mu > 1), "incorrect incidence")
        if verbose:
            print(f"{LABELS[i]} -> {LABELS[j]}: mu = {mp.nstr(mu, 25)}, "
                  f"lambda = {mp.nstr(lam, 25)}")


def check_branch(t0, r, direction, epsilon, kappa, verbose=False):
    # In both cycles, rows stay indexed by i = A, B, C.  In row i the
    # successor is j and the predecessor is k, so d_ij is opposite k.
    cycle = tuple((i, (i+direction) % 3, (i-direction) % 3) for i in range(3))
    sigma = tuple(direction*s for s in FORWARD_SIGNS)
    q = tuple(s*radius for s, radius in zip(epsilon, r))
    args = (q, cycle, sigma, kappa)
    t, *beta = mp.findroot(lambda t, *angles: model(t, angles, *args)[0],
                           (t0, 0, 0, 0))
    angles = model(t, beta, *args)[1:]
    disk, book = coordinates(t, beta, q, cycle, sigma, direction, angles)
    require(1 < t < mp.mpf("1.25"), "scale outside the test interval")
    require(all(abs(p) < 1 for p in disk), "point outside the disk")
    require(all(z.imag > 0 for z in book), "nonpositive book height")
    require(0 < book[2].real < book[1].real, "incorrect spine order")
    if verbose:
        print("Split scale:", mp.nstr(t, 25))
        print("Tilts beta:", *(mp.nstr(b, 25) for b in beta))
        print("Point    disk (real, imaginary)    book (abscissa, height)")
        for name, p, z in zip(LABELS, disk, book):
            print(f"{name:3}  ({mp.nstr(p.real, 25)}, {mp.nstr(p.imag, 25)})"
                  f"  ({mp.nstr(z.real, 25)}, {mp.nstr(z.imag, 25)})")
        print("Pair    hyperbolic distance           absolute discrepancy")

    # This distance formula uses only the final disk coordinates.
    distances, errors = {}, []
    for i, j in PAIRS:
        p, w = disk[i], disk[j]
        D = 2*mp.asinh(abs(p-w)/mp.sqrt((1-abs(p)**2)*(1-abs(w)**2)))
        z = book[j] if i % 3 == j % 3 else mp.conj(book[j])
        distances[i, j] = D
        errors.append(abs(D - abs(book[i]-z)))
        if verbose:
            print(f"{LABELS[i]+LABELS[j]:5}   {mp.nstr(D, 25):30} "
                  f"{mp.nstr(errors[-1], 4)}")
    tol = mp.mpf("1e-70")
    require(max(errors) < tol, "distance mismatch")
    for i, j, k in cycle:
        require(abs(distances[i, i+3]-r[i]) < tol, "incorrect pair length")
        require(abs(distances[tuple(sorted((i, j)))]-(2+k)*t) < tol,
                "incorrect center distance")

    slacks = []
    for triple in TRIPLES:
        sides = [distances[pair] for pair in combinations(triple, 2)]
        slacks.append(sum(sides) - 2*max(sides))
    require(min(slacks) > tol, "a triple is numerically collinear")
    check_directions(disk, book, cycle, epsilon, kappa, verbose)
    return tuple(distances[pair] for pair in PAIRS), max(errors), min(slacks), t


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--all", action="store_true", help="test all 128 branches")
    args = parser.parse_args()
    mp.dps = 100
    r = tuple(map(mp.mpf, ("0.01", "0.02", "0.03")))
    t0 = mp.findroot(calibration, (1, mp.mpf("1.25")))
    print("Radii A, B, C:", *(mp.nstr(q, 3) for q in r))
    print("Calibrated scale:", mp.nstr(t0, 25))
    signs = tuple(product((1, -1), repeat=3))
    choices = (product((1, -1), signs, signs) if args.all
               else [(1, signs[0], signs[0])])
    results = []
    for choice in choices:
        try:
            results.append(check_branch(t0, r, *choice, verbose=not args.all))
        except Exception as exc:
            raise ArithmeticError(f"Failed (direction, epsilon, kappa) = {choice}") from exc
    matrices, errors, slacks, scales = zip(*results)
    print("Labelled branches tested:", len(results))
    print("Maximum absolute discrepancy:", mp.nstr(max(errors), 6))
    print("Minimum triangle slack:", mp.nstr(min(slacks), 25))
    if args.all:
        require(len(matrices) == 128, "wrong branch count")
        gaps = [max(abs(x-y) for x, y in zip(A, B))
                for A, B in combinations(matrices, 2)]
        require(min(gaps) > mp.mpf("1e-60"), "unresolved labelled matrices")
        print("Scale range:", mp.nstr(min(scales), 15), "to", mp.nstr(max(scales), 15))
        print("Matrix pairs compared:", len(gaps))
        print("Minimum entrywise sup-norm separation:", mp.nstr(min(gaps), 25))


if __name__ == "__main__":
    main()
