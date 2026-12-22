# R167 independent 27-wire route filter and a metric-only completion test

## Necessary occupancy

Let \(Z\) be eight distinct hyperbolic-plane sites, not all on one geodesic. Suppose some labeled points in a literal Euclidean book with at most four pages match at least 27 of the 28 distances. Designate one omitted edge \(uv\); if all distances match, pad by designating an arbitrary edge. The two seven-sets \(Z\setminus\{u\}\) and \(Z\setminus\{v\}\) are exact. R157d excludes five collinear sites in this eight-site configuration, so both sevens are noncollinear and neither admits five sites in a planar unfolding. This use of R157d requires that the entire target be noncollinear; no claim is made about the all-collinear case.

In either seven-set let \(s\) be the number of sites on the spine, and let \(n_1,\ldots,n_4\) count strictly open-page sites, with empty pages allowed. Every two-page union plus the spine is planar, so \(s+n_i+n_j\leq4\). Complementary pairs give \(7+s\leq8\). If \(s=1\), both complementary pair bounds must be equalities, implying \(n_i+n_j=3\) for every pair, impossible for integers. Thus \(s=0\). If a page has at least three open sites, all other counts are at most one and the total is at most six (the still larger first count forces fewer). Hence the seven-set has occupancies \(2,2,2,1\).

Together the two seven-sets contain all eight sites, so none is on the spine. Adding the omitted vertex back to either seven gives exactly one of:
1. \(2,2,2,2\), with either an internal or a cross-page omitted wire.
2. \(3,2,2,1\), with both endpoints of the omitted wire in the triple page (deleting any other endpoint could not recover the required seven-set occupancy).

This is necessary, not sufficient. For a fixed designated pair there are 105 partitions of the first type and 90 of the second, before any distance test. In the first type, three intact two-double quartets are required when the omission is internal, and five when it is cross-page. In the triple case five such planar tests are available: the double–double quartet, and each double with either intact two-element choice in the triple.

## Exact completion test for either type

The following test applies to any true metric table on eight labels with one designated omission and one of the typed partitions above; it needs no hyperbolicity or differentiability. It answers existence in that partition **with strictly positive open-page heights** and validates all retained wires at once.

Choose a double page containing neither endpoint of the omitted wire. Its two labels \(A,B\) have all their feeds, and such a page always exists in both types. Set \(L=d_{AB}>0\), \(A=(0,0), B=(L,0)\). Unfold each of the other three pages against the anchor page. The six nonanchor labels each have at most two choices:
\[
x_i=\frac{d_{Ai}^{\,2}-d_{Bi}^{\,2}+L^2}{2L},\qquad
p_i=\left(x_i,\ \pm\sqrt{d_{Ai}^{\,2}-x_i^2}\right).
\]
Reject a negative radicand and count a zero only once. Test all at most \(64\) sign branches. In each branch check the retained within-page wires among the six using ordinary Euclidean distances. Distinct labels in different pages may have the same unfolded image; the test does not identify them.

On the graph of retained cross-page wires among the six define
\[
K_{ij}=\frac{d_{ij}^{\,2}-|p_i-p_j|^2}{4}.
\]
Require all \(K_{ij}>0\). The graph is \(K_{2,2,2}\) with at most one edge removed, or \(K_{3,2,1}\) with no edge removed. In either case it is connected and has a triangle. For a retained triangle \(i,j,k\) the only possible positive heights satisfy
\[
h_i=\sqrt{K_{ij}K_{ik}/K_{jk}},\qquad
h_j=K_{ij}/h_i,\qquad h_k=K_{ik}/h_i.
\]
Propagate \(h_\ell=K_{\ell q}/h_q\) along any spanning tree growing from the triangle, and check \(h_rh_s=K_{rs}\) on every retained edge. This gives either no positive solution or the unique one, even if some folded positions coincide. For \(K_{2,2,2}\) minus one edge the triangle can avoid the removed edge by changing one endpoint within its double, and connectivity survives (the removed edge has a two-edge bypass through the third page).

Finally choose one of the six indices \(i_0\). Solve
\[
n\cdot(p_i-p_{i_0})=h_{i_0}-h_i,\quad |n|=1,\qquad
c=h_{i_0}+n\cdot p_{i_0},
\]
and test \(n\cdot A>c,\ n\cdot B>c\). After checking consistency, a rank-two linear system gives at most one candidate, and rank one intersects a line with the unit circle (keep possible tangency). Rank zero would make all six \(p_i\) coincide, impossible because at least one nonanchor double has a retained positive within-page length. No strict sign is inferred from rounding.

**Necessity and sufficiency.** The actual spine in a common unfolding is \(n\cdot p=c\) with the anchor page on the positive side, and the six images on the negative side with heights \(c-n\cdot p_i\). Reflection of one of two negative-side images across that line adds \(4h_i h_j\) to their squared Euclidean distance. This is exactly the cross-page correction, proving necessity of the product and spine tests. Conversely place the anchor pair in the positive half-plane, and place each other group in its own copy of the negative half-plane with the common spine. The anchor wires follow from the two circle feeds, the other within-page retained wires were tested, and all retained cross-page distances follow from the same reflection formula. All retained squared lengths are nonnegative, so equality gives the actual distances. The omitted length can then be computed using its own within-page or cross-page formula. If its endpoints are in one page and coincide, reject if the problem requires all eight book marks to be distinct.

Thus the gate is an exact finite recognition criterion for the specified 27-wire **metric** problem, not a construction with 27, a global upper bound, a pricing claim, or an identifier of compatible spectral data. For a purported analytic/numerical candidate, interval separation can exclude a branch, whereas accepting equality requires exact identities or a verified root, not small numerical residuals.
