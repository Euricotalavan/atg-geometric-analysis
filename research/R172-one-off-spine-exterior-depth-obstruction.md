# R172: one exact off-spine feed rules out two regular thin exterior depth guards

**Local theorem.** Consider literal Euclidean-book sites and a curvature −1 hyperbolic distance table, and let \(\varepsilon\to0\). Use the unfolding in which one label p occupies one page and all exterior labels appear on the opposite side of the common spine. Assume:

* The five exterior sites occupy \(2+2+1\) other pages and every mutual distance among them, and every p-to-exterior distance, is exact. The argument itself needs only an exterior double and at least two exterior sites outside that double, with the guards below.
* The rescaled (\(1/\varepsilon\)) folded whole configuration stays bounded after translation, and the exterior sites have pairwise distinct longitudinal limits along their limiting spine. Every exterior depth is \(O(\varepsilon^2)\). Two labels in distinct exterior pages have depths bounded below by a positive constant times \(\varepsilon^2\).
* The off-spine label p has physical depth bounded below by a positive constant times \(\varepsilon\); equivalently its rescaled page-side depth is guarded. The upper bound at that scale follows from bounded rescaled folded coordinates.

No such sequence exists. In particular the 27-wire \(3+2+2+1\) configuration with an omitted sibling wire cannot enter this regular thin exterior scale even if the two omitted siblings coalesce relative to \(\varepsilon\), or the third triple-page label coalesces. Indeed one of the omitted siblings can serve as p without using the other or the third label at all. This theorem does not cover coalescing exterior longitudes, p approaching the spine at \(o(\varepsilon)\), or absence of two distinct-page depth guards at the \(\varepsilon^2\) scale.

## Exact exterior-double chord and optical feeds

At least one of the two guarded labels belongs to a double (there is only one singleton). Choose its exterior double A,B, putting the guarded one at A. In the physical folded plane put A at \((0,0)\), B at \((\varepsilon L_\varepsilon,0)\), \(L_\varepsilon\to L>0\), and choose y positive toward the exterior side. Along a subsequence write \(d_A,d_B,d_i\) for the limiting actual positive depths divided by \(\varepsilon^2\), with \(d_A>0\). The exterior longitudes \(x_{i,\varepsilon}\) are physical horizontal coordinates divided by \(\varepsilon\); their limits \(x_i\) are all distinct. All exterior physical ordinates are \(\varepsilon^2 Y_{i,\varepsilon}\) with bounded \(Y_{i,\varepsilon}\). Indeed their \(O(\varepsilon^2)\) physical distances from the actual spine and the two distinct anchor extents make that spine's slope \(O(\varepsilon)\) in this chord frame. Its limiting ordinate at the indicated scale is
\[
 \ell(x)=-d_A+m x,\qquad m=(d_A-d_B)/L,\qquad
 Y_i=d_i+\ell(x_i).
\tag{1}
\]
To see the normalization explicitly, if \(n_y>0\) is the vertical component of the inward exterior unit normal, \(n_y\to1\), the physical spine height at rescaled x is
\(\varepsilon^2[-d_{A,\varepsilon}+(d_{A,\varepsilon}-d_{B,\varepsilon})x/L_\varepsilon]/n_y\).
A physical vertical excess times \(n_y\) is the true signed normal depth.

Use the H logarithm chart based at A with B on its positive x-axis. The A–B H length is exactly \(\varepsilon L_\varepsilon\) because they are on one book page. Divide all H logarithm coordinates by \(\varepsilon\); the rescaled vectors stay bounded by the exact A-feeds. For an exterior i outside the anchor page the book squared A- and B-feeds, respectively, are
\[
 \varepsilon^2 x_{i,\varepsilon}^2
  +\varepsilon^4(Y_{i,\varepsilon}^2+4d_{A,\varepsilon}d_{i,\varepsilon}),
 \qquad
 \varepsilon^2 (x_{i,\varepsilon}-L_\varepsilon)^2
  +\varepsilon^4(Y_{i,\varepsilon}^2+4d_{B,\varepsilon}d_{i,\varepsilon}).
\]
The products are positive because i is in another exterior page, so its distance to A or B is one actual reflection, not the raw folded chord. In rescaled logarithm coordinates the H metric gives the ordinary squared norm at A exactly and the squared Euclidean comparison at B up to \(O(\varepsilon^2)\) after dividing by \(\varepsilon^2\). Subtract the two exact feeds to conclude that its H coordinates take the form
\((x_{i,\varepsilon}+\varepsilon^2 U_{i,\varepsilon},\,\varepsilon Z_{i,\varepsilon})\)
with U and Z bounded: the longitudinal difference is \(O(\varepsilon^2)\), and the exact squared radial norm determines the \(O(\varepsilon)\) transverse coordinate on this rescaled chart.

