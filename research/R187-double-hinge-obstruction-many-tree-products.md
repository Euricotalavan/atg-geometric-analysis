# A mixed-curvature obstruction for products of arbitrarily many trees

**Result.** Let \(R>0\) be sufficiently small. The two complete signed perpendicular radius-\(R\) segments in a hyperbolic plane cannot be approximated cofinally by ordinary \(\ell_2\) products of finitely many real trees and a real Hilbert space, allowing the number of tree factors and the Hilbert space to change with the menu. Thus some fixed finite signed perpendicular cross menu already has a positive additive error floor against this whole class. This is a metric obstruction to that architecture, not a tensor-price obstruction: the hyperbolic plane already has a compatible price. Unlike the five-site one-tree obstruction, this result does not impose a uniform bound on the number of factors.

## 1. The exact product identity and two moment budgets

Consider two signed rays on true product geodesics with a common origin. Let the point at parameter \(\pm r\) on the first have total product speed \(a\), and the one at parameter \(\pm s\) on the second have total speed \(b\). The corresponding speeds in one tree factor are \(\alpha,\beta\ge0\), respectively. In a given sign pair the two tree legs either have no shared prefix or share a positive initial length \(c\) (capped by the finite domains as needed). Same-axis antipodality ensures that on one tree at most two of the four sign pairs have positive common prefixes, since each sign leg can meet at most one sign of the other axis initially. If a speed vanishes there is no nonzero tree contribution.

Set \(t=1/r,\ u=1/s\), and take the average of the four quantities \([d(A_\sigma(r),B_\tau(s))^2-a^2r^2-b^2s^2]/(2rs)\). In the Hilbert factor the bilinear signed term cancels. A no-overlap tree sign pair contributes \(\alpha\beta\). A sign pair with prefix \(c>0\) contributes
\[
 -\alpha\beta+2c^2(\alpha/c-t)_+(\beta/c-u)_+ .
\]
Indeed, its tree distance is \(\alpha r+\beta s-2\min\{c,\alpha r,\beta s\}\); if the cap \(c\) is not active, one depth is swallowed completely and the normalized excess is \(-\alpha\beta\). If it is active the displayed expression follows by expansion. Thus the sign-average kernel on the finite radial domains is exactly
\[
 K(t,u)=C+\int(\lambda-t)_+(\mu-u)_+\;d\nu(\lambda,\mu),
\]
with \(C\ge0\) (the leftover constants from zero or one shared pair) and with a positive atom \(c^2/2\) at \((\lambda,\mu)=(\alpha/c,\beta/c)\) for each shared pair. The count of at most two atoms from a tree yields the independent budgets
\[
 \int \lambda^2\,d\nu\le\sum_i\alpha_i^2\le a^2,\qquad
 \int \mu^2\,d\nu\le\sum_i\beta_i^2\le b^2.
\tag{1}
\]
Also \(C\le ab\), and Cauchy–Schwarz gives \(\int\lambda\mu\,d\nu\le ab\). As a result, on compact subsets of \(t,u\ge1/R\) these kernels are uniformly bounded and equicontinuous for bounded \(a,b\), regardless of the number or geometry of factors: the \(t\) Lipschitz constant is at most \(ab/\min t\), using only atoms with \(\lambda\ge\min t\), and analogously for \(u\).

## 2. Correct the noisy axes before using the moment budget

Assume for contradiction a cofinal sequence of additive-error-\(e_n\to0\) approximants on growing dense finite lists, including the two opposite endpoints at radius \(R\) on each axis. In each actual product, correct the positions on the A axis by placing each label at its prescribed arclength fraction of the true segment between its two outer A endpoints. Do the same on B independently. CAT(0) squared convexity shows that each move is \(O_R(\sqrt{e_n})\), uniformly for all the selected radii: its right-hand side vanishes on the exact target squared distances and has sum of absolute coefficients at most \(5/4\). The two true midpoints \(O_A,O_B\) are likewise \(O_R(\sqrt{e_n})\) from the common old origin label. The corrected A and B speeds \(a_n,b_n\) converge to one.

