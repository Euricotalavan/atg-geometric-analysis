# R153g. Six hyperbolic marks, four necessary pages, with two same-side perpendicular stations

There is an exact six-point subset of \(\mathbb H^2\) whose book realization uses four pages and whose distance table is impossible in every Euclidean book with at most three pages. This is not a 26-wire or exact eight-point result. Its four collinear marks are the signed radii \(\pm1,\pm2\) on one geodesic. Its remaining two marks lie at distances \(s,2s\) **on the same side** of their intersection on the perpendicular geodesic, where \(.40429<s<.40430\). This is distinct from the earlier perpendicular mirror pair across both sides.

## Exact four-page construction

Use the notation for two mirror orbits in the [two-mirror criterion](R152e-two-mirror-tower-26-criterion.md):
\[
 G_r(u)=\operatorname{acosh}(\cosh r\cosh u)^2-r^2-u^2,\quad
 K(u)=G_2(u)-G_1(u),\quad V(u)=2G_1(u)-G_2(u).
\]
For \(s>0\) in the certified interval, set
\[
 w=\frac{K(s)+K(2s)}{2s},\quad b=s+\frac{K(s)}{2w},\quad
 c=\sqrt{1-w^2},\quad
 \ell=\frac{V(2s)-V(s)}s,\quad x=\frac{b+\ell/2}{c}.
\]
The station geodesic coordinate is \(t\), with actual common perpendicular foot \(t=b\) in \(\mathbb H^2\). The mirror orbits \((b,\pm1),(b,\pm2)\) occupy two book pages with coordinates \((x,1),(x,2)\) on each, in corresponding order. The two other book pages, one for each sign of \(t\), contain \(t_+=b-s\) and \(t_-=b-2s\), at spine coordinate \(ct\) and height \(w|t|\). Their between-station distance is exactly \(s\) in both spaces. Their distinct pages are certified by \(t_-<-.319\), \(t_+>.084\). The six mutual mirror wires are exact since both mirror orbits have the same foot and same book spine coordinate, and their heights are exactly the hyperbolic radii.

For the eight station-to-mirror wires, both \(K\) equalities in the preceding criterion hold identically by the choices of \(w,b\):
\[
 K(s)=2w(b-s),\qquad K(2s)=2w(2s-b).
\]
Moreover \(\ell=2(cx-b)\). Thus the two \(V\) equalities hold if and only if the scalar
\[
 F(s)=x^2-b^2-V(s)-\ell(b-s)
\]
vanishes. Directed integer intervals show \(F(.40429)<-10^{-6}\) and \(F(.40430)>4\cdot10^{-6}\), and \(.723<w<.725\) throughout, so the continuous scalar has an exact root. This certifies all \(1+6+8=15\) wires simultaneously in the book.

## Why three pages do not suffice

In any book realizing the four collinear marks, they must lie on the single geodesic between the extreme marks, at the stated signed distances. Such a geodesic lies on the spine, in one page, or in a two-page unfolding crossing the spine once. No page (including its boundary) can contain three of the four collinear marks: that page, together with the page of either station, would give a Euclidean quartet with three collinear points and a fourth off the line. Strict hyperbolic interior comparison rules that out. This also excludes a tower mark on the spine. Thus the marks split \(2+2\) between two pages, necessarily \((-2,-1)\) and \((1,2)\), with the crossing at some \(-1<\tau<1\) in signed unit axial coordinates. Neither station is in either tower page or on the spine, since that would give the same planar obstruction. If there are at most three pages, the two stations must therefore occupy the same third page.

In that frame let the axial book direction have signed spine speed \(c\) and positive normal speed \(w\), with \(c^2+w^2=1\), and the station have spine coordinate \(x\) relative to the crossing and height \(Y>0\). For \(\pm j\), \(j=1,2\), its squared distance to the two marks has signed difference
\[
 -4j(\tau+cx)-4wY\tau .
\]
The hyperbolic distances are equal for opposite axial marks, so both differences vanish. It follows that \(\tau=0\) and \(cx=0\). Let \(u=s\) or \(2s\) denote that station's hyperbolic distance from the axial geodesic. Set
\[
 k_j(u)=\operatorname{acosh}(\cosh u\cosh j)^2-j^2,\quad
 T(u)=2k_1(u)-k_2(u),\qquad Z(u)=(k_2(u)-k_1(u))/2 .
\]
Its two exact wire types force \(x^2+Y^2=T(u)\) and \(wY=Z(u)\). If \(c\ne0\), both \(x\) vanish, and a common \(w\) would require \(Z(s)/\sqrt{T(s)}=Z(2s)/\sqrt{T(2s)}\). The exact bounds \((.2014,.2017)\) and \((.3731,.3736)\) are disjoint over the entire certified \(s\)-interval. If \(c=0\), then \(w=1\), \(Y=Z(u)\), and \(x=\pm\sqrt{T(u)-Z(u)^2}\). The two possible station-to-station distances, according as the signs agree or disagree, lie in \((.3266,.3272)\) and \((.8887,.8893)\), neither equal to \(s\). This exhausts the at-most-three-page case.

Replay the [standalone Q54 runner](../code/atg-r153-same-side-six-minimal-four-pages-q54.mjs) with `node code/atg-r153-same-side-six-minimal-four-pages-q54.mjs`. This is a metric result. Retention of an eight-site table or an additional station is not inferred.
