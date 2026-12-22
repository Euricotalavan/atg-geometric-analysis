# Remote second-order capacity pins the native base at an exposed factor tag

**Setting and result.** Work over one admitted field with an actual compatible full price on \(B\times_2 H\), where B is complete CAT(0), H is infinite-dimensional real Hilbert, and the price is invariant under orthogonal H motions holding B fixed. Let \(S=\{(b_j,u_j)\}\) be finite. Suppose a unit \(e\in H\) uniquely exposes one **label's** tag:
\[
 \langle u_i,e\rangle>\max_{j\ne i}\langle u_j,e\rangle .
\]
In particular no other label has this same tag. For \(b\in B\), \(L=d_B(b,b_i)\), and \(T>0\), put \(a_T=(b,u_i+Te)\). The actual same-old-price controlled capacity satisfies
\[
 \boxed{\ \lim_{T\to\infty}\big(M_S(a_T)^2-T^2\big)=L^2.\ }             \tag{1}
\]
This is a base-specific second-order term, not just the earlier factor-support lower \(M_S(a_T)\ge T\). It does not require the other tags to be affinely independent. If S is the singleton \((b_i,u_i)\), (1) holds at every T by the singleton controlled-vector identity, so below assume at least two labels.

A free point with the exactly exposed tag \(u_i\) that belongs to the **actual old product** must be \((b_i,u_i)\). In an aligned price-preserving enlargement \(C\times_2 H\), an external free point \((c,u_i)\) necessarily satisfies \(d_C(c,b)\ge d_B(b_i,b)\) for every old \(b\in B\); this does not identify arbitrary external c or even its nearest-point projection to B. Nothing asserts the full free set projects onto the intrinsic graph hull.

## 1. Same-price setup and the finite sweep

Use the admitted common finite optimizer localization into an actual aligned \(C_n\times E_n\), for any chosen finite-dimensional factor plane \(E_n\) and finitely many native controlled rates (the same input as the R186 shadow theorem). Also use the exact [relative full-factor-fibre selector](R185-relative-product-fibre-star-and-all-mixed-metric-rows.md) for any actual such product and its fixed full old price, without assuming optimizer ambient isotropy. A finite base segment can be registered as an interval graft along a full fibre; iterating actual finite interval grafts and completing gives an arbitrarily long or complete fresh ray, still fixing all old prices. In particular a genuine base segment can be extended at its two ends to a complete Euclidean line after these product-preserving price extensions, so all finite widths in that segment times \(E_n\) are exactly the Euclidean mean widths. When its base length is zero the original full fibre is already flat.

Common H translations preserve the full price: along a synchronized real translation, each tensor price is convex and uniformly bounded above by transport with constant pairwise distances, so constant. Translate the e-coordinate so \(u_j=w_j+t_j e\), \(w_j\perp e\), \(0\le t_j\le r=t_i\), with \(r-t_j>0\) for \(j\ne i\). Choose an actual n-dimensional \(E_n\subset H\) containing \(e\), orthogonal to all \(w_j\). Let \(N_n\) be a finite symmetric unit-sphere net with
\[
 h_n(G)=\max_{v\in N_n}\langle v,G\rangle
        \ \ge\ \|G\|/2
\]
for every \(G\in E_n\), and \(h_n(G)\le\|G\|\). Rotate \(e\) to each \(v\in N_n\) fixing the perpendicular marks. All resulting controllers
\[
 S_v=\{(b_j,w_j+t_jv)\}_j,\qquad a_v=(b,w_i+(r+T)v)
\]
and all tested capacity rates are actual old data. By the full-price invariance their controlled rate is the same \(M=M_S(a_T)\). Select their free optimizers \(z_v=(c_v,\zeta_v)\) together in one actual aligned \(C_n\times E_n\) preserving the entire old price. The fixed base marks of the rotated old points are \(p_j=(b_j,w_j)\in C_n\), and that of \(a_v\) is \(p_*=(b,w_i)\). In particular \(d_{C_n}(p_i,p_*)=L\).

