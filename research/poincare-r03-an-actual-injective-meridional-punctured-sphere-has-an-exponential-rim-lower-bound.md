# An actual injective meridional punctured sphere has an exponential rim lower bound

Let \(M=A\cup_\Sigma B\) be the actual genus-\(g\ge2\) Heegaard splitting of an integral homology sphere with \(d=d_H(A,B)\ge3\), and let a supplied actual two-contact cuff \(b\) mark its genuine twisted bank \(A\). Let \(F\) be a connected planar properly embedded \(\pi_1\)-injective surface in the actual cuff exterior with \(n\ge4\) boundaries, all genuine old meridians. Then
\[
                              n\ \ge\ 2^{d+1}.
\]
If its own actual capped double lift fails to be \(\pi_1\)-injective, \(n\ge2^{d+2}-2\). In particular at distance three these lower bounds are sixteen and thirty, respectively. At equality in the first bound the actual capped sphere has one planar region in the original opposite bank and \(2^d\) genuine disjoint vertical disks in the original twisted bank. Nothing here asserts that this equality or any meridional planar surface occurs.

## 1. Use every reflected seam and the Euler deficit of the other rims

First suppose the actual capped sphere's connected double lift \(Y\) injects in the actual branched double \(X\). Write \(n=2k\), so \(Y\) has genus \(k-1\) and the orientation-preserving deck action on it has \(2k\) transverse fixed points. Use the [actual essential equivariant position and reflected-seam argument](poincare-r03-an-actual-injective-meridional-branch-lift-has-genus-at-least-the-original-heegaard-distance.md) in its original marked double level \(X=B_+\cup B_-\). There are exactly \(k\) reflected seam circles, since each seam through a fixed point is reflected and has exactly two fixed points. Each of these seams is a true original \(A\)-meridian. Every component of \(Y\) cut on the level is incompressible in its actual bank; it has boundary and is not a disk, so has nonpositive Euler characteristic. Every piece incident to a reflected seam is not boundary-parallel, by the genuine same-side two-half-disk argument in that gate.

List the distinct pieces \(P_i\) in \(B_+\) incident to reflected seams. Their distinct mates lie in \(B_-\), and each reflected seam is a rim of exactly one of the listed pieces. Let \(r_i\) be their reflected rim counts, \(s_i\) their total rim counts, and \(h_i\) their genera, so \(\sum_i r_i=k\). Let \(t_0\) be the number of planar pieces in this list and \(t_1\) the number of nonplanar pieces, with \(t=t_0+t_1\). Counting the listed pieces and their mates in the actual cut \(Y\), the other pieces have nonpositive Euler characteristic, so
\[
 \sum_i(s_i+2h_i-2)\le k-2,\qquad
 \sum_i(s_i-r_i)+2\sum_i h_i\le 2(t-1).
\]
Each nonplanar piece has \(h_i\ge1\). Thus \(\sum_i(s_i-r_i)\le2(t_0-1)\), and in particular at least one listed piece is planar.

For each planar \(P_i\), each reflected rim has distance at least \(d\) to the real \(B\)-disk set because it is a true \(A\)-meridian. Its other rims are disjoint from a reflected rim of that very piece, so their distances are at least \(d-1\). Apply the [actual planar handlebody rim-weight bound](poincare-r03-the-actual-rims-of-an-essential-planar-handlebody-surface-obey-a-disk-distance-weight-bound.md) to this essential planar piece in the actual \(B_+\). It gives \(r_i+2(s_i-r_i)\ge 2^d\). Summing over the planar pieces, each of the \(t_1\) other listed pieces accounts for at least one reflected rim. Hence
\[
 k\ \ge\ t_0 2^d-4(t_0-1)+t_1
       \ =\ 2^d+(t_0-1)(2^d-4)+t_1\ \ge\ 2^d .
\]
This proves the stated bound for the original injected lift. Equality, since \(d\ge3\), forces \(t_0=1,t_1=0\); the Euler bound then forces zero nonreflected rims on this piece. The piece and its distinct mate already close along all the same actual reflected rims, and thus exhaust \(Y\). They give the true planar region and original vertical caps by the actual product collar and fold identification in [the original marked planar carrier argument, §1](poincare-r03-equality-in-the-actual-meridional-puncture-bound-has-a-marked-planar-carrier.md). That local identification uses only that the two actual pieces are glued along reflected seams.

## 2. Remove the hypothesis on the original capped lift

Apply the [actual marked discal-compression recursion](poincare-r03-an-actual-injective-meridional-punctured-sphere-has-at-least-eight-boundaries.md) to the original \(F\). Each cut is an actual one-cone compression and both truncated children are exterior-\(\pi_1\)-injective because the true new annular collar does not change the injection of the old cut piece. Every leaf has an actual injected double lift, so §1 gives at least \(2^{d+1}\) cones per leaf. For \(L\) leaves the true compression count gives
\[
             n+2(L-1)=\sum_{\rm leaves} n_i\ \ge\ L\,2^{d+1}.
\]
Thus the desired lower bound holds for the original \(F\). If its own capped lift is not injected, the initial orbifold surface fails injection, hence \(L\ge2\) and \(n\ge2^{d+2}-2\). Equality in the initial bound requires \(L=1\), so the physical equality description is for the actual original sphere. No ordinary hyperbolicity, knot recognition or simple connectivity of the ambient manifold is needed.