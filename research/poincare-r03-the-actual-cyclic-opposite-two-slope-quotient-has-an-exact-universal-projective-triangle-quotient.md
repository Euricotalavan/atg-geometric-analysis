# Over an actual cyclic opposite, the common two-slope quotient has an exact projective triangle quotient

Keep the genuine marked opposite-lid chart and physical common two-slope quotient \(\Omega_\rho\) of the [actual length-four theorem](poincare-r03-the-actual-opposite-lid-common-two-slope-quotient-is-one-marked-length-four-relator-product.md). Suppose its supplied actual opposite group is the cyclic group \(C_N\) of order \(N\), allowing \(N=1\). This is a group hypothesis, not lens or sphere recognition. Use its actual cyclic generator \(B=[b]+[d]\), in multiplicative notation, and the real residue \(s\) such that \(b=B^{1-s},d=B^s\); for \(N=1\) any \(s\) gives the same word. Write \(A\) for the actual \(C_p\) generator of that theorem. Put
\[
                 r=\gcd(p,q+1),\qquad m=\gcd(N,2s-1).
\]
Then \(r,m\) are odd and coprime. The actual quotient \(\Omega_\rho\) has a natural marked quotient \(\Delta(r,m,2)\), through which **every** projective two-by-two representation over **any** field factors. When \(r=1\) or \(m=1\), this triangle quotient is trivial, so there is no nontrivial such representation over any field. When both exceed one, the marked triangle quotient itself has a faithful projective two-by-two action over \(\mathbb C\).

In particular, if the actual original group is finite and both \(r,m>1\), necessarily \(\{r,m\}=\{3,5\}\). In that row the actual \(\Omega_\rho\) is \(A_5\) for odd \(N\) and \(2I\) for even \(N\). If \(r=1\) or \(m=1\) and the original group is finite, the actual \(\Omega_\rho\) is trivial. These are constraints on the supplied marked quotient, without assuming that it detects triviality of an arbitrary original or that the two original factors inject.

## 1. The actual cyclic relator and its marked triangle quotient

By the stipulated cyclic group and the actual H-side generator calibration in the four-plate theorem, the presentation is precisely
\[
 Q=\langle A,B\mid A^p=B^N=1,\ A^q B^{1-s} A^{-1}B^s=1\rangle .
\]
The cyclic symbol \(B\) is the actual product \(bd\) in that cyclic factor. We do not change the signs of the two R-entries or choose different generators for the two H-entries. Since \(Q\) is a quotient of the actual integral homology sphere group, it is perfect. Equivalently its two abelianized coefficients are \(q-1\) and \(1\), and \(p,N\) are coprime with \(\gcd(p,q-1)=1\).

Impose \(A^r=B^m=1\). Then \(A^q=A^{-1}\), \(B^{1-2s}=1\). For clarity the exact unshortened relation when \(A^q=A^{-1}\) is
\[
                    (A B^{-s})^2=B^{1-2s},
\]
as follows by rearranging \(A^{-1}B^{1-s}=B^{-s}A\). Thus after the two extra relations it becomes \((A B^{-s})^2=1\). As \(m\mid 2s-1\), the exponent \(-s\) is a unit modulo \(m\). Changing the second generator to \(C=B^{-s}\) identifies the actual resulting quotient with
\[
                  \langle A,C\mid A^r=C^m=(AC)^2=1\rangle
                  =\Delta(r,m,2).
\]
When either odd order is one this presentation gives the trivial group. Reversing the ordering convention that changes \(s\) to \(1-s\) does not change \(m\); the assertion uses the supplied convention for the generators themselves.

## 2. Every projective two-by-two action in every characteristic

Let \(k\) be any field and compose a projective representation with its injective base change to \(\mathrm{PGL}_2(\overline k)\). We may check all vanishing relations there. Take determinant-one matrix representatives for the two projective generators over \(\overline k\), and use the same capitals for them in matrix equations. The original projective relation is
\[
        A^qB^{1-s}=\epsilon B^{-s}A,\qquad \epsilon^2=1 .
\]
This scalar is \(+1\) in characteristic two and one of the two usual signs otherwise. We never assume an honest lift of the whole group.

A nontrivial image is perfect and cannot be contained in a solvable group. In particular it cannot preserve a common line, whose stabilizer in \(\mathrm{PGL}_2\) is solvable. Neither generator can be projectively scalar, and if either one is diagonalized with distinct eigenlines then both off-diagonal entries of the other are nonzero.

If \(A\) is semisimple, diagonalize it to \(\operatorname{diag}(\alpha,\alpha^{-1})\), with two distinct eigenlines. For every signed integer \(j\), \(B^j=f_jB+e_j I\) for scalars \(f_j,e_j\), by Cayley–Hamilton and invertibility. The two off-diagonal entries in the displayed equation give, after cancelling the two nonzero respective entries of \(B\),
\[
       \alpha^{q+1} f_{1-s}=\epsilon f_{-s},
       \qquad
       \alpha^{-q-1} f_{1-s}=\epsilon f_{-s}.
\]
If one of the two \(f\)'s vanishes, both do, so \(B^{1-s}\) and \(B^s\) are scalar and \(B\) is scalar, a contradiction. Otherwise \(\alpha^{2(q+1)}=1\), precisely \(A^{q+1}=1\) projectively. This argument allows \(B\) to be unipotent and also applies in characteristic two.

