# R51: Two exact seven-point restrictions with incompatible full overlap data

We use the complex spectral diamond-with-tails construction of [R45](R45-identical-outer-prices-distinct-cross-hulls.md). The hyperbolic nine-point table has two seven-label restrictions, each retaining the same four outer marks and center and the two inner marks of one axis. Each restriction has an exact spectral realization at the same scale. The two constructions agree on every shared-label price on their five-label overlap, but not on the full spectral point there.

## Exact seven-point tables

Write \(H=h_{22}, J=h_{12}, K=4-H\) and \(q=J-2\). Set
\[
u=\frac{1-q^2}{2q},\qquad v=K+\frac{K^2}{2(u-K)}.
\]
The rational enclosures in R41 give \(.9028<u<.9029\), \(1.5429<v<1.5430\); in particular \(u<1<v<2\) and \(v/\sqrt3<u\). These parameters satisfy
\[
\sqrt{1+u^2}-u=q,\qquad
u+v-\sqrt{u^2+v^2}=K.
\]

Take horizontal cap \(v\) and vertical cap \(u\), with four terminal tails to radius 2. By the point-gluing theorem this is one compatible spectral system. It keeps all outer pairs and the common midpoint at full scale \(s=2H\). Its two horizontal inner sites lie in the Euclidean core. The distance from either to either vertical outer site is \(2-u+\sqrt{1+u^2}=J\). Hence the outer four, center, and both horizontal radius-1 marks have exactly their seven-point hyperbolic table. Swapping the caps gives the corresponding exact seven-point vertical table at the same scale.

## An exact overlap separator

On the overlap consisting of the four outer sites and center, all shared-label prices match. For a subset of outer sites use the half-tour formula in R45. Adding the center changes nothing when the subset contains an opposite pair, since the center is already on that segment. Otherwise, the only new nontrivial case beyond a center–outer pair is the center and two adjacent outer sites. Its price is \(2+H/2\), by the half-perimeter of the core triangle plus the two selected tails.

Nevertheless the full overlap characters of these two constructions differ. Take the weighted graph consisting of one auxiliary vertex connected by unit binary wires to the terminals \(X_+,Y_+,Y_-\). On fixed old spectral data, [Zhou, Theorem 3.19](https://arxiv.org/html/2611.38525v3) identifies its normalized logarithmic assisted price \(\beta\) with the minimum sum of its three distances in the same canonical hull. The unused original labels can have scalar legs. An auxiliary site on a tail cannot improve the sum: projecting to the core shortens at least two of the three distances by the full displacement, while increasing at most one. In the diamond reflection about the horizontal axis yields a minimizer on that axis by convexity. If the horizontal cap is \(a\) and vertical cap \(b\), the objective at axial coordinate \(x\in[-a,a]\) is
\[
 6-2b-x+2\sqrt{x^2+b^2}.
\]
Both cap orders satisfy \(b/\sqrt3<a\). The minimum is at \(x=b/\sqrt3\), with value \(6-(2-\sqrt3)b\). Thus the physical values \(s\beta\) at the two actual anchors differ by \((2-\sqrt3)(v-u)>0\). In particular they cannot be glued while preserving all prices on the common five labels, even though all their shared-label prices there agree. This does not say a third compatible anchor realizing the two distance restrictions is impossible.

## Consequence for restricted exclusion certificates

In either local realization one can pad to nine parties by collocating the unused two inner labels at the center. Adding coincident labels preserves the scale \(2H\), by the grouping rule. Thus at this scale any universal additive tensor comparison made only from the \(X\)-seven wire generators and integer full diagonals must be obeyed by those values; the same statement holds for the \(Y\)-seven generators using the other realization. Any additive wire-only exclusion certificate at this scale must therefore involve the inner marks of **both** axes. This is a necessary condition on a restricted proof strategy, not a full compatible nine-point character or a no-go theorem for arbitrary spectra. No Lean formalization is claimed.
