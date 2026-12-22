# Every five-site hyperbolic three-space table through one complete axis

**Theorem.** Let \(M\) have at most five points in curvature \(-1\) \(\mathbb H^3\). There is an actual complete hyperbolic geodesic \(L\) such that \(M\cup L\) has one compatible price over any fixed admitted field, by a finite product of genuine scaled hyperbolic books. All original positions and ambient distances are used at their original scale, not radially contracted. The same statement applies to tables contained in a totally geodesic copy of \(\mathbb H^3\) in some higher-dimensional hyperbolic space. No such statement is made for arbitrary six points.

This goes beyond both the restricted five-site quadric certificate and the earlier [book-product criterion](R188-entire-axis-and-transverse-rosters-by-hyperbolic-book-products.md) with an axis fixed in advance. Strict dominance of one Lorentz coefficient obstructs the former source but not the construction here.

## 1. A global sufficient angular condition with no radius or foot restrictions

Fix any actual complete \(L\) and off-axis points with true Fermi data \(z_i,r_i>0,\omega_i\); thus \(\omega_i\) are unit vectors in one common oriented normal plane. Put
\[
 A_{ij}=\cosh r_i\cosh r_j\cosh(z_i-z_j)-\sinh r_i\sinh r_j\ge1,
 \quad B_{ij}=2\sinh r_i\sinh r_j>0,\quad
 v_{ij}=(1-\langle\omega_i,\omega_j\rangle)/2.
\]
For \(F(u)=(\operatorname{arcosh}u)^2\), the true squared mixed distance is \(F(A_{ij}+B_{ij}v_{ij})\). Define its normalized book coordinate
\[
 W_{ij}=\frac{F(A_{ij}+B_{ij}v_{ij})-F(A_{ij})}{F(A_{ij}+B_{ij})-F(A_{ij})}.
\]
The function \(F\) is increasing and concave on \([1,\infty)\): its derivative extends at 1 and is \(2\int_0^\infty (u+\cosh s)^{-1}\,ds\), which is positive and decreasing. Thus
\[
                  v_{ij}\le W_{ij}\le1 .
\tag{1}
\]
If there are three off-axis directions and their convex hull contains 0, their three cyclic angle gaps (allowing duplicates) are at most \(\pi\); a larger gap would put them all in an open semicircle. Consequently these gaps are exactly their three smaller pair angles, and any two of them sum to at least \(\pi\). For \(a,b\in[0,\pi]\) with \(a+b\ge\pi\), \(\sin^2(a/2)+\sin^2(b/2)\ge1\). Therefore any two of the three \(v\)'s sum to at least one, so any two \(W\)'s sum to at least one, and the third is at most one. These are all three triangle inequalities, with the equality and antipodal cases allowed.

For completeness the three partition coordinates are exactly the triples \(W_i\in[0,1]\) satisfying those inequalities. Assign \(w_*=\max(0,\sum W_i-2)\) to the all-separate partition, \((\sum W_j-2W_i-w_*)/2\) to the two-block partition whose zero coordinate is \(i\), and \(1-(\sum W_i-w_*)/2\) to all-together. The weights are nonnegative and give the declared coordinates. For two points any one \(W\in[0,1]\) is the mixture of together/separate; zero or one point requires no mixed row.

In each partition factor use a genuine hyperbolic book, placing each off-axis point at its **same true foot and radius** in its designated sheet, and scaling that factor by the square root of the partition weight. All distances to the full \(L\) then agree exactly after taking the squared product, since the weights sum to one. For a pair the two possible unscaled squared rows are \(F(A_{ij})\) and \(F(A_{ij}+B_{ij})\) by the actual one-sheet/two-sheet unfolding; the weighted sum with coordinate \(W_{ij}\) is the desired original squared distance. The previously audited product construction supplies a **single** actual compatible character on this finite product of truly priced book factors under its fixed-field reserve hypotheses. This is neither averaging characters nor selecting a separate price per row.

## 2. The balanced axis in any five H³ marks

Deduplicate any repeated sites. With at most four distinct marks, choose a genuine axis through any two distinct marks so that at most two are off-axis, and use §1 (the smaller trivial menus are immediate). Now take five distinct actual future unit Lorentz vectors \(x_1,\ldots,x_5\) in \(\mathbb R^{1,3}\). They obey some nonzero homogeneous relation \(\sum_i\lambda_i x_i=0\). Both signs occur since all their time components are strictly positive. The support contains at least three indices: no two different future unit Lorentz vectors are proportional.

One sign class has at most two indices. Let \(L\) be the complete geodesic through those two actual marks, or, if the minority has only one label, through it and any other distinct label. The Lorentz two-plane spanned by these two distinct vectors has signature \((1,1)\); its Lorentz orthogonal complement \(N\) is the common Euclidean normal plane of the axis. The orthogonal projection of any off-axis \(x_i\) to \(N\) is \(\sinh r_i\,\omega_i\) in its true Fermi coordinates, and the projection of each on-axis mark vanishes. Project the original relation to \(N\). All remaining coefficients, after one global sign if needed, are nonnegative, since every chosen minority label was put on \(L\).

If at most two marks are off-axis, §1 finishes. Otherwise all three remaining marks are genuinely off-axis. At least one of their coefficients is nonzero because the support of the relation has at least three labels and the axis was chosen using exactly two of the labels. After multiplying their nonnegative coefficients by the strictly positive \(\sinh r_i\) and normalizing the nonzero sum, the projected relation therefore says exactly that 0 is in the convex hull of the three normal unit directions. Zero coefficients cause no difficulty: two positive supporting directions can simply be opposite. Formula (1) and the global three-direction criterion now apply at the actual \(z_i,r_i\), with no smallness condition. The pricing includes the entire selected axis and hence the full original five-site table.


**Review status.** Independent mathematical review passed on the sign and degeneracy cases, the angular inequalities, and the partition weights. The root review also checked the actual R188 product-price dependency. Analytic theorem, not Lean-formalized.
