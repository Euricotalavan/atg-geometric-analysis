# R161b: independent gates for promoting the R160f slate to 26

The baseline has seven nonspine sites in pages \(A=(1,7),B=(2,6),C=(3,5),D=(4)\) and one spine site with all seven wires exact. The previously certified four omissions are \(17,26,47,57\). If its existing seventeen off-spine good rows are retained, every pair among the three doubled pages forms a five-site two-page unfolding including the spine, which needs at least one omitted wire. The original omitted edge \(17\) covers \(AB,AC\), \(26\) covers \(AB,BC\), \(57\) covers \(AC\), and \(47\) covers none. Thus the only two-omission subslates retaining the old rows omit \(\{17,26\}\) or \(\{26,57\}\), so both close \(47\); the singleton 4 has all six off-spine wires. This uses the independently proved noncollinear five-planar obstruction and the five-collinear 26-match obstruction, not a sufficient occupancy criterion.

## Strict ideal aperture for one doubled page and an opposite feed

Use the actual two-page Euclidean unfolding, placing the doubled page above the spine. Suppose \(H,L\) are its two marks and \(B\) is in another page, all three mutual wires are exactly hyperbolic, and each ideal point has upper-half-plane height \(e^{x_i}\) at physical longitude \(x_i\).

Equal physical heights \(h_H=h_L=h>0\) are impossible. A good same-page wire with equal heights forces \(v_H=v_L\) from the ideal distance identity; distinctness gives \(x_H\ne x_L\). The two good opposite-page wires would then make
\[
 W_p(s)=e^s\bigl(\cosh\sqrt{s^2+p^2}-\cosh s\bigr),\qquad p=h+h_B>0,
\]
take the same value at two distinct \(s=x_i-x_B\), after multiplying their ideal cosh gap identities by \(e^{x_i-x_B}\). But
\[
 W_p(s)=\tfrac12\int_0^{p^2}e^s \frac{\sinh\sqrt{s^2+u}}{\sqrt{s^2+u}}\,du
\]
strictly increases. For \(u>0\) the integrand has logarithmic derivative \(1+(s/d)(\coth d-1/d)>0\), \(d=\sqrt{s^2+u}\), since \(|s|<d\) and \(0<\coth d-1/d<1\); the last upper bound follows from \(e^{2d}-1>2d\). No property at the one possible zero of \(d\) under the integral is needed.

Let \(h_H>h_L\) after relabeling. Let \(\bar p\) be the point on the unfolded segment \(H B\) at signed height \(h_L\); its longitude is
\[
 x_*=\frac{(h_L+h_B)x_H+(h_H-h_L)x_B}{h_H+h_B}.
\]
Necessarily \(x_L>x_*\). If \(x_L<x_*\), in the actual hyperbolic triangle take \(p\) at the same interval fraction of \(HB\). Convexity of the Busemann function \(b=-\log y\) gives \(b(L)-b(p)\ge x_*-x_L\), while strict hyperbolic comparison gives \(d_H(L,p)<|\bar L-\bar p|=x_*-x_L\), contradicting 1-Lipschitz continuity of \(b\). The comparison strictness also follows directly by subtracting squared arclength from squared distance to the true geodesic \(HB\): the result is strictly convex for an off-line point and its Euclidean comparator affine. If \(x_L=x_*\), the exact triangle is degenerate with \(L\) between \(H,B\). Equality in Busemann convexity then forces a vertical geodesic; a nonvertical geodesic has \(\log y=\log R-\log\cosh(s-s_0)\), strictly concave. A vertical geodesic has \(d_H(H,B)=|x_H-x_B|\), contrary to the strictly positive height sum in the exact interpage wire. This aperture is an ideal **necessary** test even before hypothesizing a finite lift.

## Two exact derivative gates, no existence extrapolation

The two gauge transformations are common translation of all \(v_i\) and \(x_i\mapsto x_i+c,\ v_i\mapsto e^c v_i\). They preserve ideal hyperbolic distances by upper-half-plane isometries and preserve physical book distances. The R160f gauge \(x_1=-1,v_1=0\) leaves nineteen coordinates, with the existing seventeen analytic equations solved against seventeen variables. Locally at the known 24 root release \(h_1,x_3\); for either pair of extra residuals its derivative on that old branch is \(S=D-CA^{-1}B\), the Schur complement of the old block \(A\). The [directed runner](../code/atg-r161-r160f-two-row-schur-local-q54.mjs) reuses the actual old cube, verifies every old Jacobian entry agrees with the augmented analytic rows, and gives strictly nonzero determinant bounds:
- \(47,57\): \(4020.52965<\det S<4020.64406\);
- \(17,47\): \(8.59319377<\det S<8.59321638\).
For the enclosure it uses the true Neumann bound \(\|(A^{-1}-M)B\|_\infty\le q\|MB\|_\infty/(1-q)\) from \(q=\|I-MA\|_\infty<1\), retaining cancellation in \(MB\). This certifies independent adjustment near the old **nonzero residual pair**; nothing says the local image reaches zero.

Separately, for either target slate take \(a=4\) and fix \(v_a=0\) as the translation gauge, and one \(x\) by common dilation. Each of its six incident ideal feeds is interpage and has strictly positive radicand
\[
 v_i^2=2e^{x_i+x_a}\bigl[\cosh d_{\rm book}(i,a)-\cosh(x_i-x_a)\bigr].
\]
Solve by one sign per \(i\); global horizontal reflection identifies opposite sign words, giving at most \(2^5\) sign chambers. In each chamber all six diagonal derivatives in their respective \(v_i\)'s are nonzero, so the analytic substitution reduces the target to thirteen height/longitude equations in thirteen height/longitude variables. Invertibility of this reduced Jacobian at an actual zero is equivalent to full nineteen-variable rank by the Schur formula. The same rank criterion holds if retaining the old 17 block and adding two rows at a genuine shared zero. Check distinctness in both geometries, positive heights, and any intended strict omission separately.

At an actual nondegenerate ideal zero of one such target, the existing smooth common spine-feed formula for all seven sites and the full implicit function theorem yield all 19 nonspine and seven spine wires for every sufficiently large finite spine longitude. Invertibility and a shared zero on the target equations, not an independent one-row repair or rank at the existing nonzero residual pair, are required for this particular sufficiency theorem. There is no verified 26 root, pricing claim, or arbitrary-book conclusion.


Independent exact replay and proof review passed. Replay: `node code/atg-r161-r160f-two-row-schur-local-q54.mjs`.
