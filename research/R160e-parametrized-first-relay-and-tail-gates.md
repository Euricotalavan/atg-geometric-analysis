# R160e: concrete gates for a common extension beyond .175

**Scope.** Public [R159e](R159e-connected-c2-atlas-proof.md) and the re-selected [R160d](R160d-retuned-centre-point-two-proof.md) realize the central bands through .175 and .2 respectively, each with sufficiently far tails in its own price. The following proves a whole new admissible **first relay** for a two-end continuation, gives an exact last-relay feasibility filter, and gives a separate cutoff shortcut for retaining current tail geometry. It does not close the gap on all five banks or combine old full characters.

## 1. A one-parameter actual first relay from the cubic to a new exponential

Use the same literal central cubic \(f=.04-.18x+.123888x^2/2-.11x^3/6\) through \(x_c=.204\). This protects not only main R159e first contacts but every earlier owner generator needed by it: the largest phase in the owner atlas is \(.203\), and each positive first hit is strictly left of its input \(Y_t\). The exact jet at \(.204\) is
\[
 y_c=.005702217664,\quad s_c=-.157015728,\quad k_c=.101448.
\]
Use reciprocal logarithmic slope \(\eta=-F/F'\) to choose the extension. At the left endpoint put \(\eta_0=-y_c/s_c\), \(\eta_0'=y_ck_c/s_c^2-1\), so \(\eta_0>.036\), \(-1<\eta_0'<0\) by rational comparisons. On \(0\le w=x-x_c\le u=.01\), put
\[
 \eta=\eta_0+\eta_0'(w-w^2/(2u)).
\]
At the collar end its derivative is zero and its value \(\eta_1>\eta_0-u/2>.031\) is less than one. For any fixed \(L>0\), on the next width \(L\) put \(\eta=\eta_1+(1-\eta_1)(3r^2-2r^3)\), \(r=(x-x_c-u)/L\), and put \(\eta=1\) thereafter. Define
\[
 F(x)=y_c\exp\left(-\int_{x_c}^x\frac{ds}{\eta(s)}\right).
\]
Together with \(f\) on the left this is an actual \(C^2\) positive decreasing and strictly convex graph: \(F'=-F/\eta\), \(F''=(1+\eta')F/\eta^2\), and the exact initial \(\eta,\eta'\) give the prescribed jet. Throughout the new region \(.03<\eta\le1,\ \eta'>-1\), so \(F(x)\le \bar A e^{-x}\) with \(\bar A=e^{x_c}y_c<.008\) (use \(e^{.204}\le 1/(1-.204)\)). Beyond \(x_c+u+L\) the graph is exactly \(A e^{-x}\) for a positive \(A\le\bar A\). Varying \(L\) varies \(A\) continuously to zero: the correction relative to \(e^{-x}\) over this ramp is \(L\int_0^1(1/\eta(r)-1)\,dr\), and the integral is strictly positive.

