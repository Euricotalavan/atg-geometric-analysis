# The marked coherent cone-thirteen quotient has no projective three-dimensional image outside characteristic five

In the genuine coherent \(p=13,s=7\) chart, the actual cap-and-meridian group \(\mathcal G\) has no nontrivial homomorphism to \(\mathrm{PGL}_3(k)\) for any field \(k\) of characteristic different from five. This is only a three-dimensional representation obstruction for this marked quotient. It does not exclude the cone or concern higher-dimensional images.

## 1. Exact phases and the two linear moment rows

Use the [actual full cap presentation](poincare-r03-three-hit-actual-full-seifert-cap-presentations-in-sector-generators.md), the [actual signed meridian](poincare-r03-cone-thirteen-coherent-marked-quotient-kills-abelian-opposite-images.md), and the [necessary shapes for a nontrivial three-dimensional image](poincare-r03-cone-thirteen-projective-three-dimensional-witness-necessary-matrix-shapes.md). Work over an algebraic closure. In a hypothetical nontrivial image the actual \(A\) has projective order five with three distinct eigenvalues, the image is irreducible, and the actual fibre is semisimple with eigenspaces \(H,L\) of dimensions two and one. Normalize the lifts \(X=\gamma^\epsilon,Y=\eta^\epsilon,F=f_{\rm geom}^\epsilon\) to act by \(1\) on \(L\). The genuine projective equalities give exact
\[
             X^2=F=Y^{-3},\qquad (XY)^{13}=F.
\]
For the simultaneous inverse choice use that \(X^{-1}Y^{-1}\) is conjugate to \((XY)^{-1}\), and that \(F\) is central in this actual factor. Write \(f\ne1\) for the scalar of \(F\) on \(H\). Neither \(X|_H\) nor \(Y|_H\) is scalar: otherwise the true opposite factor would have abelian image, excluded by the marked abelian-opposite gate.

The remaining meridional equation is \(A X A^{2\sigma}=\lambda Y\) for a nonzero scalar \(\lambda\). It suffices to use \(\sigma=+1\): invert the equation and replace projectively \(A\) by \(A^{-2\sigma}\) and \(X,Y,F\) by their inverses, which changes \(\sigma\) to \(-\sigma\), using projective order five. Then renormalize the lifts. Any three distinct fifth roots, after common rescaling, form \(\{1,z,z^{-1}\}\) for some primitive fifth root \(z\): the ten three-subsets of \(\mathbb Z/5\) are the five translates each of \(\{-1,0,1\}\) and \(\{-2,0,2\}\). Take
\[
                  A=\operatorname{diag}(1,z,z^{-1}),\qquad A X A^2=\lambda Y.
\]

Put \(t=\operatorname{tr}(Y|_H)\). A nonscalar two-dimensional matrix of projective order three has determinant \(t^2\) and cube \(-t^3 I\): away from characteristic three use the primitive cubic ratio of its two eigenvalues; in characteristic three use its scalar-times-unipotent Jordan form. Similarly \(\det(X|_H)=-f\), including the repeated eigenvalue case in characteristic two. Thus \(f=-t^{-3}\), \(\det((XY)|_H)=t^{-1}\), and the exact thirteenth power gives \(t^{-13}=f^2=t^{-6}\). The meridian determinant gives \(\lambda^3=t^{-5}\), so
\[
                      \lambda^{21}=1,\qquad t=\lambda^{12},\qquad f=-\lambda^6.
\]

Let \(x\) generate \(L\) and \(y\) be the covector with kernel \(H\) and \(yx=1\). No spectral coordinate of \(x\) in the chosen \(A\) basis can vanish. If only one were nonzero the true line \(L\) would be invariant under all generators. If two were nonzero their span is \(\langle x,A^2x\rangle\) and \(X\) preserves it, since \(Xx=x\) and \(X A^2x=\lambda A^{-1}x\); \(A\) and therefore \(Y\) also preserve it. The dual argument uses \(yX=y\) and \(y A X=\lambda y A^{-2}\), so no coordinate of \(y\) vanishes either. Normalize \(x=(1,1,1)^T\) by diagonal conjugation, and write \(m_j=y A^j x\). Evaluating the two left equations on the actual line and on \(A^2x\) gives
\[
                         m_0=1,\qquad m_2=\lambda m_{-1},\qquad m_1=\lambda m_{-2}.
\]
If \(\lambda=1\), subtract the homogeneous rows: \(C(y_2+y_3)=0\), where \(C=z^2+z^{-2}-z-z^{-1}=-1-2(z+z^{-1})\) satisfies \(C^2=5\) and is therefore nonzero. Substituting \(y_2=-y_3\) back gives \((z^{-2}+z^{-1}-z-z^2)y_3=0\), impossible because the coefficient is \(-(z-z^{-1})(1+z+z^{-1})\ne0\). Consequently the exact order \(d\) of \(\lambda\) is one of \(3,7,21\), and the field characteristic does not divide \(5d\).

