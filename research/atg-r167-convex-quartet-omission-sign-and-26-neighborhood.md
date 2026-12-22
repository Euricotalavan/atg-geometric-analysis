# R167: the sign of a sole convex-quartet mismatch, and a finite neighborhood excluding 27 around R166

## 1. An exact signed five-wire test

Let four labeled, strictly convex Euclidean points have five distances equal to the corresponding distances of four points in one \(\mathbb H^2_{-1}\). Write the remaining discrepancy as actual hyperbolic distance minus Euclidean distance. If the omitted edge is a Euclidean **diagonal**, the discrepancy is strictly **negative**. If it is a **hull side**, the discrepancy is strictly **positive**. There is no assertion about a concave quartet.

For a diagonal omission, use the other diagonal, whose length agrees, and put \(Z_H\) at the fraction of that hyperbolic diagonal corresponding to the Euclidean crossing point. Strict hyperbolic triangle comparison in each of the two triangles from the omitted vertices to the retained diagonal bounds their distances to \(Z_H\) strictly below the corresponding Euclidean sublengths. The triangles are nondegenerate since their three retained lengths are those of noncollinear Euclidean triples. The hyperbolic triangle inequality gives the desired strict diagonal deficit. This also shows no strictly convex Euclidean quartet can match all six hyperbolic distances.

For a hull-side omission, normalize the retained opposite side as \(A_\pm=(\pm a,0)\), \(a>0\). Label the endpoints of the omitted side \(P=(z_P,p), Q=(z_Q,q)\), so the polygon order is \(A_-,A_+,Q,P\) in the upper halfplane. Its strict convexity is exactly
\[
 p,q>0,\qquad \frac{z_Q}{q}-\frac{z_P}{p}>a\,\big|1/p-1/q\big|.
\]
These follow by testing the two orientations from the anchor endpoints to \(Q,P\), with the other two orientations given by \(p,q>0\). This shape space is connected: vary the two positive heights, the real mean of the ratios \(z_Q/q,z_P/p\), and the strictly positive excess of their difference above the displayed threshold.

Place the retained hyperbolic anchors symmetrically on their geodesic, and note that each remaining point has the two transverse choices from its two retained anchor distances. These choices vary continuously on the shape space. Indeed the Lorentz coordinates \(U_0,U_1\) solve the two linear anchor-cosh equations, and \(U_2\) is either square root sign of \(U_0^2-U_1^2-1\), strictly positive under the square root because the anchor triangle is nondegenerate. Nondegeneracy follows from the strict triangle inequalities for its matching Euclidean sides. Along each sign branch the omitted distance difference is continuous and cannot vanish, by the diagonal argument for all six wires. Its sign can therefore be evaluated on a centered symmetric example \(P=(-z,h),Q=(z,h)\), \(z,h>0\), in the same component.

There the actual positive longitudinal coordinate of \(Q\) is
\[
 U_1=\frac{\cosh\sqrt{(z+a)^2+h^2}-\cosh\sqrt{(z-a)^2+h^2}}{2\sinh a}>\sinh z .
\]
At \(h=0\) the fraction is \(\sinh z\), and its derivative with respect to \(h^2\) is strictly positive by the strictly increasing \(\operatorname{sinhc}\) on positive arguments. The corresponding \(P\) has opposite \(U_1\) and the same \(U_0,|U_2|\). Its closest possible branch to \(Q\) is at the same sign of \(U_2\), with \(\cosh d_H=1+2U_1^2\), so both sign branches give \(d_H\ge2\operatorname{arsinh}U_1>2z\). This proves the side sign.

Consequently, when a candidate 27-wire book has a single missing wire, if two strict convex two-page unfolded quartets containing it classify that wire respectively as a side and a diagonal, that book layout is impossible. The diagnostic does not rely on angular dominance or on a spine label.

## 2. A literal neighborhood of the explicit finite R166 book cannot reach 27

Use the \(b=.001\) direct Q84 R166 witness, with page counts \(3+2+2+1\), the first page containing \(A_-,A_+,C\), second \(P_\pm\), third \(Q_\pm\), and fourth \(E\). The three pair-unions
\[
 \{A_\pm,P_\pm\},\qquad \{A_\pm,Q_\pm\},\qquad \{P_\pm,Q_\pm\}
\]
are all strict convex quartets in the two pages concerned. None of them can be entirely matched to one hyperbolic table. No unordered wire belongs to all three quartets, so at least two wires must fail, regardless of the mask.

This holds on an explicit finite positional neighborhood. At the certified root, \(a,x_P,x_Q\in(19,20)\), the vertical gaps of the first two quartets are \(bY,bZ\in(.0038,.0040)\), and the third gap is \(b(Y+Z-2\ell)\in(.0054,.0055)\). Every three-vertex orientation determinant in those quartets consequently has absolute value \(>38\cdot .0038=.1444\). Their horizontal coordinate differences are bounded by 40 and their vertical coordinate differences by .006. If each marked point moves by at most \(\varepsilon=10^{-4}\) in the same literal four-page book, it cannot reach the spine (the smallest original depth exceeds .000170), so its along-spine coordinate and depth in the unfolding each change by at most \(\varepsilon\). For any of the determinants the two difference vectors change by at most \(2\varepsilon\) per coordinate; expansion of the bilinear determinant bounds the change by \(2\varepsilon(80+.012)+8\varepsilon^2<.017\). Every strict convexity sign persists, so this entire neighborhood admits at most 26 exact matches. No distance on any marked wire is required to stay fixed throughout that neighborhood.

Independently of this numerical neighborhood, for a noncollinear eight-mark 27 candidate in at most four pages the standard no-intact-planar-five screen permits only open occupancies \(2222\) or \(3221\), with no spine marks. For \(3221\), the two size-five unions of the triple page with each double page force the unique omission to lie inside the triple page. In particular its two-double-page quartet is fully matched and cannot be strictly convex. This indicates a concrete geometry change required from the current \(3221\) chart even when other parameters are reselected; it does not show that reaching a concave quartet is sufficient for a 27-wire witness.

The results are local geometric obstructions or necessary conditions. They neither show 26 is a global maximum nor classify all possible 27-wire tables.


A quantitative design fork follows if one keeps mirrored exterior longitudes but allows their heights to differ. In the \(3221\) case, if the unique omitted triple-page edge is *not* \(A_-A_+\), each quartet of \(A_\pm=(\pm a,0)\) and one exterior longitude pair \((\pm z,p_\pm)\) in the true unfolding is fully matched. Here \(p_\pm>0\) are distances above the common baseline of the anchors, not depths from the spine. The only possible strict concavity is that the lower-height exterior point lies inside the triangle formed by \(A_-,A_+\) and the higher exterior point: the anchors are the only two points on the baseline and the higher exterior point cannot be interior. Collinearity of three with the fourth off their line also cannot match all six distances, by strict hyperbolic comparison from the fourth point to the middle point of the collinear triple. At the lower height the triangle slice is centered at the ratio of heights times the higher point's longitude and has half-width \(a\) times one minus that ratio. Thus the necessary condition is
\[
 0<z<a,\qquad \frac{\min(p_+,p_-)}{\max(p_+,p_-)}<\frac{a-z}{a+z}.
\]
For the R166 longitudinal magnitudes this bound is below .022. A missing \(A_-A_+\) bypasses this particular two-quartet constraint but does not bypass the required concavity of the fully matched \(P,Q\) quartet. This is a geometric target screen, not a proposal that the remaining nonlinear distance equations have a root.
