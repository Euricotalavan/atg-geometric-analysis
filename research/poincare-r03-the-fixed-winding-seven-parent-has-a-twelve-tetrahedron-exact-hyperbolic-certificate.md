# The fixed winding-seven parent has a twelve-tetrahedron exact hyperbolic certificate

The two fixed winding-seven three-torus parents are reflected copies. For one choice of orientation, the topological diagram replay below gives their twelve-tetrahedron ideal triangulation with decorated signature
\[
\texttt{mLLPvMPPQcdefiikklljlkhsxxxhdeltfjr\_cabaBbBaBbBbaBb}.
\]
A second, entirely rational replay certifies that this triangulation is geometric and complete. The two true binding cusps are the first two cusps; their reference time and page slopes in the recorded triangulation are \((1,-1)\) and \((1,0)\), respectively. The third is the actual page belt, with recorded meridian and page-zero-longitude \((-1,0),(0,-1)\) for the oriented belt of the diagram. Simultaneously reversing meridian and longitude does not change any unoriented slope. This calculation is for the fixed drilled parent, not a certification of any closed filling.

## 1. Rational link diagram and actual peripheral transport

Use the physical standard-sphere identification in [the marked three-component link theorem](poincare-r03-the-fixed-winding-seven-parent-is-a-marked-three-component-link-exterior-in-standard-sphere.md). Downstairs use cylindrical coordinates \((r,\phi,z)\) about the genuine axis. Orient the page angle increasingly. A representative of the branch rotation and mirror of the other is
\[
  (r,\phi,z)=(4+\cos\theta,4\theta,\sin\theta).
\]
At the positive \(x\)-axis page the excluded point has \(r=5,z=0\), and the three included points are \((r,z)=(3,0),(4,1),(4,-1)\). Use the belt in that page with center \((7/2,0)\) and radius \(13/10\); it contains all three and leaves the genuine radial arm directed from the excluded point towards the outside at \(r>5\) untouched. In the complementary cut-open disk the belt thus represents the marked triple curve, not an arbitrary curve merely separating the same three points. The true axis is closed outside the modeled braid by the four vertices \((0,0,-8),(0,0,8),(-12,0,8),(-12,0,-8)\), in that order.

For both circular parametrizations use the exact unit vectors \(((1-t^2)/(1+t^2),2t/(1+t^2))\), \(t=j/32\), \(0\le j<32\), and their four quadrant rotations. The arcs between samples in the original angular coordinate have length at most \(1/16\) radians. On each branch chord the cylindrical angle increases monotonically and spans at most \(1/4\). At equal cylindrical angle the radial error compared to the smooth branch is at most \(1/16+5(1-\cos(1/8))\le 13/128\), and the height error is at most \(1/16\). Their Euclidean pair is less than \(1/8\) in norm: the radial bound follows by comparing each endpoint radius to the matched true radius and taking the planar projection onto the angular bisector of the two endpoint rays, whose distances to that ray's angle are at most \(1/8\). Distinct true branch points on each page are separated by at least \(\sqrt2\). The straight interpolation at equal page angle therefore preserves embeddedness, and at the belt page the four points agree exactly. The belt polygon contains the required points since its inradius is at least \((13/10)\cos(1/32)>\sqrt5/2\), and the excluded point is at distance \(3/2\). The axis closure is disjoint from the entire isotopy; moving the remote closing arc to infinity gives the usual closed cylindrical binding. Thus the rational polygons realize the genuine three marked downstairs components.

