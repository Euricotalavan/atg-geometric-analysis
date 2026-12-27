# The actual fibred genus-four negative parent in the branched fixed-index row has two exact lower monodromy polynomials and bounded vertical inertia

**R621 — actual lower negative symmetry is an essential hypothesis.** Retain the actual negative dihedral-axis parent and its fixed reciprocal index \(q_0\), in the specific row \(3\mid q_0\) of [the actual opposite isolated-point allocation](poincare-r03-the-actual-negative-axis-parent-has-a-rectangular-marked-cusp-a-two-dihedral-product-and-opposite-isolated-point-allocations.md) and [the actual strongly positive amphichiral order-two cycle](poincare-r03-in-the-actual-negative-parent-branched-fixed-index-row-the-order-two-cycle-is-a-strongly-positive-amphicheiral-knot-with-square-alexander-polynomial.md). Suppose the genuine cyclic-threefold upper and lower compact exteriors fibre with their common genus exactly four. Let \(A\) denote the lower homological monodromy for the compatible positive primitive meridional character, so its true upper counterpart is \(B=A^3\). Then
\[
\begin{split}
 \det(tI-A)&=f(t)^2,\\
 f(t)&=t^4-t^3-t^2-t+1\quad\text{or}\quad t^4-t^3+t^2-t+1=\Phi_{10}(t).
\end{split}
\]
Both matrices are semisimple over \(\mathbb Q\). The actual rational centralizer algebras of \(A\) and \(B\) are each \({\rm M}_2(K)\), with \(K=\mathbb Q[t]/(f)\). The actual vertical translation subgroup \(T_{\rm f}\) of the true negative-parent cusp has possible orders restricted as follows:
\[
 \begin{array}{c|c}
 f=t^4-t^3-t^2-t+1 & |T_{\rm f}|\in\{1,3\}\\
 f=\Phi_{10}& |T_{\rm f}|\in\{1,3,5,15\}.
 \end{array}
\]
These are upper bounds and exact necessary polynomial alternatives, not existence of any row. The argument is not asserted when \(3\nmid q_0\), because the lower negative symmetry must descend through the genuine marked threefold rotation.

## 1. Descend the actual exterior-point negative involution and pair the lower Alexander module

Use the actual fixed-index cusp meridian \(m=\widetilde\mu+q_0\widetilde\lambda\) and genuine longitude \(f_0=\widetilde\lambda\). In the supplied \(3\mid q_0\) row the true order-three rotation \(r\) is pure meridional translation \(\pm m/3\). The genuine upper reciprocal cap \(W_{q_0}\) is an IHS, with actual marked lower ordinary rotation quotient \(Y_{q_0}\) also an IHS, through the real cyclic branched cap \((z,w)\mapsto(z^3,w)\). On the genuine upper cap the negative exterior-point involution is \(\eta_e(z,w)=(-\overline z,-w)\), preserving the orientation of its true core. It conjugates the actual \(r\) to its inverse on the exterior by the exact cusp relation and on the true appended cap by this formula. Therefore \(\eta_e\) descends to a genuine negative involution on the actual lower IHS. In the marked lower cap coordinates \((Z,w)=(z^3,w)\), it is precisely \((Z,w)\mapsto(-\overline Z,-w)\), so it preserves the orientation of the actual lower core and the genuine smooth cyclic quotient chart. On the unchanged exterior the rotation covering is free. The two actual upper exterior fixed points of \(\eta_e\) descend to actual lower exterior fixed points; they have distinct images since two fixed points in the same \(r\)-orbit would imply a nonidentity \(r^{2j}\) fixes a regular exterior point. The quotient map there is a genuine local ordinary diffeomorphism. Thus the descended involution satisfies every hypothesis of [the portable negative paired rational Alexander theorem](poincare-r03-an-actual-negative-dihedral-axis-parent-has-paired-rational-alexander-elementary-divisors-and-a-square-polynomial.md), applied now to the actual lower oriented core in \(Y_{q_0}\). All actual lower rational Alexander elementary divisors occur in equal pairs, including their individual powers.

By [the common fibre theorem](poincare-r03-the-actual-cyclic-threefold-dihedral-axis-exteriors-fibre-together-with-equal-fibre-genus-at-least-two.md), the actual upper bundle is the time-three pullback of the lower one. Its actual integral homology is \(\mathbb Z\), as is that of the lower exterior. The ordinary Wang sequences of these genuine bundles imply
\[
            |\det(I-A)|=|\det(I-A^3)|=1 .
\]
The lower fibre has genus four and one boundary; its monodromy action is an integral symplectic \(8\times8\) matrix. The paired elementary-divisor theorem just applied gives \(\det(tI-A)=f(t)^2\) with a monic integral \(f\) of degree four, nonzero constant coefficient. Reciprocity of the symplectic characteristic polynomial gives reciprocity of \(f\), with the positive sign forced by \(f(1)\ne0\); a monic reciprocal quartic has constant coefficient one. Write \(f=t^4+a t^3+b t^2+a t+1\). The first genuine Wang equation gives \(f(1)=2+2a+b=\pm1\).

The factorization \(I-A^3=(I-A)(I+A+A^2)\) gives \(|\det(I+A+A^2)|=1\). For a primitive third root \(\zeta\), the determinant of this degree-two polynomial in \(A\) equals
\[
 \det(\zeta I-A)\det(\zeta^{-1}I-A)=\big(f(\zeta)f(\zeta^{-1})\big)^2 .
\]
Here \(f(\zeta)=(b-a-1)\zeta^2\) by \(1+\zeta+\zeta^2=0\). Hence \(b-a-1=\pm1\). If \(b=a\), the first equation becomes \(2+3a=\pm1\), with the only integral possibility \(a=b=-1\). If \(b=a+2\), it becomes \(4+3a=\pm1\), with the only integral possibility \(a=-1,b=1\). This gives exactly the two displayed quartics, without imposing an unjustified analogous resultant condition on the upper square root.