## 2. Integral elimination certificate

Let \(c=a\times b\), where \(a=(1-\lambda,z^2-\lambda z^{-1},z^{-2}-\lambda z)\) and \(b=(1-\lambda,z-\lambda z^{-2},z^{-1}-\lambda z^2)\). Set
\[
                 D=c_1+c_2+c_3,\qquad M_j=c_1+z^jc_2+z^{-j}c_3.
\]
Below the norm of \(D\) is a power of five, implying \(D\ne0\) in the permitted field; thus \(m_j=M_j/D\). The three columns of \(K=[x,A^2x,A^{-1}x]\) are independent: after multiplying each row by its \(A\)-eigenvalue, these columns have exponents \(1,3,0\); equivalently this is a three-by-three minor of the fifth Fourier matrix, whose complementary two-by-two inverse minor is nonzero (its two products differ by a nontrivial fifth root). The basis formulas \(Xx=x\), \(XA^2x=\lambda A^{-1}x\), and \(X^2=fI+(1-f)xy\) give
\[
 U=D\,K^{-1}XK=
 \begin{pmatrix}D&0&\lambda^{-1}(1-f)M_2\\0&0&\lambda^{-1}fD\\0&\lambda D&0\end{pmatrix}.
\]
Now evaluate \(yAX=\lambda yA^{-2}\) on \(A^{-1}x\), and use the trace of \(Y=\lambda^{-1}AXA^2\). Both of the following integral expressions must vanish:
\[
 S=fM_3D+(1-f)M_2M_1-\lambda^2 M_{-3}D,\qquad
 E=\operatorname{tr}(A^3 K U\operatorname{adj}K)-\lambda(1+t)D\det K.
\]

In \(\mathbb Z[u]/(\Phi_{5d}(u))\) set \(z=u^d,\lambda=u^5\). This parametrizes every genuine pair of orders \(5,d\) in the allowed field by a primitive \(5d\)-th root (the two orders are coprime). Use absolute resultants with \(\Phi_{5d}\), denoted \(N\). The exact values are
\[
\begin{array}{c|ccc}
d&N(D)&N(S)&N(E)\\\hline
3&5^6&3^8\,5^{12}&2^4\,5^{12}\,31^2\\
7&5^{18}&5^{36}\,7^8&5^{36}\,29^2\,379^2\\
21&5^{36}&5^{72}&5^{72}\,379^2\,1009^2 .
\end{array}
\]
The entries can be independently replayed over the integers by this exact certificate (all reductions are by a monic polynomial).
```python
import sympy as s
u = s.symbols("u")
for d in (3, 7, 21):
    P = s.Poly(s.cyclotomic_poly(5*d, u), u)
    R = lambda h: s.Poly(h, u).rem(P).as_expr()
    z = lambda j: R(u**(d*(j % 5)))
    l = lambda j: R(u**(5*(j % d)))
    f, t = -l(6), l(12)
    a = s.Matrix([1-l(1), z(2)-z(-1)*l(1), z(-2)-z(1)*l(1)]).applyfunc(R)
    b = s.Matrix([1-l(1), z(1)-z(-2)*l(1), z(-1)-z(2)*l(1)]).applyfunc(R)
    c = a.cross(b).applyfunc(R)
    D = R(sum(c))
    M = lambda j: R(c[0] + z(j)*c[1] + z(-j)*c[2])
    S = R(f*M(3)*D + (1-f)*M(2)*M(1) - l(2)*M(-3)*D)
    K = s.Matrix([[1,1,1],[1,z(2),z(-1)],[1,z(-2),z(1)]])
    U = s.Matrix([[D,0,R(l(-1)*(1-f)*M(2))],
                  [0,0,R(l(-1)*f*D)],[0,R(l(1)*D),0]])
    E = R(s.trace(s.diag(1,z(3),z(-3))*K*U*K.adjugate())
          - l(1)*(1+t)*D*K.det())
    N = lambda h: abs(int(s.resultant(P, s.Poly(h, u))))
    print(d, *(s.factorint(N(h)) for h in (D,S,E)))
```

A common root with a monic integral polynomial over a field forces the resultant to vanish in that field. Since the two nonzero resultants \(N(S),N(E)\) have only five as common prime divisor in each row, neither characteristic zero nor any positive characteristic different from five is possible. The argument does not enumerate finite extension fields and includes characteristics two, three, seven, and thirteen.