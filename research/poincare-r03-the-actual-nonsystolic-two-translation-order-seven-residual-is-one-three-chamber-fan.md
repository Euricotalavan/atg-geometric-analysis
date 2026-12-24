# The actual nonsystolic two-translation order-seven residual is one three-chamber fan

Keep the genuine exceptional \(P(3,2)\) common orbifold chart with actual \(T(3,7)\) opposite, small marked trace \(\kappa=|\operatorname{tr}(tL)|/2=\cos(3\pi/7)\), and nonsystolic projected \(L=EF\). The only unexcluded five-passage pattern has two cyclically nonadjacent translations, by the [actual four-translation exclusion](poincare-r03-the-actual-nonsystolic-small-trace-order-seven-opposite-has-no-four-translation-five-passage-relation.md). If such a genuine relation exists, the actual projected \(L\) has positive trace \(T=\alpha+1\), where \(\alpha=2\cos(\pi/7)\), and the perpendicular foot of the true \(t\)-centre is a midpoint in the actual dihedral centre register. The pair of marked rotation centres is then precisely that of the three-chamber fan below. This is an exact necessary reduction; it does not assert existence of a cap or by itself exclude a finite original at this trace.

## 1. Reduce the genuine two-translation pattern to one resultant

By the [marked five-passage narrowing](poincare-r03-actual-five-passage-torus-relations-have-only-two-marked-residual-patterns.md), the translation exponents in the cyclic pattern \(P(w)C(u)P(z)C(v)P(y)\) are both \(1\) or \(-1\). Use its genuine matrix lifts and notation, and write \(X=\lambda^2>1,\ A=(a/s)^2,\ K=4\kappa^2=2-\alpha\), so
\[
                  A=\frac {KX}{(X-1)^2+KX}.
\]
In particular \(0<A<1\) and \(A X<1\), because \(K<1/5\) and \(X>267/100\) by the [actual order-seven trace gap](poincare-r03-the-actual-order-seven-torus-opposite-with-the-larger-half-turn-trace-has-an-infinite-common-quotient.md). Put \(W=w^2,\ Z=z^2,\ U=u^2,\ V=v^2\). As \(P(w)C(u)=K(w)D(u)\) in the register notation (where this matrix \(K(w)\) is unrelated to the scalar \(K\) above), the first four factors would give \(K(w)D(u)K(z)D(v)=\pm P(y)^{-1}\). Its two row ratios require the following exact equations:
\[
\begin{aligned}
 &(V-1)\,[A U(W+1)-(1+AW)]\,Z
       +(AV-1)\,[U(W+1)-(1+AW)]=0,\\
 &(V-A)\,[U(W+A)-(W+1)]\,Z
       +(V-1)\,[U(W+A)-A(W+1)]=0 .                         \tag{1}
\end{aligned}
\]
For example these are obtained by equating the row ratios in the old matrix \(M=K(w)D(u)K(z)\) to \(M_{12}=-\tau v^2 M_{11}\) and \(M_{21}=-\tau v^{-2}M_{22}\), with \(\tau=a/s\), after canceling common positive factors. No converse to the row test is needed.

If the two exponents have the same sign, invert and cyclically restart to take \(U=V=X\). Then the constant term of the first row is negative, forcing \(W>(1-AX)/(A(X-1))\) since \(Z>0\), while the constant term of the second is positive, forcing \(W<(1-AX)/(X-1)\). These are incompatible. For opposite signs we may use \(U=X,\ V=X^{-1}\): reversing the direction of \(L\) and replacing the axis coordinate height by its reciprocal switches both signs. In that new normalization a reflection of the plane coordinates if necessary again puts the \(t\)-centre on the positive-real side; the actual two incident subgroups and identity test are unchanged.

Put \(p=1-AX,\ q=X-1,\ r=X-A\), all strictly positive. For this opposite-sign choice, (1) becomes
\[
        f=q(p-AqW)Z-r(rW+q)=0,\qquad
        g=p(qW-p)Z-q(rW+Aq)=0.                              \tag{2}
\]
The true dihedral centres have heights \(w_0\lambda^j\); thus \(R=Z/W=X^N\) for some integer \(N\). Substitute \(Z=RW\) in (2) and take the resultant in \(W\). The nonzero factors \(RX(X-1)^{12}/((X-1)^2+KX)^6\) leave the following necessary quadratic:
\[
 H(R)=(KX-X+1)^3 R^2+
 X^2\big[(1+K-2K^2)(X-1)^2-2K^3X\big] R+
 X^3(K+X-1)^3=0 .                                          \tag{3}
\]
This identity is verified by the polynomial replay below. The leading coefficient is negative (\(AX<1\) is equivalent to \(KX<X-1\)); the constant is positive. There is exactly one positive root. Direct substitution makes \(H(X)\) a positive factor times \(X(K^3-5K^2+7K)+X^2-X+1>0\). With \(Y=X+X^{-1}\), \(H(X^3)\) has the sign of
\[
                       K(Y+1)^2-(Y^2-Y-3).
\]
This expression vanishes at the systolic \(Y=(\alpha^2-1)^2-2\), by the defining cubic of \(\alpha\), and is strictly decreasing for \(Y>2\) because \(0<K<1/5\). Here \(Y\) is strictly larger since \(L\) is nonsystolic. Thus \(H(X^3)<0\), and the root \(X^N\) of (3) lies strictly between \(X\) and \(X^3\). Only \(N=2\) remains.

