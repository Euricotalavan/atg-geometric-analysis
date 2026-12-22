# A finite multi-track Fermi relay through genuinely coupled controllers

This is a constructive relaxation of the exact direct two-port obstruction, using **one-sided shared tangents**, not identifying the two outgoing oblique arms as independent exposed ports. It gives joint prescribed cross wires along finitely many sufficiently near-normal, separated target geodesics over a fixed positive phase band. It does not give the entire hyperbolic metric on arbitrary endpoint pairs, handle orthogonal projection collisions or turning phase, or prove full H³.

## 1. Fermi geometry and one isometric graph length metric

Use curvature-\(-1\) H³ Fermi coordinates about a complete H² plane:
\[
 g=dt^2+\cosh^2 t\,g_B,\qquad B=\mathbb H^2.
\]
Fix a compact strip \(0<t_0\le t\le t_1\). Let finitely many target geodesics \(b_i(t)\) cross the whole strip monotonically in t. Suppose their projections stay in a fixed compact subset of B, and at every phase their distinct projected positions have a fixed positive pairwise separation. The projected \(B\)-curve of any such geodesic is a \(B\)-geodesic up to parametrization: the warped geodesic equation is the conservation of \(\cosh^2 t\) times its \(B\)-velocity along the ambient arclength parameter, with covariant derivative zero. Write \(p_i=d\ell_i/dt\) for its signed \(B\) arclength velocity along that \(B\)-geodesic. The constructive hypothesis is the concrete uniformly separated tag regime (4) below and a sufficiently small bound on all \(|p_i|\), depending on its strict aperture margin and the fixed feature. A constant projection \(p_i=0\) is allowed.

There is a smooth spherical Hilbert immersion \(\Phi:B\to H_1\) with \(\|\Phi\|=R\), pulled-back metric \(g_B\), and \(\langle\Phi(b),\Phi(c)\rangle<R^2\) for distinct b,c. For instance use the kernel
\[
 \langle\Phi(b),\Phi(c)\rangle
   =R^2\left(\cosh(d_B(b,c)/2)\right)^{-4/R^2}.
\]
Its positivity follows by the disk binomial/Schur-product argument (write \(\cosh^2(d/2)\) in disk coordinates); the actual feature differentiability follows from the smooth kernel by mixed difference quotients of its Gram products. Equivalently use its two indexed binomial feature coordinates, whose series and every derivative converge on compact smaller disks. The quadratic expansion gives \(\|\Phi(b)-\Phi(c)\|^2=d_B(b,c)^2+O(d_B(b,c)^4)\). Choose \(R>0\) so \(R\cosh t_1<1\), and define
\[
 Y(B,t)=\sinh t\,\Phi(B),\qquad Z'(t)=\sqrt{1-R^2\cosh^2 t}>0.
\]
The graph map \(X(B,t)=(B,Y(B,t),Z(t))\) into the ordinary product \(B\times H_1\times\mathbb R\) has **induced curve length** \(g\): the constant feature norm makes the cross term vanish, the \(B\) term becomes \((1+\sinh^2 t)g_B\), and the final scalar term completes \(dt^2\). This does not assert equality of ambient chord distances. The old pages are the already admitted actual isotropic \(B\times H\), with this Hilbert subfactor and scalar coordinate registered inside its reserve.

## 2. True factor exposures for a fixed separated roster

Use equally spaced phases \(t_j=t_0+jh\). Each page between consecutive phases carries the two endpoint graph samples; alternate the scalar \(Z\)-orientation between pages, translating at each interface so both outgoing pure arms have positive folded scalar coordinate relative to the interface. Such translations are genuine factor isometries and preserve the chosen full price. At a contact \(q=X(b_i(t_j),t_j)\), let \(v_\pm\) be the actual unit initial directions in the folded old chart to the two neighboring respective sites. These lie in one genuine Euclidean flat: both base sites lie on the same projected \(B\)-geodesic. Put \(N=(v_++v_-)/2\), \(W=(v_+-v_-)/2\); these are perpendicular and \(N\) has strictly positive scalar component. For nonzero \(p_i\), the base scalar component \(W_B\) is nonzero for small h. Choose the factor unit exposing direction \(e\) by normalizing
\[
 E=N-\frac{N_B}{W_B}W.
\]
The quotient compares signed base components along their common actual base geodesic; \(E_B=0\) exactly and \(\langle E,N\rangle=\|N\|^2>0\).

