# Compact marked conformal families give a sharp NPC distance comparison by radial averaging

Let \(S\) be an oriented closed surface of genus \(g\ge2\), and \(C\subset\mathcal T(S)\) be compact in **marked** Teichmüller space. Fix one smooth background distance \(d_0\) on \(S\). There exist \(c_C,C_C>0\) such that every smooth nonpositively curved metric \(h\) with \([h]\in C\), rescaled to diameter one and pulled back by a diffeomorphism isotopic to the identity, satisfies
\[
                  c_C d_0(x,y)^{2g-1}\ \le\ d_h(x,y)\ \le\ C_C d_0(x,y)
                  \qquad (x,y\in S).
\]
The exponent \(2g-1\) in the lower estimate cannot be decreased, even for one fixed embedded conformal class on \(S\) and strictly negatively curved smooth approximants (before any pullbacks). In particular the asserted estimate guarantees genuine marked distance compactness without requiring a curvature-convergence theorem. It does not bound any unrestricted optimized Heegaard ratio.

## 1. The logarithmic potential and a true path lower bound

Write \(\Delta_s=\operatorname{div}_s\nabla_s\), so its spectrum is nonpositive. After the identity-isotopic choice of conformal representative as in the [compact marked search obstruction, §1](poincare-r03-one-actual-multitwist-defeats-every-compact-marked-conformal-search-for-common-kernel-systoles.md), write \(h=e^{2u}s\), where \(s\) is the curvature-\(-1\) metric in the chosen conformal structure on \(S\). Finitely many relatively compact Earle–Eells local sections over neighborhoods of the compact set give these \(s\) in a compact set of \(C^2\) metrics: use smooth dependence of hyperbolic uniformization on each section, and closed smaller neighborhoods within the section domains. In particular their injectivity radii have a positive lower bound, their diameters lie in a fixed positive bounded interval, and the \(d_s\) are uniformly bilipschitz to \(d_0\). All of this only fixes marking gauges, without changing any marked free class.

