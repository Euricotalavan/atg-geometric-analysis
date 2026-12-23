# Outside characteristic five, coherent three-dimensional marked images also have abelian opposite factor

Keep the actual coherent three-hit selected-order-five planar chart with odd cone order \(p\), \(3\nmid p\), and actual opposite homology order \(s\) relatively prime to five. Keep the actual signed cap and meridian markings and the actual meridian generating the capped first homology. Over any field of characteristic different from five, a projective three-dimensional image of the formal marked quotient has **abelian image of the actual opposite factor**. Together with the separate [characteristic-five argument](poincare-r03-coherent-three-hit-characteristic-five-projective-three-dimensional-image-has-abelian-opposite.md), this covers both directions over all fields. It does not say that an abelian-opposite image is trivial for arbitrary \(s\), and does not exclude the actual chart.

## 1. Universal true moment and trace relations

Assume the actual opposite image is nonabelian, and use the arguments in §1 of the linked characteristic-five proof through the off-diagonal calculation. They do not require characteristic five for the present reductions: the actual group is perfect, the shared all-field two-dimensional theorem and coherent base quotient give irreducibility and nontrivial genuine fibre, and the perfect hyperbolic triangle base forces any solvable opposite image to be cyclic. The elementary projective centralizers therefore leave a genuine semisimple \(2,1\) fibre. Use the actual line-normalized lifts \(X=\gamma^\epsilon,\ Y=\eta^{-\delta},F=f_{\rm geom}^\epsilon\). For \(\tau=-\epsilon\delta\) the true equations are
\[
     X^2=F=Y^{-3\tau},\quad (XY)^p=F^{\kappa_\tau},\quad
      AXA^{2\sigma}=\lambda Y,\qquad
          \kappa_+=\kappa,\quad \kappa_-=p-\kappa,\quad |6\kappa-p|=s .
\]
In the agreeing \(\tau=-1\) case the cap power follows from \(X^2=F\) and \(XY=F(\gamma^{-\epsilon}\eta^{-\epsilon})\); the product of inverse sectors is conjugate to the inverse of the true original product. The equations confined to \(X,Y,F\) are exact, since scalars are fixed by the genuine invariant line. For \(\sigma=-1\), invert the meridian equation and replace \(A\) by \(A^2\), \(X,Y,F\) by the three inverses, after normalizing \(A^5=I\). This reduces to \(\sigma=+1\) without changing \(\tau\) or \(\kappa_\tau\).

Take \(\det A=1\) as well: after the fifth-power normalization, its determinant is a fifth root and can be corrected by a scalar fifth root because cubing is invertible on fifth roots. Write \(f\ne1\) for the two-block fibre scalar and \(t=\operatorname{tr}Y_2\). The same exact Cayley–Hamilton and determinant comparison, using the two nonscalar blocks, gives
\[
 \det X_2=-f,\qquad \det Y_2=t^2,\qquad f=-t^{-3\tau},\qquad
        t^s=1,\qquad \lambda^3=t^{-2-3\tau}.
\]
Indeed \(\det(X_2Y_2)^p=\det(F_2^{\kappa_\tau})\) gives
\(t^{p(2-3\tau)+6\tau\kappa_\tau}=t^{6\kappa-p}=1\).
In particular \(s\) is odd (since \(p\) is), \(t\ne0\), and \(\lambda^{3s}=1\). If \(A\) had minimal polynomial of degree at most two, comparing the two nonzero off-diagonal blocks as in the characteristic-five note would give \((\lambda c)^2=f,\ (\lambda c)^3=f^\tau\). For \(\tau=+1\) this gives \(f=1\) at once; for \(\tau=-1\) it gives \(f^5=1\). But \(f^{2s}=1\) and \(\gcd(5,2s)=1\), again impossible. Thus the normalized \(A\) has three distinct fifth-root eigenvalues. Its determinant-one eigenvalue set is \(\{1,z,z^{-1}\}\) for some primitive fifth root \(z\) (the distinct three-subsets of the five exponents with sum zero are \(\{0,1,4\},\{0,2,3\}\)).

Put \(h=1+z+z^{-1}\), so \(h^2=h+1\) and \(h\ne0\). For the actual line vector and covector \(x,y\) with \(yx=1\), put \(m_j=yA^jx\). The two exact linear line equations of the cited proof are \(m_2=\lambda m_4,\ m_1=\lambda m_3\). The characteristic recurrence for \(A\) gives
\[
  m_3=h m_2-hm_1+1,\qquad m_4=m_2-h m_1+h .
\]
Solving the two equations gives
\[
   D=(1+(h-1)\lambda+\lambda^2),\qquad
   Dm_1=\lambda(1+h\lambda),\quad
   Dm_2=\lambda(h+\lambda),\quad Dm_3=1+h\lambda .
\]
The denominator does not vanish: \(D=(\lambda+z)(\lambda+z^{-1})\), whose roots have order divisible by five even in characteristic two, whereas \(\lambda^{3s}=1\) has order prime to five.

