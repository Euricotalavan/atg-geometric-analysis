# Interior hyperbolic marks obstruct Hilbert realization and prune book matchings

**Theorem (direct strict-comparison consequence).** A finite marked subset of real hyperbolic space not contained in one geodesic cannot embed isometrically in any real Hilbert space if one mark lies in the geodesic convex hull of the other marks. Equivalently, for such a noncollinear target the necessary condition is that every mark be extreme in its true Klein convex hull. This is a one-way intrinsic test, not a characterization of Hilbert or book realizability.

In particular a true H² quartet with one named site strictly inside the triangle of the other three cannot occur in two book pages even when spine labels are allowed. Nor can a true collinear triple together with an off-line point. These tests prune intrinsic double-page matchings without choosing a particular book chart.

## 1. A strictly positive zero-sum witness

Place a nonextreme mark P at the origin of the actual Klein ball. Euclidean convexity in these coordinates is exactly hyperbolic geodesic convexity, so select a support of other marks \(A_i\) with positive coefficients \(\alpha_i\) satisfying \(\sum_i\alpha_i k_i=0\), where \(k_i=\tanh r_i\,w_i\) is the Klein position, \(r_i=d(P,A_i)>0\), and \(w_i\) its actual unit tangent direction at P. The true tangent logarithm is \(v_i=r_i w_i\). Choose positive probability weights
\[
                 \lambda_i=
      \frac{\alpha_i\tanh r_i/r_i}{\sum_j\alpha_j\tanh r_j/r_j}.
\]
Then \(\sum_i\lambda_i v_i=0\). If their tangent directions are not all collinear, the elementary tangent variance identity and strict hyperbolic hinge comparison give
\[
 \sum_i\lambda_i d(P,A_i)^2
       =\sum_{i<j}\lambda_i\lambda_j\|v_i-v_j\|^2
       <\sum_{i<j}\lambda_i\lambda_j d_H(A_i,A_j)^2 .
\]
The last inequality is strict for at least one angled hinge, and weak for all others. Therefore the squared target distance matrix has a **positive** quadratic at the real zero-sum coefficients \(\lambda_i\) on these \(A_i\) and \(-1\) on P. This is impossible for any squared Hilbert distance matrix, whose zero-sum quadratic equals minus twice the norm square of the corresponding linear combination.

If the chosen support is collinear, P lies between two distinct true anchor marks A,B on their geodesic. Take any other marked point Q off that line, available because the full target is not collinear. Let \(P\) be at fraction \(0<t<1\) of the true \(A,B\) segment. Put \(a=(1-t)\delta_A+t\delta_B-\delta_P\) and \(b=\delta_Q-\delta_P\); \(\delta_X\) denotes the coefficient vector supported at X. The quadratic of \(a\) for squared distances is zero by actual one-dimensional distances. The mixed form is strictly positive:
\[
 a^{\mathsf T}D^2 b
 = (1-t)d(A,Q)^2+t\,d(B,Q)^2-d(P,Q)^2-t(1-t)d(A,B)^2 >0 .
\]
This is exactly the [strict negative-curvature chord inequality](R191-collinear-page-segregation-in-exact-hyperbolic-books.md) for the nondegenerate triangle \(A,B,Q\). Since \(b^{\mathsf T}D^2b=-2d(P,Q)^2<0\), the zero-sum vector \(a+\varepsilon b\) has positive quadratic for all sufficiently small \(\varepsilon>0\). This handles boundary nonextremality as well as interior nonextremality. All formulas use \(D^2\) for the entrywise squared-distance matrix.

## 2. True two-page and matching implications

The spine and any two open Euclidean-book pages unfold as one actual Euclidean plane. Any named interior-mark quartet, or three true collinear marks together with an off-line mark, must therefore use at least three different **open** pages if it is part of an exact book table. A spine label in such a quartet does not count as an open page and cannot remove the obstruction.

For a general-position eight-point H² target, proposed four-double page assignments may be filtered intrinsically as follows. Form a graph whose vertices are candidate unordered label pairs. Two disjoint pair-vertices may be linked only if their four-label union is strictly convex in the true Klein plane (this theorem), is not affinely coplanar on the true hyperboloid (the [strict common-cycle theorem](R191-strict-cycle-hilbert-rank-and-book-incidence.md)), and does not have a [forbidden symmetric quartet type](R191-symmetric-hyperbolic-quartet-planar-obstruction.md). One may further require its actual centered squared-distance Gram to be positive semidefinite of rank at most two. A viable partition must be a four-clique in this graph: its four pair-vertices are disjoint and exhaust the eight sites. A four-clique is only a surviving screen, not a common-spine realization. The true signed cross-product and spine conditions of [fixed-partition rigidity](R188-general-position-book-chart-rigidity-fixed-double-partition.md) must still pass.

Equivalently a direct local convexity rejection for one proposed double \((P,Q)\) and an exterior double \((A,B)\) is to work in the Klein chart centered at P: if the opposite ray to the actual Klein direction of Q lies strictly inside the positive cone of the two exterior directions to A and B, then P lies strictly inside the triangle \(QAB\), so the two pairs cannot share an unfolded plane. Rotate through all four choices for the possible interior point. This angular formulation is a purely target-intrinsic mask test and imposes no arbitrary folded chart.

No converse is asserted: strict convex position alone does not establish conditional negative type, Euclidean planarity, or any four-page realization.
