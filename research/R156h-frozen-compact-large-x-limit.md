# R156h: unbounded appended magnitudes fail on the same frozen compact ray prefix

In the [actual compact R155h serial geometry](R155h-b2-release-at-fifteen.md), there is a finite \(B\) such that for every \(b>B\) a new \(X_b\) cannot be continued via the exact frozen reflected branch on any open neighborhood of \(t_0=.15\). This is **not** a claim about isolated samples, other ray/overlap architectures, or jointly retuned earlier banks. It requires no distant \(Y\) tails. The existing \(Y\) support data is the true compact reference R155h band, not an independently selected character.

## 1. Exact large-radius regularization of the real prefix

Write \(u=e^{-2b}\). Uniformly for \(t\) near \(t_0\),
\[
 H_b(t)-b=\log\cosh t+O(u)
\]
and this difference is analytic in \((t,u)\) near \(u=0\): use
\(\cosh b=e^b(1+u)/2\) and \(\operatorname{arcosh}H=\log(H+\sqrt{H^2-1})\) with \(\cosh b\cosh t\) substituted for \(H\). The incident unit direction at \(u=0\) is \((-\tanh t,\operatorname{sech}t)\) with angle derivative \(\operatorname{sech}t\). These follow either from differentiating the analytic expression in \(t\), or directly from the normalized positive-side ray in the finite predecessor.

The exact limiting runner uses this ray in the same five old physical banks of R155h. It verifies strict transverse inward hits entirely in the retained \(X_4\) contact spans: the third and fourth banks are in their already-used exterior pieces and the fifth is inside its actual owner arc. In particular the choices are away from the switch endpoints. These are real intersection equations; the owner interpolation receives the already verified transverse root on its true curve. The implicit function theorem successively extends the same physical branches to \((t,u)\) near \((.15,0)\), retaining the ordered arms. Consequently the last old hit \(q\), its velocity \(q'\), the outgoing unit direction \(e\), and its angular derivative \(\omega\) admit these continuous analytic limits. The true remaining budget \(D\) satisfies \(D-b\to D_0=\log\cosh t-\sum_{i=0}^4\ell_i\) with actual earlier leg lengths \(\ell_i\).

## 2. Terminal asymptotics and negative support derivative

Write \(v=q-F_b=(q_x+\log\cosh b,q_y)\) and use the exact ellipse arm
\[
 \rho=\frac{D^2-|v|^2}{2(D+v\cdot e)}.
\]
Because \(\log\cosh b=b-\log2+O(u)\), dividing numerator and denominator by \(b\) yields
\[
 \rho_\infty=\frac{D_0+\log2-q_{\infty,x}}{1+e_{\infty,x}}.
\]
The directed Q54 limiting point replay certifies at \(t_0\)
\[
 1+e_{\infty,x}>0,\quad 1.4895<\rho_\infty<1.7404,\quad
 e_{\infty,y}<0,\quad q_{\infty,y}+\rho_\infty e_{\infty,y}<0 .
\]
Thus this is a genuine positive unsquared branch for long enough \(b\): its remaining length tends to infinity, and the sign of the final support and ordinate is the required one.

With \(M=q'\cdot Je,\ W=M+\rho\omega,\ C=M+D\omega\), the exact limiting inequalities are \(\omega_\infty<-.050096\), \(W_\infty<-.03986\). Hence \(C/b\to\omega_\infty<0\) and \(W\to W_\infty<0\). For every sufficiently large \(b\), the local support test has negative second derivative
\[
 \left.\frac{d^2}{dt^2}\bigl[N_b(t_0)\cdot(p_b(t)-p_b(t_0))\bigr]\right|_{t=t_0}=-CW<0 .
\]
Indeed the earlier reflections are actual stationary hits, so \(D'=-q'\cdot e\), \(N_b'=CJe\), \(N_b\cdot p_b'=0\), and \(p_b'\cdot Je=W\), Here \(N_b=De+v\): differentiating the stationary path budget gives \(D'=-q'\cdot e\), and differentiating \(\rho+|v+\rho e|=D\) gives \(N_b\cdot p_b'=0\). The other two identities follow by projecting onto \(Je\). The sign is independent of whether a chosen parameter makes the last abscissa advance. Nearby new contacts lie outside the old tangent and therefore cannot all face one convex controller with their intended geodesics. This proves the typed large-radius obstruction without any assertions about a numerical value of \(B\).

The exact limiting inequalities and relay membership are checked in the [standalone checker](../code/atg-r156-frozen-compact-large-x-limit-q54.mjs) (`node code/atg-r156-frozen-compact-large-x-limit-q54.mjs`). The argument is an analytic persistence of the genuine branches and strict limiting signs, not sampling increasingly large finite radii.

The strict interval replay and the analytic persistence argument were independently reviewed. No Lean verification is claimed.
