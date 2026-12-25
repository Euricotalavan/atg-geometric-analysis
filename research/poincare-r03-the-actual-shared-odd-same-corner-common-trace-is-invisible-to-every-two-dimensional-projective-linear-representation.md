# The actual shared odd same-corner common trace is invisible to every two-dimensional projective linear representation

Supply the actual shared odd three-return same-corner planar chart and its marked rejoin, with \(j=5\) or \(7\), as in the [actual three-factor word theorem](poincare-r03-the-actual-odd-three-return-planar-forks-and-same-corners-have-exact-three-factor-common-trace-words.md). Its actual simultaneous fibre-killed common-trace quotient is
\[
 Q=(C_j*C_d)/\langle\!\langle s U v^D U^{-1}v\rangle\!\rangle,
 \qquad U=s^{(j-1)/2}v s^{-(j-1)/2},
\]
with \(\gcd(j,d)=\gcd(d,D)=\gcd(d,D+1)=1\), as proved for the [genuine shared rejoin](poincare-r03-killing-the-actual-planar-cut-fibre-gives-a-marked-cyclic-one-relator-common-trace.md). Then for **every** field \(F\) every homomorphism \(Q\to\operatorname{PGL}_2(F)\) is trivial. In particular no nontrivial \(SO(3)\), \(SU(2)\), or \(A_5\) character of the genuine original can factor through this particular actual quotient. This negative control does not assert triviality of \(Q\) in general, that all original characters factor through it, or any global occurrence.

## 1. Reduce the actual relation to one marked power equation

The following is purely algebraic and applies to the displayed presentation for any odd \(j\), with the stated coprimalities. Set \(X=s^{-(j-1)/2}\), so \(X^2=s\) and \(X\) generates \(C_j\). Then \(U=X^{-1}vX\). Write \(W=Xv\). The actual relator in these exact orientations is
\[
 XvX v^D X^{-1}v^{-1}Xv
       =W X v^D X^{-1}v^{-1}W=1 .
\]
Thus \(X v^D X^{-1}=W^{-2}v\). Since \(X=W v^{-1}\), this is equivalent, without substituting any additional relator, to
\[
                           v W v^{-D}=W^3.                 \tag{1}
\]
The abelianization of \(Q\) is \(C_j\oplus C_d\) modulo the vector \((1,D+1)\), which generates this direct sum by the actual two coprimalities. Hence \(Q\) is perfect. If \(d=1\) the relator already gives \(s=1\). Otherwise the following argument handles all possible images, including images in positive characteristic.

## 2. Use the exact two-by-two coefficients, in every characteristic

Embed \(\operatorname{PGL}_2(F)\) in \(\operatorname{PGL}_2(\overline F)\). If the image has a common invariant line over the algebraic closure, it is conjugate into the upper triangular projective group, which is solvable (diagonal quotient and unipotent kernel are each abelian). A perfect group's image in a solvable group is trivial. Thus a nontrivial candidate image would be irreducible.

Choose lifts \(x,y\in SL_2(\overline F)\) of \(X,v\). Such lifts exist by multiplying representatives by square roots of their inverse determinants in the algebraic closure; no lift of the entire projective representation is assumed. In an irreducible pair these four matrices are linearly independent:
\[
                             I,x,y,xy.
\]
Indeed \(x\) cannot be scalar, since a scalar and any other matrix share a line over \(\overline F\). With distinct eigenvalues diagonalize \(x\): irreducibility forces both off-diagonal entries of \(y\) to be nonzero. Comparing the two off-diagonal entries of a linear relation kills the coefficients of \(y,xy\), because the two eigenvalues are distinct; \(I,x\) then are independent. With a repeated eigenvalue normalize \(x\) to a nontrivial Jordan form \(x=\alpha I+N\), \(N_{12}=1\), \(N^2=0\). Irreducibility forces \(y_{21}\ne0\). The lower-left entry of a relation among \(I,N,y,Ny\) first kills the \(y\) coefficient; the lower-right entry then kills \(I\), the upper-left entry kills \(Ny\), and the upper-right entry kills \(N\). This works also in characteristic two. Thus the asserted independence holds.

Let \(b=\operatorname{tr}(y)\), \(a=\operatorname{tr}(x)\), \(t=\operatorname{tr}(xy)\). By Cayley–Hamilton, including for negative powers because \(y^{-1}=bI-y\), there are scalars \(A,B\) with
\[
                              y^{1-D}=Ay+BI.
\]
Equation (1) lifts projectively to
\[
                   yxy^{1-D}=\varepsilon (xy)^3,\qquad
                             \varepsilon^2=1 ,
\]
since the two determinant-one matrices represent the same projective matrix. In characteristic two this simply says \(\varepsilon=1\). The right side is in the span of \(I,xy\), by Cayley–Hamilton for \(xy\). The exact identities
\[
 yxy=x+t y-a I,\qquad
 yx=-xy+b x+a y+(t-ab)I
\]
follow respectively from \(xy+(xy)^{-1}=tI\) (multiply on the left by \(y\)) and its expansion using \(x^{-1}=aI-x,\ y^{-1}=bI-y\). Hence the coefficient of \(x\) in the left side is \(A+Bb\). Independence forces \(A=-Bb\). The scalar \(B\ne0\), since otherwise \(A=0\) would make an invertible matrix zero. Consequently
\[
 y^{1-D}=B(I-by)=-By^2,\qquad
                              y^{D+1}\text{ is scalar}.
\]
The projective image of \(v\) also satisfies \(v^d=1\), and \(\gcd(d,D+1)=1\). It is therefore the identity. The actual original relator then forces the image of \(s\), and hence \(X\), to be the identity. This contradicts irreducibility and exhausts all possible images.

A nontrivial image of this perfect group in \(SU(2)\) would give a nontrivial projective image by quotienting its centre, since a central image is abelian. The same holds directly for \(SO(3)\cong PSU(2)\subset\operatorname{PGL}_2(\mathbb C)\) and its icosahedral subgroup. Thus the stated negative control applies to the actual marked quotient of every filled recipient of the shared cuff. The proof uses the specific physical same-corner word, not the different fork word.