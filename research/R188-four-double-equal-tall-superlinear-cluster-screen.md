# Superlinear longitude escape for equal-tall four-double books

**Result (necessary limiting layouts).** Consider any sequence of exact eight-point curvature \(-1\) H² tables in a four-open-page Euclidean book with two marks per page. Suppose the heights are \(H(1+o(1))\), \(H\to\infty\), and the spine-longitude span \(W\) satisfies \(W/H\to\infty\). Translate the minimum longitude to zero, divide longitudes by W, and pass to their limits. Call a page *wide* if its two limiting longitudes differ, *collapsed* otherwise. Then there is at most one wide page, and the possible limiting layouts are restricted as follows:

* If all four pages collapse, exactly three pages have the same center at one extreme, and the remaining page is at the other extreme.
* If one page is wide and the three collapsed centers are not all equal, they occupy its two endpoint positions with multiplicities 2 and 1. The wide page has endpoints at the two global extremes.
* If one page is wide and the three collapsed centers agree, their common center belongs to its closed spanning interval. In particular any third limiting longitude in this case is this one interior common center.

These are necessary conditions only. The layouts listed may still be infeasible; the unrestricted eight-site question is not claimed. This continues the [bounded-linear equal-tall exclusion](R188-four-double-equal-tall-bounded-linear-longitude-no-eight.md).

## 1. Relative distant same-side slope constraint

Put \(y=h/H\to1\) and \(z=x/W\in[0,1]\) in the translated gauge. A collapsed page has same limiting longitude at both labels and true physical internal distance \(o(W)\). The normalized supports below are ordinary supporting lines in the affine coordinates \((y,z)\); reflecting a physical page in the spine replaces y by −y. In particular any actual support crossing between unfolded segments remains a genuine crossing after normalization, regardless of their anisotropic scales.

The following **same-side rule** is quantitative enough even for arbitrarily small pair separations. Let p,q be a collapsed doublet with common limiting longitude \(z_i\), and let two external sites r,s have distinct limiting longitudes on the same strict side of \(z_i\). Put
\[
 \varepsilon=\operatorname{sgn}(z_r^0-z_i)
             =\operatorname{sgn}(z_s^0-z_i),\qquad
 a=|z_r^0-z_i|,\quad b=|z_s^0-z_i| .
\]
Then the normalized support slope on page i is forced to converge to
\[
 k_i=\Delta z/\Delta y\longrightarrow-\varepsilon\,\frac{ab}{a+b}.
 \tag{1}
\]
In particular that support cannot hit the reflected limiting center of either r or s: hitting either would require slope \(-\varepsilon a/2\) or \(-\varepsilon b/2\), strictly different from (1) for \(a\ne b\).

**Derivation.** As before \(G_{ab}=2e^{-h_a-h_b}\cosh d_{ab}\) has rank at most three. In the four-label minor on p,q,r,s, let \(\ell=\|(\Delta y,\Delta z)\|>0\), replace q by \((q-p)/\ell\) in rows and columns, and divide rows and columns r,s by the actual cross entries \(G_{pr},G_{ps}\), respectively. All entries of the upper-left block are \(e^{o(W)}\) in upper bound. For the divided entries use exact same-page differences:
\[
 G_{pq}-G_{pp}=2e^{-2h_p}\big(e^{-(h_q-h_p)}\cosh d_{pq}-1\big),\qquad
 G_{qq}+G_{pp}-2G_{pq}=4e^{-h_p-h_q}\big(\cosh(h_q-h_p)-\cosh d_{pq}\big).
\]
The first has an explicit \(O(W\ell)\) factor after bounding the exponential derivative on the interpolation from zero. The second has an \(O(W^2\ell^2)\) factor since \(d_{pq}^2-(h_q-h_p)^2=W^2(\Delta z)^2\) and \(\cosh\sqrt w\) has derivative at most \(e^{\sqrt w}/2\). All remaining exponential factors there are \(e^{o(W)}\) because \(h=o(W)\) and \(d_{pq}=o(W)\). Polynomial powers of W therefore absorb the divisions by \(\ell,\ell^2\) without loss. The cross rows of the changed minor are \((1,1)\) and \((G_{qr}/G_{pr}-1,\ G_{qs}/G_{ps}-1)/\ell\), bounded by \(e^{o(W)}\) since the cross log derivatives in the normalized coordinates are \(O(W)\) and \(\ell\to0\).

