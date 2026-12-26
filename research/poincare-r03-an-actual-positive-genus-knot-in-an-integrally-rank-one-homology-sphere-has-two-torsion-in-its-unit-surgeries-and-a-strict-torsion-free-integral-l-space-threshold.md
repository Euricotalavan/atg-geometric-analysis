# An actual positive-genus knot in an integrally rank-one homology sphere has two-torsion in its unit surgeries and a strict torsion-free integral L-space threshold

**R595 — actual coefficient enhancement, not an arbitrary closed recognition theorem.** Let \(Y\) be an actual oriented integral homology sphere with \(I^\#(Y;\mathbb Z)\cong\mathbb Z\) as an ungraded group, and \(C\subset Y\) an actual knot with irreducible ordinary exterior and true minimum Seifert genus \(g>0\). In its genuine preferred framing set
\[
 D_s^k=\dim_k I^\#(Y_s(C);k),\qquad
 t_s=\tfrac12(D_s^{\mathbb F_2}-D_s^{\mathbb C})
\]
for an actual rational slope \(s\). Then \(t_1,t_{-1}\ge1\). More precisely, if the actual knot has an actual nonzero integral instanton L-space surgery of sign \(\epsilon\), write \(a=2g-1\). The genuine ranks satisfy \(t_{\epsilon m}\ge t_\epsilon\) for \(1\le m\le a\), and \(t_{\epsilon m}\ge t_\epsilon-(m-a)\) for \(m\ge a\). Hence any actual integral instanton L-space surgery of order \(p\) with no 2-primary torsion in its integral framed instanton homology must satisfy
\[
                         p\ \ge\ 2g-1+t_\epsilon\ \ge\ 2g .
\]
Every actual closed simply connected oriented three-manifold satisfies the stated integral ambient rank-one condition, and every genuine lens recipient is an integrally torsion-free instanton L-space. In particular the true lower integral endpoint of the previously proved actual lens-surgery ray is excluded, and the [strict hyperbolic lens weighted-prong register](poincare-r03-an-actual-strict-integral-hyperbolic-lens-surgery-has-a-single-marked-boundary-prong-orbit-and-an-exact-interior-singularity-register.md) applies to every hypothetical nonstandard case in the [actual structural lens residual](poincare-r03-every-actual-lens-surgery-over-a-nonstandard-simply-connected-source-must-have-a-hyperbolic-fibred-exterior-and-integral-middle-range.md). The structural integral inequality strengthens to \(17\le p,\ 2g\le p\le4g-2\). No assertion that every simply connected source has a lens surgery, nor a blanket identification of that residual as standard, is made.

## 1. Actual simply connected sources have integral framed rank one, without sphere recognition

We verify the integral statement, rather than using the usual characteristic-zero comparison with ordinary instanton Floer homology (whose proof in [Scaduto, Theorem 1.3](https://arxiv.org/pdf/1401.2093#page=2) requires an inverse for 2). Let \(Q\) be an actual simply connected closed oriented three-manifold. In the explicit framed construction of [Scaduto, *Instantons and odd Khovanov homology*, §7.1, printed/physical p.29](https://arxiv.org/pdf/1401.2093#page=29), take a real known coordinate three-ball in \(Q\), a real connected sum with the known \(T^3\), and the actual bundle on \(Q\#T^3\) whose geometric representative is a standard circle \(\omega\) in the \(T^3\) bank. Choose the sum ball of that bank disjoint from this circle and from the dual torus used in the framed construction.

Let \(N\) be a true small tube of \(\omega\). The ordinary fundamental group of \((Q\#T^3)-\operatorname{int}N\) is that of \(T^3-\operatorname{int}N\), by van Kampen using the actual sum sphere and \(\pi_1(Q-\operatorname{int}B^3)=\pi_1Q=1\). This comparison preserves the actual meridian \(\nu\) of \(N\). The flat connections modulo even gauge on the specified bundle are identified with the conjugacy classes of \(\mathrm{SU}(2)\) representations of this ordinary group sending \(\nu\) to \(-1\), precisely as in the genuine \(T^3\) computation of [Scaduto §7.6, physical p.34](https://arxiv.org/pdf/1401.2093#page=34). To see that the representation identification applies in the enlarged manifold as well, on the drilled manifold the bundle lifts to an \(\mathrm{SU}(2)\) bundle; the true obstruction to extension of this lift over \(N\) is specified by that meridian sign, whereas the \(\mathrm{SO}(3)\) flat connection extends. The trivial lift on the simply connected punctured \(Q\) introduces no new holonomy or choice up to even gauge. Thus the actual same representation calculation gives exactly two even-gauge flat classes.

Both are irreducible: their stabilizers of positive dimension would already stabilize the same genuine \(T^3\) holonomy, which is irreducible in the explicit calculation. Both are nondegenerate. Indeed let \(V\) be the real adjoint local system of either actual flat connection on \(Q\#T^3\). Its restriction to \(Q-\operatorname{int}B^3\) is trivial, with \(H^0=\mathbb R^3,\ H^1=0\) there; the latter follows from actual simple connectivity. On the connecting sphere it is also trivial, and the map in \(H^0\) from the punctured \(Q\) onto the sphere's \(H^0\) is an isomorphism. The actual local-system Mayer–Vietoris sequence gives
\[
 H^1(Q\#T^3;V)\ \cong\ H^1(T^3-\operatorname{int}B^3;V)
                  \ \cong\ H^1(T^3;V)=0 .
\]
The second isomorphism is the same computation with the actual ordinary removed ball restored; the last equality is precisely nondegeneracy of the two true \(T^3\) flat classes computed in §7.6. Consequently there are two nondegenerate, irreducible critical classes for the even-gauge Chern–Simons functional. The ordinary finite nondegenerate critical-set description remains valid for sufficiently small admissible holonomy perturbation if needed: each critical point persists uniquely by the implicit function theorem in the gauge slice, and compactness for perturbed flat critical connections rules out any further points for sufficiently small perturbations. This is only the standard nondegenerate finite-flat-critical construction, not an assertion about trajectories or the topology of the punctured \(Q\).

Scaduto's §7.1 explicitly obtains the framed critical set by quotienting this even-gauge critical set by the order-two action of degree four, represented by the gauge transformation dual to the chosen actual \(T^3\) torus on which the bundle is nontrivial. It exchanges the two critical points (the degree-four action has no fixed critical class in the even-gauge grading, and there are exactly two); equivalently its action is the same sign-character change of the very \(T^3\) representation calculation. The framed chain complex over \(\mathbb Z\) therefore has one generator, a free orientation line, in a single \(\mathbb Z/4\) grading, and its degree-minus-one differential is zero. This proves \(I^\#(Q;\mathbb Z)\cong\mathbb Z\). In particular its framed rank is one over every field. This argument uses only the actual vanishing fundamental group and local-system homology of the supplied punctured manifold, never its identification with a ball or a sphere.

For comparison, any genuine lens space of order \(p\) has integral framed homology free of rank \(p\). The primary statement is [Scaduto, Corollary 1.2, physical p.2](https://arxiv.org/pdf/1401.2093#page=2): the actual double cover of a quasi-alternating link has free integral framed homology of minimal rank. Every genuine lens is the actual double cover of a two-bridge rational link (the even-order case can have two branch components), which is quasi-alternating. This is also recorded directly for lens spaces in [Li–Ye, *2-torsion in instanton Floer homology*, Appendix A, physical p.37](https://arxiv.org/pdf/2405.16252#page=37). All these calculations are for the ordinary untwisted framed groups.

## 2. Rank-one ambient forces 2-torsion in the actual +1 cap

Return to the actual ambient \(Y\) in the statement. Use its physical meridian and preferred longitude \((\mu,\lambda)\) as an oriented basis of slopes, and put \(Y_1=Y_1(C)=M(\mu+\lambda)\), with \(J\subset Y_1\) the actual newly inserted solid-torus core. The true \(Y_1\) is an integral homology sphere. The common actual exterior \(M\) has \(H_1(M;\mathbb Z)=\mathbb Z[\mu]\) with \([\lambda]=0\). In the preferred marking of the actual core \(J\), its meridian is \(\mu_J=\mu+\lambda\) and its preferred longitude can be taken as \(\lambda_J=\lambda\): these have determinant one, and the latter generates the primitive boundary kernel. Accordingly the true original \(Y\) is the actual inverse slope \(\mu_J-\lambda_J\), a \(-1\) surgery. The actual minimum once-longitudinal surfaces of the two knots have the same genus \(g\), since they are the same proper surfaces on this common exterior and their boundary is the same actual longitude, extended to the core by an annulus in the corresponding genuine tube.

Let \(D^\gamma_1=\dim_{\mathbb C}KHI(Y_1,J)\). Use the genuine arbitrary-ambient [Li–Ye 2025, Corollary 3.2, printed/physical p.10](https://arxiv.org/pdf/2405.16252#page=10), which bounds twice the dimension of the cokernel of either first spectral-sequence differential onto the top respective extreme grade of \(KHI(-Y_1,J)\) by \(\dim_{\mathbb C}I^\#(Y)=1\). This corollary is explicitly stated for an arbitrary null-homologous knot in a three-manifold, not merely a knot in the known sphere; it is why we do not simply import their subsequent known-sphere Lemma 1.14. The nonzero extreme grades \(\pm g\) follow for this actual \(J\) from the general taut nonvanishing and actual surface-cut grading theorem checked in [R554, §3](poincare-r03-an-actual-integral-instanton-l-space-surgery-over-rank-one-forces-the-alternating-alexander-bound-and-the-sharp-degree-threshold.md#3-genuine-genus-when-the-exterior-is-irreducible): its true common exterior is irreducible and the same genuine once-longitudinal surface is genus-minimal. The cokernel dimensions are nonnegative integers, so the first maps onto the two extreme grades are surjective. In particular either first differential has rank at least one. On one of the genuine knot-instanton spectral sequences of [Li–Ye, Theorem 3.20](https://arxiv.org/pdf/2107.11005), whose limit is the ordinary framed group of the actual closed ambient \(Y_1\) up to orientation reversal, passing to the next page decreases the total dimension by at least two. Subsequent ranks cannot increase, and reversing orientation preserves total dimensions. It follows that
\[
                            D^\gamma_1\ge D_1^{\mathbb C}+2.
\]

Now use actual framed surgeries in the common \(M\), not just identification of abstract groups. Choose a different genuine framing of \(J\) with basis \((\mu_J,\lambda_{J,0})=(\mu+\lambda,-\mu)\); this is unimodular of determinant \(1\). Its 0-cap is the old real meridian \(\mu\), giving \(Y\), whereas its +2-cap is
\[
             2\mu_J+\lambda_{J,0}=\mu+2\lambda ,
\]
exactly the actual \(Y_{1/2}(C)\). The [Bhat distance-two triangle as stated in Li–Ye Lemma 2.3, physical p.7](https://arxiv.org/pdf/2405.16252#page=7) explicitly holds for any framed knot in a three-manifold with prescribed bundle-cycle data; choose the empty cycle and coefficient field \(\mathbb F_2\), as in their Remark 2.4. It relates these two real closed caps and \(I^\#(Y_1,J;\mathbb F_2)\), the ordinary unreduced singular group. Hence
\[
 D_{1/2}^{\mathbb F_2}
  \ge\dim_{\mathbb F_2} I^\#(Y_1,J;\mathbb F_2)-\dim_{\mathbb F_2}I^\#(Y;\mathbb F_2).
\]
The genuinely arbitrary-knot coefficient comparison in [Li–Ye equations (1.2) and (1.3), physical p.4](https://arxiv.org/pdf/2405.16252#page=4) gives \(\dim_{\mathbb F_2} I^\#(Y_1,J;\mathbb F_2)\ge2\dim_{\mathbb C}KHI(Y_1,J)=2D^\gamma_1\). The statement there is expressly for any knot in any three-manifold, and follows from the factor-two unreduced/reduced comparison over \(\mathbb F_2\) and ordinary UCT on the integral reduced singular chain complex. Since the actual \(Y\) has rank one over \(\mathbb F_2\), we obtain
\[
                        D_{1/2}^{\mathbb F_2}\ge 2D_1^{\mathbb C}+3 .
\]

The *untwisted* ordinary Farey exact triangle is stated separately in [Li–Ye Lemma 2.2, physical p.7](https://arxiv.org/pdf/2405.16252#page=7), for any framed knot, any coefficient field, and the same prescribed bundle 1-cycle on all three terms. In particular it is legitimate to choose the empty cycle even on the 0-cap; this is not the different twisted triangle of their Lemma 2.1. Apply it first in the true old \((\mu,\lambda)\) framing to \(Y,Y_0,Y_1\). Then apply it on the genuine \(J\) in its preferred framing \((\mu+\lambda,\lambda)\), so its 0-cap is the same old slope \(\lambda\) and its +1-cap is \(\mu+2\lambda\). These real triangles over \(\mathbb F_2\) yield
\[
 D_0^{\mathbb F_2}\le D_1^{\mathbb F_2}+1,\qquad
 D_{1/2}^{\mathbb F_2}\le D_1^{\mathbb F_2}+D_0^{\mathbb F_2}
                       \le2D_1^{\mathbb F_2}+1.
\]
Combining proves \(D_1^{\mathbb F_2}-D_1^{\mathbb C}\ge1\). Ordinary UCT on the finite free integral framed instanton chain makes this difference twice a nonnegative integer, as in Li–Ye equation (1.1), so \(t_1\ge1\). Applying the same argument to the actual reversed oriented pair gives \(t_{-1}\ge1\) (ordinary total ranks agree under closed orientation reversal by chain duality over each field, or [Scaduto §7.4](https://arxiv.org/pdf/1401.2093#page=33)). This conclusion needs no L-space cap hypothesis at all.

## 3. Exact propagation of the 2-torsion floor and the strict actual lens endpoint

Reverse orientation if needed so that the supplied genuine L-space integral cap is positive. From [R554, the actual rank-one integral cone formula and genus argument](poincare-r03-an-actual-integral-instanton-l-space-surgery-over-rank-one-forces-the-alternating-alexander-bound-and-the-sharp-degree-threshold.md), the ranks in this genuine preferred surgery family are
\[
                  D_m^{\mathbb C}=m+2\max(0,a-m),\qquad
                  a=2g-1,\quad m\ge1.
\]
For each actual \(m\ge1\), the untwisted ordinary triangle on the actual \(Y_m\)-core with boundary framing \((m\mu+\lambda,-\mu)\) has real 0-cap \(\mu\) and real +1-cap \((m-1)\mu+\lambda\); alternatively use the same cyclic triangle with old slopes \(\mu,m\mu+\lambda,(m+1)\mu+\lambda\), realized directly by taking the true framed meridian filling \(Y\) and declaring \(m\mu+\lambda\) its framing. In particular the latter is an actual ordinary triangle over \(\mathbb F_2\) with all cycle data empty, so
\[
                       |D_{m+1}^{\mathbb F_2}-D_m^{\mathbb F_2}|\le1.
\]
For \(1\le m<a\) the characteristic-zero rank drops by one, hence \(t_{m+1}\ge t_m\). For \(m\ge a\) it grows by one, hence \(t_{m+1}\ge t_m-1\). Thus \(t_m\ge t_1\) up to \(a\) and \(t_m\ge t_1-(m-a)\) thereafter. If the actual integral L-space cap of order \(p\) has no 2-primary torsion then \(p\ge a\) already by the actual rank formula, and \(t_p=0\). Consequently
\[
                 p\ge a+t_1=2g-1+t_1\ge2g .
\]
Mirror back to obtain the signed statement. For actual lens surgery over a simply connected \(Q\), §1 verifies both the ambient integral rank-one and the recipient's integral torsion-freeness on the actual manifolds, not an abstract expectation. The positive-genus actual irreducible exterior is exactly the hypothesis already checked in the structural lens residual; the genus-zero and order-one recognition rows remain separate. Therefore any hypothetical nonstandard residual actual lens slope is necessarily integral with \(p\ge2g\). This supplies the missing strict-ray premise of the actual weighted hyperbolic prong theorem, without applying the known-sphere 2-torsion surgery-shape or dually-Floer-simple classification to an unidentified ambient. \(\square\)
