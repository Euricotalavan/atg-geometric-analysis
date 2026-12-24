# Every actual reciprocal figure-eight cap has a squarefree complex character register

R495, seat 5. Let \(N\) be the actual figure-eight exterior in the known \(S^3\), with genuine meridian and longitude \((\mu,\lambda)\). For every \(j\ne0\) the actual reciprocal homology sphere \(N(\mu+j\lambda)\) has exactly \(4|j|-1\) irreducible \(SL_2(\mathbb C)\) characters, all adjoint-acyclic in degree one and all individually distinguished by the actual longitude trace. Of them \(2|j|\) are compact unitary, exactly one complex character is realized in \(SL_2(\mathbb R)\), and \(2|j|-2\) are not real-valued. This is a marked simple-character proof; the \(SL_2(\mathbb C)\) Casson number \(4|j|-1\) was already obtained by Boden–Curtis's norm formula ([Theorem 5.7, PDF pp.19–20](https://arxiv.org/pdf/math/0602023#page=19), \(\xi=2,p=1,q=j\)).

## 1. The real filling word has no parabolic or exceptional branch

Use the actual Mathews presentation and preferred longitude from [the marked exterior calculation, §1](poincare-r03-every-irreducible-actual-homology-sphere-figure-eight-cap-has-infinite-order-longitude.md#1-verify-the-eigenvalue-relation-without-division-by-a-potentially-vanishing-term): \(aw^{-1}=w^{-1}b\), \(w=ab^{-1}a^{-1}b\), \(\bar w=ba^{-1}b^{-1}a\), and \(\lambda=w^{-1}\bar w^{-1}\) on the actual meridian \(a=\mu\), with the orientations chosen accordingly. A central \(\mu\) cannot occur in an irreducible representation, since it normally generates the knot group. Over \(\mathbb C\), a repeated meridian eigenvalue nevertheless requires an actual check, since a noncentral parabolic is not a scalar.

In the parabolic case with meridian eigenvalue \(1\), use the two distinct unique eigenlines of the genuine meridians (they must be distinct by irreducibility). Put their matrices in the actual normalization \(A=I+E_{12}\), \(B=I+ZE_{21}\). For the true relator, matrix multiplication gives \(Z^2-Z+1=0\); thus
\[
 W=\begin{pmatrix}0&Z\\Z^2&Z+1\end{pmatrix},\qquad
 \overline W=\begin{pmatrix}Z+1&Z\\Z^2&0\end{pmatrix},
 \qquad
 \rho(\lambda)=-\bigl(I+(4Z-2) E_{12}\bigr).
\]
Here \(4Z-2=\pm 2i\sqrt3\). Every \(j\in\mathbb Z\) leaves nonzero unipotent coefficient \(1+j(4Z-2)\) in \(A\rho(\lambda)^j\), regardless of its scalar sign. Thus the actual filling word is not killed. The meridian eigenvalue \(-1\) case reduces to this one by the actual exterior sign character: it flips the meridian sign and leaves \(\lambda\) unchanged, so changes only the scalar sign of the filling word, not its nonzero unipotent part.

Now the meridian has distinct eigenvalues \(M^{\pm1}\), and choose one simultaneous actual peripheral eigenline with longitude value \(L\). The genuine filling gives \(M=L^{-j}\), and \(L\ne\pm1\). In the same triangular normalization put \(u=M^2\). The literal matrix identities of the marked exterior give
\[
 L+L^{-1}=u^2+u^{-2}-u-u^{-1}-2,\qquad
 (L+u)Z=(u-1)(1-L),\qquad
 Z^2+(u+u^{-1}-3)Z+3-u-u^{-1}=0.
\]
The denominator \(L+u\) is nonzero: otherwise the undivided identity forces \(u^2=1\); \(u=1\) is excluded and \(u=-1\) implies \(L=1\), excluded also. These identities are complex, not just real compact equalities.

Set \(b_0=L+L^{-1}\), and let \(T_0(X)=2,T_1(X)=X,T_{m+1}(X)=XT_m(X)-T_{m-1}(X)\), so \(T_m(b_0)=L^m+L^{-m}\). Put \(q=|j|\). The necessary equation is
\[
 P_q(b_0)=0,\qquad
 P_q(X)=\frac{T_{2q}(X)^2-T_{2q}(X)-4-X}{X+2}.
\]
The division is integral and exact because \(T_{2q}(-2)=2\), and \(P_q\) is monic of degree \(4q-1\). It is squarefree already modulo two: \(T_{2q}=T_q^2-2\), so modulo two the derivative of the undivided numerator is \(1\). Hence the numerator and its factor \(P_q\) have no repeated roots modulo two, and the monic integral \(P_q\) also has no repeated roots over \(\mathbb C\). Moreover \(b_0=-2\) is not a root of \(P_q\) because the \(-2\) root of the numerator is simple modulo two; \(b_0=2\) gives numerator \(-4\), also excluded.

## 2. Each root gives one true character, with no hidden tangent

Conversely take any root \(b_0\) of \(P_q\), one solution \(L\) of \(L+L^{-1}=b_0\), and set \(M=L^{-j}\), \(u=M^2\). The reconstructed values satisfy the first displayed peripheral identity. If \(u=1\) that identity would give \(b_0=-2\); if \(u=-1\) it would give \(b_0=2\). Both are excluded, so \(M\ne\pm1\). The exact multiplied Riley identity in the marked exterior calculation gives the third identity upon setting \(Z=(u-1)(1-L)/(L+u)\). The denominator is indeed nonzero even in this direction: if \(L=-u\), the multiplied equality \(uB^2+PAB-PA^2=0\), with \(A=L+u\), \(B=(u-1)(1-L)\), and \(P=u^2+1-3u\), forces \(B=0\) and hence \(u=\pm1\).

Build the actual two triangular meridian matrices with parameters \(M,Z\). The literal Riley equation is sufficient for \(Aw^{-1}=w^{-1}B\) in this normal form, by matrix multiplication (the off-diagonal Relator condition is the displayed quadratic, and the other entries give its multiples). They form an irreducible pair: the only ways the two triangular matrices with distinct meridian eigenvalues can share an eigenline are \(Z=0\) or \(Z=2-u-u^{-1}\). The first is excluded by the rational expression, and at the second the displayed monic quadratic evaluates to \(1\). The true longitude eigenvalue on the selected \(M\)-line is \(L\) by the same linear longitude equation, viewed as
\[
        (u-1+Z)L=(u-1)-uZ .
\]
If its left coefficient vanished then its right hand side would be \(u^2-1\ne0\), impossible for the reconstructed solution. The genuine \(M L^j=1\) now kills the actual filling word on both peripheral eigenlines. The two alternatives \(L,L^{-1}\) are opposite choices of eigenline in this same representation; normalization with one fixed choice uniquely specifies both meridian matrices, so no distinct classes are identified or lost. Thus each root gives exactly one actual character.

For the first-order assertion, work over \(\mathbb C[\varepsilon]/(\varepsilon^2)\) in the actual two-meridian normalization as in [the lower compact deformation proof, §1](poincare-r03-an-actual-reciprocal-figure-eight-cap-has-no-infinitesimal-irreducible-deformations.md#1-do-the-actual-marked-deformation-over-the-dual-numbers). Its eigenline and basis construction uses only distinct reduced eigenvalues and an irreducible reduced pair, so also holds here. The same exact exterior identities and real marked filling relation give \(P_q(b_{0,\varepsilon})=0\); division by \(b_{0,\varepsilon}+2\) is legitimate. Since the root is simple, the infinitesimal \(b_0\)-change is zero. Since \(L\ne\pm1\), the derivative of \(L+L^{-1}\) in \(L\) is nonzero, so \(L_\varepsilon,M_\varepsilon,Z_\varepsilon\) are constant. Thus all first-order deformations are infinitesimal conjugations, proving genuine \(H^1(\operatorname{Ad}\rho)=0\) at each irreducible complex character.

## 3. The real-form count and the sheaf-theoretic consequence

For \(b_0\in(-2,2)\) the compact count already reconstructs precisely \(2q\) possibilities, all actual dense \(SU(2)\) characters ([marked compact count, §§1–2](poincare-r03-a-genuine-reciprocal-figure-eight-cap-has-exactly-twice-its-charge-many-dense-su2-characters.md)). There are no real roots of \(P_q\) below \(-2\): writing \(x>2\), the numerator at \(-x\) uses \(T_{2q}(-x)=T_{2q}(x)\), and is strictly increasing from zero as \(x\) increases. There is just one above \(2\). Indeed \(T_{2q}(x)=2\cosh(2q\,t)\) for \(x=2\cosh t\); its derivative is at least \((2q)^2\) there (use \(\sinh(2q t)\ge 2q\sinh t\)). The numerator at \(x>2\) therefore increases strictly from \(-4\) to \(+\infty\). At that unique root \(L,M,Z\) can all be taken real in the actual reconstruction; this gives a true irreducible real \(SL_2\) representative. It is not conjugate into \(SU(2)\) since \(b_0>2\). Likewise none of the compact dense characters can be conjugate into \(SL_2(\mathbb R)\), as every compact subgroup of \(SL_2(\mathbb R)\) preserves a positive definite form and is conjugate into \(SO(2)\). These are statements about complex characters; they do not combine distinct real conjugacy classes of the same complex character into a claim about the number of real conjugacy orbits. The other \(2q-2\) roots are nonreal, so the appropriate characters are not real-valued already on the true \(\lambda\).

As an optional direct consequence, let \(m=4q-1\). The unframed sheaf-theoretic \(SL_2(\mathbb C)\) Floer cohomology of this actual cap is \(\mathbb Z^m\) in degree zero. In the framed sheaf theory the cohomology is \(\mathbb Z^m\) in degree \(-3\), \((\mathbb Z/2)^m\) in degree \(-1\), and \(\mathbb Z^{m+1}\) in degree zero, with no other degrees. Indeed the transverse irreducible point gives a unit skyscraper in degree zero ([Abouzaid–Manolescu, Corollary 3.5 and Example 4.15, PDF pp.15,20](https://web.stanford.edu/~cm5/SL2.pdf#page=15)). For the framed group [their Lemma 8.3, PDF pp.36–37](https://web.stanford.edu/~cm5/SL2.pdf#page=36) applies to each actual reduced isolated irreducible character; it has the trivial \(\mathbb Z[3]\) system over its orbit \(PSL_2(\mathbb C)\simeq\mathbb{RP}^3\). The only reducible representation of this actual perfect group is trivial (any triangular image is solvable); it has zero adjoint \(H^1\) by integral homology and contributes an isolated degree-zero framed generator by the same transverse construction. This is the explicitly named sheaf theory, not an assertion about the ordinary compact instanton differential or any original two-contact restoring group.