The [triangulation replay](poincare-r03-the-fixed-winding-seven-parent-has-a-twelve-tetrahedron-exact-hyperbolic-certificate-triangulation.py) projects these rational segments using \((x+7z/113,y-19z/107)\) with height \(z\). It verifies all nonincident segment comparisons, distinct nonvertex transverse crossing positions and depths, and emits the complete seventeen-crossing planar diagram. [Spherogram's PD link-to-exterior operation](https://snappy.computop.org/spherogram.html) preserves the ordered and oriented components of this diagram; there are respectively \(20,8,6\) crossing incidences, not the two-incidence orientation exception. Its three cusps are, in order, the branch, the axis, and the belt. Their link matrix is
\[
 \begin{pmatrix}0&4&-3\\4&0&0\\-3&0&0\end{pmatrix}.
\]
Write \((m,l)\) on a downstairs cusp for its oriented meridian and preferred longitude. The mod-two branch character has values \((1,0),(0,0),(0,1)\) on those three pairs, respectively, as follows from actual linking with the branch. Its unique values on the presentation generators \(a,b,c\) returned by the replay are \((1,0,1)\), checked directly on the two relators and on all peripheral words. The unbranched cover is made before meridian capping by its literal two-sheet permutation action. The branch cusp has unique lift, and filling it over \(2m\) closes the normal ramification disks by the genuine angular-square chart. Equivalent implementation: label the base branch cusp \((2,0)\) before passing to the cover and then permanently fill the sole upstairs \((1,0)\) cusp. This is the ordinary branched-double construction, not a putative hyperbolic quotient.

The exact marked transport is obtained by pushing the oriented peripheral cycles through the covering on the tetrahedral vertex links. Each lifted tetrahedron \(i\) maps to the downstairs tetrahedron \(\lfloor i/2\rfloor\), with the same local vertex labels; the replay checks every face permutation. On a vertex-link torus, a signed peripheral array entry is the dual edge flux through that triangle side. Glued side entries are opposite. The oriented dual two-cell boundaries are found by following consecutive triangles around each actual vertex of that link, and bound precisely the homology relations on these cycles. Rational elimination of these relations, with two separately marked peripheral basis cycles, computes the integral coefficients of each pushed cycle; it retains signs and not just the degree. The resulting matrices, listed by columns for the lifts of a meridian and longitude in the *triangulation's* current basis, are
\[
\begin{array}{c|c|c}
\text{upstairs cusp before permanent fill}&\text{downstairs cusp}&
                \text{columns in downstairs }(m,l)\\ \hline
0&\text{branch}&(2,0),\;(-4,1)\\
1&\text{axis}&(0,1),\;(-1,1)\\
2&\text{axis}&(0,1),\;(-1,1)\\
3&\text{belt}&(-1,0),\;(0,-2).
\end{array}
\]
Permanently filling cusp 0 retains those curves on the other three actual tori in their surviving order. The default decorated isosig retains their indices and framed curves; see the [SnapPy triangulation documentation](https://snappy.computop.org/triangulation.html) and its named permanent filling operation. Thus the two old marked binding slopes transporting the downstairs \(m,l\) are \((1,-1),(1,0)\) on each returned axis torus; they are the time meridian and oriented page boundary, respectively. The belt basis transports to \(m,2l\) on the belt torus, giving \((-1,0),(0,-1)\). Its zero longitude is the actual page framing: downstairs the belt lies in its genuine flat page disk and upstairs the belt bounds the actual mixed once-holed page region. Mirroring the rational diagram transports these marks to the reflected fixed parent.

## 2. Exact positive solution and full completeness

For this recorded combinatorial triangulation, the [shape replay](poincare-r03-the-fixed-winding-seven-parent-has-a-twelve-tetrahedron-exact-hyperbolic-certificate-shapes.py) reads only SnapPy's integer rectangular and logarithmic gluing exponents. The numerical geometric solver is not used to verify any inequality. The selected square system consists of the first nine edge equations and the three meridian completeness equations. Its rectangular exponent rows have rank twelve over \(\mathbb Q\). For the twelve edge equations, the first nine rows and all twelve rows both have rank nine after augmenting by the signed coefficient \(2-\sum_j c_j\) of \(\pi i\) in the edge logarithmic equation. Hence the three omitted edge equations follow as *logarithmic* equations, including their correct \(2\pi\) arguments. The script independently checks the rectangular signs against the integer \(c_j\) data.

For a row with exponents \((A_j,B_j)\) and sign \(s\), move the negative powers across to form the polynomial
\[
 F(z)=\prod_j z_j^{A_j^+}(1-z_j)^{B_j^+}
              -s\prod_j z_j^{A_j^-}(1-z_j)^{B_j^-}.
\]
Here \(u^+=\max(u,0)\) and \(u^-=\max(-u,0)\). At the stated rational centers \(z_0\), take sup norm across coordinates and norm \(|x|+|y|\) within each complex coordinate, with radius \(\rho=10^{-6}\). Exact disk multiplication bounds follow from submultiplicativity; the derivative enclosure follows by differentiating each displayed product factor by factor. Let \(B\) be the replay's rationalized exact Gaussian inverse of the central derivative. Using these actual enclosures, the replay verifies
\[
 \sup_{\|z-z_0\|\le\rho}\|I-BF'(z)\|<\frac1{1000},
 \qquad
 \|BF(z_0)\|<\frac{11}{10^{12}}<\rho(1-1/1000).
\]
The same bound at the center makes \(BF'(z_0)\) invertible, so \(B\) is invertible. The function \(z\mapsto z-BF(z)\) is then a strict contraction of the closed ball into itself. The fixed point solves the stated polynomial system, and all its imaginary parts are \(>0.28\) by the exact rational radius check. There are no vanishing factors from clearing denominators.

The argument check uses the 64-term alternating arctangent series with its rigorous remainder, the Machin identity for \(\pi\), and the bound \(\rho/(|\operatorname{Im}w_0|-\rho)\) for the change in argument along the complex line segment within each ball about \(w_0=z_{0j}\) or \(1-z_{0j}\). The three positive tetrahedron shape arguments are those of \(z_j,(1-z_j)^{-1},(z_j-1)/z_j\), using \(\pi+\arg(1-z_j)-\arg z_j\) for the third. The replay encloses all eighteen argument combinations within one radian of the correct target. For each selected row, the already exact product equation forces the argument into the correct integer \(2\pi\)-branch; signed rank then gives all edge angles. Finally use the Neumann–Zagier meridian-completeness reduction employed by [Hoffman–Ichihara–Kashiwagi–Masai–Oishi–Takayasu, §2.4, Theorems 2.1–2.2 and §4.2](https://arxiv.org/pdf/1310.3410#page=9): in the positive ideal-tetrahedron system, nine independent edge equations and the three actual torus-basis meridian equations, including their prescribed arguments, give the full complete structure. Thus the certified complete hyperbolicity is independent of a floating-point solution type or volume.

The scripts were replayed with Python and SnapPy 3.3.2. The triangulation and peripheral data are integer topological data. The second proof uses Python's exact rational arithmetic and the stated sufficiency theorem, not Sage or a floating-point interval library. Using the structure to certify simultaneous *slope lengths* requires a separate compatible three-cusp cross-section calculation.