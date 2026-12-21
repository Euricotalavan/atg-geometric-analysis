# R71: Seven marks distinguish an angle-surplus cone from every finite-page book

Let \(2\pi<\Theta<4\pi\) and put \(\theta=\Theta/4\), \(c=-\cos\theta\in(0,1)\), and \(b=\sqrt{1-c^2}\). In the Euclidean cone of total angle \(\Theta\), mark the vertex \(O\) and four unit rays in cyclic order \(X_+,Y_+,X_-,Y_-\), separated by \(\theta\). Their adjacent distance is \(L=\sqrt{2+2c}\) and their opposite distance is \(2\). Include two more marks: the midpoints \(M_+\) of \(X_+Y_+\) and \(M_-\) of \(X_-Y_-\).

These seven distances cannot be realized in any finite tree formed by gluing convex Hilbert blocks and convex subspaces of finite-page Euclidean books at points. The proof concerns the wire metric only.

## The two midpoint marks force all four tips into one block

In each of the triangles \(OX_+Y_+\), \(OX_-Y_-\), the marked midpoint has distance \(\sqrt{1-L^2/4}\) to \(O\). Thus any CAT(0) realization attains equality in the midpoint comparison for that triangle, forcing a flat Euclidean triangle ([Bridson–Haefliger, II.2.9](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/bridsonhaefligerx.pdf#page=204)). In this symmetric case, this also follows by comparing the angles at the chord midpoint to the two endpoints: the two upper bounds are \(\pi/2\) and the directions to the endpoints are opposite, so each angle is its flat comparison value. The resulting two flat half triangles give the comparison angle at a chord endpoint for the full triangle, so the flat-triangle lemma applies again.

A filled nondegenerate Euclidean triangle in a finite tree of point-glued blocks lies in one block. Otherwise an attachment point would separate two points of the triangle, although removing one point from a filled triangle leaves it path connected. The two triangles under consideration belong to blocks that each contain \(O\). If these blocks are distinct, the only route from \(X_+\) to \(Y_-\) in their union runs through \(O\), forcing distance \(2\), not \(L<2\). Therefore the four tips and both midpoints lie in the same block.

## Why one book block cannot fit the seven marks

A Hilbert block cannot even realize the five original marks: the opposite pairs are \(\pm u,\pm v\) with midpoint \(O\), and their equal mixed distances force those distances to be \(\sqrt2\), not \(L>\sqrt2\).

Consider a \(k\)-page book, \(\mathbb R\times_2Y_k\) with \(Y_k\) a star of rays. Its marked axes are geodesics whose factor projections have constant speeds. If \(O\) is off the spine, one of the \(X\) half-axes stays on its original ray of \(Y_k\) (take the outward direction), and both \(Y\) half-axes together meet at most the initial ray and one other ray. So this \(X\) mark and both opposite \(Y\) marks lie in one Euclidean plane obtained by unfolding at most two pages. The same conclusion holds if either tree speed is zero, or if \(O\) is on the spine and the two projected axes use any common ray (choose the \(X\) mark in that ray). In that Euclidean plane, the sum of squared distances from the chosen \(X\) mark to the two \(Y\) marks must be \(4\), contradicting \(2L^2>4\).

Thus \(O\) is on the spine and the two axes use four distinct rays. If their spine speeds are \(p,q\) and their tree speeds are \(v,w\), then each mixed square, with signs \(\sigma,\tau\in\{\pm1\}\), is
\[
 2+2vw-2\sigma\tau pq .
\]
Equal mixed lengths require \(pq=0\), so one axis is vertical with tree speed 1 and the other has tree speed \(c\) and absolute spine speed \(b\). We may take \(X\) as the vertical axis and orient the spine so \(Y_+\) has positive spine coordinate (the argument is symmetric between \(X\) and \(Y\)).

The point \(M_+\) then has spine coordinate \(b/2\) and height \((1-c)/2\) in the page of \(X_+\). Direct calculation gives
\[
 \begin{aligned}
 d(M_+,X_-)^2 &= \bigl[b^2+(3-c)^2\bigr]/4=(10-6c)/4,\\
 d(M_+,Y_-)^2 &= \bigl[9b^2+(1+c)^2\bigr]/4=(10+2c-8c^2)/4.
 \end{aligned}
\]
The second exceeds the first by \(2c(1-c)>0\). In the circular cone these two distances are equal, by reflection around the bisector of \(X_+Y_+\). This rules out the book block.

The seven marks are a test of the angle-surplus geometry, not a proof that they lack a spectral realization. In particular [R70](R70-four-page-book-spectrum.md) realizes the five unit-ray marks without these checks. The result excludes importing this whole local cone arrangement by finitely many single-point gluings of book and Hilbert pieces, not other genuinely spectral constructions.

For the explicit comparison disk of [R69](R69-polyhedral-hyperbolic-cross.md), writing \(a\) for its inner axial radius and \(L_a=H(a,a)\) for its mixed length, the cone angle at \(O\) is \(8\arcsin(L_a/(2a))\in(2\pi,4\pi)\). A small convex ball about \(O\) is isometric to the corresponding cone ball. Therefore a scaled copy of this seven-point test already occurs inside that disk. This says something about pricing the whole disk, not about the hull forced by its nine original marks in an arbitrary spectral realization.
