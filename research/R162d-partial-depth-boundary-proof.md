# R162d: a finite partial-depth boundary exclusion for one eight-label schedule

Let \(S=(\lambda,0)\) be the spine label of a literal Euclidean book. Seven other labels have book coordinates \((x_i,h_i)\), \(h_i\ge0\), in page schedule \((1,2,3,4,3,2,1)\); height zero means the label lies on the actual spine, regardless of its page tag. A row is retained when the corresponding book distance equals its distance in a single marked hyperbolic plane. Assume all seven \(S\)-rows are retained. Assume among the 21 non-\(S\) rows only \(\{1,7\},\{2,6\},\{1,5\}\) may be omitted; a subset of these omissions is allowed. Keep \(x_1=-1\), and put \(x_2,\ldots,x_7\) and \(\lambda\) in closed intervals of radius \(10^{-6}\) around
\[
(-.4915870922931583,\ 2.327027660045367,\ -4.154877197887842,\ -7.439661218284473,\ -4.965148934835604,\ -1.525621980238431),\qquad
15.384615384615385,
\]
respectively. Then:
* If some but not all \(h_i\) vanish, the zero set must be the singleton \(\{2\}\) or \(\{3\}\), without any upper bounds on the other heights.
* In the first case \(\max_i h_i>.4\); in the second case \(\max_i h_i>.25\).
* Consequently there is no sequence of all-positive configurations with these retained rows, and \(0<h_i\le .25\), tending to the height boundary in this closed longitude box. This last conclusion uses the independently proved R161 simultaneous-collapse determinant, not merely exclusion of nonzero boundary profiles.

This does not assert that any positive profile exists, does not address other longitude chambers, and is not a 25- or 26-wire construction.

## 1. Geometry of a zero height

Any three distinct retained collinear book sites become collinear in the hyperbolic plane by the saturated triangle inequality. A further site having a Euclidean, strictly off-line coordinate in a common unfolding cannot have all three corresponding planar distances: strictly negative curvature makes its distance to the interior axial point strictly smaller than the Euclidean comparison distance between the same endpoints. This is the strict comparison in a nondegenerate hyperbolic triangle, and the triangle really is nondegenerate since the off-line site's two distances to the comparison axial endpoints obey both strict triangle inequalities.

Let \(C\) be the set of collapsed labels. If a positive-depth site retains two edges to distinct members \(c,c'\) of \(C\), then their mutual edge must be omitted, by applying the preceding paragraph to \(S,c,c'\) and the positive site. The omitted-edge graph is triangle-free. If \(3\le |C|\le6\), each positive site thus retains at most two neighbors in \(C\), requiring at least \((7-|C|)(|C|-2)>3\) omissions, impossible. If \(|C|=2\) and their mutual edge is retained, each of the five remaining labels would have to omit at least one edge to the pair; hence the collapsed pair belongs to the stated omission list.

