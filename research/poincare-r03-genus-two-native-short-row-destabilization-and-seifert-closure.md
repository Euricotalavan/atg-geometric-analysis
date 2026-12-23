# Genus two native short rows: actual two-site exclusion and elementary seven-letter closure

Consider a marked genus-two Heegaard splitting \(M=A\cup_\Sigma B\), an actual complete \(A\)-meridian system \(D_1,D_2\), and a named basis \(a,b\) of \(F_B\). Normalize the two opposite native words on abelianization to \((1,0),(0,1)\). Orient and read each as a cyclically reduced word. This note applies to those actual curves on the boundary of the actual handlebody, not to arbitrary balanced presentations. When the closed manifold group vanishes, any one row of cyclic length at most seven forces \(M\cong S^3\) by a primitive disk or by an explicit two-exceptional Seifert filling; if both rows have length exactly seven and no row is already primitive, they do not occur in a jointly onto diagram at all.

## 1. Two offdiagonal occurrences are never geometric

Suppose the first native word has exactly two occurrences of the opposite letter \(b\). They have opposite signs by abelianization. Ordinary cyclic reduction then gives
\[
                       w=b a^p b^{-1}a^{1-p},\qquad p\ne0,1
\]
after optionally reversing the basis letter \(b\) and cyclically rotating the word. Indeed there are just two \(a\)-blocks between the two \(b\)-letters, and neither can be empty in a cyclically reduced word. Attach an **actual orientable 2-handle** to \(B\) along the actual simple curve \(\partial D_1\). Its group is \(BS(p,p-1)\) by van Kampen, and the genuine element \(a\) has infinite order by HNN normal form. In Peter Shalen, *Three-manifolds and Baumslag–Solitar groups*, Topology Appl. 110 (2001), 113–118, Theorem 1, https://doi.org/10.1016/S0166-8641(99)00167-4, \(x^n=yx^m y^{-1}\) with \(m,n\ne0\) in an orientable 3-manifold group (explicitly allowing boundary) implies \(x\) is finite order or \(m=\pm n\). This is the pre-Perelman torus/Seifert theorem consequence, not a use of Poincaré or full geometrization. Here neither conclusion is possible. The argument still applies in larger genus whenever this actual row has no letters other than its named \(a,b\): attachment gives the free product of the forbidden subgroup with the remaining free factor.

Thus every genus-two normalized row has zero or at least four offdiagonal occurrences. A clean row is \(a\) (or \(b\) for the second row), so the actual primitive-curve theorem gives a genuine opposite dual disk meeting it once, and directly destabilizes the splitting. In particular the native all-offdiagonal square-pair compiler in the [square-pair cancellation note](poincare-r03-square-pair-native-cancellation-and-point-push-cocycle-model.md) with \(h_{\rm native}\le3\) already yields an actual destabilization of the **original** splitting, not because an arbitrary stabilization had small genus but because one original native row is clean.

## 2. The only nonprimitive normalized row of length at most seven

If the diagonal letter \(a\) occurs only once, the word \(a^{\pm1}u(b)\) is primitive, giving the same actual destabilization. Otherwise there are at least three \(a\)-letters. By §1, in the remaining nonprimitive case of length at most seven there are exactly three \(a\)-letters and four \(b\)-letters.

There can be two or three cyclic \(b\)-runs because there are only three \(a\)-letters. Two runs would be \(b^2 a^p b^{-2}a^{1-p}\) after inversion of \(b\), with \(p\ne0,1\). The literal attachment group now contains \(BS(p,p-1)\): it is its amalgamated free product with \(\langle b\rangle\) over the stable-letter subgroup \(t=b^2\). The stable letter \(t\) is infinite (exponent homomorphism), so that factor really embeds by free-product amalgam normal form. Shalen again excludes it.