Consequently the curvature correction to each physical squared B-feed here is \(O(\varepsilon^6)\), not order \(\varepsilon^4\). For bounded scaled logarithm vectors V,W the polar expansion is
\[
 d_H(\exp(\varepsilon V),\exp(\varepsilon W))^2
 =\varepsilon^2 |V-W|^2+\varepsilon^4\det(V,W)^2/3+O(\varepsilon^6).
\tag{2}
\]
In the B-feed the determinant is \(O(\varepsilon)\) because both rescaled logarithm vectors are that close to the chord. Formula (2) follows by expanding the hyperbolic cosine law and is uniform on bounded scaled vectors, including coinciding vectors by the analytic squared-distance form. After division of the exact feed identities by \(\varepsilon^4\) and taking limits, the two rows give
\[
 2 x_i U_i+Z_i^2=Y_i^2+4d_A d_i,\qquad
 2(x_i-L)U_i+Z_i^2=Y_i^2+4d_B d_i.
\]
It follows that
\[
 U_i=2m d_i,\qquad Z_i^2=Y_i^2-4\ell(x_i)d_i=(d_i-\ell(x_i))^2 .
\tag{3}
\]
The signs of \(Z_i\) have not been imposed.

## The off-spine wire fixes the transverse sign, then a cross wire contradicts

Write the folded p coordinate as \(\varepsilon(x_p^{(\varepsilon)},y_p^{(\varepsilon)})\); its limiting ordinate \(y_p\) is nonzero by the guarded off-spine depth. The p-to-A,B feeds are both exact ordinary folded distances (p is on the other unfolded side from the exteriors). Reconstruct its H logarithm coordinates from these two exact feeds and choose the H transverse sign so it agrees with the folded p sign. The rescaled H coordinates of p are then \((x_p^{(\varepsilon)},y_p^{(\varepsilon)})+O(\varepsilon^2)\): as above the squared feed equations give the longitudinal and unsigned-normal square errors at order \(\varepsilon^2\), and its nonzero ordinate allows taking the square root with that order. This is the only H sign normalization used.

For i outside the anchor double the exact p-to-i book distance is also the ordinary folded one. From (2), the curvature contribution to this physical squared distance is \(O(\varepsilon^4)\). Divide its H-minus-folded square by \(\varepsilon^3\). All scaled longitudinal errors and p errors disappear, while the transverse term tends to \(-2y_p(Z_i-Y_i)\). Hence \(Z_i=Y_i\). Formula (3) now implies
\[
 d_i\ell(x_i)=0
\tag{4}
\]
for every exterior i outside the anchor double. The guarded label i in a different exterior page has \(d_i>0\), so it must be at a zero of \(\ell\). Because \(d_A>0\), that affine function is not identically zero. In particular \(m\ne0\); otherwise it is the nonzero constant \(-d_A\).

Choose any other exterior label j outside the anchor double and distinct from i. Its limiting longitude differs from \(x_i\), so \(\ell(x_j)\ne0\) and (4) gives \(d_j=0\). Both logarithm vectors i,j have rescaled transverse coordinate \(O(\varepsilon)\), so (2) again gives \(O(\varepsilon^6)\) curvature remainder in their physical squared wire. At order \(\varepsilon^4\) its H-minus-folded square is
\[
 2(x_i-x_j)(U_i-U_j)+(Z_i-Z_j)^2-(Y_i-Y_j)^2
 = 4m(x_i-x_j)d_i\ne0 .
\]
But that exact book wire has squared reflection correction zero if i,j are in one page, and limiting normalized correction \(4d_i d_j=0\) if they are in two pages. This contradiction proves the theorem. The argument never uses any positions, widths or even existence of an additional label in the p page.
