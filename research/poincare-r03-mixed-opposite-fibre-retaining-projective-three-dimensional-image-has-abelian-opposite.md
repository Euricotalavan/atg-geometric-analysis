# A fibre-retaining mixed opposite three-dimensional projective image has abelian opposite factor

In the genuine mixed three-hit chart with opposite actual meridian directions and \(\gcd(p,15)=1\), let \(\Gamma\) be its formal marked cap-and-meridian quotient. Over every field, a homomorphism \(\Gamma\to\mathrm{PGL}_3(k)\) that retains a nontrivial image of the genuine regular fibre has **abelian image of the opposite factor**. Equivalently a nonabelian opposite image must kill the fibre. This does not settle the abelian-opposite case or the three-dimensional base-only quotient, and is not another cone exclusion.

## 1. Exact mixed phase and regular lens matrix

Use the [actual full mixed presentation](poincare-r03-three-hit-actual-full-seifert-cap-presentations-in-sector-generators.md). Set \(X=\gamma^\epsilon,Y=\eta^\epsilon,F=f_{\rm geom}^\epsilon\); as projective equations, the genuine relations give
\[
      Y^3=F=(YX^{-1})^2,\qquad X^p=F^\kappa,\qquad AXA^{2\sigma}=Y,
      \qquad s=|p+6\kappa|.
\]
For simultaneous inverse orientations the product of inverses for the square relation is conjugate to the inverse of the original product, and the fibre is central. The actual capped homology is \(C_5\oplus C_s\); the true meridian generates it, hence \(5\nmid s\), and the resulting marked group is perfect. Also \(3\nmid s\) by the displayed equation. The [actual all-field projective two-dimensional obstruction](poincare-r03-mixed-opposite-marked-quotient-has-no-projective-two-dimensional-representations.md) rules out a reducible nontrivial three-dimensional image: an invariant plane or line has trivial projective diagonal blocks, leaving a solvable image of the perfect group.

Suppose that the fibre image is nontrivial and that the opposite image is nonabelian. Work over an algebraic closure. The fibre must be semisimple of type \(2,1\), by the following elementary centralizer argument (the same Jordan check as in the [coherent broader diagnostic](poincare-r03-coherent-even-projective-three-dimensional-nonabelian-opposite-exception-classification.md), §1). For three distinct eigenvalues a projective centralizer element can permute them only by a scalar multiplier of order dividing three; this is killed on the actual opposite group by its abelianization \(C_s\). A defective block among two eigenvalues has commutative actual centralizer, since their different multiplicities forbid any nonidentity multiplier. One eigenvalue also forbids multipliers. A single size-three block has commutative polynomial centralizer; type \(2+1\) has a full invariant flag. Normalize the triangular lifts multiplicatively to act as one on the first line. In these lifts the normalized fibre is unipotent, and the diagonal values of \(Y\) are cubic roots from \(Y^3=F\), so are one by \(3\nmid s\). If the characteristic is three, then \(Y^3=I\) is impossible. Otherwise a unipotent cube root is a function of its cube (in finite characteristic use its order a power of that characteristic; in characteristic zero use the finite nilpotent logarithm). Thus \(Y\) commutes with \(X\), again impossible. This leaves the genuine common \(2,1\) splitting.

Normalize \(X,Y,F\) to act as one on the actual invariant line; their displayed power relations then hold exactly. The actual \(A\) has projective order five (otherwise the meridian identifies \(X,Y\)), and can be scaled so \(A^5=I,\det A=1\). Write \(AXA^{2\sigma}=\lambda Y\). Invert this identity if \(\sigma=-1\) and replace \(A\) by \(A^2\) and \(X,Y,F\) by their inverses. This gives \(\sigma=+1\), since \((A^2)^2=A^{-1}\), and preserves the other exact relations for the inverted fibre.