Here is the finite-support sign check. Write \(C=\cosh t,\rho=\sinh t\), \(w=(1+C^2p^2)^{1/2}\), and dots for t derivatives. In the exact fixed pure product each segment has length \(hw\pm h^2\dot w/2+O(h^3)\). Its initial base log is \((\pm hp+h^2\dot p/2+O(h^3))\dot\gamma_B\) on the actual \(B\)-line. In factor coordinates use the two real finite differences and the scalar fold. Consequently
\[
 N_B=\tfrac h2 (p/w)'+O(h^2),\quad W_B=p/w+O(h^2),\quad
 E_Z= Z'/w+O(h^2),
\]
and
\[
 E_Y=\frac{h}{2w}\left[\ddot Y-(\dot p/p)\dot Y\right]+O(h^2).
\]
The normalized target conservation is \(C^2p/w=\text{constant}\). For \(p\neq0\) it gives \(\dot p/p=-(\rho/C)(2+C^2p^2)\). Hence the displayed bracket is
\[
 \rho(3+C^2p^2)\Phi+2Cp\,\partial_\ell\Phi
                    +\rho p^2\,\partial_\ell^2\Phi .
\tag{1}
\]
For a fixed track with nonzero momentum the expansion is uniform on the band; \(|p|\) has its own positive lower bound there. If \(p=0\) for a track, use \(e=N/\|N\|\) directly (normal is pure factor); the corresponding bracket is simply \(\rho\Phi\). All these statements concern actual pure chord directions, not derivatives of a fake planar unfolding.

