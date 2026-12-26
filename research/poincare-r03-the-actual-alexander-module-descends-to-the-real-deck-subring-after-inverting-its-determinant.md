# The actual Alexander module descends to the real deck subring after inverting its determinant

**R569 — genuine marked deck-module descent and exact cyclic-degree polynomials.** Let \(K\) be a supplied actual knot in an oriented integral homology sphere with a supplied smooth orientation-reversing involution preserving \(K\), free on \(K\), as in the [actual arbitrary-source Alexander doubling theorem](poincare-r03-an-actual-strong-positive-knot-involution-over-an-integral-homology-sphere-doubles-the-rational-alexander-module.md). Use the genuine meridional deck generator \(t\) and the genuine involutive infinite-cover lift \(U\) fixing a preimage of an actual fixed point of the original action off the knot, so \(UtU^{-1}=t^{-1}\). Such a point exists by Lefschetz number two, whether or not the original fixed set is isolated. Write \(A=H_1(\widetilde E;\mathbb Z)\) for the actual Alexander module and \(\Delta(t)\) for its genuine integral Alexander order normalized by \(\Delta(1)=1\). Put \(d=|\Delta(-1)|>0\), \(R=\mathbb Z[1/d]\), \(\Lambda_R=R[t,t^{-1}]\), and \(S=R[s]\) with the specified embedding \(s=t+t^{-1}\). Let \(B=(A\otimes R)^U\), the actual lift-fixed submodule over \(S\).

Then there is an isomorphism of the genuine marked \(\Lambda_R\)-modules
\[
          A\otimes R\ \cong\ \Lambda_R\otimes_S B,
          \qquad \lambda\otimes b\longmapsto\lambda b ,
\]
with \(U\) corresponding to Laurent inversion on \(\Lambda_R\) and identity on \(B\). For every true full branched degree \(m\ge1\), the actual localized first homology, with its genuine deck action and the descended lift, is
\[
   H_1(W_m;R)\cong
            \Lambda_R\otimes_S \bigl(B/P_m(s)B\bigr).
\]
Here the exact monic real-deck polynomial \(P_m(s)\) has degree \(\lfloor(m-1)/2\rfloor\), and is given by
\[
\begin{split}
 P_{2k+1}(s)&=1+\sum_{j=1}^k C_j(s),
   &C_0=2,\quad C_1=s,\quad C_{j+1}=sC_j-C_{j-1},\\
 P_{2k}(s)&=D_{k-1}(s),
   &D_0=1,\quad D_1=s,\quad D_{j+1}=sD_j-D_{j-1}.
\end{split}
\]
The empty sum and \(D_0\) give \(P_1=P_2=1\). These formulas describe actual modules after the specified determinant localization, not a claim of doubling of an arbitrary integral Laurent module or of a geometric splitting of a branched manifold.

## 1. Genuine Laurent descent by explicit two-coefficient formulas

The actual lift \(U\) on \(A\) is involutive and anti-semilinear in the marked deck variable, by the genuine fixed-preimage lift of the orientation-reversing exterior map. The facts \(\Delta(1)=1\) and \(\Delta(-1)\equiv1\bmod2\) follow from the genuine integral knot exterior; in particular \(d\ne0\). Its integral Seifert presentation gives the annihilator \(\Delta(t)\) on \(A\) by the determinant-adjugate identity. On \(M=A\otimes R\), the endomorphisms \(t-1,t+1\) are invertible: the identity
\[
    \Delta(t)-\Delta(\epsilon)=(t-\epsilon)Q_\epsilon(t),
          \qquad \epsilon=\pm1,\quad Q_\epsilon\in\mathbb Z[t,t^{-1}]
\]
gives inverse \(-Q_\epsilon(t)/\Delta(\epsilon)\) on \(M\), since \(\Delta(\epsilon)\) is a unit of \(R\). Thus \(t-t^{-1}=t^{-1}(t-1)(t+1)\) is a genuine module automorphism. All these statements concern the actual presented module, including nonmonic Alexander polynomials.

For any \(x\in M\), define
\[
       a=\frac{tUx-t^{-1}x}{t-t^{-1}},
       \qquad b=\frac{x-Ux}{t-t^{-1}}.
\]
The denominators mean the actual inverse endomorphism just constructed. Applying \(U\) exchanges \(t,t^{-1}\), reverses the sign of the denominator, and squares to one. Consequently \(Ua=a,Ub=b\), and \(x=a+tb\). Uniqueness follows by applying \(U\) to any relation \(a+tb=0\) with \(Ua=a,Ub=b\), then subtracting and using the invertibility of \(t-t^{-1}\); this gives \(a=b=0\). Hence the actual map \(B\oplus B\to M\), \((a,b)\mapsto a+tb\), is an \(S\)-linear isomorphism for this supplied \(U\).

