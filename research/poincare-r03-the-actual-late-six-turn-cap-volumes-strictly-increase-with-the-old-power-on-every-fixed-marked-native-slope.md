# The actual late six-turn cap volumes strictly increase with the old power on every fixed marked native slope

Let \(X_{j,m,p,q}\) denote the genuine hyperbolic recipient of [the uniform six-turn marked family](poincare-r03-the-actual-six-turn-cap-volume-ordering-is-uniform-over-all-late-regluing-powers.md), with \(P=mp>0,\ R=\max(P,|q|)\). There exist \(J,P_0\) from the actual three-cusp parent such that for all positive \(j\ge J\) and \(P\ge P_0\),
\[
       \operatorname{Vol}(X_{j+1,m,p,q})-\operatorname{Vol}(X_{j,m,p,q})
             =\frac{2m C}{j^3}\bigl(1+O(j^{-1}+P^{-2})\bigr)>0.
\]
The error is uniform in the actual \(p,q,m\) range, including \(q=0\), and
\[
 C=\pi^2\left(\frac{\Im\tau_c(0)}{|\tau_c(0)|^2}
                     +\frac{\Im\tau_d(0)}{|\tau_d(0)|^2}\right)>0
\]
uses the two genuine old cusp shapes in the oriented actual bases. No inequality is asserted for different native slopes at changing old powers unless also justified by the separate fixed-power coordinate inequalities.

## Proof

Use the same common holomorphic \(\eta=1/j\) graph of the actual old fillings, with genuine equations \(\eta u_c+\epsilon v_c=2\pi i\eta\), \(\eta u_d-\epsilon v_d=2\pi i\eta\), and native parameter \(u_0\). The old graph vanishes identically at \(\eta=0\) and is thus divisible by \(\eta\) on its common product neighborhood. At \(u_0=0\), write \(\mathbf u(\eta)=(u_c(\eta,0),u_d(\eta,0),0)\). The exact affine-powers equations give
\[
 u_c(\eta,0)=\frac{2\pi i}{\epsilon\tau_c(0)}\eta+O(\eta^2),\qquad
 u_d(\eta,0)=\frac{-2\pi i}{\epsilon\tau_d(0)}\eta+O(\eta^2).
\]
Neumann–Zagier's volume interpolation is explicitly **real analytic** ([Eq. (3), printed p.308 / PDF p.2](https://people.mpim-bonn.mpg.de/zagier/files/doi/10.1016/0040-9383%2885%2990004-7/fulltext.pdf#page=2)); their exact expression is \(\operatorname{Vol}(P_K)-\tfrac{\pi}{2}\sum_i L_i(\mathbf u)+\Im f(\mathbf u)\), \(L_i=-(1/(2\pi))\Im(u_i\overline{v_i})\), \(f=O(\|\mathbf u\|^4)\), by [Eq. (6), printed p.309 / PDF p.3 and Eqs. (47)–(48), printed p.326 / PDF p.20](https://people.mpim-bonn.mpg.de/zagier/files/doi/10.1016/0040-9383%2885%2990004-7/fulltext.pdf#page=20). This is the volume of the genuine smooth old fills at \(\eta=1/j,u_0=0\), with the real native cusp left complete. Substituting gives its analytic extension \(U(\eta)=\operatorname{Vol}(P_K)-C\eta^2+O(\eta^3)\). In particular the actual analytic derivative satisfies \(U'(\eta)=-2C\eta+O(\eta^2)\); it is not deduced by differentiating only a discrete sequence.

For native deformation \(V(\eta,u)=u\,\tau_0(u_c(\eta,u),u_d(\eta,u),u)\), evenness of the true \(\tau_0\) in \(u_c,u_d\) gives
\[
                   V(\eta,u)-V(0,u)=O(\eta^2u),\qquad
                   \partial_\eta V(\eta,u)=O(\eta u)
\]
analytically on a fixed smaller disk; the old graph is \(O(\eta)\) there. For fixed \(P,q\) use the small solution of \(P u+q V(\eta,u)=it\), \(0\le t\le2\pi\), from the uniform chart. In normalized coordinates the equation is \((P/R)u+(q/R)V=i t/R\) with the linear derivative bounded away from zero. Thus \(u,V=O(R^{-1})\) and implicit differentiation gives \(\partial_\eta u,\partial_\eta[V(\eta,u)]=O(\eta/R)\), uniformly in the true parameter range. For any genuine \(\eta=1/j\), the checked marked Schläfli deficit \(D_\eta\) per unit upstairs covering degree has the expressions
\[
 -\frac{1}{2P}\int_0^{2\pi}\Re V(\eta,u)\,dt
           \quad(P\ge |q|),\qquad
  \frac{1}{2q}\int_0^{2\pi}\Re u\,dt
           \quad(|q|\ge P>0).
\]
They use the actual positive core translation, with the signed \(q\) retained in the second formula, and agree on the overlap by \(\Re(Pu+q V)=0\). They give a real analytic extension in \(\eta\) near zero, regardless of whether noninteger old coefficients define topological caps. The derivative estimates prove \(\partial_\eta D_\eta=O(\eta/R^2)\) uniformly.

Therefore the exact normalized closed volume \(U(\eta)-D_\eta(P,q)\) at the genuine integers is the restriction of an analytic function with derivative \(-2C\eta(1+O(\eta+P^{-2}))\). Pick the two cutoffs jointly so this is strictly negative at all sufficiently small positive \(\eta\) throughout the actual native range. Integration from \(1/(j+1)\) to \(1/j\) gives the asserted actual difference, using \(j^{-2}-(j+1)^{-2}=2j^{-3}(1+O(j^{-1}))\), and the true factor \(m\) of upstairs volume. Only the two marked endpoints represent the desired actual closed manifolds.