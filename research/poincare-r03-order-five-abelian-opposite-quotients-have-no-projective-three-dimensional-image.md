# Order-five marked quotients with abelian opposite factor have no projective three-dimensional image

Let \(s\ge1\) be prime to \(15\), and let \(r,n-r\) be units modulo \(s\). For either \(\sigma=\pm1\), every homomorphism
\[
 \left\langle a,b\ \middle|\ a^5=b^s=1,\ a b^r a^{2\sigma}=b^n\right\rangle
 \longrightarrow \mathrm{PGL}_3(k)
\]
is trivial over every field \(k\). In the genuine coherent or mixed three-hit order-five charts this eliminates only the images with abelian actual opposite factor, under the marks checked below. It does not assert abstract group triviality.

## 1. A trace system on the actual powers

Work over an algebraic closure. Use \(X\) for a lift of \(b^r\); then the opposite power on the right is \(X^j\), with \(j\equiv n r^{-1}\bmod s\). Scale \(A,X\) so that \(A^5=X^s=I\) and both determinants equal one. This is possible after power normalization by multiplying by fifth or \(s\)-th roots, because cubing is invertible on both root groups. The equation is \(AXA^{2\sigma}=\lambda X^j\), with \(\lambda^3=1\). Inverting for \(\sigma=-1\) and using \(A^2,X^{-1}\) gives the \(\sigma=+1\) form. If \(A\) is projectively trivial, the equation and the unit condition on \(j-1\) make \(X\) projectively trivial; assume otherwise. Define
\[
                          R=\lambda X^{j-1},\qquad R^{3s}=I,\qquad\det R=1.
\]
From the equation at \(\sigma=+1\),
\[
                 XA^2X^{-1}=A^{-1}R,\qquad X^{-1}AX=RA^{-2}.
\]
Thus for every polynomial \(C\) in \(R\), writing \(m_i(C)=\operatorname{tr}(C A^i)\) and reading exponents modulo five,
\[
                         m_2(C)=m_4(RC),\qquad m_1(C)=m_3(RC).
\tag{1}
\]
This trace identity holds without diagonalizability of \(X\) or \(R\).

