# R52: Deleting the center still does not permit a finite Hilbert point-gluing model

Delete the center from the \(r=1\) nine-point hyperbolic table, retaining the eight signed radius-1 and radius-2 labels on the two axes. There is no isometric realization of this eight-point table in a finite tree of convex Hilbert blocks glued at points. This statement permits the two opposite-segment midpoints to be different and imposes no spectral normalization. It is not an obstruction for arbitrary spectral spaces.

Write \(L=h_{11}, J=h_{12}, H=h_{22}\). In particular \(L<2,\ J<L+1\) and \(H+L\ne 2J\), as can be checked using the rational brackets in [R41](R41-hyperbolic-nine-cross-routing-gap.md). The four inner marks \(X_\pm,Y_\pm\) have opposite distances 2 and mixed distances \(L\). The outer marks on a given axis extend the ordered inner segment by a unit at each end.

## The four inner marks must lie in one block

In a tree of point gluings, an edge cut in the block tree separates the glued space through its port. All distances between the two sides add through that point. Assign a mark belonging to several blocks to any such block, which does not invalidate the through-port equality. If a block-tree edge splits the inner marks two and two, the sums of the two possible cross pairings must be equal. A split with one mark of each axis on either side gives unequal sums \(4\) and \(2L\). For a split by axis, write \(q\) for the port. The two horizontal inner marks have equal distance to \(q\), because their distances to either vertical inner mark are equal; likewise for the two vertical marks. An outer mark cannot cross the split away from its same-axis inner marks: if it did, the port would lie on the outward length-1 subsegment, and its distances to those two inner marks would differ by 2. Thus the outer marks stay on their respective sides. The inner–inner and outer–outer cross sum must now equal the two inner–outer cross sum, implying \(L+H=2J\), also false.

In a finite tree with four marked units of weight there is a block such that each hanging branch contains at most two marks, obtained by moving toward a branch with more than half the total weight until none remains. The forbidden two–two split improves this bound to at most one mark per branch. If an inner mark is strictly outside the resulting block, its outer continuation lies in the same branch, because its geodesic to its opposite inner mark passes through the inner mark before the branch port. Any other-axis inner mark is outside this branch; its distance to the continuation would then be its distance to the inner mark plus 1. This forces \(J=L+1\), a contradiction. A mark equal to the port is already in the block. Hence all four inner marks lie in this one Hilbert block.

## The only possible shape and its failure

In the central block the two unit half-segments have unit directions \(e,f\) and midpoint displacement \(w\). The four equal inner cross squared distances are
\[
\|w+\sigma e-\tau f\|^2=L^2\qquad(\sigma,\tau\in\{-1,1\}).
\]
Comparing signs gives \(w\perp e,f\) and \(e\perp f\), so \(z^2=\|w\|^2=L^2-2>0\). In particular the two axis lines are skew and distinct. Convexity of the central block and uniqueness of geodesics make each outward arm a straight core piece until its exit port, then a tail with length \(2-a\) if its cap radius is \(a\). If an outer mark is already in the block take \(a=2\). The ports of different arms are distinct, and a tree of blocks permits no shortcut between such tails.

An outer mark at cap \(a\in[1,2]\) has distance \(2-a+\sqrt{a^2+1+z^2}\) to either inner mark of the other axis. This function is strictly decreasing in \(a\), so the common value \(J\) forces all four caps equal to a value \(t\). The outer cross distance then gives
\[
H=4-2t+\sqrt{2t^2+z^2},
\qquad t=(4-H)+\sqrt{\frac{(4-H)^2+z^2}{2}} .
\]
The smaller root fails the unsquared equation: it gives \(2t-K=K-\sqrt{2(K^2+z^2)}<0\), where \(K=4-H>0\). The resulting mixed distance is \(2-t+\sqrt{t^2+1+z^2}\approx2.436564<J\approx2.444429\). Exact interval verification is short: the R41 brackets give \(1.25950<t<1.25952\) and \(z^2<0.29031\). Thus \(2-t+\sqrt{t^2+1+z^2}<0.74050+1.69620=2.43670< J\), with \(1.25952^2+1+0.29031<1.69620^2\). This is the contradiction.

The skew model constructed with this forced \(t,z\) does realize all the remaining distance types except \(J\), and can itself be given a spectral price system by Euclidean realization and point gluing. It is therefore a genuine near-control, not an exact eight-mark witness. We do not assume it has the same outer scale \(2H\) as the planar models. The result rules out this entire metric gluing architecture for the center deletion, without ruling out eight-mark or nine-mark spectra beyond it.

### Optional small-block extension

The argument also permits blocks of at most four points in addition to Hilbert blocks, provided every actual glue port and every retained label in a small block counts among those points. The same block-tree argument finds one block containing all four inner marks. If a small block is that block, those four exhaust it; an outer continuation must attach at one of them. Its own inner mark is at distance 1, while all other inner marks are more than 1 from that inner mark. The attachment must therefore be its own inner mark, again forcing \(J=L+1\). If the central block is Hilbert the preceding proof applies. This extension does not allow a richer completion of a small block to contribute extra glue ports or labels.
