# A marked Hopf comparison removes the unit-numerator requirement from the cross-one Casson gate

Keep an actual genus-two distance-three closest path with opposite nonseparating meridian endpoints, in an original **simply connected** closed oriented \(M\). Suppose both actual cross charges have absolute value one. The actual double probe \(W(u,v)\) is then a literal \(S^3\), with actual filling cores \(L^*=K_A^*\cup K_B^*\). In its actual preferred meridian-longitude bases write the old restorations as \(p_A/q_A,p_B/q_B\), with \(q_A,q_B>0\). Let \(\ell^*=\operatorname{lk}(K_A^*,K_B^*)\), and suppose the old \(B\)-restoration is unit, \(q_B=1\). Thus \(q_A=n_A\) is the other true cap distance. Write
\[
 \epsilon=p_Ap_B-q_A(\ell^*)^2\in\{1,-1\}.
\]
Let \(M_0\) be the genuine filling of the reference link \(T(2,2\ell^*)\) with the *same* signed preferred-basis slopes. Orient the reference link as the closure of the parallel-oriented signed two-strand braid; take the unlink at \(\ell^*=0\). It has the same oriented linking and both its components are actual unknots. Then
\[
             p_A\,a_2(K_B^*)\equiv-\epsilon\,\lambda(M_0)\pmod{n_A}.
\]
Here \(\lambda\) is the integral Casson invariant and \(a_2\) is the second Conway coefficient. The readout \(\lambda(M_0)\) is determined by the displayed framings and the reference link, not by any recognition oracle for \(M\).

In particular when \(|\ell^*|=1\), the reference is the signed Hopf link and yields a **literal** \(S^3\); hence \(n_A\mid a_2(K_B^*)\) with **no** unit-numerator assumption. The same divisibility holds at linking zero. Thus \(|a_2(K_B^*)|=1\) in either of those linking cases makes the other old restoration unit. This is a marked necessary test, not a generic bound or an original-manifold recognition statement.

## 1. Keep the actual meridians and positive denominators

By the [real two-probe connected sum](poincare-r03-the-two-actual-distance-three-probe-fillings-give-a-marked-genus-one-connected-sum.md), the double probe is the actual sum of two genus-one fillings; the two geometric meridional intersections there are the absolute cross charges after capping. Each is one, giving an actual genus-one cancellation to a sphere on both sides. The new core exteriors taken together are precisely the same \(W\), with their new meridians the physical probe slopes. The old original manifold is the two named original restorations on this link exterior.

The preferred bases can be calculated by the actual boundary homology transfer in the [signed unit-side comparison, §1](poincare-r03-the-actual-unit-side-return-has-a-signed-casson-divisibility-gate.md). Its peripheral calculation uses no unit numerator: in those names the old restorations have pairs \((\eta r_B,-w_A)\), \((\eta r_A,-w_B)\), where \(\eta=\pm1\) is the determinant of the old-to-new meridian comparison, and the actual linking is \(\eta\ell\). Multiply each pair independently by \(-1\) if necessary to make its second entry positive. This does not change an unoriented filling slope or the oriented linking of the already fixed link cores. In particular \(q_i=|w_i|\) is exactly the old geometric cap distance. In \(H_1(W)\) in the actual new meridian basis the surgery columns are
\[
 \binom{p_A}{q_A\ell^*},\qquad \binom{q_B\ell^*}{p_B}.
\]
Their cokernel is the original \(H_1(M)=0\), so their signed determinant is \(\epsilon=\pm1\); in particular \(\gcd(p_A,q_A)=1\) also follows from the determinant. The reference has exactly the same columns in its own genuine preferred meridian basis, and is therefore also an integral homology sphere. Both signatures in the Casson comparison are the signature of the *same symmetric rational matrix* \(\left(\begin{smallmatrix}p_A/q_A&\ell^*\\\ell^*&p_B/q_B\end{smallmatrix}\right)\), with determinant \(D=\epsilon/(q_Aq_B)\); no orientation change or sign of surgery is being suppressed.

## 2. Subtract the two genuine rational surgery formulas

Use [Ito, Theorem 1.5 and its definitions, physical pp.2–3](https://arxiv.org/pdf/2103.15277#page=2). In this convention \(\lambda_w/2\) on integral homology spheres is the integral Casson invariant; see also [Ichihara–Jong, physical p.3, §1](https://arxiv.org/pdf/2506.02682#page=3). The matrices, signatures, Dedekind terms and all terms depending only on the two rational framings and the linking are identical for the two actual surgeries. The unknotted reference components have \(a_2=0\). The only remaining two-component term in Ito is the difference in \(2v_3\); his explicit Conway expression gives
\[
       2\bigl(v_3(L^*)-v_3(L_0)\bigr)
        =\ell^*\bigl(a_2(K_A^*)+a_2(K_B^*)\bigr)
          -\bigl(a_3(L^*)-a_3(L_0)\bigr)\in\mathbb Z .
\]
Here \(a_3\) is the third Conway coefficient and the link-only constant involving the linking cancels exactly. Multiply the subtracted formula by \(q_Aq_B\). With the just-computed signed determinant this gives
\[
 \begin{aligned}
 \epsilon\bigl(\lambda(M)-\lambda(M_0)\bigr)
    &=q_Ap_B a_2(K_A^*)+q_Bp_A a_2(K_B^*)\\
    &\quad +q_Aq_B
       \bigl[\ell^*(a_2(K_A^*)+a_2(K_B^*))
                    -(a_3(L^*)-a_3(L_0))\bigr].
 \end{aligned}
\]
Every bracketed quantity here is integral, not a rational expression being reduced modulo the cap distance. The original simply connected \(M\) has \(\lambda(M)=0\) because its irreducible \(SU(2)\) representation set is empty, as in [Taubes, §5](https://projecteuclid.org/journals/journal-of-differential-geometry/volume-31/issue-2/Cassons-invariant-and-gauge-theory/10.4310/jdg/1214444327.pdf#page=22), without recognizing it as \(S^3\). Now \(q_B=1\) and reduction modulo \(q_A=n_A\) gives the stated congruence.

At \(|\ell^*|=1\) the signed Hopf exterior is genuinely \(T^2\times I\). The two attached solid tori therefore make the actual genus-one splitting of \(M_0\). Their meridian intersection is one (its magnitude is the first homology order already calculated); this is the literal sphere cancellation, so \(\lambda(M_0)=0\). At \(\ell^*=0\), \(|p_Ap_B|=1\) and the unlink reference is the actual sum of two determinant-one genus-one fillings, again a literal sphere. Since \(p_A\) is a unit modulo \(q_A\), the divisibility follows in both cases. When the reference is another integral homology sphere, its Casson invariant may instead contribute a nonzero residue.
