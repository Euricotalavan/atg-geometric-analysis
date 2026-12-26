# The actual determinant-localized real Alexander half has a perfect alternating Blanchfield form

**R569 — genuine marked real-module form, with no division by two.** Use the supplied actual strong positive knot action in an integral homology sphere and the notation of the [actual determinant-localized marked Alexander descent](poincare-r03-the-actual-alexander-module-descends-to-the-real-deck-subring-after-inverting-its-determinant.md). Thus \(d=|\Delta(-1)|\) is the actual nonzero odd determinant, \(R=\mathbb Z[1/d]\), \(\Lambda_R=R[t,t^{-1}]\), \(S=R[s]\) with \(s=t+t^{-1}\), \(M=A\otimes R\) is the actual Alexander module, and \(B=M^U\) is the invariant half for the actual involutive lift \(U\) inverting \(t\). Then \(B\) carries a nonsingular alternating \(S\)-bilinear pairing
\[
                 C_{\rm re}:B\times B\longrightarrow
                     \mathbb Q(s)/S ,
\]
obtained from the actual integral Blanchfield pairing by determinant localization and division by the genuine invertible anti-invariant deck element \(t-t^{-1}\) on its value subgroup. The construction also works over \(\mathbb Q\) and over \(\mathbb F_\ell\) for every prime \(\ell\nmid d\), using their genuine manifold coefficient pairings. In particular the actual invariant half over \(\mathbb Q[s]\), or over \(\mathbb F_\ell[s]\) at such a prime, has each primary elementary divisor occurring with even multiplicity. For every true full cyclic branch \(W_m\),
\[
 b_1(W_m)\equiv0\pmod4,\qquad
 \dim_{\mathbb F_\ell}H_1(W_m;\mathbb F_\ell)\equiv0\pmod4
                     \quad(\ell\nmid d).
\]
This is not a claim that the invariant half over the integral non-PID \(S\) is a module direct double. A separate integral torsion-linking argument will be needed for exact prime-power elementary divisors of the actual branch groups.

## 1. Actual real-valued form and its alternating diagonal

Take the symmetric Laurent normalization of the genuine integral Alexander order, multiplying by a Laurent unit if necessary. It is then \(\Delta(t)=\Delta_0(s)\), \(\Delta_0\in\mathbb Z[s]\), since the Laurent inversion-invariant ring is the real polynomial subring (use the unique \(1,t\) expression in the marked descent theorem). It retains \(\Delta(1)=1\) and has odd absolute value \(d\) at \(-1\). The actual integral Blanchfield pairing of the genuine zero cap, as in the [integral and prime-field alternating theorem, §1](poincare-r03-a-genuine-strong-positive-knot-action-doubles-the-alexander-module-over-every-prime-field.md), is hermitian and nonsingular. Write its localization as
\[
       \mathcal B:M\times M\longrightarrow F/\Lambda_R,
                              \qquad F=\mathbb Q(t),
\]
linear in the first variable and Laurent-conjugate-linear in the second. This is the localization of the genuine oriented manifold pairing: its nonsingularity is preserved since \(A\) is finitely presented over the integral Laurent ring (the actual square Seifert presentation), so Hom out of \(A\) commutes with localization, and \(F/\mathbb Z[t,t^{-1}]\) localizes to \(F/\Lambda_R\). Its actual orientation/deck identity is still
\[
                    \mathcal B(Ux,Uy)=-\overline{\mathcal B(x,y)} .
\]
Also \(\mathcal B(x,Ux)=0\) for every \(x\in M\) by the integral alternating theorem, including the genuine diagonal before localization.

Every value of \(\mathcal B\) is killed by \(\Delta\), because \(\Delta M=0\). The same Laurent polynomial identities used to invert \(t-1,t+1\) on \(M\) in the marked descent proof show that they are automorphisms of the \(\Delta\)-annihilated value subgroup of \(F/\Lambda_R\). Thus \(w=t-t^{-1}\) acts invertibly on that subgroup. For fixed \(x,y\in B\), the value \(h=\mathcal B(x,y)\) satisfies \(h=-\bar h\). Consequently the unique quotient \(c=w^{-1}h\) in the \(\Delta\)-annihilated subgroup satisfies \(\bar c=c\), since \(\bar w=-w\). This uses an inverse endomorphism on the value subgroup, not an arbitrarily chosen rational representative.

