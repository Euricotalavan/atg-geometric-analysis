# A shared transverse Fermi point for finitely many signed track relays

**Exact scope.** Work over one fixed admitted field. In the target curvature \(-1\) hyperbolic \(3\)-space take a totally geodesic plane, its signed Fermi phase \(t\), and a point \(o\) on the plane at \(t=0\). Choose unit tangent vectors \(e_1,\ldots,e_k\) at its base point with
\[
 \min_{i\ne j}\frac34\lVert e_i-e_j\rVert>1. \tag{1}
\]
The minimum is vacuous for \(k=1\); four directions at right angles are possible. For sufficiently small equal positive projected speeds \(m=d\ell/dt|_{0}\), the resulting signed hyperbolic geodesics through \(o\), restricted to a sufficiently short common band \([-T,T]\), admit one compatible price with **all same-track distances** exact, including opposite signs, and the following additional simultaneous rows: at any one phase \(t\), all inter-track distances are the actual pure source graph chords described below. In particular actual same-sign initial angles at \(o\) agree with the target hyperbolic angles. Same-phase graph chords are not in general the target same-phase distances. Other inter-track target distances or mixed-sign angles are **not** asserted.

## 1. Source and small-phase exposure, including the degenerating separations

Use the already reviewed R190 signed rescaled Fermi source: fix \(R>0\) and a strictly positive \(\lambda<1/2\), write \(C=\cosh t\), \(H=\tanh t\), \(\rho=\sqrt{C^2-\lambda^2}\), and
\[
 Y(b,t)=\rho(t)\Phi(b),\quad \|\Phi\|=R,\quad \Phi^*\langle,\rangle=g_{\mathbb H^2},\quad
 Z'(t)=\sqrt{1-R^2(\rho'(t))^2},\quad Z(0)=0.