The [factor-support theorem](R187-orthogonal-orbits-force-full-factor-support-of-free-copies.md) implies \(\zeta_v\in[0,r]v\), even though only \(E_n\), not all of H, needs to be aligned in this optimizing extension. In detail, an outward scalar factor support direction \(f\in E_n\) would otherwise separate \(\zeta_v\) from the convex hull of the old \(E_n\)-coordinates of \(S_v\). Testing far old points \(u_*+Rf\) for \(R\to\infty\), the proved old native support lower exceeds the upper using \(z_v\) itself, by the aligned product distance asymptotic. All those true old probes exist in the initial \(B\times H\). Thus write \(\zeta_v=s_v v\), \(0\le s_v\le r\).

The capacity upper through \((b_i,u_i)\) is \(\sqrt{T^2+L^2}\), and the support lower is T. Let \(m=\sqrt{M^2-T^2}\in[0,L]\). From exact product optimizer distances,
\[
 d_{C_n}(c_v,p_*)^2+2T(r-s_v)+(r-s_v)^2=m^2 .
\]
Hence all \(d_{C_n}(c_v,p_*)\le m\), and all radial losses \(0\le r-s_v\le L^2/(2T)\).

## 2. Old orbit width upper and free orbit width lower

Write \(Q_j=\{(p_j,t_jv):v\in N_n\}\), \(Q=\bigcup_jQ_j\), and \(Z_*=\{z_v:v\in N_n\}\), all in this one full joint extension. Each \(z_v\) is free over its real \(S_v\subseteq Q\). Monotonicity and intersecting submodularity (all sets share the nonempty appropriate controller intersection when each free point is added to \(Q\)) give
\[
 W(Q_i\cup Z_*)\le W(Q\cup Z_*)=W(Q)
 \le W(Q_i)+\sum_{j\ne i}\big(W(Q_i\cup Q_j)-W(Q_i)\big).
 \tag{2}
\]
Each single increment on the right is an **exact** Gaussian width increment in the actual pure slab \([p_i,p_j]\times E_n\); extend that real slab to a full Euclidean factor flat as in §1, retaining the whole old price. With \(\ell_j=d_{C_n}(p_i,p_j)\), \(g\) a standard scalar Gaussian and \(G\) an independent standard \(E_n\)-Gaussian, its value is
\[
 I_{j,n}=\sqrt{2\pi}\,\mathbf E
             \big(\ell_j g-(r-t_j)h_n(G)\big)_+ .
 \tag{3}
\]
It vanishes for \(\ell_j=0\). This uses the two clouds' entire finite net (not just exposed tags or an average of prices). Each \(I_{j,n}\to0\): \(r-t_j>0\), \(h_n(G)\ge\|G\|/2\), and \(\|G\|\to\infty\) in probability, with integrable domination by \(\ell_j g_+\).

For the left side, attach a genuine fresh base ray from \(p_*\) by the factor-fibre operation, preserving the entire current price. Flow each base position in \(Q_i\cup Z_*\) at unit speed along its geodesic ray to that new end, leaving its \(E_n\)-coordinate fixed. The simultaneous placed width is convex in the common flow time and uniformly bounded above by fixed-size star transport: after all participants pass \(p_*\) their pairwise distances are constant (signed radial offsets on the same genuine Euclidean ray), and the preceding time interval is bounded. Therefore the width is nonincreasing. For late time, the actual pure slab is Euclidean. Subtract the common late axial coordinate of \(Q_i\), for which the traveled prefix length was L. Every \(z_v\) is now at axial coordinate \(L-d(c_v,p_*)\ge L-m\), with perpendicular coordinate \(s_vv\). The final \(Q_i\) has exact width \(W(Q_i)\) as its full shadow in the common slice. With \(g\ge0\), select a net direction maximizing the tag support; the corresponding optimizer increases its possible support by at least \(g(L-m)-[L^2/(2T)]\|G\|\). Net symmetry ensures the maximizing dot product is nonnegative. With \(g<0\) keep the original support. Since \(\sqrt{2\pi}\,\mathbf E g_+=1\), the Gaussian width comparison gives
\[
 W(Q_i\cup Z_*)-W(Q_i)
 \ \ge\ L-m-\frac{\gamma_n L^2}{2T},
 \qquad \gamma_n=\sqrt{2\pi}\,\mathbf E\|G\|\le\sqrt{2\pi n}.
 \tag{4}
\]
For this lower bound it would suffice to know the Euclidean slab width lower; the same actual extension to a complete flat confirms equality. The flow need not bring labels to one common axial position. The persistent offset is exactly what carries the nonflat base information.

