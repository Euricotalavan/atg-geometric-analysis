# The lower \(N2\) phase \(-1\) word is characteristic in the exact punctured rim group

Use the genuine reduced \(N2\) odd-disc punctured Dyck surface \(F^-\) and its literal rim \(J\). On the lower tree \((e_3,e_4)\), write \(b,x,w\) for the remaining \(e_1,e_2,e_5\) free generators after the actual odd face is capped, with the old \(J\) path based at the start of \(e_0\). In this **one rim-based chart**, define
\[
 B=w^{-1},\qquad E_0=b^{-1},\qquad c=xB,\qquad g=Bc^{-1}E_0c .
\]
Then there is a free basis \(A_*,B_*,g^{-1}\) of \(\pi_1(F^-)\) satisfying the literal equality
\[
                              J=[A_*,B_*]g^{-2}.
\]
In particular, if a genuine proper projected bridge in this marked chart is shown to have rim double coset \(\langle J\rangle g^{\pm1}\langle J\rangle\), then the [punctured Dyck bridge test](poincare-r03-native-N2-punctured-dyck-double-coset-certifies-a-characteristic-bridge.md), §§1–2, applies. This is **only** the lower phase-\(-1\) algebra test. It does not identify the actual lower complementary wave or its stem with \(g\), assert that this phase is realized, or use a word in the capped group in place of the genuine relative double coset.

## 1. The literal lower rim and a useful new basis

The actual [lower \(N2\) tape](poincare-r03-native-eight-hit-ribbon-roster-and-winding-four-exclusion.md), §§1 and 3, has odd face reading \(+1,-2,+3,-0,+5,-4\). On collapsing the genuine lower tree \(e_3,e_4\), its relation is \(b x^{-1}e_0^{-1}w=1\), so \(e_0=w b x^{-1}\). The actual \(J\) cycle starts at \(e_0\) and reads \(e_0 b x w\). Thus, with \(d=wb\) and \(u=d^{-1}x^{-1}\),
\[
                       J=w b x^{-1}b xw=d^2[u,b].
\]
The group here is still the free group of the uncapped \(F^-\); \(J\) was not killed. The changes are invertible: \(w=db^{-1}\), \(x=u^{-1}d^{-1}\). The definitions give
\[
 B=b d^{-1},\qquad c=u^{-1}d^{-1}b d^{-1},\qquad
 g=d\,u b^{-1}u^{-1}d^{-1}b\,d^{-1}.
\]
Put \(e=d^{-1}g d=u b^{-1}u^{-1}d^{-1}b\), \(P=u b^{-1}u^{-1}\), and \(r=b e^{-1}\). Then \(d=b e^{-1}P=rP\); in particular \(u,b,e\) are a free basis. Substitution into the literal rim gives
\[
 J=b e^{-1}u b^{-1}u^{-1}b e^{-1}b^{-1}
   =r[u,b^{-1}]e^{-2}r^{-1},\qquad r^{-1}g r=P e P^{-1}.
\]
Because \([P,u^{-1}]=[u,b^{-1}]\), the basis \(a=P,\ b_0=u^{-1},\ C=e^{-1}\) expresses \(r^{-1}Jr=[a,b_0]C^2\) and \(r^{-1}g^{-1}r=a C a^{-1}\). This basis is invertible: \(u=b_0^{-1}\), \(b=u^{-1}a^{-1}u\), \(e=C^{-1}\). The **same** conjugator \(r\) was used for the candidate and the actual rim.

## 2. An exact rim-preserving free-basis operation

In a free group with basis \(a,b_0,C\), set
\[
 U=b_0a^{-1}b_0^{-1},\quad V=C^2 b_0^{-1},\quad
 (A',B',C')=(aUa^{-1},aVa^{-1},aCa^{-1}).
\]
First \(U,V,C\) are a free basis with inverse \(b_0=V^{-1}C^2,\ a=b_0^{-1}U^{-1}b_0\). Simultaneous conjugation of that basis by the genuine element \(a\) is an automorphism, so \(A',B',C'\) are a free basis. Directly,
\[
 [U,V]=b_0a^{-1}b_0^{-1}C^2aC^{-2},
 \qquad [A',B'](C')^2=[a,b_0]C^2 .
\]
Thus this operation really fixes the entire based rim word whilst replacing the last basis letter by \(a C a^{-1}\).

Apply the operation to the basis of §1 and simultaneously conjugate its three outputs back by \(r\). Then \(A_*=r A'r^{-1}\), \(B_*=r B'r^{-1}\), and \(r C'r^{-1}=g^{-1}\), with \(J=[A_*,B_*]g^{-2}\) as an equality in the **literal** rim-based free group. This is the input to the relative bridge theorem if the actual geometric double coset is established. No relative homotopy or isotopy is invoked from a conjugacy in the closed Dyck group.
