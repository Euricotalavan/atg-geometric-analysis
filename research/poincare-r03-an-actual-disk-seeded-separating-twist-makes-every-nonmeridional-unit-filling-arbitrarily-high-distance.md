# An actual disk-seeded separating twist family makes every nonmeridional unit filling arbitrarily high distance

Fix any supplied genuine genus-\(g\ge2\) Heegaard splitting \(M=A\cup_S B\) of an oriented integral homology sphere. Fix any actual separating essential \(A\)-meridian \(c_0\) and any prescribed integer \(L\ge2\). There is one actual separating surface curve \(\delta\) such that, for all sufficiently large \(|k|\), the genuine old level cuff \(c_k=T_\delta^k(c_0)\) is diskbusting on both old banks and has normalized Alexander polynomial \(1\). For **every** nonmeridional unit slope \(\mu+q\lambda\) with \(q\ne0\) on this actual cuff exterior, the filled manifold has its actual genus-\(g\) Heegaard gluing of distance greater than \(L\). The tail bound in \(k\) is uniform over all signed nonzero \(q\). Here \(\mu,\lambda\) are the actual old meridian and preferred level longitude. This is a topological distance statement about the actual unit fillings, not a classification of their groups, the meridional original, or nonunit slopes.

## 1. Choose one actual separating annulus met by both whole disk sets

Write \(D_A,D_B\) for the entire actual old disk sets and \(\mathcal L_A,\mathcal L_B\) for their closed projective meridian limits. Take the actual pseudo-Anosov maps \(h_A,h_B\) extending over their respective old banks and with both endpoints outside the opposite limit. These exist by the [genus-two actual Jordan theorem](poincare-r03-one-actual-genus-two-near-motion-makes-both-old-disk-orbit-ends-distant.md) and the [higher-genus actual near-motion theorem](poincare-r03-one-actual-motion-in-every-homology-sphere-splitting-of-genus-at-least-three-makes-both-old-disk-orbit-ends-distant.md), interchanging the two banks as needed. Both endpoints of \(h_B\) are in \(\mathcal L_B\) because the actual forward and backward orbit of any \(B\)-meridian converges to them. Thus neither endpoint of \(h_A\) is the repeller of \(h_B\). The high powers of \(h_B\) send both endpoints of \(h_A\) into the complement of the closed \(\mathcal L_A\), by north–south dynamics and the attractor of \(h_B\) avoiding \(\mathcal L_A\). Since \(h_B\) preserves \(\mathcal L_B\), the moved endpoints also still avoid \(\mathcal L_B\). The actual surface conjugate \(h_B^N h_A h_B^{-N}\) therefore has both endpoint exclusions at once. Its motion is only used to select curves on the original \(S\); it need not extend over either bank.

