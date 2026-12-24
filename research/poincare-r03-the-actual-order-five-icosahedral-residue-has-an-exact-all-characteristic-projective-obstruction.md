# The actual order-five icosahedral residue has an exact all-characteristic projective obstruction

Keep the true order-five four-sector quotient and a prescribed opposite \(A_5\) epimorphism with ordered images \(b_0,d_0\). Write
\[
              Q_A=(C_5*A_5)/\langle\!\langle x b_0 x^2 d_0\rangle\!\rangle.
\]
Exactly the sixteen positive rows of the [finite projective matrix screen](poincare-r03-sixteen-actual-order-five-alternating-opposite-marks-have-finite-projective-witnesses.md) have a nontrivial \(\mathrm{PGL}_2\) representation over **some** field. The other three unit-norm rows have no such representation over **any** field, including characteristic five. In the [actual spherical binary-product opposite branch](poincare-r03-a-finite-odd-charge-opposite-cap-in-the-order-five-residue-is-a-binary-icosahedral-product.md), with physical \(B=I^*\times C_n\) and its actual \(A_5\) projection, absence in those three cases holds already for the whole true common two-slope quotient with \(B\) before projecting it. The conclusion is limited to projective degree two. Indeed the \((5,5;2)\) one of these rows has a genuine [Mathieu \(M_{11}\) image](poincare-r03-the-actual-last-positive-a5-sector-witness-has-image-exactly-the-mathieu-group-m11.md).

## 1. A necessary marked trace equation, without semisimplicity at five

Pass from a proposed field to its algebraic closure, so each projective matrix can be lifted to determinant one. A nontrivial representation of \(Q_A\) must be faithful on the old \(A_5\): a trivial restriction forces \(x^3=1\), hence \(x=1\), and otherwise simplicity gives faithfulness. The true pair is generating, so if \(x=1\) its image relation \(b_0d_0=1\) is inconsistent with a faithful old factor. Thus the image of \(x\) has exact projective order five.

Use the same marked fixed \(A_5\) generators \(A_0=10324,\ C_0=21430\) as in the finite matrix screen. They have orders two and three, and \(A_0C_0\) has order five. For an arbitrary projective copy take determinant-one lifts \(A,C\) with \(A^2=C^3=(AC)^5=-I\). The sign of \(C\) gives the indicated cube, and the sign of \(A\) can then give the indicated fifth power without changing its square. In characteristic two the sign choices are vacuous. Thus \(\operatorname{tr}A=0,\ \operatorname{tr}C=1\). Here in characteristic three a nonscalar \(C\) with this cube is a Jordan block with eigenvalue \(-1\), also of trace \(1\). Put \(u=\operatorname{tr}(AC)\). In characteristic other than five its eigenvalues are reciprocal roots of \(L^5=-1\) with nontrivial projective order, so \(u^2-u-1=0\); in characteristic five a nonscalar such lift is unipotent up to the normalized eigenvalue \(-1\), and \(u=-2\) satisfies the same equation. In that last case the canonical matrices of the earlier screen still give a genuine copy: taking \(L=-1\) makes
\[
        A=\begin{pmatrix}0&-1\\1&0\end{pmatrix},\quad
        C=\begin{pmatrix}0&-1\\1&1\end{pmatrix},\quad
        AC=\begin{pmatrix}-1&-1\\0&-1\end{pmatrix}
\]
over characteristic five, so the spherical triangle homomorphism \(A_5\to\mathrm{PGL}_2\) is nontrivial and hence faithful. In every characteristic the old finite screen's irreducible ordered trace-triple conjugacy proof applies to these generating lifts, including its nonscalar Jordan case: a line stabilizer is solvable and cannot contain the old projective \(A_5\). Therefore, after choosing the indicated old marked word lifts, the conjugacy comparison gives exactly the previously computed \(\alpha,\delta,e\) for the actual pair, reduced at one value of \(u\).

