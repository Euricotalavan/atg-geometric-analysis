# Audit of the two-scale older-owner band, with explicit fixed-list aspect ratio

**Audit verdict.** The analytic proof in atg-r174-two-scale-compact-band-of-order-b.md passes in its stated fixed-list scope. A uniform oldest physical window \([0,\delta]\), the two genuine collapsing first hits, and the later scaled-phase owner induction are valid. One small wording point is that the first inward sign remains positive at small \(\gamma\) because \(O(a)=\gamma O(r)\), not because the unscaled incoming vertical component stays bounded away from zero. Below is a strengthening using the same geometry: for any one fixed finite list satisfying the strict triangular curvature recurrence, the allowed leading scaled \(s\)-width can be prescribed as an arbitrary finite \(S>0\), at the cost of a smaller admissible \(a\). Taking \(S=A_N\) gives an exact certified Y radius at least the outer X radius for that each-list shrinking construction, not on any fixed nonshrinking physical scale.

## 1. Oldest physical owner audit

Use \(r=\sqrt{a^2+t^2},\gamma=a/r,\eta=t/r\), \(g(x)=1/5-x/4+x^2/20\). With \(x=rX\), exact first incidence has \(X=4\eta/5+r\eta^2/5+O(r^2)\). The angular-sector variables are compact. Its incoming vertical direction is \(\gamma(1+O(r^2))\); the first inward-normal adjustment is \(O(a)=\gamma O(r)\). Thus physical first entry is strict at every \(a>0\), uniformly after removal of the vanishing angular factor. The first reflection has \(E_x=-\eta-r\gamma^2/2+O(r^2)\), \(E_y=\gamma(-1+r\eta/2+O(r^2))\), and budget \(D/r=4/5+r\eta/5+O(r^2)\).

At \(\gamma=0\), use either angular chart \(\eta=\pm\sqrt{1-\gamma^2}\); the exact horizontal relation gives \(D/r=|X|\), \(v/r=(X,0)\), \(E=(-\eta,0)\). Thus both \(L/r\) and the normalized squared numerator vanish at \(\gamma=0\) and are even in \(\gamma\). Their exact analytic division by \(\gamma^2\) gives the same positive coefficient \(3/5\) at \(r=0\), so \(\rho/r\to1/2\), \(R/r\to3/10\) hold across the whole polar sector without a falsely uniform lower bound on \(L/r\) itself. Likewise \(N_x/r\) is even and vanishes at \(\gamma=0\), and its \(\gamma^2\)-divided value vanishes at \(r=0\). At order \(r\), the \(\eta^2\) terms cancel; the residual is \(r\gamma^2/10\). Thus \(N_x/a^2\to1/10\), \(N_y/a\to-3/5\), and \(P_y/a\to-3/10\) uniformly.

