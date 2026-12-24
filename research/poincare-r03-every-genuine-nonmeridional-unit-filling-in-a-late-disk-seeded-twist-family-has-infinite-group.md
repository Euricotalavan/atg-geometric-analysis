# Every genuine nonmeridional unit filling in a late disk-seeded twist family has infinite group

Use a fixed actual geodesic far cap \(V\), true near handlebody \(H\), and common closed level \(F\) as in the [actual signed Seifert and disk-seed construction](poincare-r03-one-actual-torelli-surface-twist-preserves-the-full-seifert-forms-while-making-both-old-caps-hyperbolic.md). In particular \(M=V\cup_F H\) is the supplied unchanged oriented integral homology sphere, \(F=\partial V\) is compact totally geodesic of genus at least two, \(c_0\) is an actual essential separating meridian of \(H\), and the actual separating twist center \(\delta\) intersects \(c_0\) and every old \(H\)-meridian. Put \(c_k=T_\delta^k(c_0)\) and use the actual collar lifts with true meridian \(\mu\) and preferred level longitude \(\lambda\). One may keep the signed-Seifert family times, after its finitely many cap exceptions, or its further \(120\)-divisible times. There is a single threshold in \(|k|\) such that **every** true filling \(\mu+q\lambda\) with \(q\ne0\) beyond that threshold has infinite group.

More precisely, in the one fixed geodesic metric on the actual \(F=\partial V\), the shortest actual meridian for the unit-surgery restoring handlebody tends to infinity as \(|k|\to\infty\), uniformly over all nonzero signed \(q\). These actual filled manifolds are irreducible, atoroidal, word hyperbolic and not Seifert, with the genuine restoring handlebody group injecting. This is independent of whether \(M\) is \(SU(2)\)-cyclic. It is not a claim of a geometric hyperbolic metric using these conclusions alone, nor a claim about the meridional original.

## 1. The actual unit-slope relocation and its disk set

Place a product collar of the actual \(F\) between \(V\) and \(H\) and use its genuine copy of \(c_k\) pushed into the collar to represent the old knot. Its level parallel is the same actual preferred longitude: \(c_k\) is separating, and its bordered page gives that disk-tube parallel by the actual old-lift marking. In the drilled collar take the proper annulus directly between the longitude on the tube and the corresponding curve on the \(H\)-side level. It is the product of the actual cuff direction and a short radial segment beyond the tube, and misses the \(V\)-side level. A genuine \(q\)-twist along it is given in an annular product neighborhood by rotating the cuff circle through \(2\pi q\) across the transverse interval, with the endpoint rotations the identity. On the tube this twists about \(\lambda\), taking \(\mu\) to \(\mu\pm q\lambda\), while on the \(H\)-side it induces the full \(q\)-fold level twist about \(c_k\), with its fixed orientation sign. It is the identity on the \(V\)-side. The map extends over the filled solid tori when their actual meridians correspond. Comparing with the original \(\mu\) filling therefore identifies the genuine \(\mu+q\lambda\) filled manifold with the actual \(V\) restored by the same \(H\) along the level gluing changed by \(T_{c_k}^{q'}\), where \(q'=\pm q\) with a fixed convention sign. In particular \(q'=0\) exactly at \(q=0\), and the disk set on the fixed far frontier is \(T_{c_k}^{q'}\mathcal D(H)\). All proofs below treat either sign. The scar-placement isotopy on fixed \(F\) changes no annular projection or meridian isotopy class.

## 2. Two actual overlapping annuli exclude every finite meridian roster

