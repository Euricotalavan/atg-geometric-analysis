# R172. Explicit, non-optimal tail onset for the R169 and R170 exponential joins

The literal first bank \(g_0(x)=.24e^{-1.12x}\) suffices for the actual four-focus optical tails for every phase \(t\ge T=2\,000\,000\), on both the R169 and R170 first-bank designs. This conservative explicit cutoff also suffices for all compact–late reciprocal supports. It neither finds the earliest phase nor prices the omitted interval. Compact scopes are inherited: R169 uses \([0,.30]\); R170 uses its published eight nonnegative phases, or \([0,.60]\) if used with the independently verified closed R171 cover. The same signed price construction gives both eventual rays and the corresponding signed compact set, not a further full price on a previous character.

## 1. Compactification and the genuine first hit

Write \(r=.24,\ b=1.12,\ k=\tanh j,\ c=\log\cosh j\), \(j=1,\ldots,4\). Set \(w=e^{-t}, u=w^2,z=e^{-(b-1)t},\tau=1/(1+t)\). For \(t\ge T\) the triple lies in the closed box
\[
 0\le\tau\le 5\cdot10^{-7},\qquad 0\le u,z\le10^{-30}.
\]
Indeed \(e^4>10\) by its series, \(e^{120}>10^{30}\), and \(2t,(b-1)t>120\). The certificate uses the entire independent box and never numerically divides by \(w,u,\tau\) at its zero coordinates. Normalizations are interpreted at real finite \(t\).

