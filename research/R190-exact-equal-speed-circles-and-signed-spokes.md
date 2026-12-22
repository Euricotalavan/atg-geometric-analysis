# An exact continuous family of hyperbolic circles linked by signed spokes

Fix \(p>0\) and the old foot \(O\) in a geodesic plane \(B\subset\mathbb H^3\). Let \(u_\theta\) be the unit vector at azimuth \(\theta\) in \(T_OB\), and let \(e_\perp\) be a unit normal. The target labels are
\[
 P_\theta(s)=\exp_O^{\mathbb H^3}(s(pu_\theta+e_\perp)),
 \qquad \theta\in S^1,\quad |s|\le T .
\]
For sufficiently small \(T>0\) depending on \(p\), there is **one** compatible price retaining the complete actual old wide \(B\times\mathcal H\) and giving:
1. all target same-\(s\) distances on each full circle (every \(s\) in the interval);
2. all target signed radial distances on each fixed-\(\theta\) spoke, including the shared old \(O\);
3. the exact same-sign angle germs of the target tracks, with continuous labeling and no noncentral label collision.

Other inter-circle mixed distances between distinct azimuths are not asserted equal to H³. Here \(s\) is signed target arclength divided by \(\sqrt{1+p^2}\), not a true Fermi coordinate. The theorem replaces the approximate same-parameter arrays of the [continuous-tag cone](R190-continuous-tag-priced-bilipschitz-track-cone.md) by exact arrays for this equal-speed circle of rays.

## 1. Exact all-circle Hilbert fibers at each parameter

Use the actual registered pure product \(B\times\mathcal H\); for the base coordinates of trial points take \(b_\theta(s)=\exp_O^B(s p u_\theta)\), so true base speed is \(p\). Set \(w=\sqrt{1+p^2}\), \(U(\gamma)=\sin^2(\gamma/2)\) and \(F(v)=\operatorname{arsinh}(\sqrt v)^2\). At fixed \(s\) the target hyperboloid circle has squared distance \(4F(L_T U)\) for difference angle \(\gamma\), where
\[
 L_T(s)=\frac{p^2}{w^2}\sinh^2(ws),\qquad L_B(s)=\sinh^2(ps).
\]
Indeed the two target unit normals have Euclidean dot product \((1+p^2\cos\gamma)/w^2\), and each radial length is \(w|s|\). The actual pure base circle has squared distance \(4F(L_B U)\). Since \(\sinh x/x\) increases strictly for positive \(x\), \(L_T>L_B\) for \(s\ne0\). The required Hilbert squared-distance correction is
\(\Psi_s(\gamma)=4(F(L_T U)-F(L_B U))\).