At one phase other genuine controller tags have the same scalar \(Z\). Their differences are \(\rho(\Phi(b_i)-\Phi(b_k))\). Separation and compactness give a uniform positive lower gap \(\langle\Phi(b_i),\Phi(b_i)-\Phi(b_k)\rangle\), and \(t_0>0\) ensures \(\rho>0\) uniformly. Thus at \(|p|=0\) the radial term has strictly positive exposure; the two explicit p-terms in (1) are uniformly small for sufficiently small \(|p|\), by compact derivative bounds. It follows for every small enough h that each chosen e uniquely exposes its own tag with all gaps \(\ge c h>0\). The transverse leg lengths to the other gates are uniformly bounded. The strict comparison between that aperture and the needed normal slope is as follows. For \(p\ne0\) write \(c=N_B/W_B\), so \(E=N-cW\). As \(N\perp W\), the required aperture is exactly
\[
 \alpha=\frac{\|n-\langle n,e\rangle e\|}{\langle n,e\rangle}
        =|c|\,\frac{\|W\|}{\|N\|},\qquad n=N/\|N\|.
\]
The whole transverse correction is counted here, not just the base coordinate. Using \(C^2p/w\) conservation and \(\|W\|\to C\sqrt{R^2+p^2}/w\), \(\|N\|\to Z'/w\), gives
\[
 \frac{\alpha}{h}\longrightarrow \frac{\rho\sqrt{R^2+p^2}}{Z'} .
\tag{2}
\]
The latter has a **positive** \(p\to0\) limit; one cannot claim the actual slope is \(O(h|p|)\).

Let \(d=d_B(b_i,b_k)\), \(k=\langle\Phi_i,\Phi_k\rangle/R^2\) for any other track. As \(h\to0\) the transverse old distance tends to \(\sqrt{d^2+2\rho^2R^2(1-k)}\). Formula (1), dotted with \(\rho(\Phi_i-\Phi_k)\) and normalized by \(E_Z\), gives the exact leading ratio of exposed gap to this transverse length. As \(p\to0\) through nonzero values, its coefficient after dividing by \(h\) tends to
\[
 \frac{3\rho^2R^2(1-k)}{2Z'\sqrt{d^2+2\rho^2R^2(1-k)}}.
\]
This is strictly larger than (2) at the limiting \(p=0\) precisely when
\[
 \frac{d^2}{(\rho R)^2}<\frac{(1-k)(1-9k)}{4}.
\tag{3}
\]
In particular a simple sufficient uniform regime at every phase and every other track is
\[
             4R\ \le d_B(b_i(t),b_k(t))\ \le \frac{\sinh t_0\,R}{4}.
\tag{4}
\]
Indeed \(d<1\) since \(R\cosh t_1<1\), and \(\log\cosh(d/2)\ge d^2/12\) there (use \(\tanh x\ge 2x/3\) for \(0\le x\le1/2\) and integrate), so \(k\le e^{-(d/R)^2/3}<1/20\). The left side of (3) is at most \(1/16\); its right side is at least \((1-\frac1{20})(1-\frac9{20})/4>1/16\). Compactness, smooth feature derivative bounds, and the uniform strict margin show that all sufficiently small fixed \(|p_i|\) make the true aperture exceed \(\alpha_i\) by some \(c h>0\) for small h. This statement is continuous through \(p=0\) for the limiting coefficients of (1)–(2), and the exactly constant-projection tracks instead use the direct pure-factor normal.

The regime is nonempty for arbitrarily many fixed tracks: for example let \(t_1=t_0+1\), \(R=1/(2\cosh t_1)\). The upper permitted separation \(\sinh t_0 R/4\) tends to \(1/(8\mathrm e)>0\), while \(4R\to0\). Begin with arbitrarily many distinct projected base points in a sufficiently small fixed \(B\)-ball satisfying the upper bound with slack, and choose \(t_0\) large enough for the lower bound with slack. Small nonzero momenta preserve these separations. This establishes genuine finite exposure and aperture; it does not permit coincident or arbitrarily divergent tracks while keeping the constants.

## 3. Exact relay for this finite aperture regime

Choose the sign of \(W\) so its e-component is negative. In the pure flat plane of \(N,W\), the transverse projections of \(N,W\) relative to e are positively parallel by their construction and orthogonality. Thus a very short **literal shared** segment from q in the \(W\)-direction attains exactly the aperture boundary for \(N\). Insert its endpoint into the actual controller. The other finite strict gaps survive by taking that length sufficiently short. Pure-factor cases at zero mixed slope can keep the equal supporting level, using the original factor-support rate instead of the strict cone. Every length of the positive \(N\) probe now has its exact true capacity. Using the common-controller list and cofinal menus of all lengths, make those two pure normal rays genuinely opposite across each shared q. Preserve every preceding full price in the successive actual relative attachments.

The one-sided tangent proof of R188 then applies in the two genuine pure Euclidean \((N,W)\) planes of each paired contact. The actual two desired arm directions \(v_\pm=N\pm W\) are opposing after that true one-sided relay (their folded tangent signs are opposite). Hence along every tested track the successive true pure segments give an ambient local, hence global, CAT(0) geodesic in the one selected price. Its length is the exact sum of pure chord lengths. As h tends to zero through certified cells, these sums converge to the exact target track distances by the graph's induced curve metric. Fixed-field finite compactness gives one joint limit with those prescribed mixed wires and the unchanged pure endpoint-page distances. Unprescribed mixed rows may be selected along a bounded finite subsequence, but are not identified with H³ distances.

The nonempty regime (4) plus small momenta supplies the needed finite slope margin; this margin does not follow merely from positive exposure on a generic roster. Turning phase, collisions of projected tracks, and whether one can assemble an arbitrary complete metric table remain open. No direct two-port claim or general spectral obstruction is involved.
