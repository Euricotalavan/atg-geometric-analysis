# The actual finite-original three-product restoring knot has only its meridian as a finite-group slope

Keep the actual \(S\)-injected exceptional \(P(3,2)\), actual opposite charge one, finite original \(Y\) and the actual three-product opposite \(X\) of the [signed correction-term theorem](poincare-r03-the-actual-finite-unit-charge-three-product-opposite-has-a-signed-reducible-surgery-correction-term-register.md). Work in its same actual orientation in which the original restoring knot \(R_\rho\) has
\[
                  Y_3(R_\rho)=L_3^+\# X .
\]
This is the **old restoring knot**, not the different switched knot \(\gamma\). Then in this orientation every positive primitive rational filling of \(R_\rho\), of signed slope \(a/b>0\) with \(a,b>0\) in its true preferred frame, has
\[
       \dim_{\mathbb F_2} HF_{\rm red}^+\bigl(Y_{a/b}(R_\rho)\bigr)
                           \ \ge\ b\, \dim_{\mathbb F_2} HF_{\rm red}^+(X)>0 .
\]
Furthermore **every actual nonmeridional filling of \(R_\rho\) has infinite fundamental group**, including negative slopes and its true preferred zero. The old meridian restores the given known finite Poincaré sphere, so is the unique finite-group slope. This is a second genuine knot-specific conclusion in the actual three-product finite-original chart, not a classification of the original group or of arbitrary restoring knots.

## 1. The complete marked positive rational cone cannot lose the nonzero reduced source

The [actual graded three-row theorem](poincare-r03-the-actual-finite-unit-three-product-restoration-has-an-exact-graded-three-row-floer-register.md) works over \(\mathbb F_2\) on the real \(R_\rho\) in the IHS L-space \(Y\), which by the actual original recognition is the known Poincaré sphere. Write \(R=\dim_{\mathbb F_2} HF_{\rm red}^+(X)>0\) and \(d_s=\dim A_s^{\rm red}(R_\rho)\). The nonvanishing \(R\) is part of the actual opposite non-L-space result. In the three true surgery rows that theorem gives
\[
 \begin{array}{ll}
 \sum_{s\equiv i\pmod3}d_s=R \ \text{for every }i,
                       &v=0\ \text{or }\epsilon=-1,\\[2mm]
 \sum_{s\equiv0\pmod3}d_s=R-2V_3,\quad
 \sum_{s\equiv1\pmod3}d_s=\sum_{s\equiv2\pmod3}d_s=R-V_2,
                       &v=1,\ \epsilon=0,
 \end{array}
\]
where in the last case \(0\le V_3\le V_2\le1\). In particular the total reduced source rank is at least \(R\). Indeed in the first case it is exactly \(3R\); in the second it is \(3R-2(V_2+V_3)\). If \(R=1\), nonnegativity of the actual index-zero row forces \(V_3=0\), so the total is at least one. If \(R\ge2\), the expression is at least \(3R-4\ge R\). This proves the stated positive lower bound is nontrivial without assuming a genus for the actual old restoring knot.

