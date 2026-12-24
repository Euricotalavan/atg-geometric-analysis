# Every irreducible actual homology-sphere figure-eight cap has infinite-order longitude

Let \(N\) be the actual figure-eight knot exterior in the known \(S^3\), with its genuine meridian \(\mu\) and preferred longitude \(\lambda\). In every genuine integral-homology-sphere filling \(N(\mu+j\lambda)\), an irreducible \(SU(2)\) representation takes the actual \(\lambda\) to an element of **infinite order** and has dense image in \(SU(2)\). In particular the two true figure-eight lower caps of a longitude two-contact zero target have disjoint irreducible restriction images. A trace-zero longitude character of the actual figure-eight exterior cannot factor through either, or through any integral-homology-sphere filling of \(N\). The proof uses a polynomial identity valid for **all** irreducible unitary representations, not a generic eigenvalue curve with exceptional points deleted.

## 1. Verify the eigenvalue relation without division by a potentially vanishing term

Use the genuine figure-eight twist-knot convention \(J(2,-2)\) of [Macasieb–Petersen–van Luijk, Figure 1, physical PDF p. 1](https://www.math.fsu.edu/~aluffi/archive/paper372.pdf#page=1). In [Mathews, *An explicit formula for the A-polynomial of twist knots*, §2, physical PDF pp. 2–3](https://www.danielmathews.info/wp-content/uploads/2014/03/Explicit_A-poly_twist_knots_JKTR.pdf#page=2), the actual \(J(2,2n)\) group is \(\langle a,b\mid aw^n=w^n b\rangle\) with \(w=ab^{-1}a^{-1}b\). Its actual preferred longitude can be written \(w^n\overline w^{\,n}\), where \(\overline w=ba^{-1}b^{-1}a\), with the meridian \(a\). This is a peripheral longitude in the stated diagram and has exponent zero in the meridian abelianization; changing its direction will not change the symmetric relation below. Put \(n=-1\) in this presentation, independently of the integer \(j\) indexing the filling.

In an irreducible unitary representation, the genuine \(\mu\) is noncentral since it normally generates the group of a knot exterior in the known \(S^3\), and a central image of a normally generating element would give cyclic image. Choose a genuine common eigenline of the commuting peripheral images and let \(M,L\) be the simultaneous eigenvalues of \(\mu,\lambda\) on it. In Mathews's triangular form (over \(\mathbb C\), sufficient for this calculation) the meridians are
\[
 \rho(a)=\begin{pmatrix}M&1\\0&M^{-1}\end{pmatrix},\qquad
 \rho(b)=\begin{pmatrix}M&0\\Z&M^{-1}\end{pmatrix}.
\]
For completeness the chosen \(M\)-eigeline of the first meridian and the \(M^{-1}\)-eigeline of the second are distinct, or the representation is reducible; holding them as coordinate lines triangularizes the matrices and the off-diagonal entry in the first can be scaled to one. Both entries used to normalize are nonzero by irreducibility. These choices pair the \(M,L\) eigenvalues on the actual first-meridian line, not two independently chosen roots.

Set \(u=M^2\). The true relation at \(n=-1\) uses \(W^{-1}=\rho(w)^{-1}\); the actual matrix on the cited PDF p. 3 gives
\[
 uZ^2+(u^2+1-3u)Z+(3u-u^2-1)=0.
\]
Indeed the relation uses \((M-M^{-1})(W^{-1})_{12}+(W^{-1})_{22}\), with \((W^{-1})_{12}=-W_{12}\), \((W^{-1})_{22}=W_{11}\), and multiplying by \(u\) gives the displayed equation. The true longitude's eigenline relation there is \((W^{-1})_{12}L+(\overline W^{-1})_{12}=0\) in the source's barred-entry notation, where the barred entry replaces \(M\) by \(M^{-1}\). For \(n=-1\) both inverse off-diagonal entries are just the negatives of the corresponding first powers, so this relation directly becomes
\[
                  (L+u)Z=(u-1)(1-L).
\]
Now put \(A=L+u,\ B=(u-1)(1-L),\ P=u^2+1-3u\). Multiplying the first equation by \(A^2\) and substituting \(AZ=B\), **without dividing by \(A\)**, gives
\[
 0=uB^2+PAB-PA^2
   =u^2L\bigl(L+L^{-1}-u^2-u^{-2}+u+u^{-1}+2\bigr).
\]
Since \(u,L\ne0\), the essential identity is
\[
                      L+L^{-1}=M^4+M^{-4}-M^2-M^{-2}-2 .       \tag{1}
\]
In particular this derivation still applies when \(L+u=0\), where a rational parametrization that divides by \(L+u\) would require a separate check.

## 2. A root of unity would contradict the real meridian condition

The actual filled slope is killed, so \(M=L^{-j}\). Suppose \(L\) were a root of unity, hence \(M\) and \(u\) as well. Put \(x=u+u^{-1}\). Equation (1) gives \(L+L^{-1}=x^2-x-4\). For **every** embedding of the cyclotomic compositum containing \(u,L\) into \(\mathbb C\), the conjugates of \(u,L\) are still unit roots, so the real conjugate \(x'\) lies in \([-2,2]\) and \(x'^2-x'-4\ge -2\). Equivalently \((x'-2)(x'+1)\ge0\), so \(x'\in[-2,-1]\) or \(x'=2\). If \(u\) has order \(m\ge4\), choose an embedding sending \(u\) to \(e^{2\pi i/m}\), which exists by cyclotomic conjugacy and extension of embeddings through the finite extension. Then \(x'=2\cos(2\pi/m)\in[0,2)\), contradiction.

For \(m=1\) the genuine meridian eigenvalue satisfies \(M^2=1\), already impossible. For \(m=2\) we have \(x=-2\) and (1) forces \(L=1\); for \(m=3\) we have \(x=-1\) and (1) forces \(L=-1\). In both cases \(M=L^{-j}\) is central as well, contradiction. Thus the actual filled representation has infinite-order \(\lambda\). Since the filled manifold is an integral homology sphere its group is perfect. A positive-dimensional proper closed subgroup of \(SU(2)\) is contained in a maximal-circle normalizer and hence solvable, as in the [actual dense-image slope bound, §1](poincare-r03-every-actual-reciprocal-fill-far-from-a-cyclic-slope-has-multiple-dense-su2-characters.md). The infinite perfect image can therefore have no proper closure. For \(j\ne0\), existence of at least one irreducible class also follows from [Kronheimer–Mrowka, Theorem 1, physical PDF p. 1](https://people.math.harvard.edu/~kronheim/hrpthree.pdf#page=1) on the actual nontrivial figure-eight knot with coefficient \(1/j\); every such class is dense by the argument above.

In the [two actual lower-cap register](poincare-r03-the-actual-longitude-zero-target-has-two-marked-lower-su2-cap-registers.md), the two primitive lower slopes differ by \(4\lambda\) up to sign and are genuine homology-sphere slopes. A common restriction would therefore have \(\rho(\lambda)^4=I\), just ruled out for an irreducible class. In particular the honest lower-cap extensions and the trace-zero longitude restrictions used in the genuinely odd projective cap test do not share such a lower representation. This conclusion uses no assertion about extension to an original closed filling.