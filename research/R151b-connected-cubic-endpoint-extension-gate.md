# Cubic endpoint extension and a compactness gate for a genuine boundary

**Scope.** This uses the exact, published [R150 closed cubic prefix](R150-cubic-closed-central-interval.md) \(0\le t\le 3/80\) and the earlier physically validated feeder curves \(P_0,P_1,P_2,P_3\) on their respective domains. It does not supply a new explicit rational endpoint, import detached standard-shell prices, or extend any prescribed full spectral character. The fixed scalar closed cover and derivative-tube proof are unchanged.

## 1. Local extension at a strict endpoint

Fix the earlier real planar graphs \(P_i(s)\), each analytic in its own interior parameter interval, with \(P_{i,x}'>0\) and properly oriented strictly convex or concave graph. In a target-\(j\) route, let the incoming arm at the \(i\)-th old interface start at \(q(t)\) with real unit direction \(e(t)\). A physical hit is characterized by
\[
 R_i(t,s)=(P_i(s)-q(t))\cdot Je(t)=0,\qquad
 \ell_i=(P_i(s)-q(t))\cdot e(t)>0 .
\]
The first entrance is typed by the signed inward slope test. If \(S_i=dP_{i,y}/dP_{i,x}\), then
\[
 \partial_s R_i=P_{i,x}'(s)\,(S_i e_x-e_y).
\]
It is therefore nonzero at a strict inward hit on an advancing old graph.

Suppose at a right endpoint \(t_0>0\) of a validated connected central interval each actual old phase is in the **interior** of its validated domain, all these signed inward quantities and forward lengths are strict, and the terminal unsquared ellipse and graph quantities have their usual strict signs. Starting with the analytic initial direction at \(t_0\), scalar IFT at the first hit gives an analytic phase on a two-sided neighborhood of \(t_0\). Its positive forward arm and signed inward test persist. Reflection then gives the analytic incoming direction for the next old hit. Iterate finitely through the earlier interfaces. Each old graph's full supporting tangent at the hit excludes any earlier point of the incoming ray; hence these are the same actual first branches on the overlap, not formal alternative algebraic roots. The positive terminal denominator \(L\), hit \(\rho\), and remainder \(D-\rho\) give the real analytic unsquared final ellipse. Strict height, inward sign, rightward normal, \(p_x'>0\), and the correct strict tangent-angle derivative persist after shrinking.

Consequently the final contact graph itself extends a little past the old endpoint. On the **whole** enlarged interval it is still one graph over its strictly advancing abscissa, with the old and new pieces joined with the same tangent and the same strict curvature orientation. Thus every tangent supports the full enlarged graph, including between old and new parts. This is stronger than merely reproducing the desired metric on a new disjoint interval. Earlier old graphs and their phase domains need not be enlarged.

For the R150 tape at \(t_0=3/80\), the final exact closed leaf includes its right endpoint, with strict signed incidence, positive real arms, and all terminal signs. Old phase upper bounds are strict in the tube source itself. Lower bounds are also strict there: the phases start at zero, are continuously the same first branches across adjacent cells, and stay strictly increasing on every accepted tube. Thus the preceding lemma gives **some \(\delta>0\)** for this literal cubic with a validated connected interval \(0\le t\le 3/80+\delta\); no numerical lower bound for \(\delta\) has been computed here.

Every newly enlarged compact controller arc still lies strictly on its correct signed side and has a strictly rightward inward normal. Consequently its tangents accommodate all sufficiently late original tails and conversely by the same uniform tangent-to-axis argument as [R150](R150-cubic-closed-central-interval.md). Increase the common \(T\) if needed so all far feeder parameters lie in their valid old tails. For each finite sample choose the same relative multi-slot selections through **all** these actual contacts before the two sign copies. The priced axial paths remain unchanged. Fixed-field physical compactness then gives one compatible price for the enlarged central interval and the eventual bilateral tails. This is a new joint selection, not a merge of existing priced charts.

## 2. A necessary condition for a finite maximal strict branch

The same argument distinguishes computational failure from a real boundary. Suppose \(t_n\uparrow U<\infty\) on a frozen real continued branch, and some such sequence has all its earlier phases in compact subsets of the respective open domains and all the required finite geometric sign margins bounded uniformly away from zero. The latter list is: the forward and inward old-hit quantities, the terminal \(L,\rho,D-\rho\), signed height and vertical inward normal, rightward inward normal, positive contact abscissa derivative, and signed terminal curvature.