At \(R=X^2\) the sign factor is the affine expression
\[
                   (K-1)^3Y+2K^3-5K^2+K+3 .
\]
Its unique root is \(Y=T^2-2\) for \(T=(\alpha^2-2)(\alpha^2-1)=\alpha+1\), again from \(\alpha^3-\alpha^2-2\alpha+1=0\). In (2) eliminating \(Z\) gives the quadratic
\[
                     qrW^2+(Aq^2-pr)W-pq=0 ,
\]
after removal of the positive factor \(pr+Aq^2\). It has exactly one positive root. At this \(T\), \(W=\lambda^{-1},\,Z=\lambda^3\) satisfies (2), by reducing \(\lambda^2-T\lambda+1=0\) and the cubic for \(\alpha\) as below. Thus \(w=\lambda^{-1/2}\) is an actual centre height in the same register, and so is the consecutive height \(\lambda^{1/2}\). The true perpendicular foot in this normalization has height \(1\), exactly the midpoint. No replacement of the actual centre register by all positive heights is used.

## 2. The marked pair is geometrically realized by the actual three-chamber fan

For the actual \(t\) and primitive \(c\) with \(tL=c^3\) in the triangle projection, the product-of-rotations trace formula gives \(\cosh d=\cos(2\pi/7)/\sin(\pi/7)\) for their centre distance: divide the asserted trace \(T\) by \(2\sin(3\pi/7)\). Take three consecutive actual fundamental chambers about an order-three vertex of the genuine \((2,3,7)\) reflection tessellation. Their fan is a triangle: the total angle at the common vertex is \(\pi\), and the two internal rays lead to order-seven and order-two vertices, of which the latter has combined angle \(\pi\) on the outer side. The three remaining angles, in order of their types, are \(\pi/2,\ 2\pi/7,\ \pi/7\). By the angle cosine law, its \(\pi/2\) and \(\pi/7\) vertices have exactly the displayed distance \(d\). The two actual rotations at these two points are the half-turn and the primitive order-seven rotation, with either orientation for the latter allowed by reflecting the ambient plane. A plane isometry carries our marked \(t,c\) to this pair, since the centre distance and rotation angles specify it.

The two mirrors at the fan's \(2\pi/7\) corner generate all the actual mirrors there: their product rotates by \(4\pi/7\), a generator of that order-seven rotation group. In particular they generate the internal dividing mirror through the common order-three vertex. That mirror and the two fan boundary mirrors of the first chamber generate the full genuine reflection group. The two rotations at the other two fan corners generate its whole orientation-preserving subgroup, since the products of the three boundary reflections in pairs through the common side generate all even words. This verifies the genuine marked shape, not only an equality of abstract orders. Finally the projected \(L\) is primitive: its trace \(T=(\alpha^2-2)(\alpha^2-1)=T_1^2-T_1\) is strictly below \(T_1^2-2\), the trace of the square of the shortest translation, with \(T_1>2\). Thus the same full actual axis-stabilizer argument as in the systolic phase proof gives exactly an integer phase measured from the two consecutive midpoint centres. No residue assertion is included here.

### Polynomial replay

~~~python
import sympy as s
A,X,W,Z,R,K,a,l,Y=s.symbols("A X W Z R K a l Y")
p=1-A*X; q=X-1; r=X-A
f=q*(p-A*q*W)*Z-r*(r*W+q)
g=p*(q*W-p)*Z-q*(r*W+A*q)
raw=s.factor(s.resultant(f.subs(Z,R*W),g.subs(Z,R*W),W))
den=(X-1)**2+K*X
H=(K*X-X+1)**3*R**2+X**2*((1+K-2*K*K)*(X-1)**2-2*K**3*X)*R+X**3*(K+X-1)**3
assert s.expand(s.cancel(raw.subs(A,K*X/den)*den**6/(R*X*(X-1)**12))-H)==0
F2=(K-1)**3*Y+2*K**3-5*K*K+K+3
F3=K*(Y+1)**2-(Y**2-Y-3)
assert s.expand(H.subs(R,X)-X**2*(X-1)**2*(K**3*X-5*K*K*X+7*K*X+X**2-X+1))==0
assert s.cancel(H.subs(R,X**2)-X**4*(X-1)**2*F2.subs(Y,X+1/X))==0
assert s.cancel(H.subs(R,X**3)-X**5*(X-1)**2*(K-1)**2*F3.subs(Y,X+1/X))==0
fp=a**3-a*a-2*a+1; T1=a*a-1; T=(a*a-2)*T1
assert s.rem(F3.subs({K:2-a,Y:T1*T1-2}),fp,a)==0
assert s.rem(F2.subs({K:2-a,Y:T*T-2}),fp,a)==0
assert s.rem(T-a-1,fp,a)==0
# W=l^-1=T-l, Z=l^3 at the exact algebraic trace.
xx=l*l; ww=T-l; zz=l**3; qq=xx-1
dd=qq*qq+(2-a)*xx; aa=(2-a)*xx
pp=dd-aa*xx; rr=xx*dd-aa
ff=qq*(pp-aa*qq*ww)*zz*dd-rr*(rr*ww+qq*dd)
gg=pp*(qq*ww*dd-pp)*zz-qq*(rr*ww+aa*qq)*dd
for f0 in [ff,gg]:
 assert s.rem(s.rem(f0,l*l-T*l+1,l),fp,a)==0
~~~