Write \(f\ne1\) for the fibre scalar on the two-block, \(t=\operatorname{tr}Y_2\), \(d=\det X_2\), and \(u=\operatorname{tr}X_2\). Neither \(Y_2\) nor \((YX^{-1})_2\) is scalar, as otherwise \(X,Y\) commute. Cayley–Hamilton gives \(\det Y_2=t^2,\ f=-t^3,\ \det (YX^{-1})_2=-f=t^3\). Therefore
\[
         d=t^{-1},\quad t^s=1,\quad \lambda^3=t^{-3},\quad
         \xi=\lambda t,\quad \xi^3=1,\quad d=\lambda\xi^{-1}.
\]
Here \(t^s=1\) uses \(d^p=f^{2\kappa}\). In particular \(\lambda^{3s}=1\).

For \(x,y\) the actual right and left line vector and covector with \(yx=1\), put \(m_j=yA^jx\). The true meridian gives \(m_2=\lambda m_4,\ m_1=\lambda m_3\), using \(A^5=I\). In characteristic different from five, a repeated lens eigenvalue would, after scaling \(A\) by its repeated eigenvalue inverse, yield two eigenvalues \(1,z'\) with \(z'\) primitive order five. More precisely its determinant-one eigenvalues are \(\mu,\mu,\mu^{-2}\), \(z'=\mu^{-3}\), and the rescaled scalar phase is \(\lambda z'\). On the two aggregate eigenline masses \(yE_jx\), the two homogeneous moment rows have columns
\[
         (1-\lambda z',1-\lambda z')^T,\qquad
         (z'^2-\lambda,(z'^2-\lambda)/z')^T .
\]
Their determinant is nonzero since \(\lambda\) has order prime to five. This contradicts the sum of the masses being one. Thus \(A\) has three distinct eigenvalues \(\{1,z,z^{-1}\}\), \(z\) primitive order five. In characteristic five write \(A=I+N\). If \(N^2=0\), put \(U=yNx,V=yN^2x=0\). The two moment equations are
\[
 (2+\lambda)U+(1-\lambda)V=\lambda-1,\qquad
 (1-3\lambda)U-3\lambda V=\lambda-1 .
\]
At \(\lambda=-1\) they are inconsistent (the first left row multiplied by four is the second, but \(4\cdot3\ne3\) in characteristic five). Otherwise their determinant is \(-(\lambda+1)^2\), and \(V=(\lambda-1)^2/(\lambda+1)^2\) forces \(\lambda=1\). In this special case \(\langle x,Nx\rangle\) (or the line if \(Nx=0\)) is invariant under \(A,X,Y\): \(X\) fixes \(x\) and takes \(A^2x\) to \(A^{-1}x\). This contradicts irreducibility, so the characteristic-five lens matrix is regular unipotent.

## 2. The finite resultant test

Let \(h=1+z+z^{-1}\) in characteristic different from five, and \(h=3\) in characteristic five. Thus \(h^2=h+1\), and in both cases the characteristic polynomial of \(A\) is \(w^3-hw^2+hw-1\). The vector \(x\) is cyclic: if its spectral support is at most two, or if \(N^2x=0\) in the regular unipotent case, its actual \(A\)-span has a basis among \(x,A^2x\); it is also \(X,Y\)-invariant by the same right equation. Consequently \(K=[x,A^2x,A^{-1}x]\) is a basis, using \(A^{-1}=A^2-hA+hI\). The two linear moment equations give
\[
 D=1+(h-1)\lambda+\lambda^2,\qquad
 M_1=Dm_1=\lambda(1+h\lambda),\quad M_2=Dm_2=\lambda(h+\lambda),\quad
 M_3=Dm_3=1+h\lambda .
\]
Outside characteristic five \(D=(\lambda+z)(\lambda+z^{-1})\ne0\) by the order condition; in characteristic five \(D=(1+\lambda)^2\ne0\) by the same two-row inconsistency at \(-1\) just checked, which does not require \(V=0\). Also \(\lambda=1\) would give \(m_0=m_1=m_2=m_3=1\), hence \(yA=y\) on the cyclic basis. Its kernel would be invariant under \(A,X,Y\), impossible.