For three runs, cyclically start at the double run and if needed invert \(b\). The word is
\[
            b^2 a^{\varepsilon_1} b^{-1}a^{\varepsilon_2}
                  b^{-1} a^{\varepsilon_3},
      \qquad \varepsilon_i\in\{\pm1\},\qquad
                    \varepsilon_1+\varepsilon_2+\varepsilon_3=1 .
\]
Put \(c=bab^{-1}\). The relation is
\((bcb^{-1})^{\varepsilon_1}c^{\varepsilon_2}a^{\varepsilon_3}=1\).
It solves \(bcb^{-1}\) as \(a^{-\varepsilon_1\varepsilon_3}c^{-\varepsilon_1\varepsilon_2}\) or with the factors reversed, according to the sign of \(\varepsilon_1\). Together with \(bab^{-1}=c\), this is literally the semidirect product \(F(a,c)\rtimes_\phi\mathbb Z\): the map sending \(a\) to \(c\) and \(c\) to the indicated product with unit \(a,c\) exponents is a free automorphism by Nielsen moves. Its determinant on the fiber abelianization is \(\varepsilon_1\varepsilon_3\).

The **actual** 2-handle attachment \(W=B[\partial D_1]\) is irreducible and boundary-irreducible. Indeed the cyclic length-seven word with primitive abelianization is not primitive in \(F_2\): Nielsen's \(\operatorname{IA}(F_2)=\operatorname{Inn}(F_2)\) makes a primitive word of abelianization \((1,0)\) conjugate to \(a\) (first adjust the second generator by an automorphism fixing \(a\) to remove its unimodular second column). Containment in a conjugate proper free factor would mean a power of a primitive, and primitive abelianization makes the exponent have absolute value one. Algebraic-to-geometric separability (Stallings) therefore says this actual boundary curve is diskbusting. Apply the handle-addition lemma in the exact stated form of Baker–Luecke, *Asymmetric L-space knots*, Geom. Topol. 24 (2020), Lemma 6.2 proof, https://msp.org/gt/2020/24-5/gt-v24-n5-p02-p.pdf#page=36.

By Stallings, *On fibering certain 3-manifolds*, Theorem 2, https://webhomes.maths.ed.ac.uk/~v1ranick/papers/stallfib.pdf#page=3, the actual compact irreducible orientable \(W\) fibers over the circle in its primitive degree \(b\mapsto1,\ a\mapsto0\), since the actual kernel is \(F(a,c)\). Its torus boundary is connected: \(\partial D_1\) is nonseparating on \(\Sigma\) (its homology image is nonzero). Moreover \(H_1(\partial W)\to H_1(W)=\mathbb Z\) is onto. Indeed \(\chi(W)=\chi(\partial W)/2=0\), \(H_2(W)\) is torsion-free by Poincaré–Lefschetz duality, hence zero, and \(H^2(W)=0\); the relative \(H_1(W,\partial W)\) vanishes. For a torus boundary in a fibration, the index of its image in the base \(\mathbb Z\) is the size of its fiber-boundary orbit, so the fiber has exactly one boundary component. The kernel rank two then gives a once-holed torus. Orientability forces its monodromy determinant \(+1\), so \(\varepsilon_1=\varepsilon_3=+1,\varepsilon_2=-1\). Thus the only remaining row is
\[
                            w=b^2 a b^{-1}a^{-1}b^{-1} a
\]
up to the above native choices.

## 3. Actual Seifert filling, and what the closed hypothesis buys

On \(H_1\) of the punctured torus, in the basis \(a,c\), the monodromy is
\(\left(\begin{smallmatrix}0&-1\\1&1\end{smallmatrix}\right)\) or its inverse by suspension convention. The orientation-preserving mapping class of a once-holed torus with boundary preserved setwise is determined by this matrix (cap the single boundary and use the punctured-torus identification; boundary twists disappear when boundary motion is allowed). Hence \(W\) is the mapping torus of the literal linear order-six torus map, restricted after removing a small invariant disk at its unique fixed point. The suspension orbits give a genuine Seifert structure. The square of the linear map has three fixed points including the removed one (the other two form one orbit with stabilizer of order three); its cube is inversion and has four fixed points (the other three form one orbit with stabilizer of order two). The underlying quotient has one boundary and is orientable; the orbifold Euler characteristic is \(-1/6\), so it is a disk with just the two cone points of orders two and three. This is a direct topological identification, not an assumption about a group isomorphism preserving the actual boundary.

