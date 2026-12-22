# Giant mark with three medium double pages: unpaired sublinear exclusion and a linear gate

**Setting.** An exact H² table in an open Euclidean book contains a mark \(G\) of height \(H\) and three complete exterior double pages (different from the giant's page). Their six heights lie in \([cm,Cm]\) for fixed \(0<c<C\), with \(m\to\infty,\ H/m\to\infty\). No restriction on the giant's longitude or page mate.

**Theorem.** If the longitude span of those exterior pages is \(o(m)\), there is no such sequence, **without any within-page paired-height assumption**. If the exterior longitude span is comparable to \(m\), at most one exterior double can collapse in the normalized \((h/m,x/m)\) chart. In particular the paired-height case (\(\Delta h=o(m)\) on each exterior page) is impossible also at linear longitude scale. Arbitrary unpaired linear/nonlinear branches are not claimed excluded.

This strengthens the [paired sublinear version](R191-tall-single-site-three-medium-double-exclusion.md). Retain its notation \(R=\sqrt{H^2+X^2}\), \(c_G=H/R,\ s_G=X/R\), \(W=\max(\text{exterior longitude span},\sqrt m)\), \(\beta=W^2/m\), \(y=h/m,\ z=x/W\), and \(b_m=m s_G/W\) in the sublinear chart. Here “collapsed” means both normalized coordinates of a page pair coalesce; “noncollapsed” does not assume a longitude gap.

## 1. Relative and unrelative angular estimates without paired heights

At the giant's true H² point use the actual unit-tangent chords \(C_{ij}\). For cross-page labels \(i,r\) the earlier \(C^1\) log expansion
\[
 2\log C_{ir}=\log4+d(i,r)-L_i-L_r+O(e^{-\gamma m}),\qquad L_i=d(G,i),
 \tag{1}
\]
holds without paired heights. Indeed the reverse triangle bound \(|L_i-L_r|\) uses Euclidean raw height **difference**, whereas the actual cross distance uses height **sum**. In a bounded normalized chart their gap is \(\gtrsim m\).

For the sublinear regime let \(p,q\) be two mates in an exterior page, choosing \(h_p\ge h_q\) in this estimate. In bounding \(C_{pq}/C_{pr}\) by the exact angular formula, the exponent in the previous note is no larger than
\[
 \tfrac12\big(|h_p-h_q|-h_p-h_r+|h_r-h_q|\big)+o(m)
 =-\min(h_q,h_r)+o(m).
\]
Here \(d(p,q)=|h_p-h_q|+o(m)\), \(d(p,r)\ge h_p+h_r\), and the actual \(L_r-L_q\) is bounded by their raw folded Euclidean distance. This proves exponential smallness of \(C_{pq}/C_{pr}\) for **every** page pair without height pairing. For collapsed \(p,q\) it retains the relative small factor \(\ell=\|(y_q-y_p,z_q-z_p)\|\) via \(\cosh d_{pq}-1\le O(d_{pq}^2e^{d_{pq}})\), \(d_{pq}\le (m+W)\ell\). The chord triangle inequality then says cross log chords to **every** exterior site agree exponentially for the two mates, with relative factor \(\ell\) when the page collapses.

For finite \(b_m\to b\), the earlier \(C^1\) tilt calculation (which never used pairing) thus gives equality of
\[
 \Phi_b((y,z),(y',z'))=
 \frac{(z-z')^2}{2(y+y')}+\frac{b^2}2(y+y')+b(z+z')
 \tag{2}
\]
at all four corners of each pair of exterior pages. At a collapsed page it also gives the directional vanishing
\[
 (b+w)\bigl(\nu_z+(b-w)\nu_y/2\bigr)=0,\qquad
 w=(z-z')/(y+y'),
 \tag{3}
\]
for each exterior mark, where \(\nu\) is the limiting unit support direction. A limiting hit on the reflected exterior center requires the slope \(\nu_z/\nu_y=w\), hence \(w=-b\) whenever that hit supplies an actual unfolded incidence. For \(|b_m|\to\infty\), the previous dominating tilt term in (1) is \(m(1-c_G)y\) at each endpoint, with \(C^1\) lower-order remainder. The unrelative mate equality now forces each page's limiting heights equal (regardless of the original unpaired hypothesis); on a collapsed page the limiting direction has \(\nu_y=0\). As at most one page can be wide at equal own-page limiting heights, two collapsed pages cannot supply an opposite-segment hit. This eliminates infinite tilt.

## 2. Finite nonzero tilt: a null-line constraint among the three pages

Assume \(b\ne0\). If two pages are noncollapsed, clear denominators in (2) at their common cross value and take the double difference over the endpoints of both pages. Their nonzero displacement vectors satisfy the indefinite orthogonality
\[
 (\Delta z_i-b\Delta y_i)(\Delta z_j-b\Delta y_j)
             -2b^2\Delta y_i\Delta y_j=0 .
 \tag{4}
\]
This form has signature \((1,1)\). If three pages are noncollapsed, their three pairwise orthogonal directions must all lie on one null line: two independent vectors would already leave no nonzero common orthogonal vector. The common finite slope \(k\) satisfies \(k^2-2bk-b^2=0\), so \(k\ne0\).

Here is the common-null-line contradiction, also useful when one page is collapsed but has limiting direction of that slope. Write the three supports \(z=k y+s_i\); their height intervals have midpoints \(\mu_i>0\) and halfwidths \(d_i\ge0\). Strict positivity gives \(d_i<\mu_i\), including \(d_i=0\) for a collapsed page. For page pair \(i,j\), write \(U=y+y'\), \(\Delta=s_i-s_j\), and let \(\chi\) be the constant value of (2) minus \(b(s_i+s_j)\). The null relation turns the cleared value into
\[
 2\chi U=(k(y-y')+\Delta)^2+k^2 U^2 .
\]
Taking differences in an endpoint's y-coordinate gives respectively
\(\chi=2k^2\mu_i+k\Delta\) and \(\chi=2k^2\mu_j-k\Delta\). For a collapsed endpoint of slope k the same equality follows by differentiating this cleared equation along that direction, using the derivative-zero condition (3). Hence \(\Delta=k(\mu_j-\mu_i)\), \(\chi=k^2(\mu_i+\mu_j)\). Substituting any endpoints gives \(2(d_i^2+d_j^2)=(\mu_i+\mu_j)^2\). Over the three pairs this implies
\[
 2(\mu_i^2-d_i^2)=(\mu_i-\mu_j)(\mu_i-\mu_k),
\]
impossible for a middle \(\mu_i\) (also when two are equal), since the left side is strictly positive.

If exactly two exterior pages are noncollapsed, use (3) at the collapsed center \(i\). If \(\nu_y=0\), its only allowed exterior bearing is \(w=-b\); if \(\nu_y\ne0\) and \(k=\nu_z/\nu_y\), it allows \(w=-b\) or \(w=b+2k\). On any exterior page the two endpoints have equal value (2), and at fixed collapsed center it rewrites as
\[
 2bz_i+\tfrac12(y_i+y')(w-b)^2 .
\]
Two endpoints sharing one bearing thus coincide unless it is \(w=b\), which requires \(k=0\). In that case splitting the two bearings \(b,-b\) is impossible by unequal values; the two noncollapsed external supports both have slope \(-b\), violating (4). Otherwise both noncollapsed pages must split bearings. Let \(U_\pm=y_i+y'_\pm\), where the minus endpoint has bearing \(-b\) and the plus endpoint has \(b+2k\). Equal values give \(U_-=(k^2/b^2)U_+\). If \(k=-b\) the two bearings coincide, and if \(k=b\) the resulting two exterior supports both have \(\Delta y=0\), violating (4). Otherwise their common slope is \(b(k+b)/(k-b)\). Equation (4) makes this slope null, i.e. \((k-b)^2=2b^2\), so it equals \(k\). We are then in the common-null-line contradiction above, with halfwidth zero on the collapsed page.

If exactly one page is noncollapsed, the other two collapsed pages must supply an opposite-segment incidence. At the hitting source (3) forces slope \(-b\). Then its only exterior bearing is \(-b\), and its equal value to the two noncollapsed endpoints forces them equal, as \(w=-b\ne b\). If all three are collapsed, every pair incidence requires \(|z_i-z_j|=|b|(y_i+y_j)\). Adding the two consecutive gaps contradicts the outer gap because the middle \(y_i\) is positive. This completes finite nonzero tilt.

## 3. Zero finite tilt

If \(b=0\), the double difference in (2) gives \(\Delta z_i\Delta z_j=0\), so at most one page can span in normalized longitude. If any noncollapsed page is vertical in the normalized chart, its two distinct heights and equal longitudes force every exterior longitude to equal its own, by the mate equality in (2) (the denominator changes while the numerator is fixed). In that event all normalized longitudes coincide, so \(W=\sqrt m,\ \beta=1\) eventually. The same alternative arises if all pages collapse and their required slopes \(w=0\) hit each other. But then (1) and its finite-tilt expansion give \(e^R C_{ij}/2\to1\) for a label from each of three exterior pages. Such chords on the H² unit tangent circle are asymptotically distances on a real line: their angular points are \(O(e^{-R})\) from one of them, and after scaling their radial deviations vanish. Three limiting equal positive distances cannot belong to a line.

If instead exactly one page has a genuine normalized longitude span and the other two collapse, one of these two must hit the reflected center of the other. At the hitting collapsed page (3) forces \(w=0\), slope zero. Equation (3) then forces \(w=0\) for every exterior endpoint, contradicting the wide page. These cases exhaust \(b=0\) and prove the sublinear theorem.

## 4. Linear span: at most one collapsed page

Now \(W_{\rm ext}\asymp m\). Normalize \(z=x/m,\ y=h/m\) and take \(c_G\to c_*\ge0,\ s_G\to s_*\) with \(c_*^2+s_*^2=1\). Only use within-page angular chord comparisons for collapsed pages. For such a pair \(d_{pq}=o(m)\); the exterior gap \(d_{pr}-|L_r-L_q|\) has a strictly positive coefficient at scale m, by the sum-versus-difference depth and bounded normalized chart. Thus the relative estimate remains exponential. Dividing (1) by m, the cross gradient condition is now
\[
 \nu\cdot\left(\frac{(1,w)}{\sqrt{1+w^2}}-(c_*,-s_*)\right)=0 .
 \tag{5}
\]
Here the giant direction has uniform derivative error \(o(1)\) since \(R\ge H\gg m\). A support hit implies \(\nu\parallel(1,w)\), and (5) then forces \((1,w)/\sqrt{1+w^2}=(c_*,-s_*)\) by Cauchy. Thus \(c_*=0\) forbids any hit among collapsed pages.

If two pages collapse, one must hit the other, so \(c_*>0\). At the hitting source \(i\), the support direction is parallel to \((c_*,-s_*)\) and (5) forces the identical bearing for **every** exterior site, by the same equality in Cauchy. Put \(k=s_*/c_*\); then all exterior positions satisfy \(z'=z_i+k(y_i+y')\). If \(k=0\) all normalized longitudes coincide, contrary to the linear span. If the third page is noncollapsed, its two endpoint heights differ (they lie on this same affine line). Seen from the second collapsed page \(j\), the bearings to the two such endpoints are \(k(y_j-y')/(y_j+y')\), two distinct numbers strictly between \(-|k|\) and \(|k|\), whereas its bearing to \(i\) is \(k\). This is impossible: (5) can allow at most two unit bearings (intersection of a line with a circle). If all three pages collapse, each pair incidence demands \(|z_i-z_j|=|k|(y_i+y_j)\), again impossible by ordering. Hence at most one exterior page collapses. If the within-page height differences are all \(o(m)\), at most one exterior page can be wide (two distinct horizontal folded segments would give a strict convex quartet). Then at least two collapse, contradiction.

This is a necessary linear-scale restriction, not an exclusion of the arbitrary unpaired case with two or three noncollapsed pages.