The first horizontal lag \(\delta=t-x\) solves \(\delta e^{-b\delta}=r z(1-u)/(2k)\). The checker verifies \(e^{-bz}>r/(2k)\) and \(1-bz>0\) on the box. For real \(t\) one has the unique smaller root \(0<\delta<z\); hence it is the first hit along the leftward ray, with an inward incidence and \(x>t-z\). Exponential starts \(1.8,4.5\) are strictly to its left. The whole earlier first graph is convex including its pulse connector; the supporting tangent at this first hit excludes all preceding incoming-ray points from even the joined controller. At this root,
\[
 \xi=x-t=-\delta,\quad Y=y/w=2k\delta/(1-u),\quad
 s=f'/w=-bY,\quad \kappa=f''/w=b^2Y,\quad
 x'=\frac{1-\delta(1+u)/(1-u)}{1-b\delta},\quad y'/w=sx'.
\]
Let \(d^2=(1+u)^2-4ue^{-2c}\). The initial unit vector \((e_x,wE)=(-(1-u)/d,2wk/d)\) has angular rate \(\theta'/w=2k(1+u)/d^2\). At any later reflection, with scaled graph slope \(s\),
\[
 A=\frac{2(e_x+usE)}{1+us^2},\quad
 e_{x,\rm out}=A-e_x,\quad E_{\rm out}=sA-E,\quad
 (\theta'/w)_{\rm out}=\frac{2(f''/w)x'_{\rm hit}}{1+us^2}-(\theta'/w)_{\rm in}.
\]
The program checks the reflected horizontal component strictly negative and uses its exact negative-unit-vector expression \(-\sqrt{1-uE_{\rm out}^2}\) subsequently.

## 2. Positive owner shifts and normalized stationarity

Use owner index \(i\) for the \(F_i\) terminal bank (controller \(K_{i+1}\)); its signed height convention is \(\sigma_i=(-1)^i\). Suppose its terminal offsets, normalized ordinate, slope and spatial curvature are enclosed on the entire box. At owner phase \(t+\Delta\), in current coordinates \(x-t=\Delta+\xi_i,\ y/w=e^{-\Delta}Y_i\), with normalized slope and curvature both multiplied by \(e^{-\Delta}\). This is legitimate in the same box because all verified \(\Delta>0\): the parameter map is \((\tau,u,z)\mapsto(\tau/(1+\tau\Delta),u e^{-2\Delta},z e^{-(b-1)\Delta})\), coordinatewise nonincreasing. Only earlier owner indices are called.

For a leftward ray starting at \((\xi_Q,Y_Q)\), the program checks positive and negative signed incidence at the respective left and right owner-phase endpoints, using
\[
 {\cal R}=\sigma_i\big(e_x(Y-Y_Q)-E(\xi-\xi_Q)\big).
\]
The actual derivative in \(\Delta\) is \(\sigma_i(e_xs-E)x'_i<0\) throughout the bracket, by the checked inward-divisor sign and earlier positive station speed. The intersection is unique in the bracket and its arm \(\ell=(\xi_Q-\xi)/(-e_x)\) is positive. The signed graph is genuinely strictly convex; its inward tangent excludes all preceding points of the incoming ray, giving actual first entrance into that controller. The six enclosing phase shifts (widened for display) are
\[
\begin{array}{c|c|c}
j&i&\Delta\\\hline
2&1&(.16511,.16512)\\
3&1&(.18051,.18052)\\
3&2&(.32403,.32430)\\
4&1&(.18251,.18253)\\
4&2&(.35611,.35626)\\
4&3&(.29329,.31007).
\end{array}
\]
These are real uniform phase shifts, not the physical abscissa shift and not just limiting values.

The physical derivative of the new abscissa, with \(V=(X',w y_*)\) and \(\Omega=\theta'/w\) for the incoming origin and vector, is \(x'=(y_* e_x-X'E+\ell\Omega)/(se_x-E)\). Differentiating the incidence vector equation at fixed target radius and taking its \(Je\) component gives this identity. The new scaled ordinate derivative is \(sx'\). With true tangent reflection, this recovers the physical jet, not the derivative of a box endpoint.

All terminal expressions remain regular on the box. Set \(C_*=\sum_{\rm prefix}\ell E^2/(1-e_x)\), the sum of arm excesses over horizontal displacement divided by \(u\). Set \(D=h_j(t)-\sum\ell=R+uB\), \(R=t+c+\xi_Q\), \(A_x=\tau R,\ A_D=A_x+\tau uB\), and
\[
 B=\Delta_*-C_*,\qquad
 \Delta_*=(h_j(t)-t-c)/u=\log(1+up)/u,\quad
 p=\tfrac12\left(1+\frac{2-4e^{-2c}+u}{d+1}\right).
\]
Positive \(p\) gives \(p/(1+up)\le\Delta_*\le p\) by integration. In the notation \(L=D+(Q-F_j)\cdot e,\ N=Q-F_j+De\),
\[
 \bar L=L\tau/u=\tau B+A_xE^2/(1-e_x)+\tau Y_Q E,\quad
 n_x=N_x\tau/u=A_xE^2/(1-e_x)+\tau B e_x,\quad
 n_y=N_y\tau/w=\tau Y_Q+A_D E,\quad
 \rho=\frac{B(A_D+A_x)-\tau Y_Q^2}{2\bar L}.
\]
The verified \(\bar L>0,\rho>0,A_D-\tau\rho>0\) select the unsquared physical last leg \(\|Q+\rho e-F_j\|=D-\rho\), because the squared identity holds and both sides are nonnegative.

Reflection stationarity and the initial calibrated ray give \(D'=-Q'\cdot e\). With \(m=M/w=y_* e_x-X'E\), one has \(W/w=m+\rho\Omega,\ C\tau/w=\tau m+A_D\Omega\) and
\[
 x'=-n_y(m+\rho\Omega)/\bar L,\qquad
 \theta_{\rm tan}'/w=\frac{\bar L(\tau m+A_D\Omega)}{n_y^2+u n_x^2}.
\]
These follow from \(N\cdot P'=0,\ N'=CJe\) and the true stationarity identity. The normalized graph slope is \(-n_x/n_y\); scaled spatial curvature is \((1+u s^2)(\theta_{\rm tan}'/w)/x'\).

Directed Q36 checks \(n_x>0,\ \sigma_i n_y>0,\ x'>0,\ \sigma_i\theta_{\rm tan}'/w>0\) and true oriented terminal height \(>0\). Across the four terminal rows, certified lower bounds include \(x'>.1903\), signed \(\theta_{\rm tan}'/w>.039\), and \(n_x>.00414221\). The terminal abscissa is always between \(t-5\) and \(t\), with scaled height and slope magnitudes below 2. Existence on the whole physical time domain is triangular by owner index; there is no finite upper phase, no dependence on a pre-existing later graph, and no backwards cutoff padding. The signed slopes and curvatures make all own-bank late points support one another.

## 3. Compact–tail support and price scope

The endpoint-only Q36 replay uses the public compact sources and existing three owner archives for each of R169 and R170. It tests actual signed terminal origins and right endpoints \((.71,.444,.374,.30)\) and \((1.27,.91,.72,.60)\), respectively, and separately all eight archived finite R170 fourth terminals. With increasing station and strict signed convexity, signed compact height lies between its endpoint heights and signed slope is bounded above by its right endpoint slope. The convenient common uniform reserves are
\[
 -10<x_c<10,\qquad .01<g_c<10,\qquad g'_c<-.001.
\]
For finite R170 fourth terminals these reserves were verified pointwise without any connected .60 premise; for full R171 they are endpoint consequences of the independently certified intervening graph. The first bank needs no such estimate because its joined graph is a single convex support.

At every retained late point \(x_\ell\in(t-5,t)\), the compact tangent is at most \(10-.001(T-15)<0\), below the positive late height. Conversely the late tangent at a compact abscissa is at most \(2(1+t+10)e^{-t}<.01\) for all \(t\ge T\), e.g. by \(e^t\ge t^2/2\). This is reciprocal support on the actual controller labels, not an intermediate optical chart. The convex hulls of the selected arcs thus retain every tangent used in the compact and late routes. The ordered bank signs, adjacent pure price declarations, axial markers, signed copies and fixed-field compactness are exactly the R169/R170 hypotheses, not a further gluing theorem. The same first exponential and folded foci explain why the late data apply to both independently reselected compact designs.

Canonical programs: atg-r172-explicit-common-exponential-tail-q36.mjs and atg-r172-explicit-common-tail-compact-gate.mjs. The latter only queries endpoint points with restored owner cells and checks archived finite rows, not the .60 interval. The file atg-r172-explicit-common-tail-receipt.json records exact compact endpoints and the late display outputs; the Q36 assertions, not rounded display numbers, certify the latter.
