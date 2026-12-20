# R09 · Recovering marked sites from a local point cloud

A transfer theorem for the signed shared-diagonal curvature method. It removes the fresh-surface-query requirement of [R08](R08-normal-bootstrap.md) for an already isolated smooth patch. It does not remove the known center, chart-orientation, sampling-coverage, or sheet-isolation requirements.

## Interpolation lemma

Let \(f\) be \(C^2\) on a convex planar domain \(\Omega\), with Hessian norm bounded by \(M\). Let \(X\subset\Omega\) be a finite projected sample with fill distance at most \(\varepsilon\) on the region of interest. Suppose \(B(x,4\varepsilon)\subset\Omega\) and the fill bound holds on that disk. Choose three unit vectors \(v_i\) at angles \(0,2\pi/3,4\pi/3\). Find \(x_i\in X\) within \(\varepsilon\) of \(x+4\varepsilon v_i\), and use the three sample heights \(z_i\) at those projected coordinates. Assume \(|z_i-f(x_i)|\le\zeta\).

For each unit direction \(e\), at least one \(v_i\) has \(e\cdot v_i\ge1/2\). Therefore the convex hull of \(x_i-x\) has support at least \(\varepsilon\) in every unit direction; by separation it contains the whole disk \(B(0,\varepsilon)\). The three points thus form a nondegenerate triangle and \(x\) lies in its interior. Let \(x=\sum_i\lambda_i x_i\) with \(\lambda_i\ge0,\sum_i\lambda_i=1\). First-order Taylor terms cancel exactly:
\[
 \left|\sum_i\lambda_i z_i-f(x)\right|
 \le \frac{M}{2}\sum_i\lambda_i|x_i-x|^2+\zeta
 \le (25M/2)\varepsilon^2+\zeta .
\]
This uses only fill, no separation or input triangulation. The interpolated height is assigned to the *target* planar coordinate \(x\), not to a nearby sample's coordinate.

## Application to the two-pass stencil

Take a known point on an isolated \(C^{5,1}\) oriented graph patch. Suppose cloud samples lie on that patch and have ambient Euclidean fill distance \(\varepsilon\) on a fixed subpatch large enough for all the test disks. Both the coarse plane and the estimated normal frame of R08 must see this portion as a single graph with bounded chart derivatives. Restrict each frame to a disk inside its graph domain. Projected fill there is at most \(\varepsilon\): choose an ambient sample near the true lift of each planar target and use that orthogonal projection is nonexpansive. Take the usable disk smaller than the graph chart so that such samples belong to that same graph and all anchors lie inside. The coarse and estimated frames may query the same unoriented set of sample points, but the orientation of the resulting normal comes from the given coarse chart.

Apply the interpolation lemma to each normal-pass site and then, in the *same estimated frame at both curvature scales*, to each curvature-pass site. The reconstructed positions have only height errors, with \(\eta_n,\eta_c=O(\varepsilon^2)\). The artificial apices need no interpolation. Inserting this into R08 gives
\[
 |\widehat H-H|\le A\left[h^4+\left(k^2+\varepsilon^2/k\right)^2+
                                    \varepsilon^2/h^2\right] .
\]
For \(h\asymp\varepsilon^{1/3}\) and \(k\asymp\varepsilon^{2/3}\), this is \(O(\varepsilon^{4/3})\). The squared angular term is then \(O(\varepsilon^{8/3})\). The same cloud may be reused at every site because these are deterministic uniform bounds, not independent-noise arguments.

The interpolation lemma admits a separate bounded *height* error \(\zeta\) in a fixed frame. The stated two-frame cloud theorem is noiseless: horizontal or ambient errors can change projection and sheet selection, and a full noisy-cloud result requires more assumptions. No minimax claim or advantage over established [osculating-jet reconstruction](https://doi.org/10.1016/j.cagd.2004.09.004) follows. The argument is not Lean-formalized, and no meshed or real-world cloud was measured here.