Combine (2)–(4) to obtain, for every finite n and \(T>0\),
\[
 0\le L-\sqrt{M_S(a_T)^2-T^2}
    \le \sum_{j\ne i} I_{j,n}+\frac{\gamma_n L^2}{2T}.
 \tag{5}
\]
First let \(T\to\infty\) with n fixed, then let \(n\to\infty\). This proves (1). The n-dependent models are used only to bound the **same native rate**; there is no asserted compatibility of different optimizing extensions. For an explicit tail, let \(c_0=(\log 2)/2-1/4>0\). A Gaussian Chernoff bound gives \(\Pr(\|G\|<\sqrt{n/2})\le e^{-c_0 n}\), and on the complement the scalar Gaussian expectation in (3) is bounded by integrating \(g_+\) above \(g=(r-t_j)\sqrt n/(2\sqrt 2\,\ell_j)\). Consequently
\[
 I_{j,n}\le\ell_j\big[e^{-c_0n}+e^{-(r-t_j)^2n/(16\ell_j^2)}\big]\qquad(\ell_j>0).
\]
Taking \(n\) of order \(\log T\), with a constant depending on the fixed exposed gaps and the \(\ell_j\), yields a squared deficit \(L^2-(M_S(a_T)^2-T^2)=O(\sqrt{\log T}/T)\). The zero-\(L\) case is exact directly.

## 3. Native exposed-fibre pinning, and the precise external conclusion

If a free point \((c,u_i)\) is present in any actual **aligned** price-preserving \(C\times H\), its pure distance to the old \(a_T\) gives \(M_S(a_T)^2\le T^2+d_C(c,b)^2\). Formula (1) forces \(d_C(c,b)\ge d_B(b_i,b)\) for every \(b\in B\). If \(c\in B\), take \(b=c\), giving \(c=b_i\). For an external \(c\notin B\) there is no such substitution; this is a distance comparison against the old B and may not identify its external geometry.

More generally an aligned finite \(E_n\)-optimizer at scalar gap \(\Delta=r-\langle \zeta,e\rangle\) has pure squared distance from the remote reference equal to \(T^2+2T\Delta+\Delta^2\) plus the squared distance in the remaining product directions from the old transverse base. Equation (5) gives a quantitative near-vertex bound on any such free profile by choosing \(T\) large while \(T\Delta\) stays small. At \(\Delta=0\) it is exact as above. This is not a finite equality for arbitrary mixed probes: the nonnegative term \(2T\Delta\) permits a point with smaller base distance and inward tag offset at a finite T. Even as scalar information, a convex 1-Lipschitz function can have the same second-order asymptotic and lie strictly below \(\sqrt{T^2+L^2}\) at finite T, e.g. \(\sqrt{(T+c)^2+L^2}-c\) for \(c>0,L>0\).

Thus the exposed-tag relaxation to \(B\times\operatorname{conv}\pi_H S\) can strictly enlarge the available **native free sites**, but an entire coupled epigraph selector requires additional finite probes and joint optical control. No arbitrary free projection, nonflat product closure, or H³ realization follows here.


## 4. A finite exact mixed-normal cone by exponential width comparison

The preceding coarse expectation bound is not the strongest consequence. In the notation of §§1–2 set
\[
 a=\min_{j\ne i,\ \ell_j>0}\frac{r-t_j}{\ell_j}>0,
\]
with \(a=+\infty\) if the index set is empty. The transverse target \(p_*\) may now be **any** actual old point in \(B\times e^\perp\): choose \(E_n\) additionally perpendicular to its \(e^\perp\)-factor coordinate in H, and put \(L=d(p_*,p_i)\) accordingly. In addition to (1), for each finite \(T>0\) one has
\[
 M_S((p_*,r+T))^2
  \ \ge\ \inf_{\Delta\ge0}\big[(T+\Delta)^2+(L-\Delta/a)_+^2\big],
 \tag{6}
\]
where the factor coordinate \(r+T\) is on e and the target uses the translated coordinates of §1. In particular,
\[
 L\le aT\quad\Longrightarrow\quad M_S((p_*,r+T))=\sqrt{T^2+L^2}.
 \tag{7}
\]
Here equality is the actual pure upper through the uniquely exposed physical contact. This is a real mixed-direction equality, including transverse B displacement, not an asymptotic claim. For \(L>aT\) the lower bound in (6) is \((T+aL)^2/(1+a^2)\). When \(a=+\infty\) one can apply the proof with any finite a and then increase it.