Write \(d_b(x,y)=\operatorname{diam}(\pi_b(x)\cup\pi_b(y))\) for projection to the annulus with essential core \(b\) if both projections are nonempty. Use only well-defined projections. The old annulus of \(\delta\) is a genuine hole for the entire \(\mathcal D(H)\), so [Masur–Schleimer Definition 2.12 and Theorem 10.1, physical pp. 6 and 19](https://sschleimer.warwick.ac.uk/Maths/2012geom_disk_complex.pdf#page=19) give its projection diameter at most eleven. Annular projections are equivariant; the diameter convention gives the ordinary triangle inequality for nonempty projected sets. For twists use the linear annular lower bound of [Mangahas Corollary 2.11, physical pp. 9–10](https://arxiv.org/pdf/1008.2217#page=9): for some \(\eta>0\), \(d_b(T_b^m x,x)\ge\eta|m|\) whenever \(x\) intersects \(b\). Her [Lemma 2.13 and proof, physical pp. 10–11](https://arxiv.org/pdf/1008.2217#page=10), include **two annuli**: for intersecting cores \(b,e\) and \(x\) projecting to both, \(d_b(x,e)\ge10\) implies \(d_e(x,b)\le4\). Core and annular boundary have the same projected data here. The constants do not depend on the amount of intersection.

Set \(\delta_j=T_{c_0}^j\delta\) for \(j\ne0\). It meets \(\delta\) since \(i(\delta,\delta_j)=|j|i(\delta,c_0)^2>0\), the geometric twist intersection formula, and it meets \(c_0\). There is a constant \(B\), independent of \(j\ne0\), with
\[
                     d_\delta(\delta_j,c_0)\le B,\qquad
                     d_{\delta_j}(\delta,c_0)\le B .
\]
For the first bound, \(d_{c_0}(\delta_j,\delta)\ge\eta |j|\); for large \(|j|\) apply the stated Behrstock inequality to the overlapping annuli \(c_0,\delta\) and the curve \(\delta_j\), obtaining \(d_\delta(\delta_j,c_0)\le4\). The finitely many remaining nonzero \(j\) have defined projections and a finite maximum. The second bound is the first one with \(-j\), by naturality under the true surface map \(T_{c_0}^{-j}\).

Suppose a fixed marked curve \(\gamma\) were in the true disk set \(T_{c_k}^{j}\mathcal D(H)\) for some \(j\ne0\). Conjugacy of the actual twists gives a meridian \(\beta_0\in\mathcal D(H)\) and the exact equality of curve vertices
\[
                   x=T_\delta^{-k}\gamma
                    =T_{c_0}^{j}T_\delta^{-k}\beta_0 .
\]
In particular \(x\) projects to \(\delta_j\). By naturality and the genuine hole bound relative to the old disk \(c_0\),
\[
       d_{\delta_j}(x,c_0)=d_\delta(T_\delta^{-k}\beta_0,c_0)
                          \ \ge\ \eta |k|-11 .
\]
If \(\gamma\) meets \(\delta\), then \(x\) also projects to \(\delta\) and
\[
       d_\delta(x,\delta_j)
             \ge \eta |k|-d_\delta(\gamma,c_0)-B .
\]
For large \(|k|\) this is at least ten, so the two overlapping annuli \(\delta,\delta_j\) give \(d_{\delta_j}(x,\delta)\le4\), and hence \(d_{\delta_j}(x,c_0)\le4+B\). The previous lower bound is incompatible, uniformly in all \(j\ne0\).

If \(\gamma\) misses \(\delta\), then \(x=\gamma\). If it also misses \(c_0\), the equality would give \(\beta_0=T_\delta^kT_{c_0}^{-j}\gamma=\gamma\), contradicting the genuine hole. Otherwise \(\gamma\) intersects \(c_0\), and
\[
              d_{c_0}(\gamma,\delta_j)
                     \ge \eta |j|-d_{c_0}(\gamma,\delta).
\]
For large \(|j|\), apply Behrstock in the overlapping annuli \(c_0,\delta_j\) to the curve \(\gamma\), which projects to both by the hypothetical equality. It gives \(d_{\delta_j}(\gamma,c_0)\le4\). For the finitely many remaining nonzero \(j\), use the maximum of their actual defined coefficients and four; an undefined coefficient cannot arise in the equality. This is again a uniform upper bound contradicting the displayed linear lower bound as \(|k|\to\infty\). These two cases show that, for **any finite roster of genuine marked curves** in the fixed \(F\), all \(T_{c_k}^{j}\mathcal D(H)\) with \(j\ne0\) miss the whole roster once \(|k|\) is sufficiently large. No change of \(\delta\) is needed when the roster changes.

## 3. The actual geometric restoring threshold

The simple actual compact \(V\) has one compact geodesic boundary. For every fixed length cutoff this metric has just finitely many simple closed geodesic classes below that cutoff. Applying the uniform roster exclusion to those classes proves the asserted divergence of shortest actual restoring meridian length, on the same metric and uniformly in the signed nonzero surgery denominators. In particular it applies to the actual exceptional short roster of [Lackenby Theorems 1–2, physical p. 2](https://msp.org/gt/2002/6-2/gt-v6-n2-p10-p.pdf#page=2), whose hypotheses hold for this genuine simple \(V\) and genuine complementary handlebody gluing. The theorem gives precisely the group injection, infinitude, irreducible, atoroidal, word-hyperbolic and non-Seifert conclusions stated above. The actual \(q=0\) meridian is excluded throughout the projection argument; neither its length nor its group is constrained by this theorem.
