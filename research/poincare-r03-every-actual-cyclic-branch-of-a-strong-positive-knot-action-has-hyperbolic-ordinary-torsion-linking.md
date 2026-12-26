# Every actual cyclic branch of a strong-positive knot action has hyperbolic ordinary torsion linking

**R571 — all genera, all genuine branch degrees, including resonance.** Supply an actual smooth knot in an oriented integral homology sphere, and a genuine smooth orientation-reversing involution which preserves the knot and acts freely on it. For every actual positive full cyclic branch degree \(m\), its ordinary nonsingular symmetric torsion linking form
\[
 b:T\times T\longrightarrow\mathbb Q/\mathbb Z,\qquad
 T=\operatorname{Tor}H_1(W_m;\mathbb Z),
\]
is hyperbolic: the actual finite group has two complementary self-annihilating subgroups. In contrast to the [integral genus-two transfer](poincare-r03-every-actual-cyclic-branched-cover-of-a-genus-two-strong-positive-knot-has-a-hyperbolic-torsion-linking-form.md), the halves below need not be simultaneously preserved by the actual deck generator and the lifted symmetry. No integral Laurent-module splitting, geometric splitting, or slice property follows. No rational-homology-sphere or Alexander root-regularity hypothesis is needed.

## 1. The actual finite action register and invertible deck differences

Let \(A\) be the genuine integral Alexander module and \(\Delta\) its actual reciprocal order normalized by \(\Delta(1)=1\). As in the [actual all-degree branched homology transfer](poincare-r03-every-actual-cyclic-branch-of-a-strong-positive-knot-action-has-doubled-integral-homology-even-at-alexander-root-resonance.md), the actual cycle projection followed by the meridional branch cap identifies \(H_1(W_m;\mathbb Z)\) with \(A/(t^m-1)A\). The supplied involution has an actual lifted involution \(U\) of \(W_m\), extending the lift fixing a chosen genuine exterior fixed point; on this group \(U^2=1\) and \(Ut=t^{-1}U\). The deck generator \(t\) is orientation preserving and \(U\) orientation reversing. Hence on the actual finite torsion subgroup
\[
 b(tx,ty)=b(x,y),\qquad b(Ux,Uy)=-b(x,y).
\]
The pairing is perfect on torsion by actual integral Poincaré duality and the Bockstein, including when \(H_1(W_m;\mathbb Z)\) has positive rank. The usual integral primary decomposition is orthogonal.

Since the actual integral Alexander module is annihilated by \(\Delta\), the identity \(\Delta=1+(t-1)c(t)\) with \(c(t)\in\mathbb Z[t^{\pm1}]\) gives the actual inverse \(-c(t)\) of \(t-1\) on \(A\), hence on its quotient and on its finite torsion subgroup. The inverse preserves all primary subgroups. This argument works at every actual branch degree, also when \(\Delta\) and \(t^m-1\) have a common root.

## 2. Exact isotropic complementary halves at odd primes and at two

For an odd prime \(\ell\) the actual \(\ell\)-primary torsion \(T_\ell\) has the direct eigenspace decomposition \(E_\ell^+\oplus E_\ell^-\) of \(U\), using the idempotents \((1\pm U)/2\) since multiplication by two is invertible on this finite group. If \(x,y\) belong to the same eigenspace, then \(b(x,y)=b(Ux,Uy)=-b(x,y)\). The value has odd-primary order, so it is zero. Both genuine halves are isotropic.

On the actual 2-primary torsion \(D=T_2\), let
\[
 w=t-t^{-1},\qquad s=t+t^{-1}.
\]
The operator \(t+1=(t-1)+2\) is invertible because \(t-1\) is invertible and the commuting product \(2(t-1)^{-1}\) is nilpotent on this finite 2-group. The usual finite alternating geometric series in that product is the explicit inverse of \(1+2(t-1)^{-1}\). Therefore \(w=t^{-1}(t-1)(t+1)\) is invertible. Also \(s=w+2t^{-1}\) is invertible by the same nilpotence argument. These are actual automorphisms of the finite primary group, not formal division in an arbitrary coefficient ring. The relations with the genuine involution are \(Uw=-wU\), \(Us=sU\); their inverses have the corresponding relations.

Put \(E=\ker(U-1)\subset D\). For any \(x\in D\) define
\[
 y=w^{-1}(x-Ux),\qquad z=x-ty.
\]
Then \(Uy=-w^{-1}(Ux-x)=y\). Also
\[
 Uz=Ux-t^{-1}y=x-wy-t^{-1}y=x-ty=z .
\]
Thus \(y,z\in E\), and \(D=E+tE\). The expression is unique: if \(z+ty=0\) with \(z,y\in E\), applying \(1-U\) gives \(wy=0\), hence \(y=0=z\). This proves the actual direct sum \(D=E\oplus tE\), without dividing by two on \(D\).

For any \(x,y\in E\), the anti-isometry and actual \(Ut=t^{-1}U\) imply
\[
 b(x,ty)=-b(Ux,Uty)=-b(x,t^{-1}y),
\]
so \(b(x,sy)=0\). The operator \(s\) and its inverse commute with \(U\), so \(s\) maps \(E\) bijectively onto \(E\). Therefore \(b(E,E)=0\). The actual deck isometry now also gives \(b(tE,tE)=0\). This separately handles the ordinary linking pairing at the prime two; one has not inferred its isotropy merely from skew-symmetry or from a doubled finite group.

Take the first global half to be the sum of the odd positive eigenspaces and \(E\); the second to be the sum of the odd negative eigenspaces and \(tE\). The actual finite group is their direct sum, and each is isotropic by primary orthogonality and the preceding proofs. Perfectness implies that either half equals its annihilator and that the cross pairing is the perfect evaluation pairing of the two finite dual groups. This is precisely hyperbolicity of the **ordinary** symmetric torsion linking form. In particular each actual prime-power torsion elementary divisor occurs with even multiplicity, independently confirming that part of the earlier resonant homology transfer by a finite-action argument which does not use equivariant bounding-chain cancellation.

This result is in the classical setting of strong positive amphicheirality; see [Hartley–Kawauchi, *Polynomials of Amphicheiral Knots*, Math. Ann. 243 (1979), 63–70](https://gdz.sub.uni-goettingen.de/download/pdf/PPN235181684_0243/PPN235181684_0243.pdf#page=70), and compare [Friedl–Miller–Powell, *Linking forms of amphichiral knots*, arXiv:1706.07940](https://arxiv.org/abs/1706.07940) for two-fold branched linking obstructions without this actual positive involution. No novelty or unrestricted integral Blanchfield hyperbolicity claim is made. The proof here concerns the actual ordinary linking form in any supplied oriented integral homology sphere and every genuine full cyclic branch, even at root resonance. \(\square\)