**Proof.** Use the same width squeeze, but choose the finite sphere net so its support is at least \(c\|G\|\), where c may be arbitrarily close to 1 from below. Conditional Gaussian expectation in (3) gives the exact exponential upper
\[
 I_{j,n}
 \le \sqrt{2\pi}\ell_j\mathbf E\!\left[g\,{\bf1}_{g\ge c(r-t_j)\|G\|/\ell_j}\right]
 =\ell_j\left(1+\frac{c^2(r-t_j)^2}{\ell_j^2}\right)^{-n/2}
 \qquad(\ell_j>0).
 \tag{8}
\]
Here \(\mathbf E[g\,{\bf1}_{g\ge s}]=e^{-s^2/2}/\sqrt{2\pi}\) for \(s\ge0\). As before the zero-\(\ell_j\) increments vanish.

Suppose (6) fails, with fixed \(T,L,M\). For every feasible optimizer radial loss \(0\le\Delta\le\min(r,M-T)\), the base distance is \(\sqrt{M^2-(T+\Delta)^2}\), by exact aligned product geometry. Failure of (6) gives
\[
 L-\sqrt{M^2-(T+\Delta)^2}>\Delta/a .
\]
Indeed \(L-\Delta/a\) must be positive, since otherwise the strictly larger objective from (6) would be just \((T+\Delta)^2\le M^2\). This strict margin is uniform on the compact allowed \(\Delta\)-interval. Therefore choose \(\beta<a\) sufficiently close to a and \(d_0>0\) such that the axial gain \(L-\sqrt{M^2-(T+\Delta)^2}\) is at least \(\Delta/\beta+d_0\) for **every** allowed loss. Fix the net coverage constant \(c<1\) close enough to 1 that \(ca>\beta\), then choose such a finite net in each n.

Use the same synchronized fresh-ray flow. For \(g\ge\beta\|G\|\), choose a \(v\) maximizing the old tag support, with its actual optimizer loss \(\Delta_v\). Its support increment over \(Q_i\) is at least
\[
 g(\Delta_v/\beta+d_0)-\Delta_v h_n(G)\ \ge\ d_0g .
\]
For other Gaussians keep the original support. Thus the lower bound for the width increment in (2) is at least
\[
 d_0(1+\beta^2)^{-n/2}.
\]
This contradicts (8) as \(n\to\infty\), since every nonzero term on the old upper decays with strictly larger exponential base. The fixed T is not taken to infinity and the optimizing extensions for different n need not be coherent. Minimizing the elementary one-variable objective in (6) yields (7) and its remaining formula.

**Native free cone.** Assume additionally B is geodesically extendible (in particular a smooth complete Hadamard base), so \(B\times e^\perp\) is geodesically extendible. If an actual old site is free with transverse coordinate p and scalar \(r-\Delta\), factor confinement gives \(\Delta\ge0\), and necessarily
\[
 d(p,p_i)\le\Delta/a.
 \tag{9}
\]
Indeed extend the actual transverse geodesic from \(p_i\) through \(p\) to an old point \(p_*\) at distance \(L\) arbitrarily large. Use its native candidate free point to bound the squared rate above by \((T+\Delta)^2+(L-d(p,p_i))^2\). Choose \(T=L/a-(1+a^2)\Delta/a^2>0\), possible for large L. This T lies in the nontrivial branch of (6) for \(\Delta>0\); elementary substitution gives \((L-d(p,p_i))^2\ge(L-\Delta/a)^2\), which proves (9). For \(\Delta=0\) use (7) or §3. For \(a=+\infty\) take finite a arbitrarily large. The same construction with any external aligned free point gives \(d(p_*,p_{\mathrm{ext}})\ge L-\Delta/a\) for all old transverse test points \(p_*\) with sufficiently large L, but cannot in general choose an old extension ray going through that external point.

Equation (7) gives actual short normal tests inside an explicit cone of directions near an exposing factor direction. It does not supply every optical normal of a smooth coupled graph: the cone aperture involves the minimum exposed-gap-to-transverse-distance ratio over the entire finite controller. For a dense smooth tag graph with a supporting tangent plane, these strict gaps can be quadratic in the contact separations while transverse distances are linear, so a uniform aperture need not survive finer contact sampling. Nor does this test alone create the shared tangential line needed for the reflection of oblique legs. These are genuine remaining joint-geometry conditions.
