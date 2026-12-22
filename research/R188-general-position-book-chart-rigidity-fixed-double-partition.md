# Intrinsic rigidity of a fixed four-double book partition

**Result.** Fix the complete distance table of eight hyperbolic-plane marks in general position (no three collinear), and prescribe a partition of the labels into four pairs. If this table is realizable in a standard Euclidean four-page book with those exact open-page doublets, the realization is unique up to a book isometry (including page relabeling). This is an intrinsic statement: no raw folding signs, anchor line, page coordinates or spine orientation are preassigned. Consequently an exact general-position eight-table has at most the 105 possible pair partitions as discrete book realizations; this is not uniqueness of the partition, nor a global existence/no-go theorem. The same proof applies to any number of prescribed open double pages with at least three exterior doublets.

## 1. Necessary local signed cross products and the key uniqueness

Gauge the first page with its two anchors at \(A=(0,0),B=(L,0)\) in a Euclidean unfolding chart. Unfold each other page separately across the actual spine into the complementary half-plane. For each exterior label p its anchor distances determine a raw x-coordinate \(x_p\) and absolute y-coordinate \(y_p>0\) by the two usual Euclidean circles. Positivity is strict: zero would make the already exact triple A,B,p collinear. In an exterior pair i, the known within-page distance fixes the product of the two ordinate signs, since the two possible values differ by \(4y_p y_q>0\) in squared distance. Write the actual ordinate as \(\sigma_i\varepsilon_p y_p\) for chosen fixed relative signs \(\varepsilon_p\in\{\pm1\}\) within each pair, and unknown overall sign \(\sigma_i\).

For distinct exterior pairs i,j, and one label p,q respectively, define the intrinsic scalar
\[
 C_{pq}=\frac{d(p,q)^2-(x_p-x_q)^2-y_p^2-y_q^2}{2y_py_q}.
\]
Since both raw points lie on the opposite open side of the same spine from A,B, the actual cross-page metric reflects exactly one raw point across the spine. The difference between the actual squared distance and the raw planar squared distance is \(4h_ph_q\), with true unsigned heights \(h_p,h_q>0\). Hence for the true sign product \(\xi=\sigma_i\sigma_j\) the \(2\times2\) matrix
\[
 A_\xi=(C_{pq})+\xi\,(\varepsilon_p)_p(\varepsilon_q)_q^{\mathsf T}
      =2\,(h_p/y_p)_p(h_q/y_q)_q^{\mathsf T}
 \tag{1}
\]
is rank one and entrywise positive.

There cannot be two choices of \(\xi\) making \(A_\xi\) have rank at most one if an exact realization exists. Only the actual choice needs to be positive. Indeed their difference has rank one and is a nonzero outer product of the two displayed sign vectors. Two nonzero rank-one matrices with rank-one difference share their column line or their row line: otherwise both the two column factors and the two row factors are independent, giving rank two. If the alternative matrix is zero, its difference with the actual positive rank-one matrix has the actual columns and rows and the same reasoning below applies. In the shared-column case, that line must be the column line of the difference, so the sign vector of pair i is a multiple of its positive actual height-ratio column in (1). Thus both raw ordinates of pair i have the same sign, and its two true heights divided by absolute ordinates are equal. The shared-row case gives the same conclusion for pair j.

This last geometry is impossible in an exact general-position book fit. For a same-sign exterior pair with common ratio \(k=h_p/|y_{\rm raw,p}|>0\), its two points lie on the line with equation
\[
 (n\cdot x-h)+k\,\mathrm{sgn}(y_{\rm raw,p})\,y=0,
\]
where \(n\cdot x=h\) is the spine and the anchors have \(n\cdot x>h\). If the AB baseline \(y=0\) is not parallel to the spine, this pair's supporting line goes through their common intersection (it can coincide with the AB line). Either these two supports coincide, making a forbidden collinear quartet, or they meet only at that spine point, outside both active segments because all heights are positive. In the latter case the unfolded four points are in convex position: if one endpoint were strictly inside the triangle of the other three, its own segment's supporting line would meet the other segment in its interior, by extending the ray from its mate through the interior point. There are no three collinear in the unfolded quartet by the matched hyperbolic triangle lengths. A convex unfolded quartet is impossible by strict hyperbolic diagonal comparison. If the AB baseline is parallel to the spine, the displayed equation gives a line parallel to AB (the spine offset is nonzero), distinct from AB by the strict opposite-side positions, and again the quartet is convex. This proves uniqueness of each relative sign product.

## 2. Recover the spine and all physical coordinates

With at least three exterior pages, the uniquely determined relative signs from (1) fix all raw chart ordinates up to a single common Euclidean reflection across AB. After this gauge choice take one representative on each of three distinct exterior pages. Their three positive cross gaps \(B_{pq}=4h_ph_q\) give the absolute heights, for example
\[
 h_r=\tfrac12\sqrt{B_{rp}B_{rq}/B_{pq}} .
\]
Every other exterior label gets its height by one positive cross product with a representative on a different page. All are intrinsic once the raw sign gauge has been fixed.

The exterior raw positions include a noncollinear triple. In fact if any two exterior pairs lie on the same raw line, its reflection in the spine (to unfold one of these pairs against the other) either coincides with it, giving a collinear quartet, or is parallel or meets it only at the spine, giving the same forbidden convex quartet as above. Thus the union of any two exterior pairs contains three noncollinear raw positions. At these three positions the affine function \(x\mapsto h-n\cdot x\) takes the now known unsigned depth values; three noncollinear points uniquely fix that affine function, so fix the actual spine and oriented unit normal. All physical page-longitudinal positions and heights now follow, up to the common Euclidean gauge and the prescribed page relabeling.

There is also a single intrinsic formula for the sign product. Let \(\Gamma=\varepsilon_j^{\mathsf T}\operatorname{adj}(C)\varepsilon_i\) for this \(2\times2\) cross block. Then
\[
 \det A_\xi=\det C+\xi\Gamma .
\]
In every exact fit \(\Gamma\ne0\): if it vanished, the actual zero determinant would give \(\det C=0\) and both candidate matrices would have rank at most one, the excluded case in §1. Thus an exact fit requires \((\det C)^2=\Gamma^2\) and recovers \(\xi=-\det C/\Gamma\) without a sign search. Positivity of the actual rank-one matrix and compatibility of its sign products across exterior pages still have to be checked.

These conditions give an exact sign-recovery screen for any fixed candidate table. After the relative signs are recovered, verify their global consistency, recover the heights from the positive products, and check their common affine unit-normal spine and all corresponding distances. They are not asserted to hold for any new eight-point table, and they do not compare distinct prescribed partitions.
