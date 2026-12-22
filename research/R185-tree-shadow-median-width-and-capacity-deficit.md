# A tree-median width lower bound for a Hilbert shadow

This is an exact conditional complement to the shadow-width and fixed-ray questions. It does **not** assert that transverse parallel sets of arbitrary price-preserving extensions are trees, that tensor prices decrease under arbitrary metric projections, or that the tripod capacity saturates without the additional hypothesis.

## 1. A finite width inequality

Suppose an actual priced CAT(0) product \(C\times_2\mathbb R^{2k}\) is given, where \(C\) is a real tree, and \(F\) is a convex subset such that every finite subset of F has binary-diagonal width at most \(w\). If the Euclidean shadow of F contains a ball of radius \(\beta>0\), then
\[
 w\ \ge\ \beta\sqrt{\pi}\ \mathbb E\max_{1\le i\le k}G_i,       \tag{1}
\]
where \(G_i\) are independent standard real Gaussians. It suffices that the shadow contains the \(2k\) designated points \(b+\beta e_i\) for the standard orthonormal basis \(e_i\) and one common center \(b\); no ball compactness is needed in the proof.

For each such point choose a lift \(P_i=(c_i,b+\beta e_i)\in F\). The convex hull in C of the finitely many \(c_i\), with multiplicities, is a finite compact tree. Minimize \(\sum_i d_C(p,c_i)\) on that tree. If a component of \(C\setminus\{p\}\) contains more than k labels, a small move from p toward their common initial component decreases the sum (initial derivative \(2k-2\,\#\text{component}<0\)), a contradiction. In applying this derivative, take the edge of the finite hull leaving p into that component; all the finitely many relevant paths initially share it. Thus every strict component contains at most k labels. Regard each label at p as a separate singleton group. Group the \(2k\) indices by their components or singleton labels in a consecutive list and pair the \(j\)-th with the \((j+k)\)-th index, \(1\le j\le k\). No pair is in a common strict component because all group lengths are at most k. The transverse geodesic of every pair therefore passes through p. If both endpoints have transverse coordinate p, choose the time \(1/2\); otherwise choose the fraction \(\lambda\in[0,1]\) along the transverse segment at p.

The corresponding actual product geodesic point is in F and has coordinates
\[
 Q_j=\bigl(p,b+\beta[(1-\lambda_j)e_{i_j}
                                 +\lambda_j e_{i'_j}]\bigr).
\]
The k displayed Euclidean vectors after translation by b have disjoint pairs of coordinate supports and hence are mutually orthogonal, and each has length at least \(\beta/\sqrt2\). They lie in the single actual Euclidean fibre at p, even though no projection of the full P family is assumed price-nonincreasing. The Euclidean mean-width law [EGT Theorem 5.3](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=26) makes the width of their finite set exactly \(\sqrt{2\pi}\,\mathbb E\max_j a_j G_j\), where \(a_j\ge\beta/\sqrt2\). For a direct monotonic comparison, write an independent Gaussian of variance \(a_j^2\) as \((\beta/\sqrt2)G_j+\sqrt{a_j^2-\beta^2/2}\,G'_j\) and condition on the \(G_j\). Convexity of the max yields
\(\mathbb E\max_j a_jG_j\ge (\beta/\sqrt2)\mathbb E\max_jG_j\).
Comparison with w proves (1).

This proof also works in an arbitrary genuinely priced \(C\times_2\mathbb R^{2k}\) with uniquely geodesic C, if the \(2k\) selected transverse coordinates can be paired so their pair geodesics all hit one p. It only needs that **paired common-gate property**, not a globally real-tree C. As \(k\to\infty\), the Gaussian expectation in (1) tends to infinity by monotone convergence applied to \(\max_{1\le i\le k}G_i-G_1\). Thus fixed-width F's cannot have a shadow ball of fixed positive radius in arbitrarily large dimensions under this hypothesis.

## 2. Conditional application to wide chosen capacity seeds

Fix an actual finite controller S of width w, including \(O=(o,0)\), in a priced product having the old Euclidean directions \(\{o\}\times\mathbb R^{2k}\). Suppose one **same-old-price** extension contains a genuinely priced convex product \(C\times_2\mathbb R^{2k}\), with C a real tree and with those axes registered, in which the free set \(F_S\) has actual minimizing points for all the old targets \(V_e=(o,h e)\), \(\|e\|=1\), \(h>0\) fixed. Only the portion of the free set in this product is used; it is convex, and every finite subset has width at most w, since a finite collection of individually free slots remains free together by intersecting submodularity over S.

If all these targets have deficiency \(h-M_{V_e}(S)\ge\beta\), then for the minimizing slot \(z_e=(c_e,u_e)\) one has
\[
 |h-\langle e,u_e\rangle|\le|h e-u_e|
             \le d(V_e,z_e)\le h-\beta,
 \qquad\text{so}\qquad \langle e,u_e\rangle\ge\beta.
\]
Consequently the closed convex shadow contains the centered radius-\(\beta\) Euclidean ball, by separation. Only the **closure** of the shadow is needed for this separation step. In finite-dimensional space every point interior to the closure of a convex set belongs to the set itself: enclose it in the interior of a small simplex with vertices in that closure and perturb the vertices into the set. Thus all smaller concentric balls are in the actual shadow. Apply (1) to their radii and let them increase to \(\beta\). Equivalently, for \(k\ge2\),
\[
 \inf_{\|e\|=1}\bigl(h-M_{V_e}(S)\bigr)
 \ \le\ \frac{w}{\sqrt{\pi}\,\mathbb E\max_{1\le i\le k}G_i}.           \tag{2}
\]
If infimum is not known to be attained, (2) still supplies directions approaching the stated bound. Continuous attainment of minimizing labels or properness of the full extension is unnecessary. A dense set of directional minima suffices because the H coordinates of free labels in this product are uniformly bounded (the old label O is a free point and distances are bounded by the finite-set width w).

In particular, if wide priced seeds of a fixed tripod controller and this **real-tree transverse minimum** were available for arbitrarily large k, their capacity deficits could tend to zero in some directions while the transverse radii remain fixed. The already established coincident selector and truncation criterion would then give the tripod product. The extra conclusion needed is about the possible **transverse geometry of a common price-preserving extension**, not only the geometry of the original seed. A CAT(0) transverse factor with dimension at least two need not have the paired common-gate property, so the proof cannot simply substitute an arbitrary CAT(0) parallel set.
