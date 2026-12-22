# A coarse quantitative physical-width bound for the arithmetic small-radius optical ladder

**Claim (deliberately conservative).** For the R174 arithmetic leading list
\[
 A_1=0,\quad A_2=1,\quad A_3=5,\quad A_j=5+(j-3)\sqrt{20}\ (j\ge3)
\]
and the actual released/calibrated small radii \(a_1=a,\ a_j=bA_j\) with \(b\sim(4a)^{1/3}\), there is an absolute constant \(C>1\) such that the fixed-physical-Y second-polar proof can take
\[
 \delta_N=(CN)^{-C N^2},\qquad 0<b\le \delta_N,\qquad 0\le t\le \delta_N .
 \tag{1}
\]
Increasing \(C\) only makes the claim weaker. No numerical value of \(C\), optimality, or feasible practical width is asserted. In particular (1) is far below \(b\asymp1/N\), so it does not produce noncollapsing X windows. It gives a rigorous order of magnitude sufficient for all finite induction losses, not an assertion about the maximal band. Existing same-field pricing and sign-copy hypotheses are as in the audited second-polar theorem; nothing here changes a prescribed character.

## 1. Uniform leading bounds for the given list

Use \(r=\sqrt{b^2+t^2},\gamma=b/r,\eta=t/r\), \(G_j=\sqrt{(A_j\gamma)^2+\eta^2}\), \(A=10+N+A_N\asymp N\). The arithmetic normalized gaps \(h_j=A_j-A_{j-1}\) lie in \([1,5]\). The exact limiting weights are \(k_2=4/3\), \(k_3=11/3\), and \(k_j=\sqrt{20}\) for larger j; hence \(c_j=k_j h_j^2/(4A_j)\ge 1/(3A)\), and \(k_j\) is uniformly bounded. With \(M_i=(A_i+A_{i-1})/2\), \(V_i=h_i/(2A_i)\), the leading quantities used in the uniform limit satisfy:
- \(1\le G_j\le A\), \(|E_y|/\gamma=A_j/G_j\ge1\).
- \(V_i\ge1/(2A)\); the leading visit speed \(1-M_i/A_j\ge V_j\) for \(i\le j\).
- Before a new visit or terminal, \(D/r=(1-M_{\rm prev}/A_j)G_j\ge1/(2A)\). Each positive macro arm divided by r is at least \(1/(2A)\): the normalized arclength gap \(M_i-M_{\rm prev}\ge1/2\), multiplied by \(G_j/A_j\ge1/A\). The final remaining arm is similarly \(V_jG_j\ge1/(2A)\).
- At its own terminal \(L/(r\gamma^2)=h_i A_i/G_i\ge1\), \(|N_y|/b=h_i\ge1\), \(N_x/b^2=h_i^2/2\ge1/2\), and signed \(C/(br)=c_i G_i/A_i\ge1/(3A^2)\).
- The nominal genuine old phase ratio is \(T_{ij}=(1-M_i/A_j)/V_i\le2A\). Oldest tiny-phase data are treated separately by their uniform physical polar lemma, not counted as a macro arm of size r.

All limiting normalized fields, their explicit leading coefficients, and their fixed-order derivatives used below have polynomial bounds in A. For example the limiting \(C/(br)\) along a target j, before its own terminal, is given by the incident term \(A_jG_j/3\) and at most N older corrections, each bounded by a constant times A: \(D/r\le A\), the leading actual tangent curvature divided by b equals \(k_i/2\) in magnitude, and contact speed is at most 1. One does not need cancellation in these rough bounds. In particular a single tolerance \(\varepsilon_*=A^{-q}\) with fixed sufficiently large exponent q guarantees all physical signs and all normalized denominator lower bounds when the events' normalized values have errors at most \(\varepsilon_*\). For the inward sign at an earlier macro graph divide its dot product by \(b\gamma\), so the leading vertical term has modulus at least 1 and the horizontal term has an extra factor r. The oldest tiny graph and its entering rays have their own fixed polar guards proved independently.

## 2. Polynomial error propagation per genuine relay

Here is an operation-by-operation justification that the constants in the uniform \(O(r)\) approximation can grow at most \((C A)^{C N^2}\), not an unspecified function of the whole list. Constants and polynomial exponents in this paragraph are absolute; they are allowed to increase a finite number of times. All estimates are local on the domain where the previously tested errors are at most \(\varepsilon_*\).