In the field \(F\) there is an analogous unique expression \(\mathbb Q(s)\oplus t\mathbb Q(s)\). Indeed \(t^2-st+1=0\), and \(1,t\) are linearly independent over \(\mathbb Q(s)\) by applying Laurent inversion and subtracting. Together with the actual ring decomposition \(\Lambda_R=S\oplus tS\), this gives
\[
            F/\Lambda_R=(\mathbb Q(s)/S)\oplus
                             t(\mathbb Q(s)/S)
\]
as \(S\)-modules. If a \(\Delta\)-annihilated value \(c=c_0+t c_1\) is inversion-invariant, its second coefficient satisfies
\[
                    (t-t^{-1})c_1=c-\bar c=0
                         \quad\text{in }F/\Lambda_R .
\]
Since \(\Delta=\Delta_0(s)\), both \(c_0,c_1\) are themselves annihilated by \(\Delta\) in the indicated real value subgroup. The invertibility of \(w\) there therefore implies \(c_1=0\). This is valid even when two is not invertible. Thus \(c\) is exactly a well-defined element of \(\mathbb Q(s)/S\), via the first summand's injective inclusion.

Define \(C_{\rm re}(x,y)=w^{-1}\mathcal B(x,y)\) in that real subgroup. It is \(S\)-bilinear, since Laurent conjugation fixes \(S\), and skew-symmetric by the actual hermitian identity and the anti-invariance of \(h\). Its diagonal is zero, not just skew: for \(x\in B\), \(\mathcal B(x,x)=\mathcal B(x,Ux)=0\) by the actual established integral diagonal. This proves alternation without any division by two.

## 2. Exact perfection and the field-level multiplicities

For injectivity, a fixed \(x\) with \(C_{\rm re}(x,B)=0\) has \(\mathcal B(x,B)=0\); the actual marked scalar-extension isomorphism \(M=\Lambda_R\otimes_S B\) and sesquilinearity imply \(\mathcal B(x,M)=0\). Genuine perfection then gives \(x=0\).

For surjectivity, take any \(S\)-linear homomorphism \(\psi:B\to\mathbb Q(s)/S\). Its values are annihilated by \(\Delta_0(s)\) because \(\Delta_0(s)B=0\). On \(M\) define the Laurent-conjugate-linear functional \(J\) by extending the map \(y\mapsto w\psi(y)\) from \(B\) over the actual scalar-extension isomorphism. Explicitly \(J(\lambda y)=\bar\lambda\,w\psi(y)\) for \(\lambda\in\Lambda_R,y\in B\); this is well-defined because \(S\) is fixed by inversion. Each value lies in the genuine \(F/\Lambda_R\), and
\[
                         J(Uz)=-\overline{J(z)} .
\]
By the localized genuine nonsingularity of \(\mathcal B\), there is a unique \(x\in M\) with \(\mathcal B(x,z)=J(z)\) for all \(z\). The actual orientation/deck identity gives
\[
       \mathcal B(Ux,z)=-\overline{\mathcal B(x,Uz)}
                       =-\overline{J(Uz)}=J(z).
\]
Thus \(Ux=x\) by uniqueness, so \(x\in B\), and \(C_{\rm re}(x,y)=\psi(y)\) on \(B\). This proves the asserted exact nonsingularity over the potentially non-PID \(S\).

Over \(\mathbb Q\) the same construction uses its actual rational Blanchfield pairing. Over \(\mathbb F_\ell\), \(\ell\nmid d\), it uses the genuine coefficient pairing of the [actual prime-field reduction theorem](poincare-r03-a-genuine-strong-positive-knot-action-doubles-the-alexander-module-over-every-prime-field.md#2-exact-reduction-of-the-actual-pairing-not-arbitrary-denominator-substitution). In both cases \(t\pm1\) remain invertible on the module and on the annihilated values, because \(\Delta(\pm1)\) are units in the stated field. The identical two-coefficient proof gives the actual invariant half for the chosen lift, and the marked inverse \(w^{-1}\) produces exactly the same kind of perfect alternating form. In characteristic two the diagonal is zero by the established genuine coefficient reduction of the integral diagonal; the argument never infers it from skew symmetry. The fields in degree-zero coefficients can here be arbitrary characteristic in the specified scope; the scalar-variable extension remains degree two since the explicit \(1,t\) independence uses the nonzero Laurent \(t-t^{-1}\), also in characteristic two.

The actual invariant module in either field case is finitely generated torsion over the PID in the real variable. The paired elementary-divisor argument for perfect alternating torsion forms over a PID (as in the actual prime-field theorem §3) therefore gives equal paired primary divisors: a maximal-order cyclic vector pairs with another vector of the same order, their two-generator alternating block splits orthogonally, and induction finishes. Quotient the actual invariant module by the explicit scalar \(P_m(s)\) of the marked descent theorem. Each doubled elementary factor remains doubled under this quotient, including at repeated roots and root resonance. The actual full branch homology in that coefficient field is then two copies of this quotient as a module over the real subring, by the genuine \(1,t\) scalar extension and the actual degree-\(m\) relation. Its finite vector-space dimension is therefore a multiple of four. This gives the claimed rational and off-determinant prime-field ranks. No integral elementary-divisor statement beyond the proved pairing over the specified ring is inferred here. \(\square\)