Now take any actual \(a/b>0\) in the same preferred frame, \(\gcd(a,b)=1\). The [Ozsváth–Szabó rational surgery theorem, Theorem 1.1, physical p. 3](https://msp.org/agt/2011/11-1/agt-v11-n1-p01-p.pdf#page=3) applies to the actual nullhomologous knot in the given IHS. Work in a true spin-c row \(k\equiv i\bmod a\); its source at \(k\) is \(A^+_{\lfloor k/b\rfloor}\) and the output maps go to \(B^+\) at \(k,k+a\). Since the true source is an L-space the output homology is the one \(U\)-tower at each index. The pure-tower vertical and horizontal maps are the actual \(U^{V_s},U^{H_s}\), \(s=\lfloor k/b\rfloor\), and the true end exponents satisfy \(V_s=0\) for \(s\gg0\), \(H_s=0\) for \(s\ll0\); the other end exponents tend to infinity. These follow from the finite bifiltration support and its conjugation symmetry, with \(H_s=V_s+s\) as in the graded three-row theorem.

Accordingly the tower-only map on each direct-sum row is surjective: prescribe any output tuple of finite support, fix one central source value to zero, and solve successively to the right using the next surjective vertical tower power and to the left using the preceding horizontal tower power. In the sufficiently positive end the vertical maps are identities, and in the sufficiently negative end the horizontal maps are identities. Once past the prescribed output support, the successive choices are therefore uniquely given by multiplication by growing powers in the other direction, which annihilate any fixed tower element eventually. This constructs a true finite-support source preimage. It is also the algebra of [Gainullin Lemma 12, physical p. 9](https://arxiv.org/pdf/1411.1275#page=9), requiring no assumption of a standard-sphere source beyond the actual one-tower condition supplied here.

It follows that the full homology map \(D_i\) in the actual surgery cone is onto, so the filled \(HF^+\) is its kernel up to the homogeneous grading shifts. The projection of that full kernel to the sum of the actual reduced source quotients is onto, since any lifted tuple's output can be cancelled by a pure-tower source preimage. Its kernel is the pure-tower kernel. This is precisely the linear argument of [Gainullin Proposition 15, physical p. 12](https://arxiv.org/pdf/1411.1275#page=12) and remains valid with our actual IHS source. Its infinite filled tower maps to zero in that finite \(U\)-nilpotent sum because the infinite tower is \(U\)-divisible. Thus the filled *reduced quotient* also surjects onto that sum of reduced source pieces, regardless of any nontrivial extension between finite modules. Across the actual \(a\) rows each \(A_s\) occurs exactly \(b\) times (the indices \(bs,\ldots,bs+b-1\)), giving
\[
                \dim HF^+_{\rm red}(Y_{a/b}(R_\rho))
                       \ \ge\ b\sum_{s\in\mathbb Z}d_s\ \ge\ bR>0 .
\]
In particular every such genuinely positively signed filling is not an L-space over \(\mathbb F_2\).

## 2. Any alternative finite slope would be a positive slope in that very frame

The [actual odd unit interface-injected drill theorem](poincare-r03-every-actual-interface-injected-unit-exceptional-odd-opposite-lid-drill-is-hyperbolic.md) gives the actual \(R_\rho\)-exterior hyperbolic under precisely the supplied \(S\)-injection and unit-charge hypotheses, without assuming cap symmetry. In its true basis the reducing slope is \(\sigma=3\mu_\rho+\lambda_\rho\) by the signed correction-term theorem, and its filling is genuinely reducible: the two actual summands \(L_3^+\) and \(X\) are nontrivial since the latter has nonzero reduced Floer group. Any finite-group filling slope \(\alpha=a\mu_\rho+b\lambda_\rho\) has distance at most one from \(\sigma\) by [Boyer–Gordon–Zhang, *Reducible and finite Dehn fillings*, Theorem 1, physical p. 2](https://arxiv.org/pdf/0710.3786#page=2). The reducing slope itself has infinite group by its actual free product (the \(X\) group is infinite by the true non-L-space opposite theorem, and the order-three lens factor is nontrivial). Hence the distance is exactly one.

If \(\alpha\) is not the original meridian, choose its primitive sign with \(b>0\). The distance equation in this actual marked basis is
\[
                       |a-3b|=1.
\]
Therefore \(a/b=3\pm1/b>0\), including \(b=1\); the zero and negative slopes cannot be finite. It remains to rule out positive finite group. All primitive actual fills of this very old \(R_\rho\) are genuine double branched covers of links in known \(S^3\), by the [unconditional actual odd hyperelliptic restoring band theorem](poincare-r03-the-actual-exceptional-odd-opposite-lid-restoring-core-has-an-unconditional-hyperelliptic-band-quotient.md): its actual invariant solid torus has elliptic boundary action and the prescribed primitive filling can be glued equivariantly. This applies to the given actual core and the same marking, not to a different level knot.

By the [finite link-double-cover argument, §2](poincare-r03-every-nonmeridional-filling-of-the-actual-swapped-knot-in-an-integral-homology-l-space-has-infinite-group.md#2-finite-group-of-a-genuine-link-double-cover-forces-spherical-geometry), such a filling with finite group is spherical, by the actual known base sphere, orbifold sphere cuts and Boileau–Leeb–Porti. The part used here is the standalone actual branched-cover implication, not its subsequent \(\gamma\)-specific Floer estimate. Thus [Ozsváth–Szabó Proposition 2.3, physical pp. 11–12](https://arxiv.org/pdf/math/0303017#page=11) makes the actual filling an L-space, in particular over \(\mathbb F_2\). This contradicts §1 for the necessarily positive marked slope. The original meridian really restores the given finite \(Y\). This proves the unique finite slope in precisely the stated exceptional three-product chart; no simultaneous claim about arbitrary surgery or forcing this chart in the original is used.
