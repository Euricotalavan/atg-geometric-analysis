# R94 — Retuning the third controller removes the dominance obstruction

Keep the R90 geometry and the R92 third-controller construction, except use a folded heading of \(184.5055^\circ\) for \(T=X_4\), and ellipse parameters \(267.77^\circ,239.8^\circ,199.455^\circ\) for the three \(K_3\) contacts. These values are exact rational degrees. The [directed interval checker](../experiments/check-r94-retuned-exit.mjs) verifies every earlier support and each required third-stage support, so all the R92 distances are again exact after joint price selection.

Let \(R\) denote the second ellipse contact of this new \(K_3\) (the contact for \(Y_2\)), and define
\[
 Z=X_3+1.02(R-X_3).
\]
The four signed side tests for the earlier controller \(K_2\) put \(Z\) strictly inside it, with their oriented determinants all less than \(-.00028\). The gradient at \(R\) of the additional folded detour \(|T-p|+|p-Z|\) has strictly positive dot products with all three other vertices of \(K_3\); their minimum exceeds .000021. Thus the detour is minimized at \(R\).

Add the new \(Z\) label to the shared set of \(K_2\) without changing its convex hull, and retain the cap labels containing \(Z\). In the third relative selection include the exact \(T\)–\(Z\) mixed wire with the other four prescriptions. As in R92 this requires predeclaring the folded finite data and reselecting the prices; no arbitrary old price character is assumed extensible. Since \(X_3,R,Z\) are collinear in that order in the old planar page,
\[
 d(T,Z)-d(X_3,Z)=|T-R|-|X_3-R|.
\]
The exact interval for the difference of this expression and \(\tau=h(4,4)-h(3,4)\) lies strictly below \(-.00001218\). Therefore the dominance obstruction in [R93](R93-fixed-third-portal-dominance.md) for the original \(K_3\) is not present in this reselected price point.

A single locally favorable exit does not provide a fourth compatible controller. In particular the new \(Y_4\) must simultaneously achieve its three other mixed distances and continue the \(Y\) axis. No \(Y_4\), 17-site realization, or Lean verification of this new construction is claimed.