In contrast every lower-right entry in this changed minor is \(O(e^{-\gamma W})\) for some \(\gamma>0\) (depending on the fixed limiting gaps). The diagonal r,s rates follow from \(\log G_{pr}/W\to a\) and \(\log G_{ps}/W\to b\). For the lower offdiagonal \(G_{rs}/(G_{pr}G_{ps})\), its log rate is \(|a-b|-a-b=-2\min(a,b)<0\) because r,s are on the *same* strict side and heights are negligible at this scale. Zero the upper-left block. Each determinant term discarded uses equally many upper-left and lower-right entries by row/column counting, so is exponentially small. The remaining determinant is the square of the cross-block determinant, giving
\[
 \frac{|\log G_{qr}-\log G_{pr}-\log G_{qs}+\log G_{ps}|}{\ell}
 =O(e^{-\gamma' W})
 \tag{2}
\]
with some \(\gamma'>0\). Passing to logs costs only \(e^{o(W)}\) since each relevant ratio is \(e^{o(W)}\). This estimate is relative even when \(\ell\) decays faster than any exponential.

Set \(\beta=H^2/W\), not assumed to have a positive limit. For a distant external site with normalized separation \(d=|z'-z|>0\), the exact log cross entry is
\[
 \log G= Wd-H(y+y')
  +\beta \frac{(y+y')^2}{\sqrt{d^2+(H/W)^2(y+y')^2}+d}
  +\log(1+e^{-2d_{\rm physical}}).
\]
In the paired r/s difference in (2), both leading terms cancel exactly: both exterior sites stay on the same side of both p and q, and the height term is separable. The final term and its derivatives are exponentially small on this distant chart, even after division by \(\beta\) (indeed \(1/\beta\le W\) eventually). The remaining normalized functions converge in \(C^1\) to \((y+y')^2/(2|z'-z|)\). Take any subsequential unit limit \((\nu_y,\nu_z)\) of the within-page direction of p,q. After dividing (2) by \(\beta\ell\), this gives
\[
 \nu_y(1/a-1/b)+\varepsilon\nu_z(1/a^2-1/b^2)=0 .
\]
Since \(a,b>0\) and \(a\ne b\), \(\nu_y\ne0\), so \(\nu_z/\nu_y=-\varepsilon ab/(a+b)\). This proves (1) for every such subsequence. The rule concerns actual pure support slopes and is not merely a necessary comparison-angle inequality.

## 2. Incidence and cluster classification

If two pages were wide, their strict limiting unfolded segments at normalized levels \(y=\pm1\) would already form a convex Euclidean quartet. Convex position is open here (all endpoints are distinct and no triple is collinear in this limit), and the physical-to-normalized unfolding is affine invertible at each stage. Such a true unfolded convex quartet contradicts strict hyperbolic diagonal comparison. Thus at most one page is wide.

For any two collapsed pages, an exact unfolded quartet requires one support to hit the opposite active segment, or the two supports to be the same line. In detail, a collinear triple plus an off-line fourth is forbidden by strict hyperbolic chord comparison. If all four are collinear the same-line case applies. Otherwise, unless an endpoint is inside the triangle of the other three, the true unfolded quartet is convex and impossible; an interior endpoint makes its own support meet the opposite open segment. In the normalized limit, selecting the direction of this necessary incidence by a subsequence, one of the two limiting supports must contain the other's mirrored center. This remains true even if a support tends horizontal in the normalized chart: simply pass to the normalized direction of its actual line. For two different limiting longitudes \(z_i,z_j\), a support through \((1,z_i)\) can hit \((-1,z_j)\) only with slope \(k_i=(z_i-z_j)/2\). For two equal longitudes this requires zero slope (a vertical line in physical book language, with longitudinal coordinate constant).

If there are three distinct collapsed centers, the extreme collapsed pages each see two distinct exterior centers on the side of the other extreme. Rule (1) forbids either support from hitting the opposite center, impossible. This also handles four distinct collapsed centers by selecting extremes and any intermediate. If all pages collapse, there are therefore exactly two centers (the normalized span is 1). A 2+2 split of pages between the centers would force a zero-slope page within each equal-center pair, and these two zero-slope pages cannot hit each other's distinct centers. Thus only the 3+1 split remains.

If exactly one page is wide, there are at most two distinct collapsed centers by the same extremes argument. Suppose there are two, one repeated and one singleton. If an additional wide endpoint longitude is distinct from those two and on the same side of the repeated center as the singleton, rule (1) fixes both repeated pages' slopes to the same nonzero value and hence neither can hit the other, impossible. If the additional longitude is on the other side of the repeated center, the singleton sees those two distinct exterior longitudes on its same side, so cannot hit the repeated center by (1). Both repeated pages must then hit the singleton and therefore both have the same nonzero slope \((z_{\mathrm{repeat}}-z_{\mathrm{single}})/2\). Again neither can hit the other within the repeated center. Thus no additional longitude exists and both wide endpoints are the two collapsed positions. Finally if all three collapsed pages share one center, both wide endpoints cannot lie strictly on its same side: rule (1) there would force all three slopes nonzero at the shared center. Hence the common center belongs to the closed interval between the two wide endpoints, and the stated classification follows.
