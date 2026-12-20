# R08 · Can the curvature stencil estimate its own normal?

This is a local theorem for a two-pass surface-sampling model. It removes the assumption that the true normal is supplied, but it still needs a coarse graph chart, access to new marked surface intersections, and a known center. It does not give reconstruction from an unorganized point cloud.

## Two-pass sampling

Take the known point as the origin, choose a coarse oriented plane with normal \(e_3\), and write the surface as \(x_3=f(x_1,x_2)\), \(f(0)=0\), where \(f\) is \(C^{5,1}\). Assume its true normal points toward \(e_3\). For \(j=1,2\), take heights at \(\pm k e_j\) with independent bounded (not necessarily random) height errors of magnitude at most \(\eta_n\). Take the centered gradients
\[
 \widehat g_j=\frac{\widetilde f(k e_j)-\widetilde f(-k e_j)}{2k},
 \qquad
 \widehat\nu=\frac{(-\widehat g,1)}{\sqrt{1+|\widehat g|^2}}.
\]
By centered Taylor expansion, \(|\widehat g-Df(0)|\le C_0(k^2+\eta_n/k)\). To control the unit normals, differentiate \(g\mapsto(-g,1)/\sqrt{1+|g|^2}\): the normalization derivative is an orthogonal projection divided by \(\sqrt{1+|g|^2}\), so its operator norm is at most 1. The chord-angle estimate \(\theta\le(\pi/2)|\widehat\nu-\nu|\) then gives \(\theta\le C_1(k^2+\eta_n/k)\).

Choose one orthonormal pair in the plane normal to \(\widehat\nu\). In that frame query both curvature diamonds at radii \(h,h/2\), through the same origin, and reuse that pair without any change. These are surface intersections at given nominal in-plane coordinates, not old sites projected to the new plane. Assume all such small tilted charts have a common \(C^{5,1}\) bound on a common disk; this holds after restricting a regular \(C^{5,1}\) surface graph to a smaller neighborhood, by the implicit function theorem applied uniformly to a compact family of nearby normals and orthonormal pairs. Take the normal estimate accurate enough that its residual slope is bounded by a fixed \(g_0<1\) in the smooth neighborhood of R05.

## Error theorem

For exact last-pass data and the *fixed estimated* frame, [R05](R05-normal-tilt.md) gives the limiting curvature functional \(L_g(B)\), where \(g\) is the residual slope and \(B\) the Hessian in this frame. Its angular bias is \(O(\theta^2)\) for bounded charts. The same signed-scale argument now gives the stronger expansion
\[
 E_h=L_g(B)+\beta_{g,f}h^2+O(h^4).
\]
Indeed \(h\mapsto z(h)\) is \(C^{4,1}\) by the integral representation of scaled heights in R05. The smooth rectangle formula makes \(G(z(h))\) a \(C^{4,1}\) odd function, so Taylor through degree four has only the linear and cubic terms and an \(O(h^5)\) remainder. Divide by \(Ch\). All constants can be uniform in nearby frames by the chart and compactness hypotheses. Richardson cancels the cubic contribution *before* the angular bias is estimated. If each point in the fine or coarse price stencil is displaced by at most \(\eta_c\) after marking, the [R04](R04-multiscale-curvature.md) noise calculation yields
\[
 \left|\frac{4E_{h/2}^{\mathrm{obs}}-E_h^{\mathrm{obs}}}{3}-H\right|
 \le C_2\left(h^4+\left(k^2+\frac{\eta_n}{k}\right)^2\right)
       +\frac{136\eta_c}{3Ch^2}.
\]

With exact normal-pass observations, \(k=h\) keeps the whole bias fourth-order. With separate tolerances, \(h\asymp\eta_c^{1/6}\) and \(k\asymp\eta_n^{1/3}\) (for strictly positive tolerances small enough for the charts) yield the upper bound \(O(\eta_c^{2/3}+\eta_n^{4/3})\). This is a sufficient parameter balance, not a minimax result. The angle term relies on the first pass supplying a *single* estimated frame reused in the second; independently fitting each curvature scale does not justify the cancellation. Compared with a direct finite difference or polynomial fit, no superiority has been shown.

The theorem concerns curvature at one marked point. It is not a nonlinear stability result for the resulting evolution, and the analytic proof has not been formalized in Lean.

## Numerical control

Run `node experiments/check_local_curvature.mjs --normal-bootstrap`. A tilted polynomial graph with mixed quadratic and asymmetric cubic terms is sampled by bracketed intersections, with exact target curvature from its gradient and Hessian. The JavaScript test was actually run. Across \(h=1/16,1/32,1/64,1/128), the normal chord and raw curvature errors decreased by factors near 4, and the two-scale error by factors near 16. Its absolute error went from ( 1.49e-5) to ( 3.63e-9), compared with ( 8.13e-5) for the unextrapolated estimator at the finest tested scale. This tests noiseless polynomial data, not surface reconstruction on arbitrary meshes. [Pinned experiment](https://github.com/Euricotalavan/atg-geometric-analysis/blob/2ee4c8281e4942f8b5234a922e909c1bc172a813/experiments/check_local_curvature.mjs).