It remains to center these two true geodesics exactly at a common point without assuming that their metric tree projections happened to coincide. In each coordinate tree contract the closed segment between the coordinate \(O_A\) and \(O_B\) to a point. Its length \(l_i\) bounds every distance change in that tree quotient. On any of the four coordinate half-segments the contraction deletes an initial segment of length at most \(l_i\), because the intersection of those two convex segments contains the appropriate old midpoint. Restore that initial length as a radial-parameter correction by extending the surviving half-segment at its outer end, then place its marks at their former (uncollapsed) depths measured from the new origin. If the entire half-segment collapsed, use a new separate branch from the quotient root of its former length (at most \(l_i\)); a zero-speed segment stays a singleton. This moves every label in the coordinate by at most \(l_i\). Two opposite half-segments for the same axis remain opposite: away from the collapsed interval no distinct tree points are identified, and new extensions of different opposite branches stay separate. Different axes can meet wherever the quotient and attachment actually place them. The complete resulting coordinate shapes remain genuine real trees.

In the Hilbert factor translate the entire B line to make its midpoint the A midpoint, at cost at most their factor displacement. The reverse triangle inequality for the product norm gives cross distance change at most \(3d(O_A,O_B)\) in this combined recentering. Both corrected axes now have one true common midpoint and their exact speeds \(a_n,b_n\) are unchanged. Every corrected cross row still converges to the required one. This correction is purely metric and needs no preservation of the individual pricing certificates of the former product charts.

Define each \(K_n\) on \(t,u\ge1/R\) from the entire corrected coordinate axis segments. Each satisfies (1), and the dense requested cross rows imply local uniform convergence to the hyperbolic kernel
\[
 k(t,u)=\frac{D(1/t,1/u)}{(1/t)(1/u)},\qquad
 D(r,s)=\frac{\operatorname{arcosh}(\cosh r\cosh s)^2-r^2-s^2}{2},
\]
by the above equicontinuity and \(a_n,b_n\to1\). There is no assertion that a varying-factor ultralimit is itself a discrete product of trees.

## 3. The hyperbolic curvature measure violates the moment bound

For any smooth compactly supported \(0\le\varphi(t,u)\le t^2\) within the open quadrant \(t,u>1/R\), the product hinge identity in distributions gives
\[
\int K_n\,\partial_{ttuu}\varphi=\int\varphi\,d\nu_n\le a_n^2.
\]
Fubini here is justified by \(\int\lambda\mu\,d\nu_n<\infty\) and compact support. The constant \(C\) disappears. Local uniform convergence therefore gives \(\int\varphi\,\partial_{ttuu}k\le1\). But direct differentiation yields
\[
 \partial_{ttuu}k(t,u)=t^{-3}u^{-3}\,D_{rrss}(1/t,1/u).
\]
Near \((r,s)=(0,0)\), \(D\) is analytic in \(r^2,s^2\), with \(D=r^2s^2(1/6+O(r^2+s^2))\); invert \(v\mapsto\cosh\sqrt v-1\) to see this and read the mixed coefficient. Thus \(D_{rrss}(0,0)=2/3\), and shrinking \(R\) makes this derivative uniformly positive on \([0,R]^2\). Choose \(\varphi(t,u)=t^2\chi(t)\psi(u)\) with cutoffs between zero and one, \(\psi\) supported and positive in one fixed interval inside \(u>1/R\), and \(\chi=1\) on an expanding interval \([T_0,T]\subset (1/R,\infty)\). The lower bound for \(\int\varphi\,\partial_{ttuu}k\) then grows at least as a positive constant times \(\log(T/T_0)\), contradiction.

If all finite menus had zero error floor, successively enlarging a fixed dense menu and letting its errors decrease would give precisely the contradicted approximating sequence. Therefore some fixed finite menu already has positive floor. This argument needs both axes with arbitrarily many radii near zero; it does not preclude all-radii seven-site pricing or finite small annular product fits.