Normalize the actual lift \(X\) of the surviving \(x\) by \(X^5=-I\), so its trace \(U\) satisfies \(U^2-U-1=0\), by the same argument including characteristic five. Write \(B',D'\) for the true marked lifts now having traces \(\alpha,\delta\) and \(\operatorname{tr}(B'D')=e\). The projective relator gives \(D'=\eta(XB'X^2)^{-1}\) with \(\eta=\pm1\). If \(s=\operatorname{tr}(XB')\) and \(T=XB'X^2\), Cayley–Hamilton, without diagonalizing \(X\), gives
\[
 \operatorname{tr}T=U(s-\alpha),\qquad
 \operatorname{tr}(B'T)=
 U\,\operatorname{tr}((B'X)^2)-\operatorname{tr}(X(B')^2)
 =U(s^2-1)-\alpha s .
\]
Also \(s=\alpha+\eta\delta/U\) and \(\operatorname{tr}(B'T)=\eta(\alpha\delta-e)\). The same necessary equation is therefore
\[
        (U-1)(\alpha^2+\delta^2)+\eta(2-U)\alpha\delta+\eta e-U=0.
\]
Its derivation has no division by an eigenvalue difference. Since \(U\) is either \(u\) or \(1-u\) (the two may coincide at five), the four integral candidates are exactly those of the old table. On each of its three excluded rows each candidate has norm \(1\) or \(-1\), hence is a unit in the quadratic integer ring and cannot map to zero in any field. This includes a coincident quadratic root in characteristic five and collapsed signs in characteristic two. The prior positive finite witnesses establish the converse existence on all sixteen stated rows.

## 2. The true finite opposite group supplies no extra projective escape in those rows

Now take the actual \(B=I^*\times C_n\) with physical \(I^*\to A_5\), \(n\) coprime to five. After algebraic closure, the centralizer of a nonidentity element of \(\mathrm{PGL}_2\) is solvable in every characteristic. A map centralizing an element with two distinct fixed points preserves their unordered pair, thus lies in the torus normalizer. A nontrivial Jordan element, including a characteristic-two involution, has one fixed point, so its centralizer is in that point stabilizer; explicitly in the coordinate in which it is a translation, a commuting affine map has multiplier one. Both ambient groups are solvable.

The old \(I^*\) is perfect. If its central order-two sign had nontrivial image, its whole image would lie in a solvable centralizer and would be trivial, a contradiction. Thus if \(I^*\) survives it descends faithfully to \(A_5\), and its commuting \(C_n\) must map trivially, since a nonabelian simple \(A_5\) cannot lie inside a solvable centralizer. Such a representation of the true two-slope quotient factors through \(Q_A\), just dealt with in §1.

If \(I^*\) is killed, use the actual cyclic quotient
\[
                   \langle x,y \mid x^5,\ y^n,\ xy^s x^2 y^t\rangle .
\]
Here \(s+t\) is a unit modulo \(n\), by the true original meridian projection. This presented quotient is perfect: abelianization gives coprime cyclic orders \(5,n\), and the sector sum vector \((3,s+t)\) generates the cyclic direct sum. Any nontrivial projective image is therefore irreducible and has \(x\) of order five and \(y\) of nontrivial order dividing \(n\), as killing either would give a cyclic image. Neither \(y^s\) nor \(y^t\) is trivial projectively: otherwise the word gives that the order-five \(x^3\) agrees with a power of the coprime-order \(y\). Lift the cyclic generators to \(X,Y\) in determinant one; the exact relation gives \(X Y^s=\eta Y^{-t}X^{-2}\). Write \(Y^j=f_jY+g_jI\) by Cayley–Hamilton. Both relevant \(f_s,f_{-t}\) are nonzero by projective nontriviality. If the characteristic is not five, diagonalize \(X\) with eigenvalues \(v,v^{-1}\); both off-diagonal entries of \(Y\) are nonzero by irreducibility, and comparison gives \(v f_s=\eta v^2 f_{-t}\) and \(v^{-1}f_s=\eta v^{-2}f_{-t}\). Their ratio contradicts the projective order five. If the characteristic is five, choose the projectively equivalent lift \(X=\left(\begin{smallmatrix}1&1\\0&1\end{smallmatrix}\right)\), with any sign absorbed in \(\eta\). Here \(c=Y_{21}\ne0\) by irreducibility. The lower left entry gives \(f_s=\eta f_{-t}\). The two diagonal entries give \(\eta g_{-t}-g_s=f_s c\) and \(\eta g_{-t}-g_s=2 f_s c\), again impossible. This exhausts the cyclic fallback without assuming semisimplicity of \(Y\).

Thus in those three rows this entire marked common quotient has no projective degree-two image. This says nothing about representations of the original group that do not factor through the actual additional slope relation, and does not assert triviality of either group.
