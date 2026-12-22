# A common-longitude station bank forces strict nesting in a balanced 27-mask

Let eight distinct book marks occupy four open pages with two marks per page. If the four marks of two pages all have one common spine longitude, their two positive height intervals must be strictly nested in any realization matching 27 hyperbolic distances. In particular, disjoint, crossed, touching, and identical height intervals are all excluded. No ambient symmetry of the other two pages or choice of the omitted edge is assumed.

Unfold the station pages: their four positions form a vertical line with signed coordinates given by positive heights for one page and negative heights for the other. Even if one of these six wires were omitted, two intact triples sharing a pair cover the four station labels. Their saturated triangle equalities align all hyperbolic signed arclengths along one geodesic. This also forces the omitted station wire to match, so all six station distances are exact in every case. The origin of that H line is the arclength zero of the station unfolding.

## The height-root order

Choose any fully fed exterior mark; at least three are available. Its common-spine longitude relative to the station longitude and its positive height are \(x,h\), and put \(R^2=x^2+h^2\). Write \(a,b\) for its H perpendicular foot coordinate and unsigned perpendicular distance to the station line. For \(t>0\) define
\[
 F_b(t)=\operatorname{arcosh}(\cosh b\cosh t)^2,\qquad
 f_\pm(t)=F_b(t\mp a)-t^2-R^2-2ht.
\]
The two positive-page station heights are two roots of \(f_+\), and the two negative-page heights are two roots of \(f_-\). If \(b=0\), these functions are affine and two roots on each side force \(h=-a\) and \(h=a\), contradicting \(h>0\). For \(b>0\) they are strictly convex, by the same derivative formula displayed below. If \(a>0\), \(f_-(t)>f_+(t)\) for every \(t>0\), since \(F_b\) is even and strictly increasing with absolute argument. Hence both negative-page roots are strictly between the two positive-page roots: a strictly convex function with two zeros is negative between them and positive outside. If \(a<0\) the same argument reverses the containment. If \(a=0\), the two residual functions coincide, and strict convexity forces the two height pairs to be identical. Thus except for identical height sets, strict nesting is necessary. The nesting direction also determines the strict sign of the H foot of every fully fed exterior label.

## Excluding identical height sets


Unfold the two station pages along the common spine. Their planar locations form a vertical line with signed arclengths \(-s,-r,r,s\), so their six exact hyperbolic distances place their images on one H geodesic at these signed coordinates. Give the common midpoint arclength zero. Put the book longitude of these stations at zero as well.

An exterior mark has book coordinates \((x,h)\) with \(h>0\). Its distances to the stations at \(\pm t\) are equal in the book, with squared value \(x^2+(h+t)^2\). With at most one missing edge, it retains at least one full symmetric pair and at least one station of each magnitude \(r,s\). Equality of the two H distances to a full symmetric pair forces the exterior mark's perpendicular foot to have coordinate zero. This follows directly from the Fermi cosine formula: if its foot were \(a\) and its perpendicular distance \(b\), the two cosines would be \(\cosh b\cosh(t-a)\) and \(\cosh b\cosh(t+a)\), which are equal only at \(a=0\).

Define
\[
 G_b(t)=\operatorname{arcosh}(\cosh b\cosh t)^2-t^2 .
\]
Both retained magnitude feeds give
\[
 G_b(r)=R^2+2hr,\quad G_b(s)=R^2+2hs,\quad R^2=x^2+h^2.
\tag{1}
\]
If \(b=0\), both \(G_b\) values vanish and (1) gives \(h=0\), impossible. For \(b>0\) the function \(G_b\) is strictly convex. Indeed, writing \(d=\operatorname{arcosh}(\cosh b\cosh t)\), differentiation gives
\[
 G_b''(t)=2\sinh^2 b\,\frac{d\cosh d-\sinh d}{\sinh^3d}>0 .
\]
Hence the secant intercept in (1) is strictly below the value at zero:
\[
 R^2=G_b(r)-r\,\frac{G_b(s)-G_b(r)}{s-r}<G_b(0)=b^2.
\tag{2}
\]
Any two exterior labels on opposite sides of the station axis would have H distance \(b_i+b_j\). Their book distance is at most \(R_i+R_j\), by the route through the spine point at longitude zero. This is strictly smaller by (2), so no such pair can be retained. The retained exterior graph is \(K_4\) minus at most one edge and is connected. All four exterior labels therefore lie on one hyperbolic ray from the station midpoint, at signed coordinate \(b>0\) oriented along that ray.

## The height order cannot hold on both exterior pages

From (1),
\[
 h(b)=\frac{G_b(s)-G_b(r)}{2(s-r)}.
\]
This is strictly increasing in \(b>0\). Indeed \(G_b'(t)=2\tanh t\,[d\coth d-t\coth t]\) for \(t>0\); at fixed \(t\), \(d\) strictly increases with \(b\), and \(d\coth d\) strictly increases with \(d>0\). Integrate on \(r\le t\le s\).

Unfold the two exterior pages together. Their retained graph contains two intact triangles sharing a pair and covering all four labels, even if one exterior edge is omitted. Both triples are H collinear, so each corresponding Euclidean triple is collinear and its signed arclength is fixed by the matched distances. Their shared edge has distinct endpoints and aligns both triples to one Euclidean line with the same orientation as the H coordinate \(b\). Consequently all four exterior marks lie on that line with the same signed coordinates up to origin. This also shows that an omitted-pair H coincidence cannot evade the argument: alignment of the two triangles would make their two Euclidean positions coincide, which distinct open-page labels cannot do in the two-page unfolding.

The common line crosses the physical spine because each exterior page is open and occupied. On one side of the crossing, positive book height is strictly increasing with the oriented arclength \(b\); on the other it is strictly decreasing. Each side contains two exterior labels, with distinct arclengths. This contradicts the strict increase of the function \(h(b)\) on *both* pages established above.

This is a finite obstruction in one prescribed station-bank geometry, not an ambient symmetry assumption or a blanket 27-wire obstruction. It persists in a neighborhood of any finite excluded nonnested book configuration, for all masks. Otherwise a sequence of nearby compatible tables would, after choosing a fixed omission mask and recentering a hyperbolic label, have bounded H configurations by the retained distance graph; a subsequential limit would give the excluded table. The argument above already handles a possible collision of the omitted pair in that limit.