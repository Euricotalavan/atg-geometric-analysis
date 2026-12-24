# One actual unit drill gives two distinct late tails of ribbon knots and hyperbolic homology spheres

Starting with any supplied [actual disconnected five-by-five unit-drill chart](poincare-r03-the-disconnected-actual-five-by-five-round-handle-has-a-marked-unit-product-parent.md), use its genuine unoriented one-cusp parent \(Z\) and genuine \(S^1\times S^2\) slope \(\sigma\). Fix a signed basis \((\nu,\sigma)\) on its actual torus and put \(Y_n=Z(\nu+n\sigma)\), \(n\in\mathbb Z\). The \(Y_n\) are integral homology spheres. For sufficiently large \(|n|\) they are hyperbolic. On each of the positive and negative tails they are pairwise different even as **unoriented** manifolds. Their actual fusion-one ribbon branch knots in the standard \(S^3\) are therefore pairwise different on each tail, even allowing mirror images. Any late distinct pair identified across the two tails must come from one actual orientation-reversing cusp symmetry, with parameter action \(n\mapsto k-n\) for a single integer \(k\). Neither existence of that reflection nor realization of every slope by a strong original chart is asserted.

## 1. The actual integral filling line and its late comparison

The genuine exterior has \(H_1(Z;\mathbb Z)=\mathbb Z\), with the primitive kernel slope \(\sigma\). In particular the indicated \(\nu\) maps to a generator. For an actual torus filling the new homology is the quotient by the filled slope, so precisely the unoriented slopes at distance one from \(\sigma\) have integral homology-sphere fillings. They are exactly the \(\nu+n\sigma\) classes up to simultaneous sign, with the coefficient of \(\nu\) selected positive. The [actual unit-drill theorem](poincare-r03-the-disconnected-actual-five-by-five-unit-product-drill-is-hyperbolic.md) makes the interior of this very parent finite-volume hyperbolic, and the [actual marked longitude/unlink construction](poincare-r03-the-true-longitude-of-the-actual-unit-drill-branches-over-the-unlink-and-every-homology-cap-is-ribbon.md) supplies the true ribbon branch knot of each such filling, in the same genuine ball quotient with its marked boundary.

Fix a Euclidean torus section of the actual cusp, of area \(A>0\), and let \(v,w\) be the lifted translation vectors for \(\nu,\sigma\). The normalized length of the actual \(n\)-slope is \(\|v+n w\|/\sqrt A\), which tends to infinity with \(|n|\). Let \(s=\operatorname{sys}(\operatorname{int} Z)>0\). As soon as
\[
                 \|v+n w\|/\sqrt A
                    \ \ge\ \max\{10.1,\sqrt{2\pi/s+58}\},
\]
[Futer–Purcell–Schleimer, Theorem 7.28, Lemma 7.26 and Theorem 7.29, printed pp. 1152–1154, physical pp. 76–78](https://faculty.cst.temple.edu/~dfuter/research/EffectiveBilipschitz.pdf#page=77) give a hyperbolic filling with the actual attached core isotopic to its unique shortest geodesic. Here Lemma 7.26 gives the required bound on \(\operatorname{sysmin}\) at the displayed slope threshold, exactly as in the proof of Theorem 7.29. If two sufficiently long fillings are homeomorphic, even orientation-reversingly, Theorem 7.29 therefore gives a self-homeomorphism of the actual drilled parent carrying one actual slope to the other. Conversely any such self-homeomorphism extends over these two designated solid tori. Thus the comparison concerns the entire filled manifolds, not only the marked cores or deck actions.

Every self-homeomorphism of the parent must preserve its unique primitive homological kernel slope. By Mostow–Prasad rigidity its cusp integral action is represented by an isometry and has finite order, since the finite-volume hyperbolic parent has finite isometry group. The action on the signed basis is
\[
         \nu\longmapsto \epsilon\nu+b\sigma,\qquad
         \sigma\longmapsto\delta\sigma,\qquad
         \epsilon,\delta\in\{\pm1\}.
\]
On the slope parameters, renormalizing the coefficient of \(\nu\) to \(+1\) gives \(n\mapsto\epsilon b+\epsilon\delta n\). When \(\epsilon\delta=1\) this is a finite-order translation of \(\mathbb Z\), hence the identity. When \(\epsilon\delta=-1\), it is a reflection \(n\mapsto k-n\), and there cannot be two distinct such reflections in the image: their composition would be a nontrivial translation. The sign of \(\epsilon\delta\) is the orientation sign on the boundary torus and hence on the oriented parent. This describes all sufficiently long unoriented identifications and rules out oriented identifications for distinct sufficiently long slopes. Increase the common tail cutoff to exceed \(|k|+1\) if a reflection exists; it then cannot identify distinct indices of the same signed tail.

## 2. Actual ribbon branch knots and the volume sequence

A homeomorphism of the branch pairs, also allowing a mirror, would lift to a homeomorphism of their double branched covers: the ordinary connected double cover is marked by the mod-two meridian character and extends over the genuine branch tubes. Thus the ribbon fusion-one knots furnished in §1 are genuinely distinct up to mirror on each tail. Separately their **upstairs filling cores** have the common true exterior \(Z\), genus one and zero integral Alexander module by [the actual unit-drill core calculation](poincare-r03-every-actual-unit-drill-homology-filling-core-has-genus-one-and-zero-alexander-module.md). No corresponding Alexander claim about the downstairs knots is made.

The actual filling volumes also increase strictly toward \(\operatorname{vol}(Z)\) along either late tail as \(|n|\) increases. Indeed put \(Q_n=\|v+n w\|^2/A=q_2 n^2+q_1 n+q_0\), \(q_2>0\). [Neumann–Zagier, Theorem 1A, printed p. 307](https://people.mpim-bonn.mpg.de/zagier/files/doi/10.1016/0040-9383%2885%2990004-7/fulltext.pdf#page=1) gives
\[
           \operatorname{vol}(Z)-\operatorname{vol}(Y_n)
                       =\frac{\pi^2}{Q_n}+O(|n|^{-4}).
\]
For \(n=\pm m\), the difference of the two leading deficits at \(m\) and \(m+1\) is \(2\pi^2/(q_2m^3)+O(m^{-4})\). The two actual remainder terms are still \(O(m^{-4})\) in this difference, so the volume claim is strict separately on either tail. No comparison of the volumes of opposite tails beyond the stated homeomorphism criterion is claimed.