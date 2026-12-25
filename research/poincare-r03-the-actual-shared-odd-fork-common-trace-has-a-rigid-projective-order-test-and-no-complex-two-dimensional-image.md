# The actual shared odd fork common trace has a rigid projective order test and no complex two-dimensional image

Supply the genuine shared odd three-return **fork**, with its actual exact \(j=5\) and marked word \(U=s^2v^2s^2\) from the [actual odd three-factor word theorem](poincare-r03-the-actual-odd-three-return-planar-forks-and-same-corners-have-exact-three-factor-common-trace-words.md). Its actual fibre-killed common trace is
\[
 Q=(C_5*C_d)/\langle\!\langle s U v^D U^{-1}v\rangle\!\rangle.
\]
Retain the true rejoin arithmetic
\[
 \gcd(5,d)=\gcd(d,D)=\gcd(d,D+1)=1,\qquad
                   5(D+1)^2\equiv\pm D\pmod d
\]
of the [actual common-trace presentation](poincare-r03-killing-the-actual-planar-cut-fibre-gives-a-marked-cyclic-one-relator-common-trace.md), with its actual determinant sign. For a nontrivial homomorphism \(Q\to\operatorname{PGL}_2(F)\) over any field \(F\), the projective order \(n\) of the image of \(v\) must be \(7\) or \(37\), and necessarily \(D\equiv5\pmod n\). In characteristic zero neither possibility occurs, so every such characteristic-zero projective representation is trivial. This is only an obstruction and negative control on this genuine quotient; it does not conclude that the original has no other representations or that the quotient itself is trivial.

## 1. Exact coefficient calculation in every characteristic

