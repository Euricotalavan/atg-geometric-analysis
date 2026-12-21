# R91 — The 13-point construction persists under radius perturbations

The [R90 construction](R90-thirteen-mark-cross.md) works on an open set of triples about \((1,2,3)\). In particular, it works for every triple in the explicit closed box
\[
 |a-1|\le10^{-11},\qquad |b-2|\le10^{-11},\qquad |c-3|\le10^{-11}.
\]
The two axes may even have independently perturbed sets of radii in a qualitative open neighborhood of the six parameters. For each parameter choice the 13 sites share one spectral point and one scale; this is not simultaneous realization of different choices in a common spectrum.

## Exact parameterization

Write \(h_{rs}=\operatorname{arcosh}(\cosh r\cosh s)\). Keep the exact rational \(U,V,t_X,t_Y\) and controller angles of R90. Let \(u=\sqrt{1-U^2}\) and \(v=\sqrt{1-V^2}\). For inner radius \(a\), choose the old height
\[
 k=\frac{a(U+V)-\sqrt{h_{aa}^2-a^2(u+v)^2}}2.
\]
Thus the distance between the two old inner sites is \(h_{aa}\) identically. Use \(a\) instead of 1 in the old positions and \(\Delta=c-b\) instead of 1 for the first cap's \(X\) increment. The coordinates of \(X_b,X_c,Y_b\) in that cap are \(0,\Delta e_1,h_{bb}(-g,\sqrt{1-g^2})\), with
\[
 g=\frac{h_{bc}^2-h_{bb}^2-\Delta^2}{2h_{bb}\Delta}.
\]
Set the first gate distances to \(b-t_X,b-t_Y\) and use the same strict circle-intersection branch. The first controller uses the appropriate levels \(h_{ab},h_{ab},h_{ac}\).

Then \(W=C+\Delta(\cos348^\circ,\sin348^\circ)\). Use levels \(h_{bc},h_{cc}\) for the direct second-stage ellipses. The mixed reflected-contact equation uses \(h_{ac}\) in place of \(h_{13}\), and the same \(174^\circ\) ray for \(P_1\). These formulas enforce the corresponding distances exactly, not approximately.

## Why the geometry and pricing persist

At the benchmark all the radicands and denominators used to define the controller data are strict, as are the gate order, both families of support signs, the oriented sides and two interior crossing fractions for reflection, the unsquared root condition \(0<\rho<h_{ac}\), and the probe-length bounds. The signed old angle remains obtuse. Hence the strict finite collection of continuous predicates holds in some open neighborhood. R90 applies at every such parameter choice, taking a new one-scale price point from its actual controllers. The same prescribed folded positions are included in the finite parent charts at each choice. Copies at the new outer radius \(c\) recover the signed arms using the same canonical-hull argument.

The [directed interval certificate](../experiments/check-r91-radius-box.mjs) encloses every input radius throughout the explicit box, encloses \(h_{rs}\) by monotonicity with a positive \(\cosh\) series and rational bisection, then propagates all expressions using integer intervals at scale \(10^{-40}\). Over the entire box it verifies the 26 listed admission inequalities in addition to square-root and division domains. The first and second families' lowest support bounds exceed .00563595 and .00008225, respectively. The reflecting-edge fraction from its first endpoint remains above .0297669. An unresolved wider range would not be a counterexample.

## Independently variable axes

For \(a_X<b_X<c_X\) and \(a_Y<b_Y<c_Y\), replace the numerator for \(2k\) by
\[
 a_XU+a_YV-\sqrt{h(a_X,a_Y)^2-(a_Xu+a_Yv)^2}.
\]
Use \(\Delta_X=c_X-b_X\) in the \(X\) cap and \(\Delta_Y=c_Y-b_Y\) for \(W\). The first cap width and its mixed outer distance are \(h(b_X,b_Y)\) and \(h(c_X,b_Y)\); its gate legs have lengths \(b_X-t_X,b_Y-t_Y\). Set each ellipse level to the hyperbolic distance for its actual cross-axis pair. The reflected contact uses \(h(a_X,c_Y)\). The continued axes and copies then have their respective lengths \(c_X,c_Y\), with copy separations \(2c_X,2c_Y\). At the benchmark all strict predicates are the same as before, so continuity gives a six-parameter open neighborhood. The explicit \(10^{-11}\) certificate above is for common triples, not a certified numerical box for these six independent parameters.

This is a local family theorem using the cited geometric price results, not a global theorem for arbitrary three radial levels. Neither the checker nor this note is a Lean formalization.

## Improved explicit box with derivative enclosures

A separate [mean-value interval replay](../experiments/check-r91-radius-box-mean-value.mjs) verifies the bigger common-triple box with half-width \(2.5\times10^{-6}\). At each intermediate expression it intersects the natural interval with its value at the center plus the outward enclosure of the gradient along the whole box, multiplied by the interval displacements. This application of the mean-value formula uses a common three-variable gradient for all six hyperbolic distances (both contributions are included for \(h(r,r)\)). The square-root and denominator checks also stay strict. On the entire bigger box the two support minima exceed \(.00553265\) and \(.00001477\), and the reflecting-edge fraction exceeds \(.02872778\). The simpler \(10^{-11}\) replay above stands independently. No optimal size is asserted.
