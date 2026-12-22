# A sphere and its center obstruct a low-dimensional CAT(0) base times Hilbert

**Metric theorem.** Fix \(R>0\) and \(d\ge2\). Let \(A\) be the ambient-distance sphere of radius \(R\) in curvature \(-1\) \(\mathbb H^d\), together with its actual center. It is not isometrically embeddable in \(B\times_2 H\), where \(B\) is any complete CAT(0) metric space admitting a continuous injection into \(\mathbb R^{d-1}\), and \(H\) is any real Hilbert space. Moreover there exist **one finite subset** \(A_0\subset A\) and one positive absolute pair-distance error floor for all these hosts at once, without any quantitative assumption on the changing base injections. In particular this applies to H³ vs any one complete smooth Hadamard surface or any complete planar CAT(0) base, times arbitrary Hilbert. The result allows arbitrary placement maps to the base. It does not concern all compatible prices or products whose base lacks the stated continuous injection.

## 1. The exact argument

Use directions \(u\in S^{d-1}\) at the hyperbolic center. The true distances from opposite sphere sites to the center are \(R,R\), and their mutual distance is \(2R\), so the center is their exact midpoint. In an isometric ambient product image, write its center as \((b_0,0)\) and a sphere point as \((b(u),z(u))\). The coordinatewise geodesic of an \(\ell^2\) product is the unique metric geodesic, so \(b_0\) is the midpoint of \(b(u),b(-u)\) and \(z(-u)=-z(u)\). Let \(\psi:B\to\mathbb R^{d-1}\) be a continuous injection. Apply [Borsuk–Ulam](https://doi.org/10.4064/fm-20-1-177-190) to \(u\mapsto\psi(b(u))\), equivalently test the continuous odd difference \(\psi(b(u))-\psi(b(-u))\) for a zero. At the resulting antipodal pair \(b(u)=b(-u)\) by injectivity, so both equal their midpoint \(b_0\).

Take any perpendicular direction \(v\) in the target, so the two target rows from \(u\) to \(\pm v\) each equal
\(J=\operatorname{arcosh}(\cosh^2 R)\).
In the product, the summed squared distances instead give
\[
 2d_B(b_0,b(v))^2+\|z(u)-z(v)\|^2+\|z(u)+z(v)\|^2
 =
 2R^2+2R^2.
\]
Here midpoint symmetry gives equal base radii for \(\pm v\), \(\|z(u)\|=R\) follows from the collapsed base, and the remaining base and Hilbert squares sum to \(R^2\) for \(v\). But \(J>\sqrt2 R\): in \(\cosh^2 R=(1+\cosh 2R)/2\) the coefficient of \(R^{2n}\) is \(2^{2n-1}/(2n)!\) for \(n\ge1\), equal to the coefficient \(2^n/(2n)!\) of \(\cosh(\sqrt2 R)\) for \(n=1\) and strictly larger for every \(n\ge2\). Thus \(2J^2>4R^2\), a contradiction.

## 2. Uniform finite floor without quantitative coordinates

Use a finite antipodally symmetric triangulation of \(S^{d-1}\) with spherical diameter at most \(\delta\) per cell. Such triangulations follow by symmetric refinement of the unit cross-polytope's boundary and radial projection. Keep all its vertices and the center in the menu. For every triangulation vertex \(u_i\) also keep any one actual perpendicular direction \(v_i\) and its antipode. Repeated directions are identified. These finite data are fixed before choosing any proposed B.

Suppose all menu distances are approximated within \(\varepsilon\), with \(0<\varepsilon<J/2\), in an actual \(B\times H\). Write the approximate marked center as \((b_0,0)\), and the site for u_i as \((b_i,z_i)\). Keep the same notation for named antipodes and added perpendicular pairs. Put
\[
 s=\sqrt{(R+\varepsilon)^2-(2R-\varepsilon)^2/4}
   =\sqrt{3R\varepsilon+3\varepsilon^2/4},\qquad
 L=\sinh R\,\delta+\varepsilon .
\]
By CAT(0) squared midpoint comparison in the product, the midpoint of every approximate antipodal marked pair, including the added \(v_i\) pairs, is at distance at most \(s\) from the approximate center. Thus for every such pair the base midpoint is at distance at most \(s\) from \(b_0\), and \(\|z_i+z_{-i}\|\le2s\).

Interpolate the actual base placements \(b_i\) continuously over the triangulation by geodesic barycentric interpolation in \(B\). For example, fix a total ordering of the vertices, iterate the affine geodesic interpolation in that order with the normalized partial weights, and omit zero weights; this agrees on common faces. Continuity where a partial total weight tends to zero follows because the earlier intermediate site stays in the fixed bounded convex hull, and its coefficient in the next interpolation tends to zero. Any interpolation on a cell is within \(L\) of each of that cell's marked vertex placements: every pair of original same-cell sphere vertices can be joined on the actual sphere by a curve of length at most \(\sinh R\,\delta\), and closed balls in B are convex and contain the whole interpolation whenever they contain its vertices. Write the interpolated map as \(b(u)\).

Apply the same Borsuk–Ulam argument to this continuous interpolated \(u\mapsto\psi(b(u))\). This produces \(u\) with \(b(u)=b(-u)\) **without** requiring any control on the modulus of \(\psi\), any approximate oddness of base coordinates, or any smooth base geometry. Choose any vertex \(u_i\) of a cell containing u; \(-u_i\) belongs to the corresponding antipodal cell. Therefore \(d_B(b_i,b_{-i})\le2L\). Since the marked midpoint of that base pair is within \(s\) of \(b_0\), we deduce
\[
                         d_B(b_i,b_0)\le s+L=:e.
\]

Use its named perpendicular \(v_i\), with coordinates \((b_j,z_j),(b_{-j},z_{-j})\). Each of \(d_B(b_0,b_{\pm j})\), \(\|z_i\|\) and the two product distances from the center to \(\pm v_i\) is at most \(R+\varepsilon\). Thus
\[
 \sum_{\sigma=\pm1}d_B(b_i,b_{\sigma j})^2
 \le
 \sum_{\sigma=\pm1}d_B(b_0,b_{\sigma j})^2+
       4(R+\varepsilon)e+2e^2.
\]
The corresponding Hilbert squared sum is exactly
\(
 2\|z_i\|^2+\|z_j\|^2+\|z_{-j}\|^2
       -2\langle z_i,z_j+z_{-j}\rangle
\),
whose final term is bounded above by \(4(R+\varepsilon)s\). The total two product rows therefore obey
\[
                    2(J-\varepsilon)^2
 \le 4(R+\varepsilon)^2+4(R+\varepsilon)(e+s)+2e^2 .
\tag{1}
\]
Choose one fixed \(\delta>0\) so small, then one fixed \(\varepsilon_0>0\) so small, that the reverse strict inequality holds at \(\varepsilon_0\); existence follows from \(2J^2>4R^2\) and continuity of the displayed explicit bounds as \(\delta,\varepsilon\to0\). This fixes one finite menu and positive absolute error floor, uniformly in B and H. The proof never passes a curvature or dimension estimate through an uncontrolled tangent limit.

Both proofs also cover a finite product of smooth Hadamard bases with **total** dimension at most \(d-1\), using their global exponential coordinates for the injection. The same applies to any complete CAT(0) topological plane via its homeomorphism to \(\mathbb R^2\) when \(d\ge3\). They do not exclude other realizations of the finite menu or sphere plus center.


**Review status.** Independent analytic review passed on the explicit scope and proof; not Lean-formalized.
