# The genuine cone-thirteen quotient has no three-dimensional projective image in characteristic five

Use the coherent actual order-five planar cap chart at \(p=13,s=7\) and its full physically marked meridian quotient \(\mathcal G\). Every homomorphism \(\mathcal G\to\mathrm{PGL}_3(k)\) over a field of characteristic five is trivial. This is an exact symbolic test over all such fields, not just \(\mathbb F_{25}\), and does not assert that \(\mathcal G\) itself is trivial.

## 1. Actual lift equations and the three scalar moments

Extend scalars to the algebraic closure. By the [genuine necessary matrix shapes](poincare-r03-cone-thirteen-projective-three-dimensional-witness-necessary-matrix-shapes.md), a nontrivial image is irreducible, its actual fibre lift is semisimple of multiplicities \(2,1\), and the genuine lens generator can be scaled so \(A=I+N\) with \(N\) a single nilpotent block of size three. On the actual opposite block line take the normalized lifts \(X=\gamma^\epsilon,Y=\eta^\epsilon\) from that note. The full cap presentation, including its simultaneous inverse form (whose inverse product is conjugate to the old product inverse), gives
\[
   X^2=F=Y^{-3},\qquad (XY)^{13}=F,\qquad
                      AXA^{2\sigma}=\lambda Y.
\]
Here \(F\) denotes the corresponding orientation of the fibre, and all equations are exact as matrices, including the designated scalar \(\lambda\) in the last one. The first two projective equalities have scalar one because the true line-normalized blocks are \(1\). For \(\sigma=-1\) replace the triple by \(A^2,X^{-1},Y^{-1}\). Inverting the last relation now gives the \(\sigma=+1\) form, since \((A^2)^2=A^{-1}\). Both full cap equations persist with \(F^{-1}\) (the inverse product is cyclically conjugate to the original product inverse), and the lens lift remains one regular unipotent block. We may therefore use \(AXA^2=\lambda Y\) for either actual sign.

Write \(F=f I+(1-f)xy\), where \(x\) is a vector spanning its one-dimensional eigenspace, \(y\) is the covector with kernel its two-dimensional eigenspace, and \(yx=1\). Thus \(Xx=Yx=x,\ yX=yY=y\), and \(f\ne1\). Denote the two-dimensional matrix blocks by \(X_2,Y_2\). As neither can be scalar (else the genuine \(B\) image is abelian), \(X_2^2=fI\) gives \(\det X_2=-f\); for \(t=\operatorname{tr}Y_2\), the Cayley–Hamilton identity in \(Y_2^3=f^{-1}I\) gives \(\det Y_2=t^2,\ -t^3=f^{-1}\) by independence of \(I,Y_2\). Thus \(\det(X_2Y_2)=t^{-1}\). Its thirteenth power equals \(f^2=t^{-6}\), so \(t^7=1\). Taking determinants in \(AXA^2=\lambda Y\) yields \(\lambda^3=t^{-5}=t^2\), since \(A\) is unipotent. Consequently
\[
                              \lambda^{21}=1,\qquad t=\lambda^{12},
                                      \qquad f=-\lambda^6 .
\]

Set \(m_j=yA^jx\), with indices modulo five. Applying the real signed meridian relation on the genuine line gives \(X A^2 x=\lambda A^{-1}x\). Applying \(X\) once more, using \(X^2=F\), gives \(X A^{-1}x=\lambda^{-1}(f A^2x+(1-f)m_2x)\). Apply \(yX=y\) to the first equation, and apply \(yAXA^2=\lambda y\) respectively to \(A^{-2}x\) and \(A^{-3}x\). The three resulting scalar equations are
\[
                      m_2=\lambda m_4,\qquad
                      m_1=\lambda m_3,\qquad
                f m_3+(1-f)m_2m_1=\lambda^2 m_2.
\]

## 2. Exact characteristic-five elimination

Put \(u=yNx,\ v=yN^2x\). The Jordan formula gives \(m_j=1+j u+\binom j2v\). The first two scalar equations are the exact linear system
\[
 (2+\lambda)u+(1-\lambda)v=\lambda-1,\qquad
 (1-3\lambda)u-3\lambda v=\lambda-1.
\]
Its determinant is \(-(\lambda+1)^2\) in characteristic five, nonzero because \(\lambda^{21}=1\) has odd exponent. Thus for \(D=(1+\lambda)^2\),
\[
                    D u=(\lambda-1)(1+2\lambda),\qquad
                    D v=(\lambda-1)^2.
\]
After substitution, the polynomials \(D m_1,Dm_2,Dm_3\) are respectively \(\lambda+3\lambda^2,\ 3\lambda+\lambda^2,\ 1+3\lambda\) over \(\mathbb F_5\). Inserting \(f=-\lambda^6\) into the third scalar equation and multiplying by \(D^2\) gives the polynomial \(R\) in the following exact finite Bézout certificate. Lists are coefficients from constant term upward:
\[
\begin{aligned}
 R&=[0,0,3,2,1,0,3,0,1,2,3],\\
 P&=[4,3,1,1,3,0,2,4,4,2,1,0,2,4,3,1,4,2,1,3],\\
 Q&=[1,4,2,2,3,3,4,1,1],\\
             P R + Q(\lambda^{21}-1)&=\lambda-1 \quad\text{in }\mathbb F_5[\lambda].
\end{aligned}
\]
This identity follows by ordinary polynomial multiplication modulo five. Thus the actual \(\lambda\) equals one, and the solved linear equations give \(u=v=0\).

To finish, \(x\) is cyclic for \(N\). If \(Nx=0\), the true line is already preserved by \(A,X,Y\). If \(N^2x=0\) but \(Nx\ne0\), the plane spanned by \(x,Nx\) is \(A\)-invariant. It also contains \(A^{-1}x\), and \(x,A^2x=x+2Nx\) form a basis of it. The actual equations \(Xx=x\) and \(XA^2x=\lambda A^{-1}x\) make the plane \(X\)-invariant, hence \(Y\)-invariant from the meridian identity. Both contradict irreducibility. Therefore \(x,Nx,N^2x\) is a basis. Now \(u=v=0\) implies \(yN=0\) on that basis, so \(\ker y\) is \(A\)-invariant. It was already \(X,Y\)-invariant by the actual fibre eigenspaces. This final contradiction proves the claim over arbitrary characteristic-five fields.
