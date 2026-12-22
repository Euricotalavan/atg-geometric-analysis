# R170: an early curvature budget obstructs the preserved .71 → 1.8 first-bank reconnect

The fixed R169 quintic/exp splice is a convex bridge in the first Euclidean bank, enough for separate compact and eventual support. It cannot, however, be made into a continuous optical bridge in the same **positive K1 → regular downward K2 for F1** topology while preserving both of its exact first-bank endpoint jets, even if the intervening first graph and all later controllers are reselected. There is a strictly later necessary reconnect abscissa for the same exponential. No assertion concerns another topology, an arbitrary spectral character, or the validity of the certified compact and eventual pieces.

Write \(a=.71\). Fix the actual R169 quintic left value/slope \((y_0,-p_0)\) at \(a\), where \(y_0\approx.08372911416\), \(p_0\approx.15973085567\). The right jet is that of \(v(B)=.24e^{-\beta B}\), \(\beta=1.12\), at \(B\) (the R169 prescribed choice is \(B=1.8\)). Require an actual convex decreasing \(C^1\) first graph and simultaneous strictly inward, regular F1 terminal routes on a common downward supporting K2 over the first \(x\)-range \([a,a+.30]\), with the true initial direction prescribed by \(H(t)=\operatorname{acosh}(\cosh1\cosh t)\). In particular this is needed by any full continuous bridge staying in this optical architecture. It does not follow from a finite list of mixed distances alone.

## An intrinsic cap on the first .30 strip

For \(a\le x\le a+.30=1.01\) every convex graph matching these jets (with \(B\ge1.01\)) has \(0<y\le y_0<.084\) and \(-.16<s=f'(x)<0\), by the actual endpoint signs and convexity. The genuine phase \(t\) satisfying \(y=(\tanh1)(t-x)/\sinh t\) lies in \((x,x+.20)\): the first residual is negative at \(t=x\), positive at \(t=x+.20\) using \(\sinh(1.21)<1.53\) and \(\tanh1>.75\), and has positive derivative \(1-y\cosh t/\tanh1>.795\) throughout the bracket (\(\cosh(1.21)<1.83\)). Its inlet is transverse inward since \(\kappa+s> .75/1.53-.16>0\) for \(\kappa=\tanh1/\sinh t\). Its actual first station is an inward first entrance by the true signed supporting tangent. The first physical arm
\[
 \ell=\sqrt{(t-x)^2+y^2}<.22,\quad
 D=H(t)-\ell>.78,\quad
 x'(t)=\frac{1-y\cosh t/\tanh1}{1+s/\kappa}>.795.
\]
Here \(1\le H\le1.75\), and the normal axial variation \(M=E_y^-(1-\ell\coth H)>0\).

The R161 physical reflection identity for this route is
\[
 C=-C_0+\frac{2D f''(x)x'}{1+s^2},
 \qquad
 C_0=\sinh1\,\frac{H\cosh H-\sinh H}{\sinh^2 H}.
\]
At a real terminal with positive arms \(0<\rho<D\), \(N_y<0\), and \(L=N\cdot E>0\),
\[
 W=(\rho/D)C+(1-\rho/D)M .
\]
A positive \(C\) forces \(W>0\), hence simultaneously increasing terminal \(x\) and terminal tangent angle, which contradicts downward support. So \(C\le0\) wherever differentiable. The Q36 script bounds \(C_0<.42\) by dividing \([1,1.75]\) into twelve dyadic intervals and using increasing numerator \(H\cosh H-\sinh H\) at each right and increasing denominator at each left. This yields uniformly
\[
 f''(x) < \frac{.42(1+.16^2)}{2(.78)(.795)} < .35 .
\]

For completeness, the same scope excludes a merely \(C^1\) convex first graph with singular increase of slope. In a regular F1 terminal neighborhood, the terminal abscissa and physical tangent angle \((P_x,\Theta)\) are smooth functions of the current first state \((x,y,s)\): the phase root and physical unsquared ellipse are nondegenerate. Holding \(x,y\) and the associated phase fixed, a first-slope change gives angular velocity \(2/(1+s^2)\) of the reflected ray, without changing its origin or remaining budget. Thus
\[
 \partial_s P_x=\frac{2\rho(-N_y)}{L(1+s^2)}>0,\qquad
 \partial_s\Theta=\frac{2D L}{\|N\|^2(1+s^2)}>0.
\]
On each small compact regular tube these two derivatives have positive lower bounds, while the derivatives in \(x,y\) are bounded. Comparing two nearby first states by changing \(s\) and then \(x,y\), note that \(y\) is Lipschitz and \(s\) nondecreasing by convexity. If the increase of \(s\) were greater than a uniform constant times the increment of \(x\), both terminal abscissa and tangent angle would increase, impossible for downward support. Hence \(s\) is Lipschitz on the first .30 strip by a finite cover of these tubes; no Lipschitz bound is assumed on the rest of the reconnect. On this strip the a.e. curvature cap therefore bounds the slope's entire variation measure.

## The frozen jets demand too much early curvature

Put \(L_0=B-a\). Let \(\mu=d(f'(a+z))\) be the nonnegative Stieltjes curvature measure on \([0,L_0]\). It has no atoms because \(f'\) is continuous. Slope and endpoint values give
\[
 S=\mu([0,L_0])=p_0-\beta v(B),\qquad
 J=\int_{[0,L_0]} z\,d\mu(z)=y_0-(1+\beta L_0)v(B).
\]
The second identity is Stieltjes integration by parts: \(J=L_0f'(B)-(f(B)-f(a))\). On the first \(h=.30\) strip, Lipschitz regularity and the cap give \(\mu|_{[0,h]}\le m\,dz\) with \(m=.35\). Later curvature can be singular, but its contribution to \(\int (z-h)\,d\mu\) is nonnegative. Thus
\[
 J=hS+\int_{[0,L_0]}(z-h)\,d\mu(z)
 \ \ge\ hS-\int_{[0,h]}(h-z)\,d\mu(z)
 \ \ge\ hS-\tfrac12 m h^2 .
\]
At \(B=1.8\), the required moments are \(S=.12393014985928\ldots\), \(J=.01274142892397\ldots\); the lower bound misses \(J\) by \(>.00868761603\). This obstruction applies to **any** smooth/C¹ supported reconnect with these endpoint jets, not just the actual long single-pulse splice.

For a rejoin to the *same* exponential at a variable \(B\ge1.01\), the difference \(J-hS+\tfrac12 m h^2\) is strictly increasing for \(B>1.01\), with derivative \(\beta^2 v(B)(B-a-h)\). The exact Q36 signs put its unique zero in \((2.07348,2.07349)\). Therefore any regular bridge keeping the quintic .71 jet and that literal exponential needs to delay rejoining until at least this necessary threshold, or change the kept data or topology. A later join clears this one budget only. No F2–F4 bridge or suitable true owner extensions at such a later join are asserted.

Replay: atg-r170-fixed-quintic-exp-join-moment-obstruction-q36.mjs is a small directed scalar check of the endpoint jets, twelve cap cells, moment signs and threshold. It does not rerun any compact optical partition or claim numerical evidence for the unsolved bridge.