## 2. The actual rational centralizer fields

The second polynomial is the irreducible cyclotomic \(\Phi_{10}\); its field is \(K=\mathbb Q(\zeta_5)\). The first polynomial is irreducible as well. It has no rational root by its constant coefficient and its nonzero values at \(1,-1\). Any factorization into monic integral quadratics would have both constants \(+1\) or both constants \(-1\). In the positive-constant row, the two linear coefficients \(a_1,a_2\) would satisfy \(a_1+a_2=-1\), \(a_1a_2=-3\), which has no integral solution (discriminant \(13\)). In the negative-constant row the cubic and linear coefficients would be opposites, but here they are both \(-1\). Gauss's lemma then proves irreducibility.

Let \(\beta\) be a root of this first polynomial, and put \(y=\beta+\beta^{-1}\). Dividing the reciprocal quartic by \(\beta^2\) gives \(y^2-y-3=0\); hence \(K=\mathbb Q(\beta)\) contains the quadratic field \(\mathbb Q(\sqrt{13})\). The two real possibilities for \(y\) are \((1+\sqrt{13})/2>2\) and \((1-\sqrt{13})/2\in(-2,2)\). The quadratic equation for \(\beta\) consequently has two real roots in the first case and two nonreal conjugate unit-circle roots in the second. Thus the quartic field has mixed real/complex signature, so is not Galois over \(\mathbb Q\). It has exactly one quadratic subfield, the indicated \(\mathbb Q(\sqrt{13})\): two distinct quadratic subfields would have a biquadratic compositum of degree four, forcing the whole field to be Galois. Furthermore
\[
    \beta^3+\beta^{-3}=y^3-3y=y+3,\qquad
    \beta^3=(y^2-1)\beta-y=(y+2)\beta-y.
\]
These true field identities recover \(y\) and then \(\beta\) from \(\beta^3\), since \(y+2\ne0\). Therefore \(\mathbb Q(\beta^3)=\mathbb Q(\beta)\). In the cyclotomic alternative cubing a primitive tenth root is a field automorphism, and the same equality holds.

Each lower elementary divisor occurs an even number of times and the characteristic polynomial is exactly the square of one irreducible quartic. Its rational module must therefore be the direct sum \(K\oplus K\) with the lower matrix acting by multiplication by \(\beta\); the single larger elementary divisor \(f^2\) is excluded by the actual even pairing. This proves semisimplicity and centralizer \({\rm End}_K(K^2)={\rm M}_2(K)\) for \(A\). The actual upper \(B=A^3\) acts by multiplication by \(\beta^3\) on the same two summands; since \(\beta^3\) generates the same field, it too is semisimple with precisely the same rational centralizer algebra.

## 3. True vertical exterior inertia and the necessary order bounds

In the negative-parent row the whole actual vertical translation subgroup \(T_{\rm f}\) is cyclic, and if nontrivial fixes an actual interior geodesic pointwise, by [the actual full negative-row inertia theorem](poincare-r03-in-the-actual-negative-axis-parent-the-full-odd-translation-inertia-and-all-reciprocal-quotient-homologies-are-exactly-marked.md). It is an odd group by the genuine cusp theorem. Thus for every prime power \(p^e\) dividing its order, the actual order-\(p^e\) translation fixes a true interior point and acts trivially on the primitive upper free homology. The [actual fixed-point monodromy-centralizer theorem](poincare-r03-every-actual-odd-translation-fixing-a-point-in-a-fibred-dihedral-axis-parent-forces-cyclotomic-torsion-in-its-monodromy-centralizer.md) gives an actual order-\(p^e\) matrix in the integral centralizer of the upper \(B\). In the rational centralizer \({\rm M}_2(K)\) it acts \(K\)-linearly on \(K^2\). Such a matrix has at least one eigenvalue of order \(p^e\), since its minimal polynomial divides the separable polynomial \(X^{p^e}-1\) and its exact order is the least common multiple of the eigenvalue orders. Necessarily
\[
                     [K(\zeta_{p^e}):K]\le2 .
\]

For the first quartic field \(K\), its intersection with the abelian Galois cyclotomic field \(\mathbb Q(\zeta_{p^e})\) is a Galois subfield of \(K\). By its non-Galois signature and unique quadratic subfield it has degree at most two, and a nontrivial intersection must be \(\mathbb Q(\sqrt{13})\). Hence \([K(\zeta_{p^e}):K]\ge\varphi(p^e)/2\). All \(p\ge7\) and all \(p=3,e\ge2\) or \(p=5,e\ge2\) violate the necessary upper bound. For \(p=5,e=1\), the single quadratic subfield of \(\mathbb Q(\zeta_5)\) is \(\mathbb Q(\sqrt5)\), not the real \(\mathbb Q(\sqrt{13})\); therefore the intersection is trivial and the required degree is four, also impossible. This leaves only \(p=3,e=1\).

For the cyclotomic quartic \(K=\mathbb Q(\zeta_5)\), if \(p\ne5\) the coprime conductor compositum has degree \(\varphi(5p^e)=4\varphi(p^e)\) over \(\mathbb Q\). Thus \([K(\zeta_{p^e}):K]=\varphi(p^e)\le2\) gives only \(p=3,e=1\). For \(p=5\) the extension degree is \(\varphi(5^e)/4=5^{e-1}\le2\), allowing only \(e=1\). Because the actual \(T_{\rm f}\) is odd and cyclic, these prime-power restrictions yield the two stated order rosters, with no sufficiency or geometric occurrence assertion. \(\square\)
