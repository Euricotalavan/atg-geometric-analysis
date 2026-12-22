# R160a: exact single peaks for unequal-height spine profiles

For an exterior book mark at \((x,h)\), \(h>0\), put
\[
 b_{x,h}(\lambda)=\frac{\cosh\sqrt{(\lambda-x)^2+h^2}}{\sinh h}.
\]
Fix \(0<h_1<h_2\), with arbitrary \(x_1,x_2\). Then the ratio \(b_{x_2,h_2}/b_{x_1,h_1}\) has exactly one critical point on the real spine, a strict global maximum. If \(x_2>x_1\) it occurs strictly to the left of \(x_1\); reflect for \(x_2<x_1\). If \(x_2=x_1\) the maximum is there. The rule below defines the peak by one strictly monotone scalar equation. It does not assume either mark's distances to any others are realized in H².

## Inverse slopes and strict separation

Write
\[
 \Phi_h(u)=u\,\frac{\tanh R}{R},\qquad R=\sqrt{u^2+h^2},\qquad u\ge0 .
\]
For fixed \(h>0\), this increases strictly from zero to one, because \(u/R\) and \(\tanh R\) increase, with nonzero derivative of the first factor. For fixed positive \(u\), it strictly decreases in \(h\), because \(\tanh R/R\) decreases. Let \(U_h(\xi)\) denote the inverse on \(0<\xi<1\).

Set \(\varepsilon(R)=2R/\sinh(2R)\in(0,1)\), and write \(\varepsilon_R=d\varepsilon/dR\). Differentiating the inverse at fixed \(\xi\) gives, at \(u=U_h(\xi)\),
\[
 \partial_h U_h(\xi)
  =\frac{u h(1-\varepsilon)}{h^2+u^2\varepsilon}.
\]
Indeed \(p(R)=\tanh R/R\) has \(-R p'(R)/p(R)=1-\varepsilon\); insert this into \(-\partial_h(up(R))/\partial_u(up(R))\). At fixed \(h\), the derivative of the right-hand expression in \(u\), after removing the positive factor \(h/(h^2+u^2\varepsilon)^2\), is exactly
\[
 h^2(1-\varepsilon)+u^2\bigl[R(-\varepsilon_R)-\varepsilon(1-\varepsilon)\bigr].
\]
The bracket equals \(2\varepsilon(R\coth R-1)>0\), by
\(\varepsilon_R/\varepsilon=1/R-2\coth(2R)\) and
\(\coth(2R)+1/\sinh(2R)=\coth R\). Hence \(\partial_h U_h\) strictly increases with \(\xi\). Integrating over \(h\) proves that \(U_{h_2}-U_{h_1}\) is strictly increasing in \(\xi\). It tends to zero at \(\xi=0\) and to infinity at \(\xi=1\): for fixed \(h>0\), \(1-\Phi_h(u)\sim h^2/(2u^2)\) and therefore \(U_h(\xi)\sim h/\sqrt{2(1-\xi)}\).

For \(x_2>x_1\) write \(d=x_2-x_1>0\). On \(\lambda\ge x_1\) the logarithmic derivative of the ratio \(b_2/b_1\) is negative: either its numerator's slope is negative and denominator's slope nonnegative, or both slopes have nonnegative displacements and the numerator has smaller displacement and larger height. On \(\lambda=x_1-u<x_1\) this logarithmic derivative is
\[
 \Phi_{h_1}(u)-\Phi_{h_2}(u+d).
\]
Putting \(\xi=\Phi_{h_1}(u)\) shows that it vanishes precisely when \(U_{h_2}(\xi)-U_{h_1}(\xi)=d\), which has one solution. The derivative is negative near \(u=0\) and positive for large \(u\), so the ratio increases before the peak and decreases after it in the actual \(\lambda\)-orientation. For equal longitudes the monotonicity in \(h\) gives the peak at \(x_1\) directly, and reflection covers the other offset sign.

If \(h_1=h_2\) instead, an offset pair's ratio is strictly monotone because the signed logarithmic slope \(\operatorname{sgn}(z)\Phi_h(|z|)\) increases in \(z=\lambda-x\); its supremum is \(e^{|x_2-x_1|}\), approached at an infinite end and not attained. Identical coordinates give constant ratio 1.

## One-positive-kernel four-exterior spine screen

Assume the complete old distance table of four positive-height exterior marks in distinct pages matches H². Normalize their old cosh Gram by division of row and column \(i\) by \(\sinh h_i\). Any nonzero kernel relation \(v\) yields the necessary spine equation \(v\cdot b(\lambda)=0\) for every full-feed spine label, by the actual Lorentz relation among the normalized old hyperboloid vectors. Their span contains a timelike vector, so its orthogonal radical is trivial; the Gram kernel gives a linear relation even in a lower-dimensional span. Suppose its signs are \(v_1>0\) and \(v_i<0\) for \(i=2,3,4\), with \(h_1\le h_i\). Let \(p_i=\sup_\lambda b_i/b_1\), obtained by the exact single-peak rule for strict height inequalities, and the elementary rules for ties. Then
\[
 v_1>\sum_{i=2}^4 |v_i|p_i
\]
excludes every spine longitude. Equality also excludes all finite longitudes unless the three individual maxima can all be attained at the same finite point. For a strictly unequal and offset pair the peak bound is strictly smaller than \((\coth h_i/\coth h_1)e^{|x_i-x_1|}\), the earlier Lipschitz estimate: after dividing by the \(\coth h\) factors, log-cosh of the distance is strictly spatially 1-Lipschitz between any two distinct finite longitudinal displacements, and the normalized profile is nonincreasing in height. This strict improvement concerns the individual bound; it does not assert a specific previously unresolved exterior fixture passes the new global test.

If \(h_1<h_i\) for all three other marks, \(v\cdot b/b_1=v_1-\sum_{i>1}|v_i| b_i/b_1\) is strictly decreasing to the left of all three peak positions and strictly increasing to their right. Consequently at most one full-feed spine label can lie in each such tail. If the three peaks coincide, this gives at most two full-feed labels on the entire spine (if the center itself is a zero the monotonicity gives only that one). If peaks differ, the intermediate window is not controlled by that root count; it can still be checked by comparing the exactly identified peaks and endpoint values on any specified compact interval. All statements are necessary for a geometric realization, not sufficiency from the kernel equation alone, and no global unequal-height no-four claim is made.

The algebra, limits and strictness were independently checked.