\]
The spherical Hilbert immersion \(\Phi\) is the one in the signed R190 source; in particular it is smooth in Hilbert norm. Restrict first to a small interval about zero with \(Z'>0\). The actual spectrally priced smooth product has horizontal metric \(\lambda^2g_{\mathbb H^2}\) and wide Hilbert factor, invariant under its Hilbert isometries. Its graph \(X(b,t)=(b,Y,Z)\) induces exactly \(dt^2+C^2g_{\mathbb H^2}\) on curve lengths. Set \(r=\rho(0)=\sqrt{1-\lambda^2}\); then \(\rho'(0)=0\), \(\rho''(0)=1/r\), \(Z'(0)=1\).

The true base track is \(b_i(t)=\exp_{b_0}(\ell(t)e_i)\), where \(\ell(0)=0\), \(p=\dot\ell\), \(p(0)=m\), and \(C^2p/\sqrt{1+C^2p^2}\) is constant. All tracks use the same \(p\), positive on the chosen band, with \(p'(0)=0\). Put \(u_i=me_i\), \(\Delta=u_i-u_j\), and abbreviate \(\Phi_i=\Phi(b_i(t))\), with \(\Phi_i^{[2]}\) denoting its second derivative along the unit-speed base geodesic. Differential isometry gives
\[
 \Phi_i-\Phi_j=t\,D\Phi_{b_0}(\Delta)+O(t^2),\qquad
 \langle\Phi_i,\Phi_i-\Phi_j\rangle
      =\tfrac12\|\Phi_i-\Phi_j\|^2
      =t^2\|\Delta\|^2/2+O(t^3).
\]
In the bracket for the R190 aperture limit, \(\Gamma_p=\rho''+H(2+C^2p^2)\rho'\), so \(\Gamma_p(0)=1/r\). The full numerator before dividing by \(2Z'L\) is
\[
 \left\langle\Gamma_p\Phi_i+2\rho'p\,\Phi_i^{[1]}
                        +\rho p^2\Phi_i^{[2]},\,
                \rho(\Phi_i-\Phi_j)\right\rangle
 =t^2\left[\tfrac12\|\Delta\|^2+2\langle u_i,\Delta\rangle
                        +E_{ij}(m)\right]+o(t^2),
 \qquad |E_{ij}(m)|\le c_R m^4.                            \tag{2}
\]
Here \(r\Gamma_p(0)=r\rho''(0)=1\) gives the first two coefficients. For the last term, \(\Phi_i^{[2]}(0)\) is normal to the entire immersed tangent plane since \(\Phi\) is an isometric immersion. Thus its inner product with the first-order difference is exactly zero, not an estimate. Its remaining second-order coefficient is bounded by the sum of the second base derivatives paired with \(O_R(m^2)\) and the third base derivative times \(m\) paired with \(O(m)\), all times the outside \(m^2\). Local smooth Hilbert derivative bounds justify the displayed constant; \(r\le1\). Only the coefficient bound as \(t\to0\) is needed, not a mesh-error estimate uniform in \(t\).

Because \(m\) is equal, \(2\langle u_i,\Delta\rangle=\|\Delta\|^2\). The denominator \(L=\sqrt{\lambda^2d_B(b_i,b_j)^2+\rho^2\|\Phi_i-\Phi_j\|^2}\) satisfies \(L/|t|\to\|\Delta\|\), using \(\lambda^2+r^2=1\). Write \(A_{ij}(t)\) for the limiting other-gate aperture divided by phase mesh size \(h\) in the signed R190 formula, and \(B_i(t)\) for the needed slope divided by \(h\). Consequently, on either side of zero,
\[
 \lim_{t\to0}\frac{A_{ij}(t)}{|t|}
 =\frac34\|u_i-u_j\|+\frac{E_{ij}(m)}{2\|u_i-u_j\|},\qquad
 \lim_{t\to0}\frac{B_i(t)}{|t|}
 =\lim_{t\to0}\frac{|H|\sqrt{C^2p^2+R^2(\rho')^2}}{|t|Z'}=m .
\]
The error in the first limit is \(O_R(m^3)\) since the directional separation in (1) is fixed. Choose \(m>0\) small enough and then \(T>0\) small enough so \(A_{ij}(t)>B_i(t)\) for all ordered \(i\ne j\) and \(0<|t|\le T\). No claim that choosing the sign of \(t\) repairs a failed angular inequality. There is no gate at phase zero.

## 2. Exact trimmed wings, with one actual central source

For each \(0<\epsilon<T\), on the trimmed compact bands \([-T,-\epsilon]\) and \([\epsilon,T]\) the above inequalities are strict and uniform. Positive separating distances there follow from \(\ell(t)\ne0\) and distinct \(e_i\). Choose uniform mesh steps \(h\) small enough on each band; nothing requires one \(h\) independent of \(\epsilon\). Use the R190 signed exact one-sided-tangent normal selector at every interior station. At each station the entire finite union of track gates plus short tangent endpoints is one shared controller. The strict other-gate aperture allows the tangent endpoints to be added, and the exact same-cone endpoint slope yields the true opposite normal pair. The CAT(1) link supplies actual opposing oblique directions, hence each selected wing path is a CAT(0) geodesic. All old full prices are retained; in particular at each step the actual registered old pure page supplies the ports even when other selected pages remain in the old ambient host.

Use a **single genuine central product page**, with the undeformed graph coordinates, for the initial segment of each wing, namely between \(\epsilon\) and \(\epsilon+h\), and between \(-\epsilon\) and \(-\epsilon-h\); it also contains the common point \(X(b_0,0)\). Each subsequent fold is just the signed scalar registration of R190. Construct one wing then the other over the identical central page; the latter selection preserves the first wing's whole old price. The old ports for the beginning of the second wing live at its actual distinct central marks. Extension of a wing from any earlier contained station and truncation of a resulting true geodesic preserves each of its distances. All same-phase rows remain the pure graph chords, since their marks are jointly in one registered actual \(P\) copy at that phase.

## 3. Opposite sides: a lower bound from the single central pure flat

Let \(a_i=X(b_i(\epsilon),\epsilon)\), \(b_i^-=X(b_i(-\epsilon),-\epsilon)\) in the central page. For two outward marks on the same target track, with one in each wing, let \(x(s),y(s)\), \(s\in[0,1]\), be the actual constant-speed geodesics from \(a_i\), \(b_i^-\) to them. Their lengths \(L_+,L_-\) are the corresponding sums of true pure chord lengths. Both geodesics begin along true central pure arms; the entire base projection for this one track lies in a single complete \(B\)-geodesic, so both initial displacements and the connector \(a_i-b_i^-\) lie in one actual flat in the central product. Put \(d=(a_i-b_i^-)/\|a_i-b_i^-\|\) in that flat and let \(v_+,v_-\) be their actual unit initial directions. CAT(0) synchronous convexity of \(f(s)=d(x(s),y(s))\) gives
\[
 d(x(1),y(1))\ge \|a_i-b_i^-\|+f'_+(0)
  =\|a_i-b_i^-\|+L_+\langle d,v_+\rangle-L_-\langle d,v_-\rangle .
\]
The derivative here is exactly the derivative in the **one common pure flat** for an initially nonempty parameter interval; no differentiability of distance between arbitrary extension points is needed. The triangle upper is \(\|a_i-b_i^-\|+L_++L_-\). As \(\epsilon,h\to0\), \(d,v_+\) converge to the same nonzero graph tangent unit and \(v_-\) to its negative, and the pure chord sums tend to the prescribed graph arc lengths. This yields the exact opposite-side distance in the limit. Distances to the common zero point are squeezed by \(L_\pm\pm d(o,a)\) using its actual central marks; same-wing distances are consecutive subpaths of the exact geodesics.

A countable dense phase roster may be placed on the closed trimmed tapes by choosing rational fractions of \(T\) and successively divisible uniform subdivisions with \(\epsilon\) also a mesh station. Let \(\epsilon\to0\) and \(h\to0\) along these tapes, and use the usual fixed-field compatible compactness/completion. All marked distances are bounded by the routes through \(o\), independently of the unassigned wires; a diagonal subsequence gives the remaining metric rows, not prescribed by target hyperbolic geometry. Coalescence only at the intentionally shared center: same-phase rows at nonzero \(t\) are strictly positive, unequal absolute phases have different lengths to \(o\), and if \(+t\) on one track coincided with \(-t\) on another, the latter's negative same-phase comparison with the first track's negative point would have to be the full two-sided distance \(2\int_0^{|t|}w\,dt\). But each same-phase pure graph chord is at most the horizontal graph length on that slice \(C(t)d_B(b_i(t),b_j(t))\le2 C(t)|\ell(t)|\), strictly smaller on the chosen short band since \(C(t)p(t)\) is uniformly small while \(w\ge1\). Completion supplies all real phases and preserves the prescribed rows by continuity.

Finally, the same-phase rows at \(t\to0^+\) or \(0^-\) have \(d/|t|\to m\|e_i-e_j\|\), and each radius divided by \(|t|\) tends to \(w(0)=\sqrt{1+m^2}\). The comparison-angle limit along the actual recovered rays is therefore exactly the hyperbolic angle between their true initial unit velocities at the common point. This adds genuine two-dimensional transverse angular information to the signed selected track distances, without supplying the unprescribed opposite-track or unequal-phase H³ distances.
