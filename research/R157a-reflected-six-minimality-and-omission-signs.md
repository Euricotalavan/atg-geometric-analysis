# R157a: four-page minimality for a reflected six, and signed omission checks

## Reflected six, without any assumption on a competing page assignment

Let \(\Gamma\) be a hyperbolic geodesic with four distinct marked stations. Let \(U_+,U_-\) be the reflection of one off-axis point in \(\Gamma\) (equivalently Fermi coordinates \((b,\pm r)\) with \(r>0\)). In particular their mutual distance is \(2r\); their distance to every station is equal. If this six-point metric is realizable in a standard Euclidean book (finitely many Euclidean half-planes glued along the same boundary line, with length metric), every realization needs at least four pages.

For use below, three distinct stations of a hyperbolic geodesic and an off-axis point cannot share their exact distances with four points in one Euclidean plane. The three stations would lie on a line in arclength order by saturated triangle inequalities. Squared distance to one planar point minus the square of this line parameter is affine. In contrast, for the hyperbolic off-axis point of perpendicular distance \(r>0\), the same profile, up to an affine term due to a shift of the foot, is
\[
 G_r(s)=d_r(s)^2-s^2-r^2,\qquad d_r(s)=\operatorname{acosh}(\cosh r\cosh s),
\]
and
\[
 G_r''(s)=2\sinh^2r\,\frac{d_r(s)\cosh d_r(s)-\sinh d_r(s)}{\sinh^3d_r(s)}>0 .
\]
Three exact samples are impossible. This covers every assignment of collinear marks and uses no particular isometric coordinate registration of the six.

The four stations in any book realization lie in order along one geodesic. A book geodesic lies either in a page closure or in the union of two pages. When a segment crosses the spine, this follows by ordinary Euclidean unfolding of the two endpoint pages; geodesics are unique. If the four stations were all in a page (including all-spine), or had three in some page closure, their chosen three and either off-axis point could be unfolded in at most two pages, impossible by the preceding paragraph. A spine station would also produce three in some page closure (at least two other stations on one side of the crossing, or else all in one page). Thus the station geodesic crosses the spine, with exactly two strictly positive-height stations in each of the two station pages. Neither \(U_+\) nor \(U_-\) can lie in either station page or the spine: otherwise it and all four stations unfold together. If there were at most three pages, therefore, both off-axis points would have to lie in the same third page with positive heights.

In this hypothetical assignment choose signed arclength \(t\) on the station geodesic measured from its spine crossing. There are \(t_1<t_2<0<t_3<t_4\). Let the stations have spine coordinates \(ct\) and heights \(w|t|\), after a spine translation and orientation choice, with \(0<w\le1\), \(c=\sqrt{1-w^2}\ge0\). For each off-axis point \(U_j\) write its spine coordinate \(x_j\) and height \(h_j>0\) on the third page. Its squared distances to the stations are
\[
 t^2+x_j^2+h_j^2-2cx_jt+2wh_j|t|.
\]
Equality of the two mirror profiles gives \(h_+=h_-=h\) by subtracting their two side slopes, and \(cx_+=cx_-\) by adding them. For \(c>0\) the two points would coincide, contradiction. For \(c=0\), equality of the intercepts gives \(|x_+|=|x_-|\); since their positive heights coincide and their mutual distance on the third page is \(2r\), the coordinates must be \(x_\pm=\pm r\) (up to exchange).

The remaining \(c=0\) case is impossible without any prior four-page witness. Subtract \(t^2+r^2\) from the common squared-distance profile: it is now \(h^2+2h|t|\) at all four stations. On the hyperbolic side, for the foot coordinate \(b\) in this very arclength parameter, it is \(G_r(t-b)+b^2-2bt\). Thus the strictly convex function
\[
 R(t)=G_r(t-b)+b^2-2bt-h^2-2h|t|
\]
on each open half-line has two zeros on each side, so \(R(0)>0\). If \(b=0\), \(R(0)=-h^2<0\). If \(b>0\), the left-side secant \(h^2-2ht\) of the strictly convex function \(Q(t)=G_r(t-b)+b^2-2bt\) lies strictly below \(Q\) at the foot \(t=b>0>t_2\):
\[
 Q(b)=-b^2>h^2-2hb
 \quad\Longleftrightarrow\quad
 0>(h-b)^2,
\]
which is impossible. For \(b<0\) reflect the parameter and use the right secant. Hence every alternative with three or fewer pages is excluded.

The [previously constructed](R156c-two-missing-mutual-mirror-wire-slate-reduction.md) \(x=0\), small nonzero \(b\), \(0<w<(\log\cosh r)/r\) family attains the minimum. Fix \(r,w\), begin at \(b=0\), and examine \(G_r(s)-2wrs\) on \(s>0\). It begins at zero with negative derivative, but has strictly positive limiting slope. Choose one finite negative-value test and one finite positive-value test on each signed ray. A sufficiently small nonzero \(b\) retains those signs and makes the value at zero strictly positive. The defect on each ray has two roots by IVT, and these four signed roots are the stations. Take the two mirror labels on the two other pages with spine coordinate 0 and height \(r\). Then all eight station-to-orbit wires, six station wires and one within-orbit wire agree.

## Sign of omitted mutual wires for the two S/O slates

For two reflected orbits \((b_i,\pm r_i)\) with \(r_1,r_2>0\), the book inputs are two opposite dedicated pages, and orbit \(i\) has common spine coordinate \(x_i\) and height \(r_i\) in its two positions. The within-orbit wires and all station wires are presumed prescribed as in R156. In S retain both same-sign cross-orbit wires; in O retain both opposite-sign wires. If the feet were equal, either retained sign type would force \(x_1=x_2\), making the other type exact and reverting to the globally excluded R155b full-mirror 26 slate. Thus any S/O solution has unequal feet.

Let \(C=\cosh r_1\cosh r_2\cosh(b_2-b_1)\), \(R=\sinh r_1\sinh r_2>0\) and \(f(z)=\operatorname{acosh}(z)^2\). For unequal feet the hyperbolic opposite-minus-same squared gap is
\[
 f(C+R)-f(C-R)<4r_1r_2.
\]
Indeed \(f\) is strictly concave (its second derivative at \(z=\cosh v>1\) is \(2(\sinh v-v\cosh v)/\sinh^3v<0\), with continuous negative limit at 1), so a positive-width increment decreases strictly as \(C\) increases. At equal feet the two distances are \(r_1+r_2\) and \(|r_1-r_2|\). By the Euclidean book unfolding law the physical gap is exactly \(4r_1r_2\). Consequently S would make both omitted O wires strictly too long, and O would make both omitted S wires strictly too short. Together with the independently checked scalar R156 gates, this is only a classification of a hypothetical solution, not its existence.
The alternate-page, spine, and omitted-wire cases received independent analytic review. No Lean verification is claimed.