As in the [same-corner two-dimensional theorem, §2](poincare-r03-the-actual-shared-odd-same-corner-common-trace-is-invisible-to-every-two-dimensional-projective-linear-representation.md#2-use-the-exact-two-by-two-coefficients-in-every-characteristic), the actual \(Q\) is perfect, so a projective representation with a common invariant line over an algebraic closure is trivial: the upper triangular projective group is solvable. For a nontrivial image choose determinant-one lifts \(x,y\) over the algebraic closure of the images of \(X=s^2\) and \(v\), respectively. Here \(s=X^{-2}\) in the actual cyclic factor and \(U=Xv^2X\). The exact genuine relator is
\[
 X^{-1}v^2X v^D X^{-1}v^{-2}X^{-1}v=1.
\]
Multiplying by \(X\) on the left and \(v^{-1}Xv^2X\) on the right gives the exact projective equation
\[
                  y^2 x y^D=\varepsilon\, x y^{-1}x y^2x,       \tag{1}
\]
where \(\varepsilon^2=1\), including \(\varepsilon=1\) in characteristic two.

The pair is irreducible, so \(I,x,y,yx\) are independent by the eigenvalue/Jordan proof in the cited same-corner theorem (replacing \(xy\) by \(yx\) uses the same trace identity there). In particular both \(x,y\) are nonscalar. Their projective orders are odd, dividing \(5,d\), so their traces \(a=\operatorname{tr}(x), b=\operatorname{tr}(y)\) are nonzero: trace zero would give \(x^2\) or \(y^2\) scalar by Cayley–Hamilton. Put
\[
 t=\operatorname{tr}(xy),\quad c=b^2,\quad
 w=ab-t,\quad u=bt-a,\qquad y^D=A y+B I.
\]
The last equality is exact by Cayley–Hamilton, also for negative powers. The following identities hold over every characteristic:
\[
 yxy=x+t y-aI,\qquad
 xy=-yx+b x+a y+(t-ab)I,\qquad
 x y^{-1}x=w x-y.
\]
Consequently the left side of (1) expands as
\[
 y^2 x y^D=-B x+A u\,y+(A+bB)yx-A t\,I.
\]
For the right side, \(xy^2x=u x+b y+(1-c)I\) and \(y^3=(c-1)y-bI\), so
\[
 x y^{-1}x y^2x=(wu+b)x+bw\,y-(c-1)yx+w(1-c)I.
\]
Compare the independent coefficients in (1):
\[
 \begin{split}
 -B&=\varepsilon(wu+b),& A u&=\varepsilon b w,\\
 A+bB&=-\varepsilon(c-1),& A t&=\varepsilon w(c-1).              \tag{2}
 \end{split}
\]
If \(w=0\), then \(t=ab\ne0\) and the last identity forces \(A=0\), so \(y^D\) is scalar. Coprimality of \(d,D\) forces the projective image of \(v\) trivial, contrary to irreducibility. Thus \(w\ne0\). The second and fourth equations of (2) imply \((c-1)u=b t\), hence
\[
 b t(c-2)=a(c-1).
\]
Here \(c\ne2\), even in small characteristic: substitution would give \(a=0\). Since \(b\ne0\) we obtain
\[
 t=\frac{a(c-1)}{b(c-2)},\qquad
 u=\frac{a}{c-2},\qquad
 w=\frac{a(c^2-3c+1)}{b(c-2)}.
\]
In particular \(u\) and \(c^2-3c+1\) are nonzero. The second and third equations of (2) now yield
\[
 A=\varepsilon(c^2-3c+1),\quad B=-\varepsilon b(c-2),
 \qquad y^D=\varepsilon y^5,
\]
the last equality being the exact fifth-power Cayley–Hamilton formula. Thus the projective order \(n>1\) of \(v\) divides both \(d\) and \(D-5\). In the actual signed determinant congruence reduce modulo \(n\); it gives \(180\equiv\pm5\pmod n\). Since \(\gcd(5,n)=1\), the two possibilities \(n\mid175\) or \(n\mid185\) give precisely \(n=7\) or \(37\), respectively. No other odd order or characteristic exception is omitted.

The first equation of (2) gives the additional trace relation
\[
         a^2(c^2-3c+1)=c(c-3)(c-2)^2.                          \tag{3}
\]
The actual \(x^5\) is scalar because the cyclic generator has order five. Its nonscalarity and the fifth-power Cayley–Hamilton formula give \(a^4-3a^2+1=0\). Set \(P=c(c-3)(c-2)^2\), \(L=c^2-3c+1\). Equation (3) and \(L\ne0\) give
\[
 \begin{split}
 H(c)&=P^2-3PL+L^2=0\\
 &=c^8-14c^7+78c^6-218c^5+311c^4-189c^3-c^2+30c+1 .           \tag{4}
 \end{split}
\]
This is an exact necessary polynomial in every characteristic; no division by \(2,3,5,7,37\) was used.

## 2. Characteristic-zero exclusion

Over an algebraically closed field of characteristic zero, \(y\) with projective order \(n=7\) or \(37\) has distinct eigenvalues \(\alpha,\alpha^{-1}\), with \(\alpha^2\) a primitive \(n\)-th root of unity. Thus
\[
 c=2+\alpha^2+\alpha^{-2}
\]
has degree \((n-1)/2\) over \(\mathbb Q\). Indeed the cyclotomic field generated by \(\alpha^2\) has degree \(n-1\), and the real cyclotomic generator \(\alpha^2+\alpha^{-2}\) has index exactly two (the element is fixed by inversion and the root satisfies its quadratic). This argument remains valid in any characteristic-zero algebraically closed extension.

For \(n=37\) the degree is \(18\), impossible for a root of the nonzero monic degree-eight polynomial \(H\). For \(n=7\) the minimal polynomial of \(c\) is \(F_7(c)=c^3-5c^2+6c-1\), obtained by summing \(1+\zeta+\cdots+\zeta^6=0\) with \(\zeta=\alpha^2\) and pairing inverse powers. The exact remainder of \(H\) modulo this polynomial is \(c^2-6c+7\), nonzero of degree two; it cannot vanish at this degree-three generator. Therefore neither order occurs and all characteristic-zero projective images are trivial.

This eliminates in particular \(SO(3)\) and noncentral \(SU(2)\) images through the **specified actual fork quotient**, not general compact images of the genuine unquotiented filling. The order and polynomial constraints in §1 deliberately remain available in positive characteristic; no claim that the characteristic-zero degree argument applies there is made.