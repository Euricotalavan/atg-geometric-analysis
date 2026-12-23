# The actual meridional carrier has a distance cost per reflected piece

Use the supplied actual distance-\(d\ge3\) twisted two-contact cuff setting with genuine branch double \(X\). Let a connected ordinary genus-\(H\) capped orientable meridional surface with a positive number of actual branch hits have a \(\pi_1\)-injective full double lift of positive genus. This excludes the double sphere over a two-hit sphere. In minimal marked normal position, let \(t\) be the number of connected \(B_+\) pieces incident to reflected seams. Then
\[
                   t(d-2)\le 2H-2,\qquad H\ge\lceil d/2\rceil .
\]
In particular the lower bound on \(H\) holds for every connected genus-\(H\) orientable exterior-\(\pi_1\)-injective surface with a positive number of genuine old meridian rims (annuli must be essential). This gives a bound on physical reflected pieces, not their existence in an arbitrary unmarked splitting.

## 1. Spend the actual genus budget on the original meridian marks

Use the [actual intersection cleanup and reflected piece essentiality](poincare-r03-an-actual-injective-meridional-branch-lift-has-genus-at-least-the-original-heegaard-distance.md), §§1–2. Let \(2k>0\) be the actual branch count. The connected double lift has genus \(2H-1+k\), with \(k\) actual reflected seams, each supplying a genuine original \(A\)-meridian on the \(B_+\) side. On each of the \(t\) listed pieces \(P_i\), write \(g_i\) for its genus, \(r_i\ge1\) for the reflected-rim count and \(u_i\) for its other rims, counted as physical circles. In particular \(t\ge1\) and \(\sum r_i=k\). Each listed piece really is essential in \(B_+\); its mate has the same Euler characteristic, and all unlisted pieces have nonpositive Euler characteristic.

By the [genus-adjusted marked bound](poincare-r03-an-actual-meridian-marked-handlebody-surface-has-a-genus-adjusted-exponential-rim-bound.md), each piece with \(d\ge2g_i+1\) has
\[
                          u_i\ge 2^{d-2g_i-1}.
\]
Thus its cost \(u_i+2g_i-2\) is always at least \(d-2\). For \(d=2a+1\), the smallest bound in the indicated range is attained at \(g_i=a\): writing \(g_i=a-j\), the excess over \(d-2\) is \(4^j-2j-1\ge0\). For \(d=2a\), write \(g_i=a-1-j\) and the excess is \(2\cdot4^j-2j-2\ge0\). Both inequalities hold for nonnegative integers \(j\), starting at equality at zero and increasing thereafter. Outside the range \(d\ge2g_i+1\), \(2g_i\ge d\) already gives the result without using \(u_i\).

Cutting along circles preserves Euler characteristic. The paired listed pieces contribute exactly
\[
               2\sum_i(2-2g_i-r_i-u_i)
                       =-2k-2\sum_i(u_i+2g_i-2).
\]
The total Euler characteristic is \(4-4H-2k\), and the unlisted contribution is nonpositive. It follows that \(\sum_i(u_i+2g_i-2)\le2H-2\), proving the asserted inequalities.

## 2. When the starting surface is only exterior-injected

An essential meridional annulus is already excluded by [the actual meridional-annulus theorem](poincare-r03-an-actual-two-contact-cuff-has-no-meridional-annulus-and-its-branched-double-is-irreducible.md). A capped sphere with at least four hits, or a positive-genus capped surface with any positive true hit count, is nonspherical as a two-orbifold. Use the [actual discal compression and child preservation](poincare-r03-an-actual-meridional-surface-obeys-a-genus-and-boundary-complexity-gate.md), §§1–2, on the same supplied knot and its same real meridian tube. The zero-cone alternative contradicts exterior injection, and the one-cone compressions give true exterior-injected children of no greater genus, with positive even branch counts. A genus-zero child has at least four: a discal disk rim on the capped surface was not essential. The weighted complexity decreases on each branch, so a terminal child has genuine orbifold injection and its actual connected double lift injects in \(X\). Apply §1 to that child of genus at most \(H\). The per-piece inequality is about its own terminal marked level; it is not claimed for a noninjective lift of the starting surface.