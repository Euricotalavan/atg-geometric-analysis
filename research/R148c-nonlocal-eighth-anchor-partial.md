# R148c: a nonlocal second fourth-page mark and a finite eighth-site criterion

This note concerns enlargement of the verified R147 four-page configuration. It proves that any finite eighth mark which completes that literal marked book placement is not a small copy of its singleton, and gives an exact, strictly nonlocal **24-of-28** control. The latter adds the distances from the eighth mark to \(A,B,D\) at once; it does not add the four \(P,Q\) wires. It is not an exact eight-site realization.

## 1. Typed incidence aperture

Use the raw coordinate chart of the existing singleton \(D\). In this chart the two anchors have raw points \(a,b\), and the old \(P,Q\) pairs are reflected through the actual spine. Call their unfolded line segments \(I_A,I_P,I_Q\). The Q54 runner reconstructs the literal R147 data with the same exact root box and checks all following signs for that box. Each old segment lies strictly to the left of \(D\). The segments \(I_A,I_Q\) are wholly below \(D\), and \(I_P\) wholly above \(D\). The distances from \(D\) to the supporting lines of \(I_A,I_P\) exceed .43900 and .25670, respectively.

An appended mark \(E\) on the same physical page as \(D\) must make a Euclidean unfolded quartet with each old page pair. Any such quartet matching a hyperbolic one must have a unique strict interior vertex: a convex quartet violates the two-diagonal strict comparison, and three collinear plus a fourth off their line violate strict hyperbolic Fermi convexity. The entire quartet cannot be collinear, since each already contains the noncollinear triple consisting of \(D\) and the two old labels. In the true unfolding the two paired segments are separated by the spine, so strict interiority means **exactly one** of the two supporting lines meets the other's open segment. These are the same geometric implications used in R137.

If \(|E-D|\le .25\), neither the \(I_A\) nor the \(I_P\) supporting line can meet the open \(DE\) segment. It is then necessary for the line \(DE\) to meet both open \(I_A\) and open \(I_P\). The first crossing would give positive slope because the anchors are below and to the left of \(D\), while the second gives negative slope because \(I_P\) is above and to the left. This is impossible. The conclusion is stable under sufficiently small reselecting perturbations of the literal R147 placement, since all gates used in its proof are strict.

There are also two useful finite branches with no imposed radius cutoff. Both \(I_P\) and \(I_Q\) have negative supporting slopes, with \(D\) below the first and above the second. For any valid \(E\), its raw abscissa must exceed \(D_x\): a nonnegative-slope leftward ray cannot cross the falling P line nor hit the above-left \(I_P\), a negative-slope leftward ray cannot cross the horizontal anchor line nor hit the below-left \(I_A\), and a vertical ray cannot meet either old segment and cannot cross both supporting lines. If \(E_y>D_y\), the line \(DE\) must hit both \(I_A,I_Q\) and \(DE\) must cross the P line. If \(E_y<D_y\), its slope is negative, so \(DE\) must cross the anchor and Q lines and in particular \(E_y<0\); it must in addition satisfy the P incidence. A horizontal \(DE\) cannot satisfy the anchor incidence. These reductions are only necessary conditions, not distance equalities.

## 2. One finite analytic inverse for the eighth point

Given a positive-height raw point \(E\) on \(D\)'s page, let the three prescribed book distances to \(a,b,d\) be \(s_A,s_B,s_D\). In the normalized hyperboloid frame \(A=(1,0,0)\), \(B=(\cosh L,\sinh L,0)\), \(D_H=(D_0,D_1,D_2)\), the only possible hyperboloid lift is the Lorentz-linear inverse
\[
 U_0=\cosh s_A,\qquad
 U_1=\frac{\cosh L\,U_0-\cosh s_B}{\sinh L},\qquad
 U_2=\frac{D_0U_0-D_1U_1-\cosh s_D}{D_2}.
\]
Here \(D_2\ne0\) by the old noncollinearity of \(A,B,D\), and \(U_0>0\). Thus the positive hyperboloid equation \(U_0^2-U_1^2-U_2^2=1\) is necessary and sufficient for **all three** of those anchors to match simultaneously. If it holds, the remaining requirements for eight exact marks are the four rows
\[
 \cosh |E-P_i^*|+\langle U,P_i\rangle_L=0,\qquad
 \cosh |E-Q_i^*|+\langle U,Q_i\rangle_L=0,\qquad i=\pm,
\]
with the actual single reflection of each old endpoint. There is no independently chosen hyperbolic sign or distance realization per old wire.

At the level of a full finite solve, one may free the R147 polar bearing \(c\), the relative difference of the companion half-widths \(\epsilon_Q-\epsilon_P\), and the old \(D\) height. Keep the ten metric rows of R147 while dropping its height equation, and add \(E_x,E_y\) as variables. The exact eight test is then fifteen equations in fifteen unknowns: ten old metric rows and the five rows just described at \(E\). The positive page depths, true square-root branches, and non-collision gates remain strict constraints. This explicitly includes nonlocal choices for \(E\) and does not assume any limiting second-singleton branch. No full zero of this system is asserted.

## 3. An exact nonlocal 24-of-28 test

Let \(p^*\) be the midpoint of the two reflected P marks in \(D\)'s raw plane. Its abscissa is strictly less than \(D_x\). Set
\[
 m=\frac{D_y-p_y^*}{D_x-p_x^*},\qquad E(s)=d+s(1,m).
\]
Thus the line through \(E,D\) meets the actual reflected P segment at its open midpoint; \(E\) continues away from that midpoint. The value \(m\) is enclosed in \((-1.7023520,-1.7023518)\), using the exact R147 root box, not rounded old coordinates.

The runner evaluates the Lorentz norm residual \(H(s)=U_0^2-U_1^2-U_2^2-1\) for this single line. It finds \(H(.275)<-.000790\), \(H(.280)>.000569\), and certifies the tighter sign bracket \((.2779,.2780)\), with \(H'(s)>.2559\) throughout the tighter interval. Thus there is a literal simple positive root for the three anchor wires. It gives a proper fourth-page mark of depth in \((.3320,.3322)\), same-page arm \(|E-D|\in(.5486,.5490)\), and a positive-sheet hyperboloid coordinate. The raw point is strictly below the AB and the Q lines at the entire tight bracket, so the other two incidence conditions are genuine. This construction matches the existing 21 wires and the actual \(AE,BE,DE\), giving 24 in total.

The four remaining cosh residuals are all strictly positive on that bracket, with respective lower bounds \((.980,.625,.638,.262)\). They are not four additional solutions to the test. In particular this is not a proof of eight exact labels, nor an impossibility of a larger retuning. The simple norm derivative gives a local branch of the three matched anchor wires under small variation of the old seven geometry and the interior P contact.

Standalone [replay](../experiments/check-r148c-nonlocal-eighth-anchor-partial-q54.mjs): `node experiments/check-r148c-nonlocal-eighth-anchor-partial-q54.mjs`. It inherits no floating-point acceptance: the old seven uses its certified interval contraction, and the new line and lift use directed intervals and actual Lorentz norm signs.