We now need more than Hilbert embeddability on each separate circle: the actual feature curves must have the right derivative signs in **one** Hilbert space. The Stieltjes identity from the [symmetric odd-kernel proof](R189-symmetric-double-leaf-positive-odd-kernel.md) says
\[
 F'(v)=\int_0^\infty\frac{dz}{1+2v+\cosh z}.
\]
Write \(A_z=1+\cosh z\). For \(\beta>0\), define \(x=\beta/A_z\), \(K(x)=(1+2x)^{-1/2}\), \(J(x)=[1+x+\sqrt{1+2x}]^{-1}\) and \(\zeta=xJ(x)\in(0,1)\). The elementary geometric series gives
\[
 \frac{A_z}{A_z+\beta(1-\cos\gamma)}
 =K(x)\Big(1+2\sum_{n\ge1}\zeta^n\cos(n\gamma)\Big).
\]
Indeed the denominator has the Poisson form proportional to \(1-2\zeta\cos\gamma+\zeta^2\); the coefficient is its normalizing reciprocal. At \(\gamma=0\) the left side is 1. Integrating \(4U F'(\beta U)\) in \(\beta\) from \(L_B\) to \(L_T\) and writing \(2\beta U=\beta(1-\cos\gamma)\) therefore shows
\[
 \Psi_s(\gamma)=2\sum_{n\ge1} g_n(s)^2(1-\cos(n\gamma)),\qquad
 g_n(s)^2=2\int_{L_B}^{L_T}\frac{d\beta}{\beta}
                        \int_0^\infty K(\beta/A_z)\zeta^n\,dz .
\tag{2}
\]
All summands used for interchange are nonnegative. Put \(g_n(0)=0\), choose the positive square root for \(s\ne0\), and use the same orthogonal real Fourier planes and common orthogonal scalar direction for all \(s,\theta\). Let
\[
 Y_\theta(s)=\bigoplus_{n\ge1}g_n(s)(\cos n\theta,\sin n\theta).
\]
Formula (2) gives exactly the jointly needed difference-squared kernel on every common phase. No prices are averaged; the positive integrals construct actual coordinates in an already admitted real Hilbert factor.

## 2. Smooth amplitude and strict outward acceleration

Write \(\xi=s^2\), so \(L_B=\xi b_0(\xi)\) and \(L_T-L_B=\xi^2\Delta(\xi)\), with both functions smooth even in \(s\) and positive near zero: \(b_0(0)=p^2,\ \Delta(0)=p^2/3\). Substitute \(\beta=\xi b\) with \(b=b_0(\xi)+\tau\xi\Delta(\xi)\), \(0\le\tau\le1\). Then \(g_n^2=\xi^{n+1} I_n(\xi)\), where
\[
 I_n(\xi)=2\Delta(\xi)\int_0^1\!\int_0^\infty
 b^{n-1}A_z^{-n} J(\xi b/A_z)^n K(\xi b/A_z)\,dz\,d\tau>0 .
\tag{3}
\]
On a fixed sufficiently small \(\xi\)-interval, \(b,\Delta\) are bounded away from zero. The first two (or any fixed number of) logarithmic \(\xi\)-derivatives of the positive integrand including \(2\Delta\) are uniformly \(O_p(n+1)\), by differentiating the displayed factors on compact arguments (\(A_z\ge2\)). Differentiation under the integral is justified since \(A_z^{-n}\) is integrable and the remaining factors and each derivative have uniform \((C_p)^n(n+1)^k\) bounds for a fixed derivative order \(k\). Consequently \(I_n\le C_p M_p^n\),
\[
 |(\log I_n)'|\le C_p(n+1),\qquad
 |(\log I_n)''|\le C_p(n+1)^2.
\]
For these inequalities, first and second derivatives are averages against its normalized positive integrand; the logarithmic second derivative adds the variance of the first integrand log derivative. Higher derivatives likewise have polynomial-in-\(n\) bounds for any fixed order.

For \(s\ne0\) use \(g_n=|s|^{n+1}\sqrt{I_n(s^2)}\). With \(\ell_n=\log I_n\), its second derivative divided by itself is
\[
 \frac{n(n+1)}{s^2}+(2n+3)\ell_n'(s^2)
       +s^2\big(\ell_n'(s^2)^2+2\ell_n''(s^2)\big)>0
\tag{4}
\]
on a short enough band, uniformly over \(n\ge1\), by the bounds above. (The first term is at least \((n+1)^2/(2s^2)\).) The same estimates show that the Hilbert series and its fixed-order derivatives converge normally on trimmed bands, and that \(\|Y_\theta'(s)\|=O_p(|s|)\) uniformly up to zero; terms are bounded by a polynomial in \(n\) times \(M_p^{n/2}|s|^{n+1-k}\) for derivative order \(k\). Thus the actual Hilbert curves are \(C^1\) at zero with \(Y'_\theta(0)=0\). All their norms of derivatives with respect to \(s\) are independent of \(\theta\). Choose the common scalar coordinate with \(Z(0)=0,\ Z'=\sqrt{1-\|Y_\theta'(s)\|^2}>0\) on a shortened band. The true source graph curve
\(X_\theta^0(s)=(b_\theta(s),Y_\theta(s),Z(s))\) now has constant total speed \(w\), including genuine at-zero tangent \((p u_\theta,e_Z)\). At any fixed \(s\), its exact pure array is the target circle array by (2).

For distinct \(\theta,\omega\) at \(s\ne0\),
\[
 \langle Y_\theta'',Y_\theta-Y_\omega\rangle
    =\sum_{n\ge1}g_n''g_n(1-\cos(n(\theta-\omega)))>0 .
\tag{5}
\]
Every term is nonnegative by (4), and the \(n=1\) term is strictly positive. This is the exact sign needed for actual factor exposure, not a leading finite Taylor test.

## 3. Real joint relay and compatible limit

For each finite angle roster and each fixed trim \(0<\epsilon\le|s|\le T\), apply the established [continuous-tag station computation](R190-continuous-tag-priced-bilipschitz-track-cone.md): in the true folded chart reflect only the common scalar coordinate about its station value, using the source's actual isometry-invariant Hilbert price. Constant base and total speeds give \(N_B/W_B=O(h^2)\) for mesh size \(h\), hence the required cone slope divided by \(h\) tends to 0. The actual exposing direction \(e\) tends to the positive scalar direction and its Hilbert tag part is \(h Y_\theta''/(2Z')+O(h^2)\). For each competing gate the exposed gap divided by \(h\) times the true transverse distance has the strictly positive limit given by (5) divided by \(2Z'\) and that distance. The transverse distance is positive, since already the base circle points are distinct at \(s\ne0\). All strict comparisons are uniform on the fixed trim for that finite roster. Add actual short common tangent arms, use the same R188 exact exposed-cone normal capacity and R185 relative selection, and concatenate the true folded oblique rays by the CAT(1) link argument. This is the same genuine finite compiler as R190, with the only changes the actual pure feature kernel (2) and exposure (5).

For opposite signs use one common old central page, as in the [signed cusp theorem](R190-orthogonal-cusp-tags-signed-shared-start-relays.md); the real first chords there tend to opposite signed velocities along each one \(C^1\) track at zero. The central convex-distance lower bound and the triangle upper bound agree in the trim-to-zero limit. All old full prices remain fixed at every relative selection. Fixed-field price compactness and completion give all signed spoke lengths and all common-\(s\) circle tables, first for finite dense meshes and then for all angles and phases by directed finite constraints or dense completion. Every fresh point is jointly bounded from the shared old \(O\) by its tested true track length; continuity in angle at common \(s\) follows from the exact target circle table, and continuity in \(s\) from the same-track rows. At the common \(O\), the exact circle squares divided by \(s^2\) tend to \(p^2\|u_\theta-u_\omega\|^2\); with tested radial lengths this gives the actual same-sign target angles by the comparison law of cosines. Positive distinct angle germs and the existence of each exact signed line exclude noncentral collisions, including across opposite signs by the angle triangle inequality. No optimization of any untested unequal-parameter cross wire enters.
