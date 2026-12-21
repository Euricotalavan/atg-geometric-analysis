# R86 — An exact nine-mark seed without the old axial rigidity

The two-plane obstruction in [R85](R85-three-level-planar-obstruction.md) rules out three radial levels in that architecture. It also shows why the particular endpoint-clamped nine-mark realization at radii 1 and 2 cannot extend even one ray. Here we produce a **different** exact nine-mark price point with the same terminal distances, in which the obstructing common geodesic germ is absent. This is not a construction at three radii.

## Geometry of a small controller

Start with the planar positive quadrant of [R81b](R81b-planar-quadrant-proof.md), with gate radius \(t\), and fix the outer radius \(T=2\) and the outer-to-outer distance \(H=h(2,2)\). In a common Euclidean coordinate system put \(A=(0,0)\), \(B=(d,0)\), and
\[
 U=A+\lambda(-\cos u,\sin u),\qquad
 \lambda=2-t,\quad d=tL,\quad
 \cos u=(H-d)/(2\lambda).
\]
The other outer point is the reflection of \(U\) across the perpendicular bisector of \(AB\). In the old plane the direction from \(A\) to either \(O\) or \(X_1\) is \((\cos\beta,-\sin\beta)\), with \(\cos\beta=L/2\). The direction from \(A\) to \(Y_1\) is \((\cos\delta,-\sin\delta)\). At the cap \(t=t_J\) calibrated by the route \(Y_1\to A\to U\), the strict R81b certificate gives \(0<u<\delta<\beta\).

For either old point \(Z\), let \(f_\theta(P)=|Z-P|+|P-U|\), where \(\theta\) is its direction angle from \(A\). Its gradient at \(A\) is
\[
 g_\theta=(\cos u-\cos\theta,\ \sin\theta-\sin u).
\]
Because \((\sin\theta-\sin u)/(\cos u-\cos\theta)=\cot((\theta+u)/2)\), choose
\[
 \cot((\beta+u)/2)<m<\cot((\delta+u)/2).
\]
A step in direction \((m,-1)\) raises the axial route to first order, but strictly lowers the mixed route.

Replace the shared segment by the shared convex polygon \(K_\eta\) with vertices \(A,B,A+\eta(m,-1),B+\eta(-m,-1)\). For small positive \(\eta\), the first added vertex lies in the supporting half-plane \(g_\beta\cdot(P-A)\ge0\), and the other added vertex remains in it by the strict slack at \(B\). The reflected assertion holds for routes to the other outer tip. Convexity of the two route functions therefore keeps the axial distances exact throughout this enlargement. The mixed minimum strictly decreases at \(t=t_J\) for any sufficiently small positive \(\eta\), by the negative directional derivative. The distance of the two tips in the second plane stays \(H\).

Now choose such a small \(\eta_*>0\), and decrease \(t\) slightly from \(t_J\), letting \(d\) and \(u\) vary as above. Strict support inequalities and the witness for a shortened mixed distance at \(\eta_*\) persist. The bare seam \(\eta=0\) still has the mixed minimizer at \(A\) (strict endpoint derivative), but its mixed distance is now \(2-t+\sqrt{1+t^2+2ct}>h(1,2)\), since this expression is strictly decreasing in \(t\). Minimizing the sum of the two planar lengths over \(K_\eta\) is a continuous function of \(\eta\), by expressing \(K_\eta\) as the image of a fixed compact simplex of vertex coefficients. Thus some \(\eta\in(0,\eta_*)\) gives the desired mixed distance exactly, simultaneously for both mixed pairs by reflection.

## Price realization and nonzero angle

[Chessa v4, Theorem 23 and Corollary 28](https://hexagonmath.org/pdf/2612.02196v4#page=26) allow a finite planar controller and its convex hull, not just a segment. With the same geometric price functional on both planar pages, the theorem retains both page configurations and prices the detours jointly over this polygon. It applies with the four controller vertices above. The two copies then proceed as in R81b: the \(O\to U\) and \(O\to V\) rays still have the original obtuse initial directions, and the second copy uses evenness and convexity on the resulting diameter. Thus the final nine marks have all 36 exact distances in one spectral point under the cited inputs.

In the new seed the minimizing mixed route \(U\to Y_1\) cannot initially follow \(U\to A\). Its contact cannot lie between \(U\) and \(A\), because \(K_\eta\) is in the closed lower half-plane while that segment is strictly above the seam except at \(A\). If its contact were at or beyond \(A\) in the same direction, the part after \(A\) would remain at least \(|A-Y_1|\) by the Euclidean triangle inequality in the old page. So the total would be at least the nominal route through \(A\), which is strictly longer than the now exact mixed distance. The two initial directions at \(U\) consequently have positive angle in the retained Euclidean page. The same applies after reflection.

The result removes the **zero-angle obstruction** of the old seed. It supplies no quantitative lower bound sufficient for a new predetermined radius, and does not prove that any third radius can be added. The construction has been independently audited; it is not Lean-formalized.