Polar differentiation of \(P_x=3t/10+O(r^2)\) is legitimate from analytic angular remainders: \(r_t=\eta,\ r\theta_t=\gamma\) with \(\theta=\arctan(t/a)\). It gives \(P_x'=3/10+O(r)>0\); the first-hit velocity similarly tends to \(4/5\). The exact incident angular term is \(\sinh a\, (H\coth H-1)/\sinh H\); divided by \(a r\) it tends to \(1/3\). After first reflection \(C/(a r)\to-1/3+16/125<0\), using \(f_a''=a/10\). Therefore signed support, strictly rightward normal, physical slopes \(O(a)\) and curvatures \(O(a)\) hold on an actual small physical interval \(0\le t\le\delta\), independent of positive sufficiently small \(a\). The analytic negative-phase extension here only writes local equations; its contacts are not claimed to be posted priced requests.

## 2. True first two hits and fixed bounded scaled phases

Take a fixed target list \(a_1=a,\ a_j=bA_j\) for \(j\ge2\), with \(b\sim(4a)^{1/3}\). Put \(t=bs\), \(\omega_j(s)=\sqrt{1+(s/A_j)^2}\) and let \(s\) stay in any fixed bounded interval. The \(j\)-source has initial direction tending to \((-s,A_j)/(A_j\omega_j)\), whose vertical component has a positive bound depending on that interval and the fixed list. The first hit and the true old \(a\)-owner hit have physical arms \(O(a)\), positions \(x=bs+O(a)\), and physical abscissa derivatives \(1+O(a/b)\); use vertical-arm elimination and the actual old graph's \(O(a)\) slope. Differentiation of that equation changes a direction by at most \(O(1/b)\) per physical phase times a height difference \(O(a)\). The arm derivatives are \(O(a/b)\). Reflection through the two \(O(a)\) slopes changes the ray direction from its even-horizontal-reflection version by \(O(a)\) in value and in derivative in scaled \(s\), since slope derivatives in \(s\) are \(O(ab)\). Both actual hits remain in their genuine positive owner domains: they agree with the exact axial contacts at \(s=0\), advance, and their required oldest phase lies inside the fixed physical \(\delta\) for small enough \(b\).

Consequently after the two real reflections the normalized data are
\[
 (Q/b,E,D/b)=((s,0),\,(-s,A_j)/(A_j\omega_j),\, A_j\omega_j)+O_{C^1}(b^2).
\]
The initial \(C/b^2\to A_j^2\omega_j/3\) remains the same after even parity because the early angular corrections are \(O(ab)\). No joint analyticity in \((\zeta,s)\) at the polar corner is needed. This audits the delicate early error and parity asserted in the two-scale proof.

## 3. The signed macro curvature has the same positive coefficient at every bounded phase

Define \(h_i=A_i-A_{i-1}\), \(M_i=(A_i+A_{i-1})/2\), \(A_1=M_1=0\) formal, \(V_i=h_i/(2A_i)\), and \(\sigma_i=(-1)^i\). In normalized coordinates the candidate owner graph has limiting terminal
\[
 P_i(bz)/b=(V_i z,\sigma_i h_i/2)+o(1).
\]
Its later actual visits are the unique small-parameter transverse roots with \(V_i z=(1-M_i/A_j)s\) at leading order; the corresponding physical abscissa speed is \(1-M_i/A_j>0\). The limiting arm to reach a station at level \(M_i\) has consumed normalized budget \(M_i\omega_j\). This follows by eliminating the arm vertically: the vertical distances telescope (\(h_i/2\) to the axial focus and \(h_{i+1}/2\) beyond it), and the true incoming vertical component tends to \(\sigma_i/\omega_j\). The remaining budget at that visit tends to \((A_j-M_i)\omega_j\). At the own terminal \(i\), the exact positive last unsquared arm has \(R_i/b\to (h_i/2)\omega_i(z)\); the real inward denominator has \(L_i/b\to h_i/\omega_i(z)>0\). These are all strictly separated from zero on any chosen finite scaled phase interval with fixed radii; no small-\(s\) assumption is needed for these leading gates.

Suppose the true signed curvature of an earlier terminal satisfies \(C_i/b^2\to\sigma_i c_i\omega_i(z)\). Because actual speed tends to \(V_i\), the true physical tangent-angle spatial derivative then satisfies
\[
 \frac{k_i}{b(1+\mathrm{slope}_i^2)}
 =\frac{C_i/b^2}{2(R_i/b) P'_{i,x}}
 \longrightarrow \sigma_i\,\frac{2A_i c_i}{h_i^2},
\]
independent of its true phase \(z\). Apply the exact \(C^+=-C^-+2D k_i x'/(1+\mathrm{slope}_i^2)\) at that earlier visit. Earlier-owner sign parity converts its contribution to signed terminal curvature into subtraction, and its factors above are the actual budget and velocity. Thus the new true oriented curvature obeys
\[
 \frac{\sigma_j C_j}{b^2\omega_j(s)}
 \longrightarrow
 \frac{A_j^2}{3}
 -\sum_{i=2}^{j-1}\frac{4 A_i(A_j-M_i)^2}{A_j h_i^2}c_i
 =c_j
\]
throughout the bounded scaled domain, not only at its axial phase. This proves by induction that all strict signed curvature gates persist on such domains for the prescribed positive recurrence. It also supplies physical \(k_j=O(b)\) by the exact terminal curvature formula, rather than inferring it by differentiating an \(O(b)\) slope.

The leading normal is \((0,\sigma_j h_j)b\), uniformly, so the slope is defined and the true station advances even before checking the small rightward component. The spatial curvature bound shows that slope divided by \(b\) has scaled-phase variation \(O(b)\), since
\[
 \frac{\mathrm{slope}_j(bs)-\mathrm{slope}_j(0)}{b}
 =\int_0^s k_j(bv) P'_{j,x}(bv)\,dv .
\]
Its leading value is therefore the axial value, giving \(N_x/b^2\to h_j^2/2>0\) across the whole chosen bounded domain. This argument is not circular: regular unsquared arms, vertical normal, and positive velocity define the raw new stationary graph first; the curvature identity then gives its convex one-sided support and the rightward sign follows. Earlier visited graphs already have those supports. The curvature bound and physical phase derivatives also show the reflected-slope response is uniformly regular in scaled \(s\). The finite induction uses only \(C^1\) normalized convergence of the true positions and ray directions and the separate exact curvature identity; it can use the first-order expansions in the original proof or derive next \(C^1\) convergence directly from \(O(b)\) graph slope with scaled derivative \(O(b^2)\).

## 4. Input horizons and the exact scope of the improvement

Fix \(S=S_N>0\). For each older macro owner choose a finite \(S_i\) greater by a strict margin than every demanded leading phase \(T_{ij}S_j\); the finite nested loads of R174 do this explicitly, for example \(S_i=2^{(N-i)/(N-1)} S L_N/L_i\) for \(2\le i\le N\). The tiny owner does not have a bounded scaled \(t/a\) horizon here: its actual allowed physical \(\delta>0\) covers the needed \(u\sim(10/3)b s\) on all these finitely bounded scaled intervals once \(b\) is sufficiently small. On each old/new pair the limiting incidence is affine in the old phase with strictly positive derivative \(V_i\), and its candidate root lies strictly inside the previously available domain by padding. The real roots therefore exist uniformly on the compact phase box; they continue from zero on the correct physical side by positive velocity. Their positive inward tangent proves first arrival. The limiting unsquared positive arms and normal estimates show that these terminal graphs and all demanded relay contacts are genuine. Standard support/adjacent-price selection and signed copies then proceed as in the original two-scale proof.

Thus one may choose \(S=\Lambda A_N\) for any prescribed finite \(\Lambda>0\), even with \(\Lambda\) depending on the fixed finite list. The verified physical Y radius is then \(\Lambda\,a_N\), giving an explicit ratio to the actual X cap. The necessary oldest-horizon preparation can for instance impose \(bS_2\) less than a fixed sufficiently small multiple of \(\delta\); this is not the only smallness condition. All other real sign and uniform error allowances may deteriorate strongly with \(N,S\). In the arithmetic ladder, the nested factor may grow exponentially in \(N\), so nothing here permits choosing \(b\asymp1/N\) to keep a fixed X cap. Even a common metric rescaling of these collapsing configurations changes curvature scale and cannot by itself realize a fixed-radius curvature-\(-1\) cross. This improves the relative width of *fixed-list* exact small crosses, not the outstanding cofinal fixed-window problem.
