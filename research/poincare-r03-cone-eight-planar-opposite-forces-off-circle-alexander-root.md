# The genuine cone-eight opposite forces an off-circle Alexander root

Keep the actual original simply connected least-genus-three connected four-cuff planar rank-three chart with selected genuine \(N_A=L(5,2)\), and genuine infinite opposite of actual cone order \(p=8\). Then the genuine original knot \(K\), in its own integral homology sphere, has an Alexander root not on the unit circle. In fact at least one root lies outside the union of the unit circle and the negative real axis. This is a necessary root restriction, not an exclusion of the cone-eight chart.

The [true small-cap APS signature theorem](poincare-r03-small-left-orderable-planar-opposites-signature-root-and-genus-restrictions.md), §§1–2, gives the actual Alexander exponent breadth at least 14. It uses the genuine \(s=2\) and the correctly oriented cap \(N_B=-S^3_{-2}(T_{2,3})\), with the trefoil right-handed and the actual original surgery \(+10\). This same cap is positive \(+2\) surgery on the left-handed trefoil in genuine standard \(S^3\); this is an auxiliary orientation model only. Its Alexander polynomial equals the right trefoil's, and the [Wu convention of the original Casson comparison](poincare-r03-mixed-nonorderable-order-five-opposite-casson-affine-restriction.md), §2, gives
\[
        \lambda(N_B)=\mathfrak s(1,2)-2/2=-1.
\]
The actual \(N_A\) term is zero, the old integral homology sphere has Casson invariant zero by simple connectivity, and the true coefficient-ten surgery therefore gives
\[
        a_2(K)=\frac{10}{2}\bigl(\mathfrak s(1,10)-\lambda(N_B)\bigr)
                    =5(3/5+1)=8 .
\]
Here \(a_2\) is the coefficient of \(x^2\) in the genuine normalized \(\Delta_K(e^x)\), equivalently \(\Delta_K''(1)/2\); the two expressions agree by symmetry.

By the [true mixed character theorem](poincare-r03-infinite-planar-opposite-regular-fibre-characters-and-mixed-cyclotomic-factors.md), §2, the actual normalized polynomial is divisible by the centred factor \(t^{-2}\Phi_{10}(t)\). Put
\[
 Q(t)=\frac{\Delta_K(t)}{t^{-2}\Phi_{10}(t)},\qquad z=t+t^{-1}-2.
\]
Monic division by the ordinary cyclotomic factor after monomial shifts shows \(Q\in\mathbb Z[t,t^{-1}]\); this actual quotient is symmetric and \(Q(1)=1\). Write its extreme exponents as \(\pm h\). The breadth lower bound gives \(h\ge5\). Every symmetric integral Laurent polynomial with extremes \(\pm h\) is an integer polynomial of degree \(h\) in \(z\): repeatedly subtract an integer multiple of \(z^j\) to cancel the highest and lowest coefficients, since \(z^j\) has coefficient one at both extremes. Under \(t=e^x\), \(z=x^2+O(x^4)\), and the centred \(\Phi_{10}\) is \(1+3z+z^2\). Thus the constant and linear coefficients of the actual \(Q\) in \(z\) are 1 and 5.

Suppose all the actual roots of \(\Delta_K\) lie on the unit circle or the negative real axis. The same holds for \(Q\). No root is \(1\) by normalization and none is \(-1\) by the [actual branched-cover determinant](poincare-r03-even-cone-opposite-actual-double-branched-cover-three-summand-surgery.md), §2. After shifting \(Q\) by \(t^h\), its ordinary polynomial has nonzero constant and degree \(2h\), so every root is nonzero and occurs in a reciprocal pair with the same multiplicity. Each pair \(\{u,u^{-1}\}\), counted with its multiplicity, contributes the normalized factor
\[
 \frac{t+t^{-1}-u-u^{-1}}{2-u-u^{-1}}
       =1+wz,\qquad w=(2-u-u^{-1})^{-1}>0 .
\]
Positivity follows either from \(u+u^{-1}=2\cos\theta<2\) on the unit circle away from 1, or \(u+u^{-1}\le-2\) on the negative real axis. There are exactly \(h\) such factors, with normalization determined by \(Q(1)=1\). Consequently \(\sum_{j=1}^h w_j=5\) and \(\prod_{j=1}^h w_j\) is a positive integer, the true leading coefficient in \(z\). By AM–GM,
\[
                          1\le\prod_{j=1}^h w_j\le(5/h)^h .
\]
Since \(h\ge5\), equality is required, \(h=5\), and every \(w_j=1\). At \(t=-1\) one has \(z=-4\) and \(t^{-2}\Phi_{10}(t)=5\). This forces \(|\Delta_K(-1)|=5\cdot3^5=1215\), contrary to the actual value 15. The asserted root restriction follows, with no recognition of the original manifold or general exclusion of surviving left-orderable caps.
