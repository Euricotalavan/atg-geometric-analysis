# The actual independent six-turn old fills have an exact prime homology and minimum-genus floor

**R566 — genuine nonunit old numerators are allowed.** Use the actual six-turn three-cusp parent and fill its two real old rim cusps on the actual primitive slopes \(A_i\mu_i+B_i\ell_i\), \(i=c,d\), where \(A_i\ne0\). Keep the supplied genuine native degree and genuine nullhomologous knot \(K\) in that actual old recipient. In the real ordinary native degree-\(m\) exterior \(E_m\) let \(\mu_m,\lambda_m\) be the true marks. Write \(Z_{m;p,q}\) for any actual native cap on a primitive slope \(p\mu_m+q\lambda_m\), including \(p=0\) and the branched-meridional cap \(p=1,q=0\).

For a prime \(\ell\), in \(\mathbb F_\ell[t]\) let
\[
 d_i(m,\ell)=\deg\gcd\bigl(t^3F_i(t),t^m-1\bigr),\qquad
 F_i(t)=A_i+6\eta_i B_i(t^3+t^{-3}-t^2-t^{-2}),
\quad(\eta_c,\eta_d)=(\epsilon,-\epsilon),
\]
reducing the first polynomial modulo \(\ell\) before taking the monic gcd. In particular \(\gcd(0,t^m-1)=t^m-1\). Then the actual homology dimensions are
\[
\begin{split}
 b_1(E_m;\mathbb F_\ell)&=1+d_c(m,\ell)+d_d(m,\ell),\\
 b_1(Z_{m;p,q};\mathbb F_\ell)&=d_c(m,\ell)+d_d(m,\ell)+\mathbf 1_{\ell\mid p}.
\end{split}
\]
These are lower bounds on the respective fundamental group ranks and on the respective minimum Heegaard genera. For \(\ell=2,3\), the exact contribution is \(d_i=m\mathbf1_{\ell\mid A_i}\); at every other prime \(d_i\le6\). In particular if both genuine old numerators are divisible by the same \(\ell\in\{2,3\}\), the actual ordinary exteriors have minimum genus and rank at least \(2m+1\). The actual cap floor is then \(2m+1\) for \(\ell\mid p\) and \(2m\) otherwise. It holds for every \(q\), and is a lower bound but not an asserted sharp genus upper bound.

## Proof

The [genuine integral old-rim surgery calculation](poincare-r03-the-actual-independent-old-rim-fills-have-an-exact-integral-branch-homology-sphere-register.md#proof), with nonunit \(A_i\) specifically permitted, gives the native infinite-cyclic \(H_1\) over \(\mathbb Z[t^{\pm1}]\) as the actual direct sum of the two quotients by \(F_c,F_d\). All degrees here track that one genuine primitive native character, not a homomorphism invented after taking the old caps. The actual degree-\(m\) Wang sequence splits over \(\mathbb Z\) on the true covered meridian; the remaining homology is the direct sum of the two Laurent quotients by \((F_i,t^m-1)\). Reducing modulo \(\ell\) computes the true \(H_1\) with field coefficients, since \(H_0(E_m;\mathbb Z)=\mathbb Z\) has no torsion term in the universal coefficient sequence.

The polynomial \(t^m-1\) makes \(t\) a unit in the quotient. Thus one may multiply \(F_i\) by \(t^3\), work in \(\mathbb F_\ell[t]\) and take the monic gcd. The quotient dimension is its degree, including repeated factors if \(\ell\mid m\) and including the case in which the entire relation is zero. This proves the exterior formula. In the true actual old recipient the native knot has its genuine single-boundary spanning surface from the [actual independent old-rim geometry](poincare-r03-each-actual-nonmeridional-six-turn-old-rim-filling-contributes-exactly-three-to-native-seifert-genus.md). Its loops have native degree zero (equivalently the degree is intersection with that surface, and they push off it). The surface therefore lifts to the ordinary exterior with one boundary the degree-one true \(\lambda_m\); hence \([\lambda_m]=0\) even integrally. The actual filling solid torus imposes precisely \(p[\mu_m]\) on this split homology; its full boundary maps onto its fundamental group, so there is no extra core generator. The capped dimension formula follows.

For \(\ell=2\) or \(3\), each reduced Laurent coefficient \(6\eta_iB_i\) vanishes, so the relation is the constant \(A_i\bmod\ell\) and gives either full \(m\) or zero. If \(\ell\ne2,3\), the reduced Laurent polynomial cannot be identically zero because \(\gcd(A_i,B_i)=1\); the ordinary shifted polynomial has degree at most six. This establishes all contribution bounds. For closed caps with both \(A_i\) divisible by the same \(\ell=2\) or \(3\), the actual value even reads the branch degree intrinsically as \(m=\lfloor b_1(Z_{m;p,q};\mathbb F_\ell)/2\rfloor\), and its parity records whether \(\ell\mid p\). This intrinsic statement is only within the stated high-homology subfamily.

Finally a Heegaard splitting of a closed manifold gives a handlebody of rank its genus whose group surjects onto the manifold group, by the actual disk attachments on the other side. For a compact single-torus-boundary exterior, a Heegaard splitting has one bank a handlebody and the other a compression body with all the boundary on its negative side. Building that compression body from its positive boundary uses \(2\)- and \(3\)-handles relative to it, hence again the handlebody group surjects. A group's rank is at least the dimension of its abelianization modulo \(\ell\). This proves the asserted genuine minimum-genus lower bounds without assuming a particular splitting of the nonintegrally filled old rims. \(\square\)