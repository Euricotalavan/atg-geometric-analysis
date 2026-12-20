# R57: A two-point overlap preserves listed prices, not arbitrary tensor prices

This note records what one verified construction beyond the one-point formulation can do for the hyperbolic cross, and exactly where it stops. The four inner marks have opposite distances 2 and adjacent distances \(L=h_{11}\in(\sqrt2,2)\). We can realize them, including a common center, but the known result for two overlapping triangles does not extend a given full inner spectrum to the desired outer marks.

## Two triangles sharing an edge

In [Grenfell, Corollary 14.2](https://hexagonmath.org/pdf/2612.03435v1#page=31), take the common edge to have length 2 and both off-edge sites to be at distance \(L\) from each end. The two triangle shared-label prices are \(1+L\). Impose the four-site shared-label price \(2L\), so the prescribed overlap relation holds. The permitted opposite distance between the two off-edge sites ranges from \(2L-2\) to \(2\sqrt{L^2-1}\); 2 lies strictly inside this interval. This result is about the listed shared-label prices. It does not preserve arbitrary tensor evaluations on two preassigned spectral triangles.

The needed inner cross is explicit without any new full-price amalgamation. Take the horizontal Euclidean endpoints at \((\pm1,0)\), vertical core endpoints at \((0,\pm v)\), and two vertical tails of length \(1-v\), where
\[
 v=\frac{1-(L-1)^2}{2(L-1)}\in(0,1).
\]
Then an adjacent distance is \(\sqrt{1+v^2}+1-v=L\) and the opposite distances are 2. The center is the shared midpoint and the full diagonal price is \(2L\) by the half-perimeter plus tail rule. The original Euclidean price system and the two one-point gluings give one actual compatible system.

An example exposes the distinction between shared and full prices. One can start with the Euclidean spectral triangle with vertices \((-1,0),(1,0),(0,\sqrt{L^2-1})\). It has the same side lengths and triangle shared-label price as the required triangle in the glued cross. Its full prices nevertheless force the distance from the edge midpoint to the off-edge vertex to be \(\sqrt{L^2-1}>1\), by canonical-hull determination ([Zhou, Theorem 3.15(2)](https://arxiv.org/html/2611.38525v3)). Thus one cannot read Corollary 14.2 as a procedure preserving those preassigned full prices and also forcing the required cross midpoint distances.

There is an exact obstruction to applying the same *saturated* triangle relation to the first outward step. Keep the overlap \(X_{-1},X_{+1}\) of length 2 and use tips \(Y_{+1}\) and \(X_{+2}\). Their half-perimeter triangle prices are \(1+L\) and 3, so the saturated relation would force four-site price \(L+2\). If \(z=d(Y_{+1},X_{+2})\), the tour \(X_{-1},Y_{+1},X_{+2},X_{+1},X_{-1}\) gives a price at most \((L+z+3)/2\), implying \(z\ge L+1\). The triangle through \(X_{+1}\) gives \(z\le L+1\), hence equality. The hyperbolic target has \(J<L+1\) strictly. So that particular relation cannot preserve the target while placing the first outside point. The four-site wire table by itself is spectral by Grenfell's Theorem 14.1; there is no contradiction without the extra shared-label equality.

## Why the other nearby results do not extend the rays

[Zhou, Lemma 3.18](https://arxiv.org/html/2611.38525v3) does preserve full prices when adding sites **inside** an existing canonical spectral convex hull. The hull of the four inner marks has diameter 2 by convexity of distance. The first outward mark at radius 2 would already need distance 3 to the opposite inner mark, so this lemma cannot place even that one outboard site. It does not rule out enlarging the given spectral space by another operation.

[Grenfell, Theorem 12.3(1)](https://hexagonmath.org/pdf/2612.03435v1#page=25) concerns selectable shared-label prices in an already given real tree when the hulls meet without a common tripod, including positive-length segment intersections. It is not a full tensor-price amalgamation rule. In particular the inner cross cannot itself be a real-tree metric: its three matching sums are \(4,2L,2L\), with a unique largest value, contrary to the tree four-point property.

The relevant unresolved operation is not merely metric gluing. Given two compatible spectral spaces with identical **full** prices on a common closed convex segment \(I\) of positive length, can one give their metric amalgam a compatible price system restricting to both, with cross distances
\[
d(x,y)=\inf_{p\in I}\bigl(d_1(x,p)+d_2(p,y)\bigr)?
\]
The CAT(0) metric gluing statement supplies the metric, not those prices. No such full-price operation is proved here. Moreover even a positive gluing theorem of this form would still require input pieces with the correct overlap and cross-distance constraints. The exact inner cross and the known partial compatibility result do not settle any outboard hyperbolic extension.
