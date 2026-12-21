# R67: Two four-site star tests are equivalent to the five-site book

Fix a field. On four sites \(A,C_1,C_2,C_3\), start with a **genuine** spectral point in physical units, with
\[
 d(A,C_i)=\sqrt2,\qquad d(C_i,C_j)=2 \quad (i\ne j).
\]
In its canonical closed convex hull, let
\[
 F_0=\min_z\sum_i d(z,C_i),\qquad
 F_1=\min_z\left[d(z,A)+\sum_i d(z,C_i)\right].
\]
These are attained assisted costs for two graphs consisting of three or four unit wires from an auxiliary vertex, by [Zhou, Theorem 3.19](https://arxiv.org/html/2611.38525v3). They are geometric network costs, not the shared-label prices of these subsets.

**Criterion.** A spectral realization of the five-site three-page book exists over the field if and only if there is a four-site spectral point as above with
\[
 F_0=3,\qquad F_1=1+2\sqrt2.
\]

## From the two costs to a half-book

Every \(z\) has \(\sum_i d(z,C_i)\ge3\), from the three triangle inequalities for the tip pairs. If \(F_0=3\), its minimizer \(o\) lies on all three tip-pair segments, and all three distances \(d(o,C_i)\) equal \(1\). Write \(D=d(o,A)\). The CAT(0) midpoint inequality with endpoints \(C_i,C_j\) gives \(D\le1\).

Set \(t=1/\sqrt8\). Let \(z_t\) be the point at fraction \(t\) of the way from \(o\) to \(A\). Squared-distance convexity gives \(d(z_t,C_i)^2\le 1+t-t(1-t)D^2\), and \(d(z_t,A)=(1-t)D\). Therefore
\[
 F_1\le g(D)=3\sqrt{1+t-t(1-t)D^2}+(1-t)D.
\]
For \(0\le D<1\), \(g'(D)>0\): its sign is that of
\[
 1-\frac{3tD}{\sqrt{1+t-t(1-t)D^2}},
\]
whose fraction is increasing in \(D\) and equals \(1\) at \(D=1\). Since \(g(1)=1+2\sqrt2\), the required \(F_1\) forces \(D=1\).

Now each triangle \(A C_i C_j\) is flat. One way to verify the equality case is to compare the angles at \(o\) between \(oA\) and \(oC_i,oC_j\). Both are at most \(\pi/2\) by comparison; together they are at least \(\pi\) because \(o\) lies between the two tips. Both equal their comparison angle \(\pi/2\), giving a flat triangle \(AoC_i\) by the flat-triangle lemma ([Bridson–Haefliger, II.2.9](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/bridsonhaefligerx.pdf#page=204)). At \(C_i\) its \(45^\circ\) angle is also the comparison angle in the larger \(A C_i C_j\), so that triangle is flat by the same lemma. In each such flat triangle the two constituent right triangles lie on opposite sides of \(Ao\). Thus the three triangles \(AoC_i\) agree exactly on the common side \(Ao\), and any pair of points in the union lies in a single flat \(A C_i C_j\). The union is convex and is a Euclidean half-book.

Use coordinates with \(o=(0,0)\), \(A=(1,0)\) and each \(C_i=(0,1)\) in its page. Set \(r=1/4\), take spine coordinates \(1/2\pm r\) and mark \((1/2,r)\) in each page. These marks lie inside the three right triangles, with spine–spine and tip–tip distances \(2r\), and anchor–tip distances \(\sqrt2r\). Restrict the genuine price system to these five marks and divide physical prices by \(r\). No unproved product operation is used.

## Necessity

Given a five-site spectral book, restrict to one anchor and the three tips. Their canonical convex hull is the above half-book. Its common tip midpoint shows \(F_0=3\). For \(F_1\), projection to the common spine weakly improves the objective. At \((s,h)\) in a page, the distance to the tip of that page and to a tip off that page sum to at least \(2\sqrt{1+s^2}\), by convexity in the vertical coordinate. The third tip contributes at least \(\sqrt{1+s^2}\), and \(d(A,z)\ge1-s\). On the spine equality holds in these bounds, so
\[
 F_1=\min_{0\le s\le1}\left(1-s+3\sqrt{1+s^2}\right)=1+2\sqrt2,
\]
attained at \(s=1/\sqrt8\).

The two conditions distinguish familiar controls. The Euclidean tetrahedron of [R65](R65-euclidean-chart-nonamalgamation.md) has \(F_0=2\sqrt3\); its distinct tip-pair midpoints cannot give \(F_0=3\). A real-tree control with three unit arms and one arm of length \(\sqrt2-1\) has the prescribed wires and \(F_0=3\), but \(F_1=2+\sqrt2\) (the root minimizes the four-tip sum). Neither realizes the criterion. The equivalence specifies a smaller, two-test target; it does not produce the required four-site spectral point.