For a collapsed \(c\), suppose two positive \(i,j\) belong to different pages, have \(x_c<\min(x_i,x_j)<\max(x_i,x_j)<\lambda\), and all three \(ci,cj,ij\) are retained. In the two-page unfolding the \(ij\) chord crosses the open spine segment \(cS\) at an interior point, giving a nondegenerate Euclidean quartet with crossing diagonals. It is not hyperbolically realizable: put \(Z'\) at the corresponding interior position on the hyperbolic \(cS\). Strict triangle comparison applied from \(i\) and \(j\) gives \(d_H(i,Z')+d_H(j,Z')<d_E(i,Z)+d_E(j,Z)=d_E(i,j)\), contradicting the retained \(ij\) length. For a single collapsed \(c\in\{1,4,5,7\}\) use \((i,j)=(2,3)\); for \(c=6\) use \((1,3)\). For pairs \(\{1,7\},\{2,6\},\{1,5\}\) apply those same obstructions, choosing \(c=1,6,5\), respectively. The required cross-page pairs remain positive and do not use an omitted edge. Thus only one of \(2,3\) may collapse.

## 2. Exact angular coefficients and rank at the remaining boundary

For \(d_i=\lambda-x_i>0\), let \(L_i=\sqrt{d_i^2+h_i^2}\), \(\phi_i=\arctan(h_i/d_i)\ge0\). Write \(s_{ij}=+1\) for different pages and \(-1\) otherwise, and let \(D_{ij}\) be the literal book distance. With the folded Euclidean opening \(\alpha_{ij}=\phi_i+s_{ij}\phi_j\), one has
\[
D_{ij}^2-(L_i-L_j)^2=4L_iL_j\sin^2(\alpha_{ij}/2).
\]
The same expression is valid for zero height. Choose oriented arguments \(\theta_i\) of the hyperbolic directions at \(S\), with \(\theta_a=0\) for \(a=4\). For every retained \(ij\), hyperbolic law of cosines and the mean value theorem for \(z\mapsto\cosh\sqrt z\) give
\[
\left|\sin\frac{\theta_i-\theta_j}{2}\right|
=k_{ij}\left|\sin\frac{\alpha_{ij}}2\right|,\qquad
k_{ij}^2=\frac{L_iL_j\,\operatorname{sinhc}(\xi_{ij})}{\sinh L_i\,\sinh L_j},\qquad
|L_i-L_j|\le \xi_{ij}\le D_{ij},
\]
where \(\operatorname{sinhc}(u)=\sinh(u)/u\), extended to \(1\) at \(0\). If \(\alpha_{ij}=0\), both angular differences vanish modulo \(2\pi\), and one may choose \(\xi_{ij}=|L_i-L_j|\) and use the same coefficient below. If \(\alpha_{ij}\ne0\), hyperbolic angle comparison gives the principal hyperbolic opening at most \(|\alpha_{ij}|\), hence \(0<k_{ij}\le1\). Every \(ai\) is retained and across pages; \(|\theta_i|\le\phi_i+\phi_a\) on the chosen principal branches, so that all actual differences \(\theta_i-\theta_j\) are strictly between \(-\pi\) and \(\pi\) on the checked boxes (\(\max h_i\le .4\), all \(d_i>13\)). In particular there is no ambiguity from reducing pair differences modulo \(2\pi\).

For any retained pair it follows that
\[
\theta_i-\theta_j=\eta_{ij}\,\mathcal K_{ij}(\phi_i+s_{ij}\phi_j),\qquad
\mathcal K_{ij}=k_{ij}\frac{\sin(\alpha_{ij}/2)}{\alpha_{ij}/2}
\frac{\arcsin w_{ij}}{w_{ij}},\quad
w_{ij}=k_{ij}|\sin(\alpha_{ij}/2)|,
\]
with signs \(\eta_{ij}\in\{\pm1\}\) and both quotient factors interpreted as \(1\) at zero. The sign in a zero row can be assigned arbitrarily. The last two factors have product in
\[
\left[1-B_{ij}^2/24,\ (1-B_{ij}^2/4)^{-1/2}\right],
\qquad B_{ij}=H_i/d_i+H_j/d_j
\]
for independent height bounds \(0\le h_i\le H_i\), by the elementary sine Taylor inequality and the derivative bound for \(\arcsin\) on \([0,B_{ij}/2]\). The \(\alpha_{ij}=0\) convention lies in this interval independently of the comparison at zero.

Eliminate \(\theta_i\) with the six \(a\)-rows, so
\[
\theta_i=\sigma_i\mathcal K_{ia}(\phi_i+\phi_a)\quad(i\ne a).
\]
The sign \(\sigma_1\) can be fixed at \(-1\) by reversing all arguments, also if that row is zero. Use the retained seven further rows
\[
(1,3),(1,6),(2,3),(2,5),(3,5),(3,6),(3,7).
\]
The resulting linear system in the actual angles \(\phi_i\) has coefficients depending on depths, but every coefficient is enclosed uniformly by the asserted bounds. To avoid tiny entries multiply every row by \(e^\lambda\); for the \(k\) factor use the identity
\[
e^{2\lambda} k_{ij}^2=
\frac{4e^{-(\delta_i+\delta_j)}L_iL_j\operatorname{sinhc}(\xi_{ij})}
{(1-e^{-2L_i})(1-e^{-2L_j})},\qquad
\delta_i=L_i-\lambda=-x_i+\frac{h_i^2}{L_i+d_i}.
\]
The longitude intervals are separated, so lower bounds on \(|\delta_i-\delta_j|\) used in the literal tape are positive. The \(\operatorname{sinhc}\) factor is increasing on \([0,\infty)\); its endpoint arguments in the tape enclose the mean-value argument via \(|L_i-L_j|\le\xi_{ij}\le D_{ij}\le\sqrt{(x_i-x_j)^2+(H_i+H_j)^2}\).

The exact Q54 checker \(\texttt{atg-r162-partial-depth-boundary-q54.mjs}\) checks all \(32\cdot128=4096\) star and residual sign patterns for each claimed case, with \(H_c=0\) and \(H_i=.4\) if \(c=2\), or \(H_i=.25\) if \(c=3\), for the others. Once the column \(c\) is removed because \(\phi_c=0\), it exhibits a nonsingular \(6\times6\) minor of these seven rows for every sign pattern, possibly a different deleted row for different patterns. The weakest verified absolute lower bound exceeds \(9,000,000\) when \(c=2\) and \(55,000,000\) when \(c=3\), with the common row scaling above. Arithmetic is directed fixed-point integer rounding; the exponential series uses 168 terms beyond the constant and twice the first omitted term as an upper-tail allowance on the stated argument domain. Consequently only \(\phi_i=0\) for every \(i\) is possible in those cases, eliminating all nontrivial partial-collapse profiles in the corresponding height caps.

Finally, if a sequence tends to the height boundary in the common \(.25\) box, take a subsequence in the compact book-coordinate box; normalize the hyperbolic \(S\) by an isometry, so the bounded \(S\)-radii place all images in a compact set. In the limit the retained rows persist. A positive limiting height contradicts sections 1–2. If all limit heights vanish, the R161 determinant, for the very same seven \(S\)-rows, six \(a\)-rows and seven further rows, forbids that positive sequence after division by its maximum height. The exactly collinear all-zero table itself is not excluded.


Independently reviewed in the stated scope, including the directed replay where applicable.
