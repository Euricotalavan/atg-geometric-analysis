# The R185 unit 30° crossed-book test: exact target, strict relative gap

Consider the actual R185 geometry: the entire old priced book \(X_0=P\cup_{L_B}H_B\), with \(P=\mathbb H^2\); the intended fresh half-plane \(H_A'\) is attached along the **whole** geodesic \(L_A\subset P\) perpendicular to \(L_B\) at O, in one price preserving all of \(X_0\). Let \(p\) lie in the old extra half-plane \(H_B\), \(q\) in the fresh half-plane, with \(d(p,O)=d(q,O)=1\). Let \(\alpha,\beta\in[0,\pi/2)\) be the absolute deviations of their true inward rays from the normals of their **own** seams, respectively \(L_B,L_A\). Either tangential sign is permitted independently. The intended crossed geometry and ordinary R185 relative selection must not be confused with a globally selected unrelated hyperbolic price or with a filled product of two trees.

## 1. Exact intrinsic calculation and independent angle conventions

Orient \(x\) on \(L_A\) toward the tangential component of q. In the old true book, unfolding the old extra half-plane against the appropriate central side gives
\[
 \cosh d_{X_0}(p,x)=\cosh1\cosh x+
                    \sinh1\cos\alpha\,|\sinh x|.
\]
In the actual fresh hyperbolic half-plane,
\[
 \cosh d(q,x)=\cosh1\cosh x-
              \sinh1\sin\beta\,\sinh x .
\]
Consequently the intrinsic sum \(D(x)=d_{X_0}(p,x)+d(q,x)\) is convex and coercive, with derivatives at zero from right and left
\[
 D'_+(0)=\cos\alpha-\sin\beta,\qquad
 D'_-(0)=-\cos\alpha-\sin\beta.
\]
Thus the crossed target is 2 via the apex precisely when \(\sin\beta\le\cos\alpha\), and the strict inequality is the genuinely pinned open shadow. These signs are unaffected by the old tangential sign or by reversing the new tangential sign and reorienting x. The fresh distance is strictly convex because its point lies off the shared line; therefore the sum has a unique minimizer, including the case α=0 where the old term is affine on each open halfline.

* **Each ray 30° from its own normal:** \(\alpha=\beta=30^\circ\), hence \(\sin\beta=1/2<\sqrt3/2=\cos\alpha\). The target really is 2 and the minimizing crossing is strictly pinned at O. The fresh ray's actual normal foot on \(L_A\) is \(\xi=\operatorname{artanh}((\tanh1)/2)>0\). The ordinary common-foot capacity sum is therefore only
  \(1+\operatorname{arsinh}((\sqrt3/2)\sinh1)\), about \(1.89387<2\).
* **Both angles instead measured against the normal to \(L_A\)** (the \(L_B\)-tangent direction): the old own-normal deviation is \(\alpha=60^\circ\) and the fresh is \(\beta=30^\circ\). This is the equality boundary \(\sin\beta=\cos\alpha\), not the strict shadow. It **is** covered by the same preserving relative line selection: with \(\beta'>\beta\) the unique minimizer lies at \(x>0\), and the old geodesic to that point has a positive actual terminal arm in P. The already selected central-to-fresh exact geodesic agrees along this positive arm, giving the exact nonapex detour by the old relay. As \(\beta'\downarrow\beta\), the fresh labels converge in their fixed pure chart and the wire prices are metrically continuous. Thus 2 holds at the equality boundary in that same full old-price-preserving selection. No independent price re-selection per q is needed.
* If both 30° are instead angles **to their own seams**, then \(\alpha=\beta=60^\circ\). The target is \(<2\) and its positive-terminal-arm optimum is selected by the known result. This is not a second 2-distance benchmark.

## 2. What the existing strict-shadow selector proves, and what its angles cannot force

The [R185 common-foot augmentation](R185-common-foot-augmented-curved-book-perpendicular-ray.md) supplies the entire actual fresh normal ray and all central-to-fresh distances, while retaining every old full price. The known positive-last-arm relay gives the off-pinned rows and §1 gives the threshold by continuity. For the strict \(30^\circ/30^\circ\) case it does not settle the requested 2. In this one R185 selected price, the exact old \(p\to O\to\) fresh normal ray means that the angle at O between p and the fresh normal is \(\pi\). The true fresh angle from that normal to q is \(30^\circ\); the angular triangle inequality gives angle \((p,O,q)\ge150^\circ\), hence the CAT(0) hinge bound
\[
 d(p,q)\ge 2\cos15^\circ=\sqrt{2+\sqrt3}.
\]
This improves the separate capacity sum but is still strictly below 2.

There is a direct exact geometric variant of the [R185 pinning-frontier countermodel](R185-perpendicular-line-selector-pinning-frontier.md) at precisely these two oriented \(30^\circ\) rays. In the crossed link, the old and fresh semicircles join alternating central endpoints. The two marked directions have original link distance \(60^\circ+90^\circ+60^\circ=210^\circ\); their cone angle is \(\pi\). Add an edge of length \(150^\circ\) between these directions. Every new graph circle contains that edge plus an old route of length at least \(210^\circ\), so its length is at least \(360^\circ\); the hyperbolic cone remains CAT\((-1)\). Any newly shortened distance below angle \(\pi\) via the added edge has sum of the two residual end-travel lengths \(<30^\circ\). The directions affected are strictly inside the two extra semicircles, away from the fresh normal (distance exactly \(30^\circ\) from the fresh marked direction), and strictly in the original pinned region by triangle inequality \(210^\circ-30^\circ=180^\circ\). Thus the old book, all central-to-fresh rows, all normal-ray rows and all nonpinned rows stay exactly intact, but the two tested directions now have angle \(150^\circ\) and their unit distances become
\[
 \operatorname{arcosh}\!\left(\cosh^2 1+\tfrac{\sqrt3}{2}\sinh^2 1\right)<2.
\]
This is a metric constraint countermodel, **not** a claimed compatible price or a full-selector union-width countermodel. It explains why additional ordinary CAT(0) angle comparisons from the existing selected data alone cannot settle the strict question.

## 3. A rigorously preserving but truncated variant

If the desired seam is allowed to be only the half-line \(x\le0\), the answer is different. Both old remote p and every fresh mark along this chosen oblique ray have the same nearest foot O on each actual finite segment of that half-line ending at O. The actual old-port common-controller selection therefore gives their exact sums through O, retains the entire original old price and the whole registered fresh pure half-plane, and can keep the full **negative half-seam** by cofinal widening. This does not satisfy the full intended \(L_A\) sharing or all required central-to-fresh intrinsic rows. One cannot first use that truncated selection and assume the omitted positive sites may be freely identified: exact union normalization would require the omitted corresponding native points to be free over the finite segment, and a point strictly beyond a two-endpoint segment is not free over it. A singleton point glue at O is an even weaker variant.

The later full crossed **Euclidean** tripod product is not this curved relative result and in any case can include a filled quadrant absent from this crossed-page geometry. The newer globally selected equidistant hyperbolic leaf pair concerns a different metric and does not retain a preassigned full \(X_0\) price. In the strict own-normal \(30^\circ/30^\circ\) case an actual full-line, full-old-price realization of the 2 wire still needs a new coupled spectral constraint or construction.