If the field characteristic differs from five and \(A\) has a repeated eigenvalue, its determinant-one eigenvalues have the form \(\mu,\mu,\mu^{-2}\). After rescaling by \(\mu^{-1}\), they are \(1,1,z'\), with \(z'=\mu^{-3}\) of order five; the rescaled \(R\) in (1) is \(z'R\). Let \(F_i(C)=\operatorname{tr}(CE_i)\) for the eigenprojections \(E_0,E_1\) of the rescaled \(A\), where \(E_1\) has rank one. For these two trace functionals the two rows of (1) become
\[
 F_0((I-z'R)C)+F_1((z'^2I-R)C)=0,\qquad
 F_0((I-z'R)C)+F_1((z'I-(z')^{-1}R)C)=0.
\]
Subtracting shows \(F_1((z'^2 I-R)C)=0\) for all \(C\), since \(z'\ne1\). The operator \(z'^2 I-R\) is invertible (its purported eigenvalue of order five is excluded by \(R^{3s}=I\)) and its inverse is a polynomial in \(R\). This forces \(F_1(I)=0\), contradicting rank one.

Hence in characteristic different from five the lens eigenvalues are \(\{1,z,z^{-1}\}\), \(z\) primitive fifth, by determinant one. Set \(h=1+z+z^{-1}\). In characteristic five set \(h=3\), since the characteristic polynomial in that case is \((w-1)^3\), with no minimal-polynomial assumption needed. In both cases \(h^2=h+1\), \(A^3=hA^2-hA+I\), and \(A^4=A^2-hA+hI\). With \(D=I+(h-1)R+R^2\), (1) is a two-row linear system of trace functionals on the polynomial algebra in \(R\). Eliminating one row at a time gives
\[
 m_1(DC)=\operatorname{tr}\bigl(R(I+hR)C\bigr),\qquad
 m_2(DC)=\operatorname{tr}\bigl(R(hI+R)C\bigr).
\tag{2}
\]

## 2. The characteristic polynomial contradiction

Outside characteristic five, \(D=(R+zI)(R+z^{-1}I)\) is invertible because \(R^{3s}=I\). In characteristic five, \(D=(R+I)^2\). If \(R\) had the eigenvalue \(-1\), its algebraic multiplicity would be one or two by \(\det R=1\). Its generalized eigenspace projection \(E_-\) is a polynomial in \(R\); hence \(D E_-=0\). But combining (2) with \(m_0(DC)=\operatorname{tr}(DC)\) gives
\[
    m_2(DC)-2m_1(DC)+m_0(DC)=\operatorname{tr}((R-I)^2 C)
\]
in characteristic five. At \(C=E_-\) the right side is four times the multiplicity, nonzero, a contradiction. Thus \(D\) is invertible in all cases.

Use \(C=D^{-1}\) in (2), along with \(\operatorname{tr}A=h,\operatorname{tr}A^2=1-h\). Subtracting \(h\) times the second from the first and using \(h^2=h+1\) gives \(\operatorname{tr}(RD^{-1})=-h\); then the second and \(\operatorname{tr}(DD^{-1})=3\) give
\[
                 \operatorname{tr}(R^2D^{-1})=\operatorname{tr}(D^{-1})=2 .
\]
Write \(P(w)=w^3-a_0w^2+b_0w-1\) for the characteristic polynomial of \(R\). Its logarithmic derivative at a point off the spectrum is the sum of reciprocal differences to the eigenvalues, with multiplicity, even with nontrivial Jordan blocks.

Outside characteristic five let \(c=-z,d=-z^{-1}\) be the distinct roots of the scalar polynomial of \(D\). The last trace identities give \(P'(c)/P(c)=h+2d=2-h-2c\), and similarly \(P'(d)/P(d)=2-h-2d\). Reducing \(P'(w)-(2-h-2w)P(w)\) modulo \(w^2+(h-1)w+1\) gives
\[
                      -(a_0h+b_0+h)-(a_0+b_0h+h)w .
\]
Both coefficients vanish. Since \(h\) and \(h-1\) are nonzero and \(h^2=h+1\), this gives \(a_0=b_0=1-h\). Hence \(P=(w-1)(w-z^2)(w-z^{-2})\), forbidden by \(R^{3s}=I\).

In characteristic five, the pole is double at \(-1\). The trace identities give \(\operatorname{tr}((R+I)^{-1})=2-h=-1\) and \(\operatorname{tr}((R+I)^{-2})=2\). Thus \(P'(-1)=P(-1)\) and \(P''(-1)=-P(-1)\), as follows by differentiating the logarithmic derivative. Substitution gives \(a_0=b_0=3\), and \(P=(w-1)^3\). Since \(5\nmid 3s\), \(R^{3s}=I\) is separable, so \(R=I\). The unit condition on \(j-1\) makes \(X\) projectively trivial; now \(A^3\) and \(A^5\) are projectively trivial, hence so is \(A\). This finishes the group argument.

## 3. The two marked applications

In the [actual coherent cap](poincare-r03-three-hit-actual-full-seifert-cap-presentations-in-sector-generators.md), the abelianization is \(C_s\) with the two genuine sector classes \(3b,-2b\) for a generator \(b\). Indeed \(2\gamma+3\eta=0\), and both generate; since \(3\nmid s\), \(\gamma/3\) gives \(b\). In the [actual mixed cap](poincare-r03-infinite-order-five-mixed-three-hit-ribbon-and-marked-sector-linking.md), §§2–4, the genuine abelianized sector pair is \(b,-2b\): the exact genuine disk row gives \(2\gamma+\eta=0\), and \(\gamma,\eta\) generate. The two actual meridian signs are \(\epsilon,\delta=\pm1\) and the actual lens exponent shift is \(2\sigma\). Thus \(r=3\epsilon\) in the coherent case, \(r=\epsilon\) in the mixed case, and \(n=2\delta\) in both. The differences \(n-r\) have absolute values \(1,5\) or \(1,3\), respectively. The actual cap equations give \(s=|6\kappa-p|\) or \(|p+6\kappa|\), so \(3\nmid s\) in the actual \(3\nmid p\) scope; \(5\nmid s\) because the true meridian generates \(C_5\oplus C_s\). Thus the exact hypotheses above apply to every abelian opposite image. This neither eliminates a nonabelian fibre-killed mixed image nor replaces the separate nonabelian coherent exception argument.
