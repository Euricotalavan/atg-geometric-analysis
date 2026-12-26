# The actual torus-knot splice cyclic-cover foliation test is an exact four-endpoint product inequality

**R604 — algebraic simplification of the genuine all-degree cover test and an additional uniform quantitative threshold.** Supply the actual ordinary cyclic cover \(P_k\) of the marked two-torus-knot fibre–meridian splice of [the actual finite Floer/order/foliation register](poincare-r03-every-actual-ordinary-cyclic-cover-of-a-two-torus-knot-fibre-meridian-splice-has-an-exact-floer-orderability-and-foliation-register.md), current 20:37:46.509061 UTC. Preserve its genuine signed \(L,U,h,k,\zeta,\epsilon\), and exact finite Seifert foliation-detected interval endpoints \(B_L,A_L,B_U,A_U\). Write
\[
  X_L^-=kB_L-\zeta U,\quad X_L^+=kA_L-\zeta U,\quad
  X_U^-=kB_U-\zeta L,\quad X_U^+=kA_U-\zeta L .
\]
Then the genuine actual \(P_k\) admits a co-oriented taut foliation, has left-orderable fundamental group and is not a Heegaard Floer L-space if and only if
\[
               \boxed{\ \max_{\iota,j\in\{-,+\}}X_L^{\iota}X_U^j\ge1\ }.
\]
No projective-coordinate cases or additional infinite searches are needed. Otherwise it is a Heegaard Floer L-space, not left-orderable and admits no co-oriented taut foliation.

For an additional uniform sufficient bound, in each actual bank \(V\in\{L,U\}\) write \(D_V=|V|=p_Vq_V\) and \(c_V=1-1/p_V-1/q_V>0\) for its two original positive cone orders. If
\[
             kc_L>1,\quad kc_U>1,\quad
             (kc_L-1)(kc_U-1)\ge |LU|,
\]
the actual \(P_k\) necessarily satisfies the boxed inequality. For example \(k\ge (1+\sqrt{|LU|})/\min(c_L,c_U)\) suffices, whenever the actual divisibility \(k\mid h\) holds. This is a quantitative upper-degree region of non-L-space covers, not a necessary condition, and does not assume that all actual nontrivial covers satisfy it. No conclusion about arbitrary surgeries or instanton groups is inferred.

## Proof

The exact actual section and fibre vectors from the preceding theorem in each lifted meridian–longitude basis are \(F'_V=(V,k)\) and \(H'_V=\zeta((LU-1)/k,W)\), with \(W\) the opposite signed product. Its genuine lifted gluing matrix gives exactly
\[
 G_k(F'_L)=\epsilon(1,0),\qquad
 G_k(-H'_L)=\epsilon\zeta(0,1).
\]
The reverse identities hold with \(L,U\) exchanged (the inverse matrix is \(\epsilon\begin{pmatrix}L&(1-LU)/k\\ k&-U\end{pmatrix}\), since the determinant is minus one). Thus an actual slope of finite Seifert coordinate \(y_L\) has image with actual right meridian–longitude vector proportional to \((y_L,\zeta)\). An actual right finite Seifert coordinate \(y_U\) has vector \(y_U F'_U-H'_U=(U y_U-\zeta(LU-1)/k,\ k y_U-\zeta L)\). Equality of these projective lines is exactly the vanishing of their determinant, without any division:
\[
          y_L(k y_U-\zeta L)-\zeta(Uy_U-\zeta(LU-1)/k)=0.
\]
Multiplying by \(k\) and completing the product gives precisely
\[
                   (k y_L-\zeta U)(k y_U-\zeta L)=1.
\]
There is no lost or extraneous pole: both original slope vectors are nonzero (the fibre–section basis is a true lattice basis), and the first mapped slope has nonzero actual longitude coefficient \(\zeta\). If the other's longitude coefficient vanishes, then \(k y_U-\zeta L=0\), which also explicitly fails the product equation. Seifert infinity never occurs in either actual detected interval by the preceding theorem.

The real detected-coordinate rectangle is the compact \([B_L,A_L]\times[B_U,A_U]\). The product is a continuous bilinear real function with maximum and minimum attained among its four vertices, by successively maximizing or minimizing over each interval. Its value at the two genuine longitude coordinates \((-S_L,-S_U)\) is \(1/(LU)\): indeed \(k(-S_V)-\zeta W=-\zeta/V\) by the exact predecessor formula \(S_V=\zeta\delta m/V\) and \(k\delta m=1-LU\). As \(|LU|\ge36\), this value is strictly less than one, and these longitude coordinates lie inside the rectangle. Thus a real matching pair exists exactly when the vertex maximum is at least one. A rational matching pair exists under the same condition. If the maximum equals one, a rational endpoint pair realizes it. If it is bigger than one, the strict value at the rational longitude pair below one and continuity show there is a point on an edge or in the rectangle where the product is one. More explicitly the domain of left coordinates \(x=k y_L-\zeta U\) for which \(x\ne0\) and \(1/x\in[X_U^-,X_U^+]\) is the intersection of a closed rational interval with the reciprocal image of another closed rational interval (excluding zero). It is a union of intervals with rational finite endpoints, possibly unbounded before intersection. Any nonempty such intersection contains a rational point, even if singleton. Then the corresponding right coordinate \(1/x\) is rational as well. This verifies the match in the rational projective slope space used in Rasmussen Proposition 4.4, rather than appealing to an unspecified irrational foliation. The exact equivalence of detected matching with non-HF-L, co-oriented taut foliation and left-orderability is the preceding theorem's primary gluing result.

For the additional bound, in the actual bank \(V\) the finite endpoint expressions after subtracting its genuine longitude coordinate \(-S_V\) have numerators \(\{n y'_1\}+\{n y'_2\}-1\) for the maximum and \(1-\{-n y'_1\}-\{-n y'_2\}\) for the minimum. By coprime cone orders and unit exceptional numerators, select \(n_V\) in \(1,\ldots,D_V-1\) with the two fractional parts of \(n_Vy'_i\) respectively \(1-1/p_V,1-1/q_V\). The sum-minus-one numerator is \(c_V\); the same residue yields the negative numerator \(-c_V\) in the minimum expression at \(D_V-n_V\), since both \(D_V y'_i\) are integers. Therefore
\[
 A_V+S_V\ge c_V/n_V,\qquad -S_V-B_V\ge c_V/(D_V-n_V).
\]
It follows directly from each actual centered endpoint \(k(-S_V)-\zeta W=-\zeta/V\) that
\[
   X_V^+\ge -\zeta/V+ k c_V/n_V
             \ge (kc_V-1)/D_V ,
   \quad
   -X_V^-\ge \zeta/V+k c_V/(D_V-n_V)
             \ge (kc_V-1)/D_V .
\]
These lower bounds are positive under the supplied two strict conditions. In particular the two positive endpoints have product at least \((kc_L-1)(kc_U-1)/(D_LD_U)\); the two negative endpoints give the same lower bound on their product. The stated numerical inequality makes the boxed exact maximum at least one. The simpler displayed \(k\) threshold implies both strict conditions and a product lower bound \(|LU|\), as each \(kc_V-1\ge\sqrt{|LU|}\). All calculations preserve the actual signed base parameters and the actual gluing. \(\square\)
