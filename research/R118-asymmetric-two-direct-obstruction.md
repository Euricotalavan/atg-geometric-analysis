# A two-direct asymmetric host also fails the quarter-radius diagonal with one portal

At \(r=1/4\), consider the asymmetric variant of the [equal-tail planar model](R118-centered-diagonal-convex-portal-obstruction.md). The old gate radii on the X and Y axes are \(t_x,t_y\), with opposite signs having matching radii. Attach lengths \(1-t_x,1-t_y\) at those gates. The exact unit cross requires
\[
 t_y=\frac{k(t_x-k/2)}{t_x-k},\qquad k=2-h(1,1).
\]
Let \(H_\pm\) be the desired diagonal-to-unit distances and \(\delta_\pm=H_\pm-1\). To choose a folded tip \(Z=r(c,s)\) so that its \(X_+\) and \(Y_-\) gate wires are already exact straight segments, use
\[
 c=-\frac{\delta_+}{r}+\frac{r^2-\delta_+^2}{2r t_x},\qquad
 s=\frac{\delta_-}{r}-\frac{r^2-\delta_-^2}{2r t_y}.
\]
The [exact replay](../experiments/check-r118-asymmetric-two-direct-portal.mjs) brackets the zero of \(c^2+s^2-1\) at \(t_x\in(.85440497517,.85440497518)\) by opposite signs, with both components positive and decreasing there. The other two wires \(X_-,Y_+\) require strictly positive excess beyond their straight chords. Denote by \(E_1,E_2\) the filled Euclidean ellipses of points giving a route no longer than the corresponding target core distance for those two wires.

Suppose a closed convex portal \(K\ni O\) gives every required distance by a real route through \(K\). At its minimizing contact with \(E_1\) there is an outward supporting normal \(n\), so the whole portal satisfies \(n\cdot p\ge h_{E_1}(n)\), where \(h_E\) is the support function. The tip \(Z\) is strictly inside both positive-excess ellipses. Because the \(X_+\) and \(Y_-\) wires are exactly direct, the portal must meet their respective straight segments from \(Z\); their gate endpoints must therefore also belong to the same half-plane. Thus its support test must contain \(O,t_xe_x,-t_ye_y\).

Since \(Z\) is strictly excluded and \(O,t_x e_x\) belong to the half-plane, the second coefficient of \(n\) must be negative. Normalize it to \(-1\), so \(n=(q,-1)\). The inequalities \(n\cdot(O-Z)>0\) and \(n\cdot(t_xe_x-Z)>0\) imply
\[
 -\frac{Z_y}{t_x-Z_x}<q<\frac{Z_y}{Z_x}.
\]
The replay encloses this window by \([-.27,1.03]\). For an ellipse of center \(m\), semiaxes \(a,b\), and orthonormal directions \(e,J e\),
\[
 h_E(n)=n\cdot m+\sqrt{a^2(n\cdot e)^2+b^2(n\cdot J e)^2}.
\]
The checker divides \([-.27,1.03]\) into 13,000 closed rational subintervals. Each is either excluded by a necessary half-plane row, or has \(h_{E_1}(n)-h_{E_2}(n)>.00208598\) uniformly. On the latter cells the outward half-plane of \(E_1\) cannot contain any point of \(E_2\), contradicting the required second contact. The convexity argument is independent of which gates were chosen as control labels.

This excludes the specific quarter-radius asymmetric calibration forcing \(X_+,Y_-\) direct, with a single convex portal through \(O\). It does not exclude other folded angles, general asymmetric gate radii, several priced controllers, or spectral realizations in general.