A sufficiently late image of any actual essential separating surface curve under this conjugate gives an actual \(\delta\) at distance greater than \(L+2\) from both \(D_A,D_B\). Indeed the actual orbit converges to a uniquely ergodic ending point outside both limits; bounded-distance old disk sequences would converge to that same point and hence have its measured-projective limit, by the [same opposite disk-limit argument](poincare-r03-one-actual-near-motion-linearly-separates-every-fixed-proper-compressionbody-disk-set-from-the-far-bank.md#2-uniform-true-set-to-set-distance-on-each-fixed-marked-compressionbody). In particular \(\delta\) intersects \(c_0\) and all disk rims on both banks. The Masur–Schleimer annular-hole bound gives diameter at most eleven for each entire projected disk set in the actual \(\delta\)-annulus.

## 2. Exclude the whole genuine \(L\)-neighborhood uniformly in unit twists

Use \(\operatorname{diam}(\pi_b u\cup\pi_b v)\) for \(d_b(u,v)\) in the annulus with true core \(b\), only when both projections exist. Any vertex \(\gamma\) at distance at most \(L\) from \(D_B\) is joined to a real \(B\)-disk vertex by a path of length at most \(L\). Every vertex of that path meets \(\delta\): its distance from \(\delta\) is greater than two by the choice of \(\delta\). Successive disjoint projecting curves have uniformly bounded annular projection distance (one suffices, or use two), by the usual arc-cover calculation of [Masur–Minsky §2.4](https://arxiv.org/pdf/math/9807150#page=16). Pick one actual \(B\)-disk vertex \(\beta_B\). By the uniform hole diameter and triangle inequality,
\[
                   d_\delta(\gamma,c_0)\le J_B
              :=2L+11+d_\delta(\beta_B,c_0)
\]
for **every** vertex \(\gamma\) in that whole neighborhood. For the \(L\)-neighborhood of \(D_A\) the same argument gives \(J_A=2L+11\), since \(c_0\in D_A\).

Use the exact two-annulus argument of the [actual fixed geodesic far-cap unit surgery proof](poincare-r03-every-genuine-nonmeridional-unit-filling-in-a-late-disk-seeded-twist-family-has-infinite-group.md#2-two-actual-overlapping-annuli-exclude-every-finite-meridian-roster), now on the actual old \(S\). For completeness put \(\delta_j=T_{c_0}^j(\delta)\) for \(j\ne0\). The geometric twist intersection formula gives that \(\delta_j\) meets \(\delta\) and \(c_0\). There is a constant \(B_0\) independent of \(j\ne0\) with
\[
        d_\delta(\delta_j,c_0)\le B_0,\qquad
        d_{\delta_j}(\delta,c_0)\le B_0 .
\]
Indeed for large \(|j|\) annular translation about \(c_0\) and the [two-annulus Behrstock inequality, Mangahas Lemma 2.13 physical pp. 10–11](https://arxiv.org/pdf/1008.2217#page=10) give the first bound by four; the finitely many small nonzero \(j\) have defined projections; the second bound follows by applying \(T_{c_0}^{-j}\). Let \(\eta>0\) be the annular linear translation constant of her Corollary 2.11.

Suppose some \(\gamma\) within distance \(L\) of \(D_B\) belongs to \(T_{c_k}^jD_A\), with \(j\ne0\). Conjugating the true surface twists gives an actual \(\beta\in D_A\) and the equality of vertices
\[
                  x=T_\delta^{-k}\gamma
                    =T_{c_0}^j T_\delta^{-k}\beta .
\]
Thus \(x\) meets both \(\delta\) and \(\delta_j\): for the first use the preceding path argument for \(\gamma\), and for the second use the actual \(A\)-disk \(\beta\) and naturality. In the two annuli one obtains
\[
       d_{\delta_j}(x,c_0)\ge\eta|k|-11,\qquad
       d_\delta(x,\delta_j)\ge\eta|k|-J_B-B_0 .
\]
The first is annular translation of \(\beta\), compared with the old actual \(c_0\) in its bounded hole; the second is translation of \(\gamma\), using the just-proved **uniform** neighbor estimate. For large \(|k|\) the second is at least ten. Behrstock then gives \(d_{\delta_j}(x,\delta)\le4\), so \(d_{\delta_j}(x,c_0)\le4+B_0\), impossible for large \(|k|\). All constants are independent of \(\gamma,\beta,j\). It follows that
\[
              d_{\mathcal C(S)}(D_B,T_{c_k}^j D_A)>L
                        \qquad\text{for all }j\ne0
\]
at every sufficiently large signed time. Also \(d_\delta(c_k,c_0)\ge\eta|k|\), so \(c_k\) itself leaves the two \(L\)-neighborhoods by the fixed \(J_A,J_B\) bounds, and in particular is diskbusting on both actual banks.

## 3. Keep the true slope and the disk-seed Alexander polynomial

A separating cuff on the actual \(S\) bounds its genuine oriented page in \(S\), so its real collar push-off is the preferred longitude in the unchanged original. Push \(c_k\) into the actual common collar. Use the genuine annulus between its tube-longitude and the \(A\)-side level to compare unit fillings, as in the [actual collar twist proof, §1](poincare-r03-every-genuine-nonmeridional-unit-filling-in-a-late-disk-seeded-twist-family-has-infinite-group.md#1-the-actual-unit-slope-relocation-and-its-disk-set). The annulus twist adds \(q\) signed longitude turns to the genuine meridian and induces the corresponding level twist on the \(A\)-side, leaving the \(B\)-side fixed. Thus \(\mu+q\lambda\) filling has the actual original-level splitting with sets \(D_B,T_{c_k}^{\pm q}D_A\), where the fixed sign depends on orientation conventions and is irrelevant to the two signed inequalities. There is no replacement of the old slope by an unrelated new marking.

Finally the fixed true splitting of an integral homology sphere makes its near and far kernel lattices complementary integral Lagrangians in \(H_1(S)\). The actual linking pairing of page cycles with their level pushoffs is evaluated by the signed intersection pairing after projection onto one of these lattices along the other, by bounding the two components in their respective actual banks and reading the collar intersection. This is the same genuine signed-pairing calculation as in the [fixed-surface disk-seed Seifert theorem](poincare-r03-one-actual-torelli-surface-twist-preserves-the-full-seifert-forms-while-making-both-old-caps-hyperbolic.md#2-the-true-signed-seifert-matrices-are-unchanged-including-disk-bounding-seeds), now on the old \(S\) with banks \(A,B\). The surface twist about separating \(\delta\) is integral Torelli and carries the actual whole page and basis. Thus the signed Seifert matrix is unchanged. The seed bounds an actual disk in \(A\) and is a local unknot in the actual original; its normalized Alexander polynomial is \(1\). Hence the same is true of all the moved actual cuffs. The meridional original stays fixed and no distance claim for it follows.
