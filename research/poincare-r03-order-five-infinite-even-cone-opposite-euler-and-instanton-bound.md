# The actual infinite even-cone opposite has small homology relative to its cone order

Use the genuine order-five connected four-cuff planar chart in the original closed simply connected least-genus-three manifold \(M=Z(m)\). Suppose its actual opposite \(N_B\) is infinite and noncyclic. The [actual three-hit sector theorem](poincare-r03-infinite-opposite-order-five-planar-cap-has-marked-two-three-seifert-filling.md) gives the marked Seifert fibration over \(S^2(2,3,p)\) with \(p\ge6\), and the [actual hyperbolicity theorem](poincare-r03-infinite-opposite-cap-lifted-sector-flow-forces-hyperbolic-exterior.md) gives hyperbolicity of the entire original exterior. Write \(s=|H_1(N_B;\mathbb Z)|\). If \(p\) is even, then \(s\) is even and
\[
                              0<s\le p-6.
\]
In particular \(p=6\) is impossible. In the actual marked order-five chart \(p=10,12\) are also impossible, and \(p=8\) requires \(s=2\). No assertion is made here excluding \(p=8\), any odd \(p\), or the whole infinite branch.

## 1. Euler number, left orderability, and the genuine reducing slope

Use the actual sphere-based Seifert fibration of \(N_B\) and its genuine cone orders \(2,3,p\), with normalized coefficients \(1,\beta_3,\beta_p\), where \(\beta_3\in\{1,2\}\) and \(\gcd(\beta_p,p)=1\). Choose the usual oriented sphere-section convention with rational Euler number, up to global sign,
\[
                   e=e_0+\frac12+\frac{\beta_3}{3}+\frac{\beta_p}{p},
                 \qquad e_0\in\mathbb Z.
\]
Abelianizing the marked Seifert presentation gives three rows \(\alpha_i x_i+\beta_i h=0\) and the row \(\sum_i x_i=e_0h\), with \(h\) the regular fibre and \((\alpha_1,\alpha_2,\alpha_3)=(2,3,p)\). Their determinant has absolute value \(6p|e|\), so \(s=6p|e|\). Here the first homology is finite, since the actual \(Z(c)\) has cyclic first homology with the genuine nonzero finite direct summand of the selected lens \(N_A=L(5,2)\). Thus \(e\ne0\). This is the ordinary orbifold Euler number in [Neumann, lectures on Seifert manifolds, §3 and Proposition 3.1](https://www.math.columbia.edu/department/neumann/preprints/neumann_lectures%20on%20seifert%20manifolds.pdf#page=24); it is *not* an Euler number of a fibre-degree cover.

Suppose \(\pi_1(N_B)\) is left-orderable. The genuine closed orientable Seifert rational homology sphere with infinite group satisfies [Boyer–Rolfsen–Wiest, Theorem 1.3](https://arxiv.org/pdf/math/0211110#page=2), so its actual fibration admits a horizontal foliation. The base is an orientable Euclidean triangle orbifold for \(p=6\), with its genuine finite torus cover from the translation subgroup, or a compact orientable hyperbolic triangle orbifold for \(p>6\), with a finite orientable surface cover from a torsion-free finite-index subgroup of its triangle group. Pull back the fibration along that base cover of degree \(d\); the genuine total-space cover has fibre degree one and gives an ordinary oriented circle bundle over the covering surface \(S\). The lifted foliation stays transverse to its circle fibres. Its ordinary Euler number is \(de\) by rational Euler-number naturality under a base cover, and \(\chi(S)=d\chi_{\rm orb}(S^2(2,3,p))\), either by a lifted orbifold cell decomposition or by the triangle-area formula (in the Euclidean case both sides are zero). [Wood, *Bundles with totally disconnected structure group*, Theorem 1.1](https://www.e-periodica.ch/cntmng?pid=com-001%3A1971%3A46%3A%3A24#page=2) applies to the *transverse foliation of the oriented circle bundle*, and gives
\[
 |de|\le-\chi(S)
       =d\left(\frac16-\frac1p\right).
\]
In particular it gives zero Euler number on the genuine torus cover when \(p=6\). Dividing by \(d\) and using the determinant yields the necessary inequality \(s\le p-6\) whenever the actual group is left-orderable.

If \(p\) is even, \(s\) is even either by the determinant or by the base triangle quotient onto \(C_2\) (send the order-two and order-\(p\) generators to the nonzero class, the order-three generator to zero). If instead \(s>p-6\), the implication just proved makes \(\pi_1(N_B)\) not left-orderable. [Alfieri–Baldwin–Dai–Sivek, Corollary 1.4](https://arxiv.org/pdf/2010.03800#page=2) then makes the genuine \(N_B\) an instanton L-space in either orientation. The true lens is also an instanton L-space, and framed Künneth gives the instanton L-space \(Z(c)=N_A\#N_B\) of even order \(5s\). This is a genuine integral reducing surgery: the actual meridional filling is \(M\), the slopes have distance one, and the true cap sphere is essential since both summands have nontrivial fundamental group. The [even-order reducing instanton obstruction](poincare-r03-even-order-reducing-instanton-l-space-filling-and-finite-planar-opposite-obstruction.md), §§1–2 in its portable actual hyperbolic-exterior form, contradicts this even coefficient, as \(M\) has rank-one framed instanton homology from simple connectivity. Hence \(s\le p-6\) for even \(p\).

## 2. Small even orders in the original marked chart

The determinant expression, with its overall sign discarded only after the complete row calculation, is
\[
                 s=\left|6p e_0+(3+2\beta_3)p+6\beta_p\right|.
\]
It gives \(\gcd(s,p)=\gcd(6,p)\). For even \(p\), \(\beta_p\) is odd and \(3+2\beta_3\) is odd, so \(p\equiv2\bmod4\) gives \(s\equiv0\bmod4\), whereas \(p\equiv0\bmod4\) gives \(s\equiv2\bmod4\). These congruences are unchanged by the exterior orientation sign.

Independently the [genuine sector linking theorem](poincare-r03-marked-third-primitive-planar-rim-gives-annular-or-mobius-filling.md), §§4–5, gives \(s e_A^2\equiv\pm2\bmod5\) for the actual core projection coefficient \(e_A\in\{-1,3\}\) in the selected lens. Its square is \(1\) or \(-1\) mod five, so \(s\equiv\pm2\bmod5\). At \(p=8\), the bound and positive even parity require \(s=2\). At \(p=10\), \(0<s\le4\) and \(4\mid s\) force \(s=4\), impossible mod five. At \(p=12\), \(0<s\le6\) and \(\gcd(s,12)=6\) force \(s=6\), also impossible mod five. These are necessary conditions on a true marked filling, not an existence or recognition conclusion.


## 3. Exact normalized foliation window for even \(p\)

There is a sharper condition on the actual Seifert data, not just the homology order. For even \(p\) the actual \(\pi_1(N_B)\) must be left-orderable: otherwise the same ABDS criterion and true even reducing instanton L-space comparison in §1 directly contradict the actual original filling. Thus its actual fibration has a horizontal foliation by Boyer–Rolfsen–Wiest Theorem 1.3.

Use the normalized Seifert invariants in [Boyer–Rolfsen–Wiest, Theorem 5.4, printed p. 21](https://arxiv.org/pdf/math/0211110#page=21), which explicitly includes three cone points. Write them as \(b;\,1/2,\beta_3/3,\beta_p/p\), with the same normalizations as §1. For three cones the middle range \(-(3-2)\le b\le-2\) is empty. The other alternatives are \(b=-1\), or \(b=-2\) with all three coefficients complemented. Reversing the orientation of the Seifert description, when necessary, replaces \(b\) by \(-3-b\) and the three fractions by their complements; it does not change the group, the homology order, or the already fixed original surgery coefficient used for the slope argument. Thus one may describe the actual opposite up to orientation with \(b=-1\) and use the exact strict condition: after matching the three fractions in some order with
\[
                         a/m,\quad (m-a)/m,\quad 1/m
\]
for coprime \(0<a<m\), each fraction must be strictly smaller than its threshold.

The \(1/2\) cannot take \(1/m\), even for \(m=2\). If \(\beta_3/3=2/3\), neither of these first two fractions can take \(1/m\), but their sum exceeds the sum one of the complementary thresholds. Thus \(\beta_3=1\). The fraction \(1/3\) could take \(1/m\) only for \(m=2\), when the other two thresholds are both \(1/2\), still impossible for \(1/2\). It follows that \(1/2,1/3\) take the two complementary thresholds, and \(\beta_p/p\) takes \(1/m\). Those first two matches require \(m\ge5\): \(m=2\) already failed, \(m=3\) supplies one threshold only \(1/3\), and \(m=4\) supplies either a threshold \(1/4\) or two thresholds \(1/2\). Therefore \(\beta_p/p<1/m\le1/5\). Conversely \(m=5,a=3\) gives the required strict matches \(1/2<3/5,\ 1/3<2/5,\ \beta_p/p<1/5\), so this is the exact horizontal-foliation condition in the chosen orientation description. It is not a sufficiency condition for the original carrier.

In particular, the genuine even-\(p\) opposite in the chart necessarily has a description
\[
       b=-1,\qquad \beta_3=1,\qquad
       0<\beta_p<p/5,\quad \gcd(p,\beta_p)=1,\quad \beta_p\ne p/6 .
\]
The last exclusion records the actual finite \(H_1\), since otherwise the genuine Euler number would vanish. Independently its signed linking still requires \(s\equiv\pm2\bmod5\), while now the actual determinant becomes \(s=|6\beta_p-p|\). No restriction on an odd-\(p\) opposite is obtained by this argument.
