# All five short noncoordinate J,J restorations have certified marked hyperbolic interiors

In the actual sixteen-contact \(J,J\) exterior, the genuine one-port restorations of the actual \(U\) meridian \(xy, x^2y, x^2y^{-1},x^3y,x^3y^{-1}\) are all complete hyperbolic three-cusped exteriors. Their physical triangulations have \(8,10,10,11,11\) positive geometric tetrahedra, respectively. This is an exact statement about five specified **single** actual restorations. It makes no conclusion about filling the three remaining original tori.

## 1. Geometric equations in the genuinely restored triangulations

Use the actual gluing tables, fold choices, the degree-two move in the first row, and the surviving true two-sided cusp markings of the [five physical restorations](poincare-r03-sixteen-hit-jj-six-normal-forms-and-five-actual-marked-noncoordinate-restorations.md), §§1–2. Their literal meridian vectors before the real quarter-turn re-registration are \((1,-1),(-2,-1),(1,2),(3,1),(3,-1)\). The [exact replay](poincare-r03-sixteen-hit-jj-five-marked-hyperbolic-restoration-rational-verifier.md) reconstructs the same triangulations from the real octahedron face table, and coherently orients all tetrahedra (including the inserted layer when present) by requiring all paired-face permutations odd in these orienting orderings.

In a tetrahedron with first shape \(z\) at \(01/23\), the three shape types in edge-pair order \(01/23,02/13,03/12\) are
\[
                             z,\quad \frac1{1-z},\quad\frac{z-1}{z}.
\]
Each true edge orbit gives a multiplicative equation \(\Phi_e=1\), taking the product over its actual incident edge types with multiplicity. For each of the three surviving original cusps use the **first** actual peripheral path from the physical replay, with genuine orientations. Develop one link triangle by locating the tetrahedron's ideal vertices at \(\infty,0,1,z\), and, if its link vertex was finite, use the fractional coordinate \(w\mapsto 1/(w-w_v)\) to put that vertex at \(\infty\). The two sides of a genuine link edge are identified by the unique complex similarity matching the two specified ideal directions in the adjacent triangles. Its complex linear part is \(a=\Delta_{\rm source}/\Delta_{\rm target}\), using the same order of the physical endpoints. Across the corresponding real path these linear factors multiply to give \(\Phi_\gamma\). Each factor is a signed monomial in \(z_j,1-z_j\), because all finite chart differences have that form, using the identity for the difference of two inverse differences where needed. Each defined \(\Phi\) is thus a signed Laurent monomial, and the equations are
\[
                  \Phi_e=1\quad\text{and}\quad \Phi_\gamma=1
\]
for every edge orbit and these three actual paths. For the same affine side comparison, its translation part is \(b=w_{\rm source}-a w_{\rm target}\), using a single specified endpoint. Composing in path order gives the actual affine holonomy of each whole peripheral path.

## 2. Exact existence, all edge angles and genuine completeness

The standalone BigInt replay takes as input only the literal geometry comparison and hard-coded rational centres with denominator \(10^{12}\). Every interval endpoint is a rational with denominator \(10^{22}\), rounded outward by exact integer floor or ceiling. For each of the five geometric charts, exact exponent-row elimination gives \(n\) independent Laurent rows when the triangulation has \(n\) tetrahedra. In the order stated above, the absolute determinants \(D_0\) of the selected square exponent minors are \(2,8,16,8,36\); the row counts before reduction are \(11,13,13,14,14\). This exact rank statement uses the analytical inclusion of one real peripheral equation per cusp, not an arbitrary selection of rows from a numerical Jacobian.

Write \(F=(\Phi_i-1)\) for the chosen \(n\) Laurent equations. In the coordinatewise real and imaginary box of radius \(\rho=10^{-8}\) around its rational centre \(c\), take a fixed rational matrix \(Y\) by computing the exact inverse of the logarithmic Jacobian at \(c\) and truncating its entries to denominator \(10^{12}\). The actual derivative in the bounds below is the derivative of \(F\), **not** the logarithmic Jacobian: its entry is
\[
       (\partial F_i/\partial z_j)=\Phi_i(z)
              \left(\frac{p_{ij}}{z_j}-\frac{q_{ij}}{1-z_j}\right)
\]
if its \(z_j,1-z_j\) exponents are \(p_{ij},q_{ij}\). The interval check in the product sup norm of the real and imaginary coordinates gives on every box
\[
 \left\|I-Y\,DF\right\| < 1/15000,\qquad
 \|YF(c)\|<2\cdot10^{-11}.
\]
Indeed a row sum of the sum of absolute real and imaginary magnitudes bounds that real operator norm. Hence \(z\mapsto z-YF(z)\) is an actual strict contraction and takes the closed box into itself. At its unique fixed point, \(Y\) is nonsingular since \(YDF\) is invertible by the norm bound, so \(F=0\).

Every remaining exponent row is a rational combination of the selected rows with denominator dividing \(D_0\), by the actual rank and the displayed square minor. Thus its signed monomial at the fixed point is a \(2D_0\)-th root of unity. The full box checks that it differs from \(1\) by absolute value less than \(1/400000\), which is less than \(1/D_0\) in all five charts. Any other \(2D_0\)-th root differs from \(1\) by at least \(2\sin(\pi/(2D_0))\ge 2/D_0\). Thus the full equation set holds exactly at the fixed point. The original orientation test and interval bounds make all shape imaginary parts strictly positive. For each real edge orbit form the polygonal path of successive partial products of its actual positive shape factors, starting and ending at \(1\). All shape arguments lie in \((0,\pi)\); each straight segment of this path turns counterclockwise through precisely that positive angle and avoids the origin. The exact linear sign tests count one crossing of a suitable rational positive ray in each edge path (choose a ray missing all partial products). The signs are certified on the entire box. Therefore the actual angle at every real edge closes to **exactly \(2\pi\)**, not simply to an unspecified multiple.

In each cusp, \(\Phi_\gamma=1\) means the chosen true oriented path has affine holonomy a translation. The interval comparison of its actual affine product gives a nonzero displacement in every case; the larger of its two component magnitudes is in fact strictly greater than \(1\) in these local normalizations. A commuting complex Euclidean similarity with a nonzero translation has linear part \(1\). Since the link is the actual torus in the marked triangulation, its two peripheral generators commute, so the **whole** true cusp holonomy is translational. Equivalently the link triangles can be rescaled consistently along all actual face edges, giving compact flat cusp tori; the true angle closure at their vertices was checked above. Positive tetrahedra, unit edge products with one angular winding, and these actual compact flat cusp sections give the complete finite-volume edge-to-edge hyperbolic gluing. This is for the original topological single fillings constructed before the geometry, so neither an unmarked census identification nor an approximate solution enters the statement.
