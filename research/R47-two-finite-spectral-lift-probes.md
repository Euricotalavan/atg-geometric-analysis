# R47: Two different finite probes for a spectral lift

[R46](R46-sharp-three-tree-representation.md) realizes the hyperbolic nine-point table in a metric product. There are two different spectral questions: realizing just the nine points, or preserving the entire labeled convex hull of that specific product. Symmetry helps the first question but obstructs a proposal for the second.

## A sufficient symmetric test for the nine marks

Let one four-party spectral point have the six physical outer wire distances \(H=h_{22}\) for adjacent pairs and 4 for opposites, and let its actual full data be invariant under the dihedral permutations of the four labels. By [Zhou, v3, Theorem 3.15(2)](https://arxiv.org/html/2611.38525v3), these permutations extend to isometries of the canonical convex hull. They act on the marked segments, since such an isometry fixes every iterated segment if it fixes every outer label.

Write \(X_1,Y_1\) for the positive radius-1 marks on the forced opposite segments and keep \(Y_2\) for an outer endpoint. It suffices to verify in this hull:
\[
\text{the diagonal midpoints coincide},\qquad
d(X_1,Y_1)=h_{11},\qquad d(X_1,Y_2)=h_{12}.
\]
The isometries supply the other signs and the exchange of the axes. The fixed outer distances supply the remaining mixed type, and the segment proportions give the axial distances. Inserting the new marks in the same spectral hull preserves the normalized restriction at its actual outer scale (Zhou, Lemma 3.18). This is sufficient; no claim is made that a solution must be dihedrally invariant or that spectral points can be averaged over this group.

Even full dihedral price symmetry alone does not force the midpoints to coincide. In a Euclidean spectral space take
\[
X_\pm=(\pm 2,0,a),\qquad Y_\pm=(0,\pm 2,-a),\qquad a=\tfrac12\sqrt{H^2-8}.
\]
The same outer wire distances hold and the isometries of this configuration preserve the Euclidean spectral prices. Its two midpoints are separated by \(2a>0\). This countercontrol uses its own induced scale; no comparison of its scale with \(2H\) is needed.

## A necessary asymmetric test for this particular product hull

For the R46 factor speeds \(a,b\) set \(D=(a-b)^2=2(2w^2-S)>0\). At radius \(r_0=1/4\) all projections are still on their initial trunks. In tree 0, a like-sign cross pair connects along one shared trunk; in trees 1 and 2 it connects along two separate trunks. For opposite signs the roles reverse. Adding the orthogonal plane and using total speed 1 gives
\[
d(X_{+r_0},Y_{+r_0})=r_0\sqrt{2-D},\qquad
d(X_{-r_0},Y_{+r_0})=r_0\sqrt{2+D}.
\]
For instance, the like-minus-unlike difference of the squared tree contributions is
\(r_0^2\bigl(2(a+b)^2-4w^2-2(a-b)^2\bigr)=-2Dr_0^2\).
The distances are about \(0.347035\) and \(0.359954\) respectively. All three small marks lie on the already fixed opposite segments, uniquely pinned by their two endpoint distances \(7/4,9/4\). A full outer price symmetry reflecting the \(X\) axis would extend to the hull and force these two distances equal. Thus no such symmetric anchor preserves this entire marked product hull; this does not rule it out for the original nine-point table, which has no radius-\(1/4\) labels.

## A stable readback from upper caps

On either diagonal, let \(p_s\) be the signed radius-\(s\) mark. If a point \(z\) has its two endpoint distances at most \(2+s+\epsilon\) and \(2-s+\epsilon\), CAT(0) squared-distance convexity, with interpolation parameter \((2+s)/4\), gives
\[
d(z,p_s)^2\le (4-s^2)\epsilon+\epsilon^2.
\]
In particular the exact endpoint caps force the mark. This also bounds the error in reading any mixed distance from relaxed axial caps, by the sum of the two position errors. One can therefore test canonical-hull distances by weighted graph-location minima on a **single fixed outer point** (Zhou, Theorems 3.14 and 3.19); replacing the fixed point at each comparison invalidates the test. The bounds give no construction of a passing outer point.