In the \(K\) basis the true matrices have the forms
\[
 A_K=\begin{pmatrix}1&1-h&1\\h-1&h-1&0\\1-h&1&0\end{pmatrix},\quad
 X_K=\begin{pmatrix}1&0&c\\0&0&-\xi^{-1}\\0&\lambda&u\end{pmatrix},\quad
 X_K^{-1}=\begin{pmatrix}1&c\xi&0\\0&u\xi/\lambda&1/\lambda\\0&-\xi&0\end{pmatrix}.
\]
Indeed the true \(X\)-square equation is now \(X^2=uX-dI+(1-u+d)xy\), so its last column in the displayed basis has \(c=(1-u+d)m_2/\lambda\). Taking the trace of \(AXA^2=\lambda Y\) gives \(1-h+\lambda+c=\lambda(1+t)\), hence \(c=h+\xi-1\). Evaluating \(yAX=\lambda yA^{-2}\) on \(A^{-1}x\) gives \(uD=\lambda M_2-cM_1+\xi^{-1}M_3=:U_0\). It follows that
\[
 Q=cD^2+(U_0-(1+d)D)(h+\lambda)=0,\qquad
 R=\lambda D^2\bigl(\operatorname{tr}(A_K X_K A_K^2 X_K^{-1})-\lambda\bigr)=0 .
\]
The latter is necessary because \(YX^{-1}=\lambda^{-1}AXA^2X^{-1}\) has trace one, with trace-zero nonscalar two-block.

The following integral replay verifies the exact resultants, and also checks the only prime other than five left by their norms. The factors stripped from \(Q\) are already excluded.
```python
import sympy as s
h,l,z=s.symbols('h l z')
def red(F): return s.rem(s.rem(s.expand(F),h*h-h-1,h),z*z+z+1,z)
D=1+(h-1)*l+l*l
for k in (0,1):
    Z=z if k else 1
    c=h+Z-1
    U=red(l*l*(h+l)+(Z**2-c*l)*(1+h*l))
    A=s.Matrix([[1,1-h,1],[h-1,h-1,0],[1-h,1,0]])
    X=s.Matrix([[1,0,c],[0,0,-Z**2],[0,l,U/D]])
    Xi=s.Matrix([[1,c*Z,0],[0,U*Z/(D*l),1/l],[0,-Z,0]])
    Q=red(c*D*D+(U-(1+l*Z**2)*D)*(h+l))
    R=red(s.cancel((s.trace(A*X*A*A*Xi)-l)*l*D*D))
    Q0,r=s.div(Q,(l-1)**(1 if k else 2),l)
    assert r==0
    E=red(s.resultant(Q0,R,l))
    assert E==(180-110*h+(200-125*h)*z if k else 11*h+7)
    if k: E=red(E*red(E.subs(z,-1-z)))
    E=red(E*red(E.subs(h,1-h)))
    assert E==(953125 if k else 5)  # 953125 = 5^6 * 61
    if k:
        for a in range(61):
            if (a*a-a-1)%61: continue
            for b in range(61):
                if (b*b+b+1)%61: continue
                P=lambda F:s.Poly(F.subs({h:a,z:b}),l,modulus=61)
                assert s.gcd(P(Q0),P(R)).monic()==P(l-20 if (a,b)==(44,47) else 1)
```

In characteristic 61 the only surviving row has \(h=44,\xi=47,\lambda=20\), so \(t=\xi/\lambda=42\); \(t^5=13\ne1,\ t^{15}=1,\ t^3=34\ne1\), contradicting \(t^s=1\) and \(3\nmid s\). In characteristic five, for \(\xi=1\), \(Q_0=3(\lambda-1)^2\), already impossible. For \(\xi\ne1\), write \(a=2\xi+4,\ b=3\xi+1\) in \(\mathbb F_5[\xi]/(\xi^2+\xi+1)\). The actual specialized coefficient lists, from degree zero upward, are
\[
       Q_0=[a,b,b,a],\qquad
       R=[3(\xi+1),0,\xi,3\xi,3\xi,3-\xi].
\]
Their monic gcd is \(\lambda+1\). For a small independent check, use Euclidean reduction on these lists with addition and multiplication of pairs \((u,v)\) representing \(u+v\xi\); normalize each division by the inverse of its leading coefficient, given by its \(23\)-rd power in this field of order 25. The resulting last monic nonzero remainder is \([1,1]\). Either conjugate root of \(\xi^2+\xi+1\) gives this same polynomial. Thus the last phase is the already excluded \(\lambda=-1\). The hypothesis of nonabelian opposite image and surviving fibre cannot hold.