If \(A\) is nonsemisimple, it is projectively nontrivial unipotent, so its projective order is the positive characteristic \(\ell\) and \(\ell\mid p\). In particular \(\ell\) is odd. Since \(\gcd(p,N)=1\), the nonidentity projective \(B\) is semisimple. Diagonalize a determinant-one representative of \(B\) to \(\operatorname{diag}(\beta,\beta^{-1})\) and choose the sign of the representative of \(A\) so \(A=I+J\), \(J^2=0\). Then \(A^q=I+qJ=qA+(1-q)I\) in this field. Comparing the two nonzero off-diagonal entries of \(A\) in the same exact equation gives
\[
                q=\epsilon\beta^{1-2s},\qquad
                q=\epsilon\beta^{2s-1}.
\]
Consequently \(q^2=1\) in \(k\); \(q=1\) is impossible because \(\ell\mid p\) and \(\gcd(p,q-1)=1\). Thus \(q=-1\) as a field scalar and again \(A^q=A^{-1}\) projectively. There is no omitted repeated-eigenline case: the remaining case is scalar and already excluded.

We have \(A^{q+1}=1\) projectively in every case of a nontrivial representation. Work now in the projective image and let \(L=A B^{-s}\). The true relation gives \(L^2=B^{1-2s}\). If this latter element is nonidentity, it commutes with both \(L\) and \(B\), hence its centralizer contains the whole image since \(A=L B^s\). The projective centralizer of a nonidentity element is solvable: for two distinct eigenlines it preserves the unordered pair, a torus normalizer; for a unique eigenline it preserves that line, a solvable triangular subgroup. This includes the involution and unipotent exceptional centralizers. Thus \(L^2=B^{1-2s}=1\), by perfection. The relations \(A^p=B^N=1\) now give \(A^r=B^m=1\). This proves the stated universal factorization, including trivial representations. Conversely every representation of the marked triangle gives one of \(Q\) by precomposition.

## 3. The finite-original register and the actual central sign

For \(r,m>1\), the classical triangle classification and its geometric action, e.g. [Bridson–Conder–Reid, §8, physical p. 18](https://people.maths.ox.ac.uk/bridson/papers/BCR/BCR2013.pdf#page=18), put these odd coprime triangle groups either in the hyperbolic case (a faithful subgroup of \(\mathrm{PSL}_2(\mathbb R)\)) or in the spherical case \(\{r,m\}=\{3,5\}\) (the icosahedral \(A_5\) subgroup of \(\mathrm{PSL}_2(\mathbb C)\)). No Euclidean triple \((r,m,2)\) has both \(r,m\) odd and coprime. Hence a finite actual original, whose quotient cannot map onto an infinite triangle, requires the stated icosahedral row or a trivial triangle. The [actual finite-original group list for this quotient](poincare-r03-the-actual-opposite-lid-common-two-slope-quotient-is-one-marked-length-four-relator-product.md#2-actual-h-homology-calibration-and-the-finite-original-consequence) gives \(Q\cong1,A_5,\) or \(2I\). Both nontrivial groups have a nontrivial projective two-by-two representation over \(\mathbb C\), for \(2I\) by its quotient \(A_5\). So when the marked triangle is trivial, the actual finite-original quotient is trivial as asserted.

In the icosahedral row, write \(\bar A,\bar B\) for the marked projective triangle generators, with \(\bar A\) of order \(r\), \(\bar B\) of order \(m\), and \(\bar A\bar B^{-s}\) a nontrivial involution. If \(N\) is even, choose the actual matrix lifts in the known binary icosahedral group: a lift \(A\) of odd order \(r\), a lift \(B\) of order \(2m\), so \(B^m=-I\). These exist because the two projective orders are odd. Then \(A^p=1\), \(B^N=1\), and \(A^q=A^{-1}\) because \(r\mid q+1\). The actual lift \(AB^{-s}\) of the involution has square \(-I\), as does every binary lift of a nontrivial projective rotation through \(\pi\). Also \(B^{1-2s}=-I\), since \((1-2s)/m\) is odd. These are precisely the original marked relation, so the lifts give a surjection of \(Q\) onto \(2I\): their images generate \(A_5\) and their subgroup contains \(-I\). In the finite-original case the quotient must therefore be \(2I\).

If \(N\) is odd, a surjection \(Q\to2I\) would project nontrivially to \(A_5\) and hence factor there through the marked triangle by §2. Under the assumed surjection the projected two generators generate \(A_5\), so the marked \(\bar A\bar B^{-s}\) is a nontrivial involution (if it were identity they would generate a cyclic group). But the actual \(2I\)-images of \(A\) and \(B\) both have odd order, since \(p,N\) are odd, so the projected equalities \(A^{q+1}=B^{1-2s}=1\) lift to true equalities in \(2I\): an element of odd order cannot be the nonidentity central \(-I\). The true relation would give \((AB^{-s})^2=1\), impossible for a lift of that involution. Thus in the finite-original case the actual quotient, which already surjects onto the triangle \(A_5\), is exactly \(A_5\).

In the actual finite-original icosahedral row, the original group is necessarily the abstract \(2I\). By the true double-slope quotient, \(N\) even means the actual original \(\sigma\)-class is the identity; \(N\) odd means its normal closure is the order-two center, so the class itself is the nonidentity center. If instead \(r=1\) or \(m=1\) and the original is \(2I\), the actual \(\sigma\)-class normally generates it and therefore cannot be central. All these are marked group consequences, not a recognition of the supplied \(Y\) or \(X_H\) as a particular manifold.
