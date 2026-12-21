# A CAT(0) hinge obstruction at the frozen third terminal germ

This is not an obstruction to arbitrary spectral realizations. A particular **old** physical angle profile must be retained. The fourth or later extension is otherwise arbitrary and need not be planar, optical, or have any controller.

## A general conditional inequality

Let \(H_s(t)=\operatorname{arccosh}(\cosh s\cosh t)\). In a CAT(0) host retain \(O=Y_0\), \(F_a\) with distance \(a>0\), and old marked \(Y_t\) with \(d(F_a,Y_t)=H_a(t)\) for \(t\ge0\) sufficiently near zero. Put
\[
 \theta(t)=\angle_{F_a}(O,Y_t),\qquad
 \cos\theta(t)=1-\tfrac12\omega_a^2t^2+o(t^2)\quad(t\downarrow0).
\]
For example, the expansion holds if the two old geodesic germs at \(F_a\) are actual straight segments in one old Euclidean chart, and the terminal unit direction from \(Y_t\) to \(F_a\) has right angular derivative \(\omega_a\) at \(0\). These are requirements on the actual host, not just its terminal distances.

If a new \(X_d\), \(d>a\), satisfies \(d(O,X_d)=d\), \(d(F_a,X_d)=d-a\), then \([O,X_d]\) passes through \(F_a\) by triangle equality, and the two axial germs there make angle \(\pi\). The triangle inequality for Alexandrov angles gives
\(\angle_{F_a}(X_d,Y_t)\ge\pi-\theta(t)\). The CAT(0) comparison angle is at least this actual angle, so the Euclidean cosine law for the comparison triangle gives
\[
 d(X_d,Y_t)^2\ge (d-a)^2+H_a(t)^2+2(d-a)H_a(t)\cos\theta(t).
 \tag{1}
\]
Equivalently, \(f(s)=d(Y_t,X_s)^2-s^2\) is convex on the actual axial segment with its arclength parameter \(s\) (CAT(0) CN inequality). First variation via the old left-hand germ gives \(f'_-(a)=2H_a(t)\cos\theta(t)-2a\). The supporting secant bound from \(a\) to \(d\) gives the same (1).

Since \(H_s(t)=s+\frac12\coth s\,t^2+O_s(t^4)\), the desired \(H_d(t)^2\) minus the right side of (1) equals
\[
 \bigl[a(d-a)\omega_a^2-d(\coth a-\coth d)\bigr]t^2+o_d(t^2).
 \tag{2}
\]
Thus a necessary condition to match arbitrarily small positive \(t\) at that \(d\) is
\[
 \omega_a^2\ \ge\ \frac{d(\coth a-\coth d)}{a(d-a)} .
 \tag{3}
\]
No equality or sufficiency is claimed. This is also a central-retuning gate for any redesigned actual old host with a differentiable terminal direction. To continue \(d\downarrow a\) requires \(|\omega_a|\ge\operatorname{csch}a\) in the limit. The right side decreases in \(d\) to \((\coth a-1)/a\): setting \(j(s)=s(\coth s-1)\), the numerator ratio before division by \(a\) is \(\coth a-1+(j(a)-j(d))/(d-a)\), and \(j''(s)=2\operatorname{csch}^2s(s\coth s-1)>0\). Also \(j\) is strictly decreasing directly from \(j(s)=2s/(e^{2s}-1)\). In particular the limit is a strict lower bound for every finite \(d>a\).

## Apply to the fully selected R145 banks \(1,2,3\)

Here \(a=3\). The actual old \(Y_t\to F_3\) geodesic ends in a positive pure segment \([p_3(t),F_3]\) of the third bank. Both that segment and the corresponding old \(O\)-arm are actual, not unfolded virtual paths. Their common real terminal direction at zero is \(e_3=(F_3-p_3(0))/D_3\), \(D_3=|F_3-p_3(0)|>0\). In that true chart choose the counterclockwise quarter turn \(J\); then
\[
 \omega_3=-p_3'(0)\cdot Je_3/D_3.
 \tag{4}
\]
Changing to the directions out of \(F_3\) negates both unit vectors and does not change the cosine. [The established R145h compact certificate](R145h-three-X-radii-complete-signed-Y-line.md) supplies this same analytic first branch near zero, with no direction guess from a pair-distance table.

Replay: run `node scripts/r147a-frozen-third-germ-cat0-hinge-q54.mjs` from the repository root. It uses Q54 outward interval arithmetic and the actual zero-jet incidence through the first two controllers before solving the third ellipse. At base scale 1, compute (4) directly from `seen[3].p`, `seen[3].xp` and `seen[3].slope`, rather than inferring it from a nearby fourth direction. The old angular recurrence agrees: differentiation of \(p_3+D_3e_3=F_3\) gives precisely (4), and the replay also checks the direct interval and `affineFresh(coth(3)).om` overlap. The interval comparisons enforce
\[
 -.026781<\omega_3<-.026779,\qquad 3\omega_3^2<.002152,\qquad \coth3-1>.004969 .
\]
Therefore the coefficient in (2), divided by \(d-3\), is strictly below \(-.002817\) for **every** \(d>3\). In particular for each fixed \(d>3\), all sufficiently small \(t>0\) individually violate (1) with the desired terminal distance. This is a stronger fixed-host conclusion than the older failure of the particular reflected fourth-bank controller.

## Uniformity in the outer radius

For \(s\ge a\) set \(u=e^{-2s}\), and write
\[
 L(u,t)=H_s(t)-s
 =\log\!\left(\frac{(1+u)\cosh t+\sqrt{(1+u)^2\cosh^2t-4u}}2\right).
\]
For \(u\in[0,e^{-2a}]\) this is jointly real analytic on a neighborhood of the compact segment \(t=0\); the radical and logarithm arguments are bounded away from zero there. With \(E(u,t)=L(u,t)-(1+u)t^2/[2(1-u)]\), symmetry in \(t\) and Taylor's theorem give \(E,E_u=O(t^4)\) and \(L,L_u=O(t^2)\) uniformly. Set \(R_s(t)=H_s(t)^2-s^2-s\coth s\,t^2=2sE+L^2\). Then
\[
 \partial_sR_s=2E-4su E_u-4uLL_u=O(t^4)
\]
uniformly for \(s\ge a\), because \(su\) is bounded. Thus \(|R_d-R_a|/(d-a)=O(t^4)\) by the mean-value inequality, uniformly for all \(d>a\). After division by \(d-a\), the remainder in (2) is
\[
 (R_d-R_a)/(d-a)-2\big(H_a(t)\cos\theta(t)-a-(\coth a-a\omega_a^2)t^2/2\big)
 =o(t^2)
\]
uniformly in \(d\). The same fixed strict coefficient gap then gives one nonzero \(t\)-interval for all \(d>3\); no numerical cutoff is asserted.

## What must be kept fixed

It suffices to keep the actual old terminal germs (for each new tested \(Y_t\)). A spectral extension that preserves the full physical old price on \(\{O,F_3,Y_R\}\) for any \(R>0\) in the complete original R145 host keeps its canonical priced convex hull by Zhou v3 Theorem 3.15(2). That hull contains the unique segment \([O,Y_R]\) with all its old \(Y_t\), and the old geodesics from those points to \(F_3\). The obstruction therefore also applies when no auxiliary gate labels are separately declared but this full character is preserved. The extending price must have compatible physical normalization/field for such a full-price comparison. At the metric level (1) itself is independent of fields and spectra.

Keeping only the terminal wire values does not invoke that hull determination. Nor does a tail-only claim require any \(X_d\to Y_t\) wires in this central interval, so the R146 positive tail theorems remain intact. Retuning upstream actual central geometry, changing the frozen full old price, or prescribing only the original numerical table remains open. This does not disprove an unrestricted compatible spectral point for any larger cross.