Take a subsequence on which the finitely many old phases converge. Evaluation of the actual old graphs, real reflected directions and projected lengths is continuous there, so the limit gives the actual zero-hit equations and the same strict geometric conditions at \(U\). The endpoint extension proof then yields an analytic real route past \(U\); it agrees with the old branch near the limit by uniqueness of the inward first hits, and its graph supports are again compatible on the entire connected interval. Therefore if a finite upper endpoint is truly maximal for this **strict frozen branch**, there is no sequence approaching that endpoint with all phase and sign margins bounded below. An unprocessed interval or a failed numerical predictor alone establishes neither event. Even a margin becoming zero is only a candidate obstruction to this strict architecture, not a proof of spectral impossibility.


## 3. Positivity on the actual reflected branch

Use an inward normal \(N_i\) at an earlier controller hit. The ray residual and the positive projected arm imply \(P_i-q=\ell_i e\) exactly, since \(e,Je\) form an orthonormal basis. The reflected unit vector is
\[
 e_{\mathrm{out}}=e-2\frac{N_i\cdot e}{|N_i|^2}N_i.
\]
It satisfies \(N_i\cdot e_{\mathrm{out}}=-N_i\cdot e<0\), and the ordinary two-arm norm sum has gradient
\(e-e_{\mathrm{out}}=2(N_i\cdot e)N_i/|N_i|^2\), a positive multiple of the inward normal, at the real hit. Earlier incident points are outside that normal's supporting half-plane.

At the terminal hit put \(v=q-F_j\), \(L=D+v\cdot e\), and
\[
 \rho=\frac{D^2-|v|^2}{2L},\qquad
 N=v+De,\qquad p=q+\rho e .
\]
Together \(L>0,\ \rho>0,\ D-\rho>0\) ensure that the squared identity \(|v+\rho e|^2=(D-\rho)^2\) is the wanted unsquared identity, with both arms strictly forward. The terminal two-arm gradient is \(N/(D-\rho)\); \(N\cdot e=L>0\), so this is a nonzero inward supporting normal. The terminal graph curvature and \(p_x'\) tests are consequently on the **physically reflected** arm, not another root of a squared equation. The exact tube signs at the old cutoff establish these conditions and their continuity supplies them on the short prolongation.

## 4. Which support ledgers are inherited

A prolonged contact graph is analytic and has the same strict curvature sign across the join to its old connected graph. The resulting graph over \(x\) has all its old-to-new and new-to-old internal supports by monotonicity of the tangent slope, so **there is no new nonlocal check within that same connected graph**. Earlier-bank contact positions needed by the new route are actual portions of already validated old graphs: the old phase bounds keep them there. Previously verified inequalities between unchanged physical contact pairs remain unchanged.

An outside compact contact family is different. To inherit it at the enlarged cutoff, one needs both direction inequalities against the new points. Strict support at the old endpoint against every point of a disjoint compact family, in both directions, is a sufficient witness when positions and normals vary continuously: the two positive minima on that compact family persist on a small endpoint extension. A zero margin, a merely approximate hit, or a family only certified against a **different** registered controller does not transfer. Thus the R149/R150 separately tuned detached windows and their old price ledgers cannot be imported by this lemma.

The retained eventual tails are not compact; their support is instead inherited after possibly increasing their common cutoff. The prolonged compact arc has uniformly bounded position and normal, uniform signed altitude away from zero, and a uniform positive lower bound on \(N_x\). Its tangent dot products against all sufficiently late actual contacts are positive since their \(x\) tends to \(+\infty\) and their height to zero. In the other direction, the late tangent slope is \(O(e^{-x})\), so its extrapolated height on the bounded compact arc tends uniformly to zero. The strict signed altitude of the compact contacts gives all these reverse supports. Increasing the cutoff also preserves the earlier physical relay-domain requirements of the far paths.

These are geometric support witnesses, not an amalgamation theorem for previously fixed full prices. One must make a fresh joint selection (over the same fixed field and length unit), using all required central and late contacts in each finite controller. At each later relative step, the full price on the physically declared earlier labels from **that same selection** is retained.

Equivalently, at a genuine finite maximal right endpoint the minimum of the finitely many actual gate margins and distances of old phases to their domain boundaries tends to zero: otherwise a sequence with that minimum bounded below supplies the compact-limit extension. This does not identify a unique failing gate and does not imply any failure on a processed subinterval.