Set \(M=\operatorname{area}_s(S)=2\pi(2g-2)\), and let \(\bar u=M^{-1}\int u\,dA_s\). The actual negative Gaussian curvature measure of \(h\) is
\[
 \nu=-K_h\,dA_h=(1+\Delta_su)\,dA_s\ge0,\qquad \nu(S)=M .
\]
Let \(G_s(x,z)\) be the symmetric mean-zero Green kernel, with \(\Delta_sG_s(\cdot,z)=\delta_z-1/M\) as an equation against \(dA_s\). Then \(u(x)-\bar u=\int_S G_s(x,z)\,d\nu(z)\); the old background area term integrates to zero by the mean-zero normalization and symmetry. The use of the curvature measure and Green representation is standard, for example [Katz–Sabourau, §2.2, equation (2.1)](https://perso.math.u-pem.fr/sabourau.stephane/articles/alexandrovOK.pdf#page=6), with the Laplacian and sign fixed above.

For some \(0<\rho\le1\) and \(B<\infty\), uniformly in the chosen \(s\) and \(x\ne z\), one has
\[
 \left|G_s(x,z)-\frac1{2\pi}\log\min\{\rho,d_s(x,z)\}\right|\le B .
\]
Here choose a fixed smooth radial cutoff equal to one for radii at most \(\rho\) and zero before the uniform injectivity radius. The radial function \((2\pi)^{-1}\log\tanh(r/2)\) has derivative \((2\pi\sinh r)^{-1}\), is harmonic off its center in the hyperbolic disk, and has positive unit flux there. The cutoff model hence has Laplacian \(\delta_z+F_{s,z}\), where \(F_{s,z}\) has uniformly bounded \(L^2\) norm by the true annular geometry and has integral \(-1\). Subtract its mean and correct it by the mean-zero solution with right-hand side \(-1/M-F_{s,z}\). The uniform mean-zero \(L^2\) inverse estimate, the elliptic \(W^{2,2}\) estimate and \(W^{2,2}\hookrightarrow C^0\) have uniform constants for this compact \(C^2\) metric set (uniform ellipticity in fixed finite charts, and the mean-zero Poincaré inequality by compact metric comparison). Thus the correction is uniformly bounded. The subtracted means are uniformly bounded by the actual polar-area integrals of the common logarithmic singularity. This proves the estimate, including its upper sign. In particular \(u-\bar u\le BM\) since \(\rho\le1\), and
\[
                          d_h(x,y)\le e^{\bar u+BM}d_s(x,y).
\]

For the other direction fix \(x,y\), put \(r=\min(\rho,d_s(x,y))>0\), and take **any** piecewise smooth path \(\gamma\) from \(x\) to \(y\), parametrized on a compact interval. Write \(t=d_s(x,\gamma)\) on the path and \(t_z=d_s(x,z)\). The radial function \(t\) is Lipschitz on each smooth piece and \(|t'|\le|\dot\gamma|_s\) almost everywhere. The reverse triangle inequality gives \(d_s(\gamma,z)\ge |t-t_z|\). Thus the lower Green inequality on the path implies
\[
 e^{u(\gamma)}\ge e^{\bar u-BM}\, w(t),\qquad
 w(t)=\exp\!\left(\frac1{2\pi}\int_S\log\min\{\rho,|t-t_z|\}\,d\nu(z)\right).
\]
A log of zero can be treated as minus infinity. The exponential is measurable and bounded, since all logs are nonpositive. By the one-dimensional area formula applied to \(t\), every level in \((0,r)\) is covered and
\[
             \ell_h(\gamma)\ge e^{\bar u-BM}\int_0^r w(t)\,dt .
\]
For each \(z\), let \(a_z\) be \(t_z\) clamped to \([0,r]\). Then \(\min\{\rho,|t-t_z|\}\ge |t-a_z|\) throughout \([0,r]\), and
\[
  \frac1r\int_0^r\log |t-a_z|\,dt
  =\frac{a_z\log a_z+(r-a_z)\log(r-a_z)}r-1
  \ \ge\ \log(r/2)-1 .
\]
The endpoint convention is \(0\log 0=0\); the minimum occurs at \(a_z=r/2\). Tonelli for the negatives of the logs now gives a finite average, and Jensen for the exponential, with \(\kappa=M/(2\pi)=2g-2\), yields
\[
 d_h(x,y)\ \ge\ e^{\bar u-BM}r\left(\frac{r}{2e}\right)^\kappa .
\]
This used every true path, not just comparison of their endpoints along one chosen \(s\)-geodesic.

With a common upper diameter bound \(D\) for \(s\), \(r\ge\min(1,\rho/D)\,d_s(x,y)\). The two estimates give \(c e^{\bar u}d_s^{\kappa+1}\le d_h\le C e^{\bar u}d_s\), with uniform positive constants. On rescaling to diameter one, the upper inequality bounds \(e^{\bar u}\) away from zero and the lower inequality bounds it above, using respectively the uniform upper and positive lower bounds on \(\operatorname{diam}(s)\). Comparison of \(d_s\) with \(d_0\) proves the asserted estimate.

## 2. Compactness and the sharp exponent

The two displayed comparisons imply equicontinuity on \(S\times S\), so each sequence of the normalized and identity-isotopically pulled-back distances has a uniformly convergent subsequence. The lower inequality survives and makes the limit a genuine metric inducing the original topology. For completeness it is a length metric: use constant-speed \(h_j\)-geodesics between fixed endpoints; the lower comparison bounds their \(d_0\) modulus of continuity uniformly, so an Arzelà subsequence converges to a path whose distance between any two parameter values is the limit of the corresponding \(h_j\)-geodesic distances. It is a constant-speed geodesic for the limit.

To check sharpness, fix one \(s\) and \(x\in S\). For small \(\epsilon>0\), choose a nonnegative smooth measure \(\eta_\epsilon\) of mass \(M\) supported in the \(s\)-ball of radius \(\epsilon\) about \(x\), and let
\[
 \nu_\epsilon=(1-\epsilon)\eta_\epsilon+\epsilon\,dA_s,\qquad
 \Delta_su_\epsilon=\nu_\epsilon/dA_s-1,\qquad \bar u_\epsilon=0 .
\]
This smooth \(h_\epsilon=e^{2u_\epsilon}s\) has strictly negative curvature because the density of \(\nu_\epsilon\) is everywhere positive. Let \(r_\epsilon=\sqrt{\epsilon}\), choose \(d_s(x,y_\epsilon)=r_\epsilon\), and traverse the old radial \(s\)-segment from \(x\) to \(y_\epsilon\). At every point on it and every support point of \(\eta_\epsilon\), the actual distance is at most \(r_\epsilon+\epsilon<\rho\). The upper Green bound, and cancellation of the background area term in its mean, give
\[
 d_{h_\epsilon}(x,y_\epsilon)
 \ \le\ e^{BM}r_\epsilon(r_\epsilon+\epsilon)^{\kappa(1-\epsilon)}
 \ \le\ C' r_\epsilon^{\kappa+1}.
\]
The last constant is uniform since \(r_\epsilon+\epsilon\le2r_\epsilon\) and \(r_\epsilon^{-\kappa\epsilon}\) is bounded. The preceding mean-zero lower distance bound gives a uniform positive lower bound on the \(h_\epsilon\) diameters before normalization. Hence after diameter normalization the same \(O(r_\epsilon^{2g-1})\) estimate holds. No exponent \(p<2g-1\) can serve as a uniform positive lower bound \(c\,d_s^p\) on these actual distances in these fixed coordinates. This sharpness claim is for this conformal comparison; it is not a claim about minimizing over arbitrary identity-isotopic reparametrizations of any family.