**Finite-radii factor count.** Fix just one B radius \(s\) with both signs, \(O\), and \(n\) positive A radii. For the one positive A ray, every coordinate tree can share a positive prefix with at most one B sign; choose the sign sharing positive prefixes in at most \(\lfloor m/2\rfloor\) of the \(m\) tree factors. At that fixed sign and fixed \(u=1/s\), the corrected/exact product's normalized squared excess is piecewise affine in \(t\), with at most that many nonconstant affine pieces and a constant final piece (the Euclidean dot term is constant for the fixed sign). The hyperbolic \(k(t,u)\) is strictly decreasing and strictly convex in \(t\), since \(k_{tt}=r^3D_{rr}(r,s)/s>0\) and \(D(0,s)=0\). Each nonconstant affine piece contains at most two matches, and the constant piece at most one. Thus an exact \(n\)-radius menu requires \(n\le2\lfloor m/2\rfloor+1\). For \(m=1\) this recovers the exact five-site obstruction, while §§2–3 do not need a bound on \(m\) in the two-axis cofinal regime.

## Appendix: a finite divided-difference certificate and an explicit error floor

Choose \(R>0\) with \(D_{rrss}\ge1/3\) on \([0,R]^2\), and put \(U=1/R\). Fix \(N\ge1+\lceil3072/(R^2\log 2)\rceil\). It suffices to use the finite signed reciprocal lists \(t_i=2^iU\) for \(0\le i\le N+1\), and \(u_0=U,u_1=2U,u_2=4U\), together with the one origin. Define \(H_i^t\) to be the right divided slope minus the left divided slope using \(t_{i-1},t_i,t_{i+1}\), and \(H_1^u\) likewise. Applied to a single moving-knot hinge, each is the triangular hat of peak 1 at its center and zero at its neighboring knots. For a kernel K use the literal finite functional
\[
 \mathcal F(K)=\sum_{i=1}^{N}t_{i-1}^2 H_i^t H_1^u K .
\]
The \(t\)-weighted sum of hats is at most \(\lambda^2\) everywhere, since the hats sum to at most one and every supporting \(t_{i-1}\le\lambda\). On \([t_1,t_N]\) the relevant two hats sum to one, and both active weights are at least \(\lambda^2/16\). By (1), every actual exact-axis product satisfies \(\mathcal F(K)\le a^2\). The hyperbolic kernel equals the double-hinge integral with density \(\rho(t,u)=t^{-3}u^{-3} D_{rrss}(1/t,1/u)\), by integrating twice in each variable from infinity (its analytic small-radius expansion causes the boundary terms to vanish). The \(u\)-hat has integral against \(u^{-3}\) at least \(1/(32U^2)\), just by restricting to \([3U/2,2U]\), where it is at least \(1/2\). Hence \(\mathcal F(k)\ge (N-1)\log 2/(1536 U^2)\ge2\).

For a concrete additive error floor on these six-plus-many sites, take \(e_0=R/(10^4\,4^N)^2\). Suppose an approximant has \(e\le e_0\). Each CN move or midpoint error in §2 is at most \((5/2)\sqrt{Re}\), since target distances are at most \(2R\) and \(e\le R\). Correct both axes and recenter as there. Every corrected cross-distance error is at most \(e+8(5/2)\sqrt{Re}\le21\sqrt{Re}\le R\). Its square error is \(\le105R^{3/2}\sqrt e\). Both pure speeds differ from 1 by at most \(e/(2R)\), so adding the two speed-square error terms costs at most another \((5/2)Re\). The corrected sign-averaged kernel differs from \(k\) on this finite grid by at most \(108\cdot 2^{N+2}\sqrt{e/R}\), since \(1/(2r_{\min}s_{\min})=2^{N+2}/R^2\). The sum of absolute coefficients of \(\mathcal F\) is at most \(9(2^N-1)\) (the divided-difference coefficient norms are \(3/t_{i-1}\) and \(3/U\)). Thus \(|\mathcal F(K)-\mathcal F(k)|<3888\,4^N\sqrt{e/R}\le0.3888\), contradicting \(\mathcal F(k)\ge2\) and \(\mathcal F(K)\le a^2\le(1+e/(2R))^2\). This explicit floor is very small and is not optimized. It is wholly finite, and does not require proving closure of the product class.

The same fixed finite floor holds for a **countable rooted \(\ell_2\) product of real trees** with any Hilbert factor: any proposed finite placement in that product is approximated simultaneously by deleting a sufficiently far tail of its tree coordinates, preserving the Hilbert factor. In finite metric comparisons the resulting distance changes tend to zero, so the uniform finite-factor floor passes to the countable product. This does not limit the wider class of compatible spectral metrics.
