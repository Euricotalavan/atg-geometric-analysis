# All fourth-page sites in the fixed R147 geometry: A,B,D anchor schedule is capped at 25/28

Keep the literal [R147 exact seven](R147-seven-hyperbolic-points-in-four-euclidean-pages.md) marks in the four-page book and their hyperbolic counterpart. Place any distinct new \(E\) on the same fourth page as \(D\). If \(AE,BE,DE\) all match in the hyperbolic realization, at most **one** of \(P_-E,P_+E,Q_-E,Q_+E\) can match. Thus under this single anchor schedule at most 25 of 28 wires can match. [R149b](R149b-fixed-seven-nonlocal-25-wire-fixture.md) attains 25. This version does **not** assume any \(P\)- or \(Q\)-incidence condition. It does not exclude five-wire schedules omitting any of \(A,B,D\), and it does not exclude retuning the old seven.

Use the raw fourth-page unfolding and the \(A=(0,0),B=(L,0)\) gauge as in the [certificate](../code/atg-r151-fixed-seven-all-ABD-no-go-q54.mjs). The four-mark \(ABDE\) submetric is entirely exact under the three anchors, so its Euclidean unfolding must be strictly concave by strict hyperbolic diagonal comparison (or strict interior comparison if three points are collinear). The all-collinear alternative is impossible because \(D_y>0\). Therefore exactly one supporting line of the separated segments \(AB,DE\) crosses the other's open segment. The proof now uses only this one incidence condition. The fixed book chart is exact, not just a set of sampled wires.

Write \(r=|E-D|\), \(v=(E-D)/r\), and let the old signed unit spine normal be \(N\), chosen as in R147. If \(E_y>0\), the line of \(DE\) must hit the open \(AB\) segment. The two coordinates of \(v\) must then have the same nonzero sign and its positive slope is in
\[
 \frac{D_y}{D_x}\ \le\ \frac{v_y}{v_x}\ \le\ \frac{D_y}{D_x-L}.
\]
An endpoint with \(E_y=0\) is forbidden by strict concavity; it can harmlessly be included in the lower test. The old numeric quantities used in these bounds are certified as intervals. The physical fourth-page depth condition (weak inequality also includes the spine) is
\[
 N\cdot v\le h_D/r,\qquad h_D=h-N\cdot D=0.044.
\]

## All \(0<r\le 1/4\), with the \(r=0\) endpoint included analytically

Here \(E_y>0\), since \(D_y>1/4\). The only two direction sectors have both signs positive or both negative, with slopes in the \(AB\) interval above. To avoid a false zero at \(E=D\), let \(W(e)\) be the *unscaled* Lorentz-linear lift from \(A,B,D\), and \(f_i(e)=\cosh|e-p_i|+\langle W(e),H_i\rangle\). At \(e=D\) the lift is exactly old \(D_H\) and all \(f_i(D)=0\). Put \(a_i=D-p_i\), \(d_i=|a_i|\), \(u_i=|a_i+rv|\), and for \(i\ne D\) let \(b_i=(2a_i\cdot v+r)/(d_i+u_i)\). Then \(u_i-d_i=rb_i\). Let \(\operatorname{sinhc}(x)=\sinh(x)/x\), extended by \(1\) at \(0\). The exact continuous quotient is
\[
 \frac{\cosh u_i-\cosh d_i}{r}
 = \cosh d_i\ \frac{r b_i^2}{2}\operatorname{sinhc}(rb_i/2)^2
   +\sinh d_i\ b_i\operatorname{sinhc}(rb_i).
\]
For the \(D\) anchor the quotient is \((r/2)\operatorname{sinhc}(r/2)^2\). Since the old fit is exact and the anchor lift is linear, \(f_i(e)/r\) is obtained by the same anchor-linear coefficients acting on these quotients. The checker validates all four quotients strictly negative on the negative-direction sector, and strictly positive on the positive-direction sector, for the full allowed rectangle including the \(r=0\) boundary. Thus a distinct short-arm point cannot close *any* companion wire.

## All \(r>1/4\), with the horizon included analytically

If \(E_y>0\) and \(v_x<0\), let \(w=-v\), whose coordinates are positive. The \(AB\) slope is less than \(1.5\), so \(w_x>0.55\). The certified old bounds \(N_x<-0.999,\ N_y<0.022,\ h_D<0.055\) imply \(r N\cdot v> (0.999(0.55)-0.022)/4>0.055\), impossible in the fourth page. Consequently the \(E_y>0\) possibility is the right-and-up sector. With \(t=1/r\in(0,4)\), it is covered by the right upper rectangle used in the checker. If \(E_y<0\), there are two more sectors, left-and-down and right-and-down. Both satisfy \(0<t<2.28\) and \(D_y t+v_y<0\). In the left sector use the additional necessary physical inequality \(N\cdot v\le h_Dt\). The vertical downward direction is included in these closed sectors.

The compactification, normalized Lorentz anchor lift, and residuals are: \(\Delta_i=(2a_i\cdot v+t|a_i|^2)/(1+|v+t a_i|)\), \(T=e^{-2/t}\), \(C_i=e^{\Delta_i}+T e^{-\Delta_i}\), including \(t=0\) with \(T=0\). The normalized Lorentz norm row is \(U_0^2-U_1^2-U_2^2-4T\). Three-anchor matching forces its zero, and two more matching wires would force two companion residual zeros. Alongside the \(P\)-contrast, the absolute checker uses the same \(Q\)-contrast with coefficient \(H_{Q_+,2}/H_{Q_-,2}\) when the only surviving pair lies in \(Q\). The contrast is a necessary linear combination, not an additional equation imposed on sites. The checker bounds the compactified residuals and their first derivatives with outward-rounded Q54 intervals; it uses the continuous limit of the damping term and its derivative at zero. Both \(r=1/4\) and the compactified infinity \(t=0\) are covered with closed bounding boxes. The independent interval replay applies only to this literal old geometry.

Replay with `node code/atg-r151-fixed-seven-all-ABD-no-go-q54.mjs`.

Exact replay: 113 negative-direction short boxes, 101 positive-direction short boxes, 1,521 left-lower long boxes, 3,009 right-lower long boxes, and 1,377 right-upper long boxes; no unresolved box. All (r>0) fourth-page positions satisfying the necessary (AB) incidence and page-depth conditions are covered.