The vector \(x\) is cyclic for \(A\). If its support is one eigenline, \(X\) fixes it; if its support is two eigenlines, their span has basis \(x,A^2x\) and is also \(X\)-invariant because \(XA^2x=\lambda A^{-1}x\). Either makes the entire group reducible. Thus \(x,Ax,A^2x\) span. Since \(A^{-1}=A^2-hA+hI\) and \(h\ne0\), \(K=[x,A^2x,A^{-1}x]\) is a basis too. The recurrence gives
\[
   K^{-1}A^3K=\begin{pmatrix}1-h&1&0\\ h-1&0&1\\1&0&0\end{pmatrix},
   \qquad
   K^{-1}XK=\begin{pmatrix}1&0&\lambda^{-1}(1-f)m_2\\
                  0&0&\lambda^{-1}f\\0&\lambda&0\end{pmatrix}.
\]
The latter is the exact \(X\)-square calculation from the actual fibre \(F=fI+(1-f)xy\). Evaluate \(yAX=\lambda yA^{-2}\) at \(A^{-1}x\), and use the trace of the actual meridian. After the explicit substitutions the necessary polynomials are
\[
 \begin{aligned}
 S&=f(1+h\lambda)D+(1-f)\lambda^2(h+\lambda)(1+h\lambda)
                                      -\lambda^3(h+\lambda)D,\\
 E&=(1-h-\lambda t)D+(1-f)(h+\lambda).
 \end{aligned}
\]

## 2. Exact integral resultants and the exceptional primes

For agreeing directions \(\tau=-1\), use \(w=\lambda\), so \(t=w^3,\ f=-w^9,\ \lambda t=w^4\). For opposite directions set \(w=\lambda^2t^3\), so \((\lambda,t,f)=(w^5,w^{-3},-w^9)\) from \(\lambda^3=t^{-5}\), and \(\lambda t=w^2\). In both cases \(w^{3s}=1\), so \(w\ne0\) and its order is odd and prime to five. In characteristic two \(w=-1\) is just \(w=1\); in every other characteristic \(w=-1\) is excluded by the odd order. For \(w=1\) both formulas give \(E=(2-h)(1+h)=1\). Hence we may divide the determined \(S\) by \(w^2(w-1)^2(w+1)\) in the agreeing case and by \(w^9(w-1)^2(w+1)\) in the opposite case. Write \(S_0\) for the quotient in \(\mathbb Z[h]/(h^2-h-1)[w]\). Exact integral calculations give
\[
\begin{array}{c|c|c}
\text{directions} & \operatorname{Res}_w(S_0,E)&
 \operatorname{Norm}_{h}( \operatorname{Res}_w(S_0,E))\\\hline
\text{agreeing}&10+3h&121\\
\text{opposite}&1638+2647h&12221=121\cdot101
\end{array}
\]
For example the following exact ring replay reduces only by monic polynomials before the resultants:
~~~python
import sympy as s
w,h=s.symbols('w h')
C=h*h-h-1
R=lambda F:s.rem(s.expand(F),C,h)
for ro in (False, True):
    L=w**5 if ro else w
    LT=w**2 if ro else w**4
    F=-w**9
    D=1+(h-1)*L+L*L
    S=R(F*(1+h*L)*D +(1-F)*L*L*(h+L)*(1+h*L)-L**3*(h+L)*D)
    E=R((1-h-LT)*D+(1-F)*(h+L))
    S0,r=s.div(S,w**(9 if ro else 2)*(w-1)**2*(w+1),w)
    assert r==0
    I=R(s.resultant(S0,E,w))
    assert I==(1638+2647*h if ro else 10+3*h)
    assert R(I*I.subs(h,1-h))==(12221 if ro else 121)
    for p,hs in ((11,(4,8)),(101,(23,79))):
        for hv in hs:
            Lh=s.Poly(S0.subs(h,hv),w,modulus=p)
            Eh=s.Poly(E.subs(h,hv),w,modulus=p)
            G=s.gcd(Lh,Eh).monic()
            if (not ro,p,hv)==(True,11,4): want,order,rest=w*w+6*w+1,6,-1
            elif (ro,p,hv)==(True,11,8): want,order,rest=w*w+3*w+4,5,1
            elif (ro,p,hv)==(True,101,23): want,order,rest=w+70,25,1
            else: want,order,rest=1,0,0
            assert G==s.Poly(want,w,modulus=p)
            if order:
                assert s.Poly(w**order-rest,w,modulus=p).rem(G).is_zero
                assert G.eval(1)!=0
~~~
If both actual cleared polynomials vanish, their integral resultant must vanish in the field. Taking the conjugate \(h\mapsto1-h\) in the integral norm therefore leaves only characteristic 11 or 101 (only 11 in the agreeing case). The exceptional specializations are exactly those listed in the replay. The agreeing \(11,h=4\) gcd gives \(w^6=-1\); no such root has odd order. The opposite \(11,h=8\) gcd gives \(w^5=1,w\ne1\); the opposite \(101,h=23\) gcd gives \(w^{25}=1,w\ne1\). Neither has order prime to five. Thus all remaining possibilities contradict the actual order restriction, proving the claimed abelian-opposite conclusion.
