# R85 — The first obstruction at three radial levels is planar

R84 realizes the 9-point perpendicular cross in hyperbolic curvature −1 for every two positive radial levels, choosing one spectral point for each pair. This note asks whether the same can be done with \(0<a<b<c\) as three levels (13 sites and 78 distances). It does not settle that question. It proves that the direct two-planar-chart strategy fails, and reduces a positive route to the positive quadrant.

Write \(h(r,s)=\operatorname{arcosh}(\cosh r\cosh s)\), \(X_r,Y_r\) for the two positive radial sites, and \(O\) for their common origin.

## 1. The outer four-point target needs three Euclidean dimensions

For \(0<b<c\), set \(p=c-b\), \(L=h(b,b)\), \(H=h(c,c)\) and \(J=h(b,c)\). The four points \(X_b,X_c,Y_c,Y_b\) form a convex quadrilateral (e.g. in Klein coordinates). They satisfy strict ordinary Ptolemy:
\[
 J^2<p^2+LH.
\]
Indeed, take the logarithmic map at the intersection of the two diagonals. Their lengths are preserved since each diagonal passes through the origin of the log chart. Each side gets strictly shorter in the tangent plane: the radial coefficient is the same in the two polar metrics and the angular coefficient changes from \(\sinh^2 r\) to \(r^2\). Each side geodesic is nonradial and avoids the origin. Apply Euclidean Ptolemy to their images; both products of side lengths strictly shrink. This proves the displayed inequality without numerical tests.

In a Euclidean realization write \(X_b=P+u,\ Y_b=P-u,\ X_c=Q+v,\ Y_c=Q-v\), and \(w=Q-P\). Equal axial distances and equal crossed distances imply \(w\perp(v-u)\) and \(w\perp(v+u)\), hence \(w\perp u,v\). The same distances yield
\[
 |u|=L/2,\qquad |v|=H/2,\qquad
 4u\cdot v=J^2-p^2,\qquad
 |w|^2=(J^2+p^2)/2-(L^2+H^2)/4.
\]
Since \(J>p\), strict Ptolemy gives \(0<u\cdot v<|u||v|\); thus \(u,v\) are independent. Also \(J\ge (L+H)/2\) by the concavity of \(z\mapsto \operatorname{arcosh}(e^z)\) for \(z>0\), and \(H-L<2p\) since \(\frac{d}{ds}h(s,s)<2\). Therefore
\[
 |w|^2\ge p^2/2-(H-L)^2/8>0.
\]
The three directions are independent. Conversely these equations construct \(u,v,w\) in \(\mathbb R^3\) with exactly the prescribed six distances. So the required Euclidean dimension is exactly three.

## 2. A single switch between retained planes cannot work

Assume the starting Euclidean plane contains \(O,X_a,Y_a\), each positive radial geodesic travels in that plane, switches at most once to a second plane, and then travels in the second plane. Both charts retain their Euclidean distances; there is no assumption of symmetric gates.

Let \(\kappa=h(a,a)^2/(2a^2)-1\). If one of \(X_b,Y_b\) still lies on the old plane before or at the switch, its distance to the other inner site has square \(a^2+b^2+2\kappa ab\), which is strictly less than \(h(a,b)^2\). To see the strict inequality, the function \(s\mapsto h(a,s)^2-a^2-s^2\) is strictly convex for \(s>0\) and vanishes at zero, by the strict hyperbolic squared-distance comparison along a geodesic not containing the fixed point; compare slopes from zero at \(a\) and \(b>a\).

Otherwise all four \(b,c\) sites lie in the second planar chart. Section 1 rules this out. In particular no choice of a single symmetric trapezoid or unequal gate radii in a two-plane model can complete the three levels. This is not a nonexistence theorem for spectral realizations.

## 3. Extending a particular retained price system is harder

Consider specifically the endpoint-clamped R81b realization at \(a=1,T=2\). Its canonical priced hull has a gate \(G=X_t\) with \(1<t<2\). The old geodesics \(X_2\to O\) and \(X_2\to Y_1\) share the positive-length segment \([X_2,G]\). In any CAT(0) extension retaining that full priced hull, an exact \(X_r\) with \(r>2\) needs \(d(X_r,O)=r\) and \(d(X_r,X_2)=r-2\). The path \(X_r\to X_2\to Y_1\) is then locally geodesic at \(X_2\), because it has the same outgoing germ there as \(X_r\to O\). Hence it is geodesic and has length \(r-2+h(1,2)>h(1,r)\), since \(\partial_r h(1,r)<1\). No such extension can preserve the old full prices. The argument does not apply to a different price point with the same terminal distances and without that common germ.

## 4. A sufficient positive-quadrant target

It remains meaningful to construct a genuinely priced positive quadrant \(O,X_a,X_b,X_c,Y_a,Y_b,Y_c\) with the desired distances and with \(O\) the closest point of \([O,Y_c]\) to \(X_c\). An obtuse initial angle suffices. Then the two single-point copies and canonical priced hulls from [R81b](R81b-planar-quadrant-proof.md) transport the radial intermediate points as unique arclength positions. The first copy of \(X_c\) makes the two X arms opposite and produces even, convex distance from \(Y_c\) along the X diameter, so its minimum is \(O\). The second copy of \(Y_c\) supplies the remaining arm. Each step keeps the original page and the prescribed priced subset of the copied page; it need not preserve arbitrary other prices of the copied ambient space. Thus all 78 distances would follow from that positive-quadrant construction. Sections 1–3 show why it needs a different architecture from the direct R84 cap.

The obstructions above are analytic, not Lean formalizations.