The ring \(\Lambda_R\) is itself a free \(S\)-module with basis \(1,t\): \(t^2-st+1=0\) and \(t^{-1}=s-t\) generate all Laurent powers over \(S\). If \(a(s)+tb(s)=0\) in \(\Lambda_R\), applying Laurent inversion and subtracting gives \((t-t^{-1})b(s)=0\), hence \(b=a=0\) by the Laurent domain and the injective embedding \(R[s]\to R[t,t^{-1}]\). Thus \(\Lambda_R\otimes_S B\) has the identical two-coefficient presentation, and the displayed multiplication map to \(M\) is bijective and \(\Lambda_R\)-linear. It intertwines the genuine \(U\) with inversion on its scalar Laurent factor, as required. In particular \(B\) is finitely generated over \(S\), since \(M\) is finitely generated over \(\Lambda_R\), hence over its rank-two-finite subring \(S\), and \(B\) is a direct summand of \(M\) as an \(S\)-module. The construction depends on the supplied marked infinite-cover lift, not on a choice of arbitrary splitting.

## 2. Actual finite cyclic degrees and compatibility of marked quotients

The true ordinary cyclic degree-\(m\) cover followed by the genuine meridional branch cap has
\[
     H_1(W_m;\mathbb Z)=A/(t^m-1)A
\]
with its actual deck marking, by the [integral resonance proof](poincare-r03-every-actual-cyclic-branch-of-a-strong-positive-knot-action-has-doubled-integral-homology-even-at-alexander-root-resonance.md). The genuine \(U\) descends since \(t^{-m}-1=-t^{-m}(t^m-1)\), and the genuine branch peripheral map is the marked one in that proof. Localizing at \(d\) commutes with this quotient, and \(t\pm1\) act invertibly on it as well. We can replace the actual relation \(t^m-1\) by one scalar relation over the real subring, without losing the actual deck action.

For \(m=2k+1\), the Laurent identity
\[
 t^m-1=t^k(t-1)\left(1+\sum_{j=1}^k(t^j+t^{-j})\right)
          =t^k(t-1)P_m(s)
\]
holds in the marked variable. For \(m=2k\), the identity is
\[
 t^m-1=t^k(t-t^{-1})
                \left(t^{k-1}+t^{k-3}+\cdots+t^{-(k-1)}\right)
          =t^k(t-t^{-1})P_m(s).
\]
The two parenthesized expressions give precisely the recurrences in the statement by multiplying by \(s=t+t^{-1}\). The leading coefficient is one and the degrees are as stated, also at \(m=1,2\). Since the displayed extra Laurent factors act as genuine automorphisms on \(M\), the relation submodule \((t^m-1)M\) equals the scalar submodule \(P_m(s)M\). This is an equality on the actual module, not a division by a possibly vanishing root of unity in an unlocalized polynomial ring. Applying the multiplication isomorphism and the freeness of \(\Lambda_R\) over \(S\) gives the asserted degree-\(m\) module and its deck action. The same two-coefficient formula with \(t-t^{-1}\) invertible on the quotient identifies the genuine descended-\(U\) invariants there with \(B/P_m(s)B\), even at cyclotomic resonance. For example the genuine scalar relations in degrees \(3,4,5,6\) are respectively \(s+1,\ s,\ s^2+s-1,\ s^2-1\).

If \(m\mid n\), the true cyclic branched projection \(W_n\to W_m\) sends the actual Alexander cycle representative to the same representative modulo \(t^m-1\); this is the naturality of the covering/cap quotient, which can also be checked by projecting a compact cycle in the actual infinite cover. The displayed module isomorphisms therefore carry its actual localized homology map to the quotient map \(B/P_n(s)B\to B/P_m(s)B\) extended by \(\Lambda_R\). The relation submodule inclusion follows already from \(t^m-1\mid t^n-1\) acting on \(M\), and uniqueness of the \(B\)-coefficients. These are genuine marked quotient maps rather than unmarked group-order comparisons. No conclusion at the excluded primes dividing \(d\), no integral Laurent doubling, and no occurrence or standard-sphere recognition is asserted. \(\square\)
