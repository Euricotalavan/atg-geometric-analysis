# Both-lens planar caps impose parity and a genuine mixed Alexander factor

Use the original simply connected least-genus-three connected planar chart, with genuine marked \(N_A=L(r,2)\), \(r\ge5\) odd, and assume the actual opposite cap \(N_B\) is a nontrivial lens space of order \(s\). Write \(N=Z(c)=N_A\#N_B\), with the actual original \(M=Z(m)\) and \(\Delta(c,m)=1\). Denote by \(K\) the real core of the original filling solid torus, by \(\lambda\) its preferred longitude, and by \(g\) its Seifert genus. Then \(s\) is odd, \(g=(rs+1)/2\), and \(K\) is genuinely fibered. Its normalized Alexander polynomial has the actual factor
\[
 D_{r,s}^{\rm sym}(t)=
 t^{-(r-1)(s-1)/2}\,\frac{(t^{rs}-1)(t-1)}{(t^r-1)(t^s-1)} .
\]
The centered quotient has exponent span \(r+s\), leading coefficient \(1\), and zero next-to-leading coefficient. These are restrictions on the actual both-lens branch, not a general exclusion of its odd cases.

## 1. The true orientation, parity and genus

The actual cap homology \(H_1(N;\mathbb Z)\) is cyclic, since \(H_1(Z;\mathbb Z)=\mathbb Z[m]\) and \(N\) is a true one-slope filling. Its actual connected-sum splitting is \(C_r\oplus C_s\), so \(\gcd(r,s)=1\). The real coefficient of \(c\) in the original Seifert basis is \(\pm rs\): one longitude unit from the actual distance to \(m\), and absolute meridian coefficient \(rs=|H_1(N)|\). Choose orientation so \(n=rs>0\). The real \(N\) is reducible, as its genuine separating cap sphere has nontrivial fundamental group on both closed sides.

The true \(Z\) has a complete finite-volume hyperbolic interior by the [actual two-lens annulus exclusion](poincare-r03-reducible-virtually-free-cap-forbids-distinct-annular-slopes.md), §4, and the [portable actual torus exclusion](poincare-r03-reducible-virtually-free-cap-no-c-annulus-forces-hyperbolic-exterior.md), §§1–3. Both real lens factors are instanton L-spaces, so their actual connected sum is an instanton L-space by the framed-instanton connected-sum formula (as used in [the portable reducing parity theorem](poincare-r03-even-order-reducing-instanton-l-space-filling-and-finite-planar-opposite-obstruction.md), §2). The original \(M\) has rank one by simple connectivity and Baldwin–Sivek, as in the same source. The general integral slope bound of that parity theorem and its portable longitudinal upper bound now give \(n=2g-1\), so \(s\) is odd and \(g=(rs+1)/2\).

Also [the general instanton positive-chain and actual taut-product argument](poincare-r03-spherical-opposite-planar-lens-seven-eleven-instanton-casson-obstruction.md), §2, applies to this instanton L-space surgery; it does not require the filled L-space to be a single lens. The true \(K\) is fibered and its symmetric normalized Alexander polynomial has alternating unit coefficients at its nonzero exponents, with \(t^g\) and \(t^{g-1}\) having coefficients \(1\) and \(-1\). In particular its actual Casson coefficient \(a_2(K)=\Delta_K''(1)/2\) satisfies \(a_2(K)\ge2g-1=n\).

## 2. Actual local systems on the old exterior and on both real capped pieces

Take a complex \(n\)-th root of unity \(\zeta\ne1\). On the real old exterior use the rank-one local system with \(m\) acting by \(\zeta\), equivalently via the actual abelianization of \(Z\). It extends into \(N\) because \(c=nm+\lambda\) acts trivially. On the true boundary torus the meridian action is nontrivial, so its complex homology is zero (the circle chain differential for this factor is multiplication by \(\zeta-1\)). The actual attaching solid torus is likewise acyclic: its genuine core represents \(m\) up to sign, since \(m\) meets its actual meridian \(c\) once. Mayer–Vietoris for this physical filling therefore gives
\[
                              H_1(Z;\mathbb C_\zeta)\cong H_1(N;\mathbb C_\zeta).
\]

On the actual cap splitting sphere the system is trivial. On each actual punctured lens summand, \(H_1\) with the indicated local coefficients is zero. For the trivial character this follows from the finite ordinary homology. For a nontrivial character use the true universal cover of that punctured lens: it is \(S^3\) minus disjoint open real balls and has zero \(H_1\). Taking the character summand over \(\mathbb C\) is exact since the deck group is finite (average to project to that summand). The \(H_0\) of a connected side is zero for a nontrivial character on that side and one-dimensional for a trivial character. Thus the physical sphere Mayer–Vietoris sequence gives
\[
 \dim H_1(N;\mathbb C_\zeta)=
 \begin{cases}
   1,&\text{the character is nontrivial on both actual cap factors},\\
   0,&\text{the character is trivial on one actual factor}.
 \end{cases}
\]
Indeed this group is the kernel of \(H_0(S^2;\mathbb C)\to H_0(N_A\setminus B^3;\mathbb C_\zeta)\oplus H_0(N_B\setminus B^3;\mathbb C_\zeta)\); in the second case the component into the trivial side is an isomorphism. The actual class of \(m\) generates \(C_r\oplus C_s\); each projection is a generator. By coprimality the character is trivial on the \(s\)-factor exactly when \(\operatorname{ord}(\zeta)\) divides \(r\), and trivial on the \(r\)-factor exactly when it divides \(s\). The actual orientation and possible choice of a generator on either side do not affect this test.

For the old infinite cyclic cover, let \(A=H_1(\widetilde Z;\mathbb C)\), a finitely presented torsion module over \(\mathbb C[t,t^{-1}]\) with order the old knot Alexander polynomial. Specialization at \(\zeta\ne1\) identifies \(A\otimes\mathbb C_\zeta\) with \(H_1(Z;\mathbb C_\zeta)\): the only other universal-coefficient term in degree one is \(\operatorname{Tor}_1(H_0(\widetilde Z;\mathbb C),\mathbb C_\zeta)\), which vanishes since \(H_0\) is the module with \(t=1\). Therefore every mixed-order root of unity above is a root of \(\Delta_K\) and none of the nontrivial pure-order roots is one. The one-dimensional specialization shows there is one invariant factor divisible by \(t-\zeta\) at each mixed root; it does **not** determine the multiplicity of that linear factor in the invariant factor. Taking each of the distinct mixed roots once gives exactly the uncentered \(D_{r,s}(t)\) displayed above: \(t^{rs}-1\) has simple roots, and removing both pure lists removes their shared root \(1\) twice, corrected by \(t-1\). Since \(D_{r,s}\) is monic integral, its division into the actual integral Alexander polynomial holds over \(\mathbb Z[t,t^{-1}]\) by ordinary monic division.

The polynomial \(D_{r,s}\) is reciprocal, with degree \((r-1)(s-1)\), value \(1\) at \(1\), and first two low coefficients \(1,-1\) (expand at \(0\), since \(r,s\ge2\)); reciprocity gives the same two high coefficients. Center it to obtain \(D^{\rm sym}_{r,s}\). Dividing the actual symmetric \(\Delta_K\) by it leaves a symmetric integral quotient of value \(1\) at \(1\), with exponent span \(2g-(r-1)(s-1)=r+s\). Its leading coefficient is \(1\), and comparing the next coefficient of the product with the respective \(-1\) coefficient in its two known factors forces the quotient's next coefficient to vanish.

## 3. A marked Casson necessary inequality

For any actual oriented \(N_B=L(s,q)\), put \(\epsilon=\pm1\) for the actual orientation option of \(L(r,2)\) in the single Wu convention used in [the marked Casson argument](poincare-r03-spherical-opposite-planar-lens-seven-eleven-instanton-casson-obstruction.md), §3. The lens parameter on the marked first summand is one of \(\pm2^{\pm1}\) modulo \(r\); replacing a parameter by its inverse preserves the Dedekind sum. Additivity under the true connected sum and vanishing of the original simply connected Casson value give
\[
 a_2(K)=\frac{n}{2}\bigl(s(1,n)-\epsilon s(2,r)-s(q,s)\bigr)\in\mathbb Z ,
\]
where the two-variable \(s(\ ,\ )\) is the Dedekind sum, and the one-variable \(s\) in the arguments is the order of the second lens. The actual lower bound in §1 therefore requires
\[
                      \epsilon s(2,r)+s(q,s)\ \le\ s(1,n)-2 .
\]
For example it excludes the marked \(r=5,s=3\): \(s(2,5)=0\), \(s(q,3)=\pm1/18\), \(s(1,15)=91/90\), and the formula gives \(a_2(K)\le8<15\). It does not exclude every odd second order or claim that a surviving numerical pair is realized.
