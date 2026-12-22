# A fresh factor-fibre line gives a radial lower bound for every finite width

Fix any finite ground field admitted by the independently verified actual-old-port selector. Let \(B\) be any complete CAT(0) geodesic space and \(E\) any real Hilbert space. Assume the whole metric product \(B\times_2 E\) already has one genuine compatible price over this field. No price isotropy, properness, finite dimension of B, or geodesic completeness of B beyond its given segments is required. For any finite marked list \(A=\{(b_i,u_i)\}\), with physical binary-diagonal width \(W(A)\), and each \(q\in B\), one has
\[
 W(A)\ \ge\
 \operatorname{mw}_{\mathbb R\times E}\{(d_B(q,b_i),u_i):i\}
 \ \ge\ \operatorname{mw}_{E}\{u_i:i\}.                     \tag{1}
\]
Mean width is the Euclidean width normalized to be the ordinary length of a two-mark wire; each displayed finite list lies in a finite-dimensional affine subspace. If \(B\) is a singleton, (1) is the established complete Euclidean-fibre law. This theorem is a preserving lower bound on the **given** price, not a common optimality theorem for arbitrary controllers.

## 1. Append a genuine fresh complete line to any base point

For a finite A restrict the displayed Hilbert factor to the finite span of its \(u_i\), if desired; the restriction retains every relevant old physical price. For nonsingleton B choose any genuine old segment \([q,q']\) of length \(l>0\). The product \([q,q']\times E\) is an actual convex old subproduct, not an unregistered Euclidean model.

Use the [relative product-fibre gluing theorem](R185-relative-product-fibre-star-and-all-mixed-metric-rows.md) to add a new copy of this segment product at \(\{q\}\times E\), with its whole declared pure price inherited from this actual source. The theorem retains the entire old product's full price, on all tensors and at its physical scale. Apply the same theorem at this first segment's fresh end: the genuine last segment, read backwards, is the current actual old convex subproduct for the next length-\(l\) copy. Repeat indefinitely, and do the same for a second arm attached to q. Each step is anchored to a full Euclidean factor fibre and retains the price on the entire currently registered product; it does not require an arbitrary independently priced segment. The increasing union therefore carries a single compatible full price across every finite configuration. Its metric is
\[
 (B\vee_q \mathbb R_{\mathrm{fresh}})\times_2 E
\]
with both fresh half-lines identified only at the basepoint q. Every pair of labels occurs in one finite-stage old or selected true product, so the displayed metric really is the consistent induced one. This product is complete CAT(0), by CAT(0) point gluing and the Hilbert product metric; each Cauchy sequence that approaches the seam has a limit there, and otherwise eventually lies in one complete branch. The statement does not use an angular/curved controller: the only seam is one factor fibre at each elementary step. The relative theorem used here imports solely the earlier exact capacity for flat-fibre controllers (proved using a genuine Euclidean slab), not the nonflat capacity consequence of the shadow inequality.

## 2. A common geodesic flow drops all transverse data except radial offsets

In this genuine one-price extension move every \(a_i=(b_i,u_i)\) for time t along the unit-speed base ray from \(b_i\) through q to the positive fresh end, keeping its E coordinate \(u_i\) fixed. The concatenated transverse path is a true ray by the actual point-glued base metric. At time \(t\ge\max_i d_B(q,b_i)\), all moved marks lie in the complete fresh flat \(\mathbb R_{\mathrm{fresh}}\times E\) at coordinates \((t-d_B(q,b_i),u_i)\). The possibly different longitudinal offsets remain; the argument never assumes exact synchronization of transverse coalescence.

The width of this common placement is convex for \(t\ge0\) by EGT joint geodesic price convexity, and bounded above. Indeed after the stated time its finite interpoint distances are constant (they are the Euclidean distances of the displayed coordinates); star transport bounds its width by the sum of distances to any one fixed member of the moving list. On the remaining compact parameter interval the width is continuous by slot transport. A convex function bounded above on a positive halfline is nonincreasing. The width in the terminal flat is ordinary Euclidean mean width, by EGT's whole-flat law on the finite-dimensional affine span; translation and reflection of its longitudinal coordinate turn it into the first \(\operatorname{mw}\) in (1). Orthogonal Gaussian averaging gives the second inequality, or apply convexity of the support function in the longitudinal Gaussian coefficient with mean zero. This proves (1) in the original old price. Coalescing moving marks are handled by transport/grouping, not by excluding seam times.

## 3. An arbitrary-price radius bound for a free copy and its precise limitation

Suppose \(S\subset B\times\{0\}\) is a finite controller, \(w=W(S)\), \(D=\operatorname{diam}S\), and \(z=(c,u)\) is free over S in any preserving actual parallel product. Choose \(q\) to be one endpoint of a diametral pair in S. Apply the first inequality of (1) just to these two old marks and z. Their planar radial projection is \((0,0),(D,0),(r,u)\), where \(r=d(q,c)\); its Euclidean mean width is half the three-side perimeter (also valid in the collinear degeneration). Thus
\[
 w=W(S\cup z)\ \ge\
 \tfrac12\left(D+\sqrt{r^2+\|u\|^2}
                         +\sqrt{(D-r)^2+\|u\|^2}\right)
 \ \ge\ D/2+\sqrt{D^2/4+\|u\|^2},
\]
using convexity and symmetry in the two last summands. In particular
\[
 \|u\|\ \le \sqrt{w(w-D)}.                                  \tag{2}
\]
This is a nontrivial enhancement for arbitrary B; no complete old line through the controller is needed. In the special diameter-tight case \(w=D\) it forces every free lift to have zero E displacement, and optimum localization therefore gives exact normal capacity at any \(b\in\operatorname{conv}S\). For \(w>D\), (1)–(2) alone do not force one old arbitrarily oriented fixed-price normal optimizer to have zero E displacement. What forces exact saturation for a chosen wide isotropic price is the simultaneous collection of strictly deficient directions with a positive-dimensional ball in their shadow and diverging mean width. That extra invariance cannot be replaced by the bare metric isometry of an arbitrary preassigned full price.

**Sources.** The only spectral inputs beyond the two stated R185 theorems are [*Euclidean Geometry in the Asymptotic Spectrum of Tensors*, Proposition 3.3 and Corollary 3.4](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=15) for joint convexity and transport, and its [Theorem 5.3](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=26) for the complete-flat Euclidean width. This argument is not generic arbitrary product closure or arbitrary mixed-price amalgamation.
