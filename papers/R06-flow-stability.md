# R06 · Can a marked curvature estimate drive mean-curvature flow?

An independently reviewed working note. It studies [R03](R03-local-signed-curvature.md) and [R04](R04-multiscale-curvature.md) on smooth slices and a flat grid, not nonlinear convergence on general evolving meshes or three-dimensional Ricci-flow singularities.

## Single-step consistency

Let \(X(t,p)\) be a smooth compact oriented mean-curvature flow on a fixed pre-singular interval, with \(\partial_t X=-2H\nu\) and \(H=\operatorname{tr}(D\nu)/2\). Use exact marked tangent frames and true unit normals. Suppose \(|\widehat H_h-H|\le\delta_h\) uniformly; under R03b take \(\delta_h=Kh^2+8\eta/(Ch^2)\) for position error \(\eta\) per point, or under R04 use the fourth-order bound and its two-scale noise constant. Put \(B=\sup|\partial_{tt}X|\). From the true slice,
\[
 |X(t,p)-2\tau\widehat H_h\nu-X(t+\tau,p)|
 \le 2\tau\delta_h+B\tau^2/2
\]
by Taylor's theorem with integral remainder. Summing these velocity quadratures **along true slices** reconstructs the displacement up to \(2T\delta_h+(B/2)T\tau_{\max}\). This does not bound an iteration that estimates the next curvature on its own deformed surface. Even with \(\tau=O(h^2)\), the worst-case noise estimate requires \(\eta=o(h^2)\) for the curvature bound to tend to zero.

For a sphere the true next radius is \(R_+=\sqrt{R^2-4\tau}\) before extinction, and by scaling and symmetry the R03 estimate is \(H_h=1/R+b h^2/R^3+O(h^4/R^5)\), \(b\approx0.20545\) (R03b). Thus the signed radius error is
\[
 R-2\tau H_h-R_+
 =\frac{8\tau^2}{R(R+R_+)^2}-2\tau(H_h-1/R)
 =\frac{2\tau^2-2b\tau h^2}{R^3}
   +O((\tau^3+\tau h^4)/R^5).
\]
For the noiseless sphere-only recurrence on any fixed pre-extinction interval the global radius error is \(O_T(h^2+\tau_{\max})\). Indeed, the exact radius stays in a compact positive interval; enlarge it slightly, bound the derivative of \(-2/R\) and the numerical velocity defect there, and apply discrete Grönwall up to the first exit. Small enough \(h,\tau_{\max}\) make the resulting error smaller than the enlargement margin, ruling out exit.

## Linearized stability and failure

R03 gives the derivative \(DG(0)z=-(C/2)\sum_j z_j\) of the price difference in four dimensionless heights. For a perturbation \(\epsilon v\) of a flat graph, the first-order chart height at \(\pm he_j\) is \(v(x\pm he_j)-v(x)\mp h\partial_jv(x)\). Indeed, the tangent plane has first-order slope \(\epsilon Dv(x)\) while rotation changes the horizontal offsets only to second order. The opposite slope terms cancel. Dividing lengths by \(h\) for the four dimensionless inputs and using \(E_h=G/(Ch)\) gives the first variation \(-\frac12\Delta_hv\). Consequently the graph velocity \(-2H\nu\) has vertical first variation \(\Delta_hv\), the familiar five-point operator. This holds for the ideal marking or an equivalent fixed-height lattice realization, not an arbitrary remeshing algorithm.

On an even-by-even periodic grid, Euler has multiplier \(1-4r(\sin^2(\xi/2)+\sin^2(\zeta/2))\), \(r=\tau/h^2\). The checkerboard \((-1)^{i+j}\) realizes \(1-8r\), so the sharp nonnegative-time linear stability condition is \(r\le1/4\). At equality that mode does not decay.

R04, on this same fixed lattice with fine spacing \(a=h/2\), instead linearizes to \((4\Delta_a-\Delta_{2a})/3\). With \(s_1=\sin^2(\xi/2)\), \(s_2=\sin^2(\zeta/2)\), the Euler multiplier is \(1-4(\tau/a^2)\sum_{k=1}^2(s_k+s_k^2/3)\). The sum is maximized at \(s_1=s_2=1\), giving the stricter sharp bound \(\tau/a^2\le3/16\). There is no discrete maximum principle even inside it for positive time steps: on an even grid with at least six nodes along each side, set one distance-two neighbor to 1 and every other entry to 0. Its coefficient at the update center is negative, so the new center value is below the old minimum.

These thresholds describe flat linear evolution with fixed spacing, not nonlinear stability or behavior near singularities. The shrinking-sphere control is classical; see [Evans–Spruck, §7.1](https://math.jhu.edu/~js/Math646/motion.1.pdf#page=31). The analytic proofs here are not Lean-verified.

The two exact 8×8 checkerboard certificates in [FlowToy.lean](../lean/FlowToy.lean) passed Lean 4.19.0 with no axioms ([run](https://github.com/Euricotalavan/atg-geometric-analysis/actions/runs/50576746323), source commit `51046427f9813465ae116ae1006b8700fe78f0f1`). They check every node at the critical step and one unstable step for each stencil. They do not formalize the derivation of the stencil or the general spectral bound.