In fact the **entire** first physical ray works for every \(t\ge.175\), for each \(j=1,2,3,4\), uniformly in \(L\). Its incident line is \(y=\kappa(t)(t-x)\), \(\kappa=\tanh j/\sinh t\). At \(x=t\) its residual against the positive graph is negative. At \(x=t-.006\), for \(t\ge.210\), the graph bound makes the residual strictly positive since
\[
 .006 e^{-.006}>\bar A/(2\tanh1),\qquad e^{-t}\sinh t<1/2 .
\]
For \(.175\le t\le.210\) the same comparison follows from \(F(t-.006)\le f(.169)<.012\) and \(.006\kappa(t)>.02\), using \(\tanh1>3/4\) and \(\sinh .210<.214\). The derivative of the residual is \(-(\kappa+F')<0\) throughout each bracket: in the long regime \(-F'/\kappa\le\bar A e^{.006}/(2\tanh1\cdot .03)<.18\), and in the short regime \(-F'\le.18<\kappa\). Thus the root is unique, positive-arm and genuinely inward. The supporting tangent excludes any earlier ray point. If \(v=t-x\in(0,.006)\), its abscissa speed is
\[
 x'=\frac{1-v\coth t}{1+F'/\kappa}>.96
\]
because \(\tanh .175>.17\) and the denominator is in \((0,1]\).

The reflected ray is uniformly leftward and flips its vertical sign. For \(p=-F'>0\) at the hit, directly reflect \((-1,\kappa)\) in tangent \((1,-p)\): the horizontal component has sign minus that of \(1+2p\kappa-p^2\), and the vertical component has sign that of \(2p-\kappa(1-p^2)\). As \(p<.18\), and \(p/\kappa=v/\eta<.2\) in the long regime (or \(p/\kappa<.06\) in the short one), the two required signs hold. On the exact exponential suffix the first hit additionally obeys the exact finite-time identity
\[
 v e^{-v}=A(1-e^{-2t})/(2\tanh j).
\]
Its horizon root satisfies \(v<.006\), and the R146c/R147c normalized remaining-budget recurrence starts with \(G=2\tanh j,\ \chi=0\), then \(G^+=G(1-2v)\), \(\chi^+=-v-v/(1-2v)\). Both improve strictly as the design radius increases, because \(v\) decreases. The first-hit prefix excess has value \(G^2 v(A)/2\), which varies with \(A\). The invariant form in formula (4) of R146c holds and agrees across each reflection. Thus the R147c analytic successor-tail induction can be repeated over this **new** first relay and lenses reselected, rather than importing the old half-radius auxiliary tail or an old full character. Finite middle contacts on K2–K5 must still match those new tail outputs and global supports. The explicit family gives a narrow geometric parameter for that problem, not evidence a given \(L\) succeeds.

## 2. Fixed-state terminal curvature gate

For any proposed actual last relay after the old input \(C^-,\omega^-\), let \(a=kx'/(1+s^2)\) denote its controllable tangent-angular sensitivity, \(D\) the actual post-hit remaining length, \(\rho\) the true positive terminal arm and \(R=D-\rho>0\). The recurrence gives
\[
 C^+=-C^-+2Da,\qquad W^+=-C^-+R\omega^-+2\rho a.
\]
All lengths, rays and the incidence-state coefficients here are held fixed. If the terminal bank sign is \(\sigma\in\{\pm1\}\), and if \(L_0>0,\ \sigma N_y>0\) have separately been certified, then the exact forward and curvature signs are equivalent to
\[
 \frac{\sigma C^-}{2D}<\sigma a<
 \frac{\sigma(C^--R\omega^-)}{2\rho}.
\]
This is an actual two-sided interval for the penultimate curvature \(k\), since \(x'>0\). At any shared physical \(x\), first convert each source's bounds from \(a\) to \(k\) using that source's own positive \(x'/(1+s^2)\), then intersect these with the bank's signed curvature constraint. This gives a cheap obstruction if the required shared interval is empty; if nonempty it is a differential control only, not a proof of reachability or of common support. To close a compact transition, the interval constraints must belong to actually visited rays/components and endpoints, with the resulting curve integrated, not evaluated on unrelated source fits.

## 3. Independent cutoff simplification if the old tail geometry is retained

Instead of redesigning the first tail, one may aim at the actual R147c late geometry directly, and reduce the required finite-gap cover by locating its earliest *certified* admissible entrance. In signed coordinates on any bank, let \(A\) be the compact graph's exact rightmost occupied jet and \(B(\tau)\) a true increasing, convex late graph with \(x_B>x_A\). Write
\[
 U(\tau)=y_B-y_A-s_A(x_B-x_A),\qquad
 V(\tau)=y_A-y_B+s_B(x_B-x_A).
\]
Once \(s_B\ge s_A\), \(U'=(s_B-s_A)x_B'\ge0\) and \(V'=k_B(x_B-x_A)x_B'\ge0\). Thus checking strict two-sided support at one actual late endpoint per bank gives all subsequent cross-supports automatically. An actual target-time cutoff additionally requires all its prior-bank hit parameters beyond those certified bank endpoints. The horizon form \(s(t)=t+\delta((1+t)^{-1},e^{-2t})\), where \(\delta\) is analytic at the corner, makes every such phase eventually increasing. It permits certification by fixed lower/upper phase bounds at a true cutoff rather than indefinitely checking support for every tail contact.

This option certifies only when the remaining finite bridge can stop. It neither identifies a numerical cutoff nor fills intermediate wires by its endpoint inequalities; an overlap in solved parameter ranges is not grounds to paste either physical route or its full character. The finite joint selections must include all chosen middle and late contacts together in the actual common charts.

The scalar brackets, differentiated signs, and support tests were independently reviewed. The full intermediate contacts on K2–K5 and a compatible price for them are not established by this note.