For one target j, at a moving ray origin store
\[
 Q_x/r,\ Q_y/b,\ Q_x',\ Q_y'/b,\ E_x,\ E_y/\gamma,\ D/r,\ C/(br)
\]
and, near a horizontal pole with \(\chi=\operatorname{sgn}\eta\), the accumulated normalized horizontal excess
\[
 S_\chi=\sum_{\rm prefix}(\ell/r)(1+\chi E_x)/\gamma^2 .
\]
An error envelope \(K r\), \(K\ge1\), means the common maximum absolute difference of these fields from their ideal limits. For a completed old graph additionally store its \(P_x(u)/r_i,P_y(u)/b,P_x'(u),\mathrm{slope}(u)/b,k(u)/b\), where \(r_i=\sqrt{b^2+u^2}\), with error at most \(K r_i\). Keeping the same global K as larger envelopes accumulate is permitted. For an ideal normalized field at an old phase, its formula uses only \(V_i u/r_i,\ \sigma_i h_i/2,\ V_i\), and its fixed leading slope and curvature magnitudes. Conversion into a current scale multiplies \(P_x(u)/r_i\) by \(r_i/r\); the estimate for error then stays polynomial when \(r_i/r\le4A\).

**Base.** The initial hyperbolic normalized ray and budget have errors bounded by \(C A^q r\) under \(rA\le1/10\). This follows from Taylor frames of \(\sinh,\cosh\) on arguments of magnitude at most 1 and \(H/r\ge1/2\). At a horizontal pole the only extra subtraction is \((H-|t|)/(r\gamma^2)\), using the even analytic identity \(H^2-t^2=a_j^2(1+O(A^q r^2))\) and denominator \((H+|t|)/r\ge1/2\). The true two tiny hitting arms and curvatures have uniform bounds from the fixed oldest polar theorem: \(a/b=O(b^2)\), first two arms \(O(b^2r)\), both hit speeds \(1+O(A^q b^2)\), slopes/curvatures \(O(a)\). The constants become polynomial in A by \(1\le A_j\le A\), \(E_y/\gamma\ge1/2\), and the exact incidence derivative \(O(1/b)\) times \(A^q\) (which only multiplies the tiny height \(O(a)\)). Thus their normalized perturbations and their divided \(C/(br)\) corrections are bounded by the same base polynomial times r. Since the polar oldest-graph argument is for one fixed literal polynomial, its own regular neighborhood and absolute uniform constants do not depend on N. This covers the base ray and its excess; no macro lower bound is imposed on a tiny arm.

**Old-owner visit.** The nominal phase \(u_0=T_{ij}t\) has \(r_i/r\le3A\). At \(u_0\), the residual divided by r is
\[
 P_x/r-Q_x/r-(P_y/b-Q_y/b)E_x/(E_y/\gamma).
\]
It has ideal value zero and error at most \(C A^q K r\), importing the earlier envelopes at cost \(r_i/r\le3A\) (and one more factor for \(P_x/r\)). Its actual derivative in physical \(u\) is \(P_x'(u)(1-\mathrm{slope}_i E_x/E_y)\ge1/(4A)\) in the tested neighborhood. Therefore the unique true root lies in \(|u-u_0|\le C A^q K r^2\), after enlarging the absolute q to cover division by that derivative. If this error is \(\le r\), then \(r_i/r\le4A\) on the root interval and the old guard assumptions used in the estimate apply there as well. The ideal old \(P_x/r\) at the actual vs nominal phase differs by \(V_i(u-u_0)/r\); the other ideal old fields are constant in u. This proves a bound \(C A^q K r\) at the genuine visit without differentiating an error envelope.

**Transfer.** Compute \(\ell/r=(P_y/b-Q_y/b)/(E_y/\gamma)\). The ordinate and direction normalizations are part of the stored state. In the actual derivative formula, the potentially singular angular quotient is exactly
\[
 \frac{r}{\gamma}\omega =
 \frac{r^2(C/(br)) + Q'_x(E_y/\gamma)- r (Q_y'/b) E_x}{D/r}.
\]
Thus the term \((P_y-Q_y)\omega/E_y^2\) in the visit speed equals \((P_y/b-Q_y/b)(r\omega/\gamma)/(E_y/\gamma)^2\). The other slope denominators are \(1-r(\mathrm{slope}/b)E_x/(E_y/\gamma)\). There is no naked division by a small b or \(\gamma\). Tangent reflection uses slope \(m=b(\mathrm{slope}/b)\) and vertical component divided by \(\gamma\); the term \(m/\gamma\) is exactly \(r(\mathrm{slope}/b)\). The reflected \(C/(br)\) is \(-C/(br)+2(D/r)(k/b)x'/(1+m^2)\); the budget subtracts \(\ell/r\). For \(S_\chi\) the next contribution is \((\ell/r)(E_y/\gamma)^2/(1-\chi E_x)\). When \(|\eta|\ge1/2\), the ideal \(-\chi E_x\) is at least \(1/(2A)\), so the maintained error assures \(1-\chi E_x\ge1\) at every relay in that sector. Each displayed operation uses only a fixed number of sums/products/quotients, has inputs bounded by \(C A^q\), and its divisor is bounded below by an inverse polynomial in A; the derivative formula for a quotient, or elementary subtraction of two quotients, gives a polynomial Lipschitz/error factor. Evaluating exact inequalities at the permitted small errors gives the real advancing inward hit and the chosen pure arm.

**Terminal and new stored graph.** For \(\gamma\) bounded below use the ordinary scaled ellipse formulas; near a horizontal pole use the exact second-polar identities with
\[
 \mathcal B=\frac{H-|t|}{r\gamma^2}
            -\frac{\chi c_{a_j}}{r\gamma^2}-S_\chi,\qquad
 \frac{D^2-|v|^2}{r^2\gamma^2}=\mathcal B(D+\chi v_x)/r-(v_y/b)^2 .
\]
The focus divisions are bounded by \(C A^q r\); \(L/(r\gamma^2)\) was bounded below in §1 and is computed by the same bounded-degree formulas. Thus the true \(\rho/r,R/r,N_y/b,W/\gamma\) and station \(x'=-(N_y/b)(W/\gamma)/(L/(r\gamma^2))\) have polynomial error factors. In computing the raw new slope and curvature, the leading \(N_x/(r\gamma^2)\) is zero. The normalized calculation with error \(K r\) gives a preliminary physical slope \(m=O(C A^q K b)\), not yet a small error for \(m/b\). However \(m^2=O((C A^q K b)^2)\) contributes only polynomial times \(K r\) to
\[
 k/b=(1+m^2)(C/(br))/(2(R/r)x')
\]
once the total perturbation \(C A^q K r\) is small. No derivative of the preliminary slope approximation is needed. This formula yields the claimed curvature/b error and signed support. In particular \(k/b\) has a polynomial size bound on the tested earlier phase interval.

Now refine the actual slope/b by the exact integral from its axial value:
\[
 \left|\frac{m(t)-m(0)}b\right|
 \le\int_0^{|t|}|k/b|\,|P_x'|\,d\tau\le C A^q r .
\]
The axial slope/b itself differs from \(-\sigma_j h_j/2\) by at most \(C A^q b^2\). Indeed in the exact rapidity update the deviation from \(a_i\) incurs at most \(C A^3 b^3\) at each of no more than N steps, by the Taylor expansion of the averaged tanh followed by artanh; the normalized axial normal uses that same bounded-gap formula. Thus the constant required for the stored refined slope/b is polynomial as well, with no \(1/r\) amplification. It gives the rightward normal on the whole physical interval. The new graph now has all stored quantities as required for the next old relay.

Every normalized operation just used is a rational operation of fixed depth on the indicated polynomial envelopes, or a root of a monotone scalar incidence with inverse derivative at most \(4A\). Taylor bounds for the analytic input are on fixed compact scalar ranges after the listed even divisions; no growing degree or uncontrolled inverse-trigonometric derivative is required. This proves a per-stage error factor \(P=C A^q\) after enlarging absolute constants. A state maximum formulation avoids counting earlier histories again: the previously established graph bounds are recorded once, then used at their finitely many later visits. There are at most \(N(N-1)/2\) indexed macro-owner visits and N terminal operations. Hence one may bound the final error constant and every intermediate safety factor by \(K_*=(C A)^{C N^2}\). In particular no circular appeal to smallness of a newly unproved earlier graph, or treating a difference of nearly equal unscaled coordinates as a divisor, occurs here.

## 3. Explicit horizon padding and conclusion

Choose \(r_*=(C A)^{-C N^2}\) with the constant C larger so that \(K_* r_*\le\varepsilon_*/100\), \(A r_*\le1/10\), and the base inputs remain in the oldest fixed physical window. For the physical owner intervals take
\[
 \delta_2=r_*/4,\qquad
 \delta_j=\delta_2(32A)^{-(j-2)} \quad(j\ge3),\qquad b\le\delta_N .
\]
Every phase of owner j has \(r\le2\delta_j\). Its nominal older phase is at most \(2A\delta_j\), and the implicit correction is at most \(r\), by the checked error budget. Thus the genuine earlier phase remains strictly interior to every applicable \([-\delta_i,\delta_i]\), and along the requested positive phase the derivative and exact axial contact select its nonnegative side. The same estimates ensure that the small actual early ground-owner visits lie well inside their fixed physical domain. This justifies the uses of previous graph estimates throughout the induction; the extension to negative phases is only for root equations. Taking absolute C larger one last time absorbs \((32A)^{N-2}\), \(1/4\), and \(A\asymp N\) into the displayed bound (1). A smaller specified physical width and smaller b preserve the estimates.

This is a quantitatively chosen **sufficient** truncation. It makes no claim about necessary thresholds or how much the R174 fixed-list construction could be improved by sharper interval enclosures. In particular it does not overcome the known leading phase amplification or the vanishing physical curvature-margin phenomenon for dense positive-radius optical meshes. It only removes the unspecified modulus of the finite actual existence theorem at a very conservative rate.