Adding the second actual \(A\)-disk 2-handle and capping the remaining sphere is Dehn filling the actual torus boundary of \(W\) along its native slope \(\mu\). Its curve there is essential: compressing along the first member of a complete two-disk system leaves the second as an essential meridian of the remaining solid torus on the \(A\) side. Put \(n=\Delta(\mu,f)\), with \(f\) the true regular-fiber slope on \(\partial W\). The filled group has a quotient \(C_2*C_3/\langle(uv)^n\rangle\) by killing the regular-fiber element, where \(u,v\) generate the orders two and three. This quotient is nontrivial for \(n=0\), and also for \(n\ge2\): take the images of \(u,v\) to be
\[
 \begin{pmatrix}0&-1\\1&0\end{pmatrix},\quad
 \begin{pmatrix}0&-1\\1&1\end{pmatrix}
 \quad\text{in}\quad \mathrm{SL}_2(\mathbb Z/n)/\{\pm I\},
\]
where both power relations hold and \(uv\) is the signed unipotent shear of order dividing \(n\); the first image is nontrivial. Thus \(\pi_1(M)=1\) forces \(n=1\). A slope meeting the regular fibre once extends the Seifert fibration with a regular filling core, so \(M\) is a Seifert manifold over \(S^2\) with only two exceptional fibers. A circle separating them decomposes \(M\) into two actual solid tori. Trivial group makes their meridians meet once, the elementary genus-one \(S^3\) case. No Poincaré input is used. The primitive branch likewise gives an actual genus-one splitting after cancellation and hence \(S^3\) under simple connectivity; Waldhausen may now be applied, separately if desired, to the **proved** \(S^3\) for the status of the original genus-two splitting.

## 4. No actual jointly onto pair of two minimal nonprimitive seven-letter rows

This is an optional more specific exclusion, retaining the word registrations rather than invoking any original-splitting classification. Normalize the first row as in §2; orient the second row to have \(b\)-exponent \(+1\). If the second row is also nonprimitive and length seven, applying §2 to that actual second curve shows it is, up to cyclic rotation,
\[
                a^{2\eta} b a^{-\eta} b^{-1}a^{-\eta} b,
                              \qquad \eta=\pm1 .
\]
To test it in the first genuine \(W\), set \(s=b,t=ab\). The first relation is the braid relation \(sts=tst\) (substitute \(a=ts^{-1}\) and cancel). In its central quotient \(C_2*C_3\), put \(u=sts,\ v=st\), so \(s=v^2u,\ t=uv^2\) and \(a=uv^2uv,\ b=v^2u\). The actual fiber longitude is \([a,c]^{\pm1}\) up to conjugacy, since \(a,c\) is an actual free basis of the once-holed torus group and any basis preserves its boundary commutator up to conjugacy/inversion. Substitution gives \([a,c]=(uv^2)^6\) in the central quotient. Its centralizer is generated by \(uv^2\) (the root-free word of cyclic syllable length two, by the free-product tree). Any genuine peripheral word commutes with the actual longitude, so must project to a conjugate of a power of \(uv^2\).

By literal cyclic free-product reduction, the second word for \(\eta=+1\) is conjugate to \((uv)^5\), giving a nontrivial \((2,3,5)\) triangle quotient of the filled group. For \(\eta=-1\) its cyclic sequence is \(uv\,uv^2\,(uv)^5\); it cannot be a conjugate of a power of \(uv^2\) or of its inverse because both \(v\)-exponents occur. Thus the second word in this latter case is not the genuine attaching curve on \(\partial W\) at all. This excludes the two-short-row profile under literal joint onto, while the single-short-row argument proved \(S^3\) without imposing any word length on the actual other row.
