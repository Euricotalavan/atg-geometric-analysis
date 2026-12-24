# Every actual torus opposite of order at least thirteen has an infinite common quotient

Keep the real common orbifold surgery presentation of an actual exceptional \(P(3,2)\) unit-charge cap, with genuine torus opposite \(T(3,r)\) up to mirror, where \(r\ge13\) is odd and coprime to three, and with the same actual \(t,E,F\) and \(L=EF\) (or its inverse). Then the genuine common two-slope quotient \(Q\) is infinite. In particular the original group is infinite, without a prior hypothesis that \(Q\ne1\). The two smaller admissible orders seven and eleven are not covered by this result.

## 1. The actual projective half-turn trace is beyond the five-passage threshold

Use the actual projected intersecting axes of \(b=tE,d=tF\) in \(\Delta(2,3,r)\), whose actual even group surjects onto that whole triangle group because the central fibre is odd. This is the same discrete triple of genuine noncollinear centres certified in the [marked angle reduction](poincare-r03-the-actual-torus-opposite-auxiliary-has-an-effective-exact-marked-triangle-angle.md) and in the [actual order-seven systolic test](poincare-r03-the-actual-four-passage-torus-relation-is-exactly-a-systolic-order-seven-midpoint.md). With the same \(\lambda,a,s\) as in the [four-passage register](poincare-r03-the-actual-torus-opposite-has-an-exact-four-passage-angle-register.md), put
\[
             \kappa=\tfrac12|\operatorname{tr}(tL)|
                 =a(\lambda-\lambda^{-1})/2,\qquad K=4\kappa^2.
\]
The actual triple is precisely a triple to which [Lascurain–Palomino, *On Beardon's results on three half turns*, §3, Proposition 3.1 and Theorems 3.2–3.3, physical PDF pp. 19–21, and Theorem 4.1, physical PDF p. 23](https://memorias-smm.matem.unam.mx/contenidos/2021.pdf#page=19) applies. For clarity, their paragraph before Proposition 3.1 assigns a funnel or cusp signature to \(\kappa\ge1\), which our compact triangle group does not have. The case \(\cos(\pi/q)\) gives the four-cone signature \((2,2,2,q)\), also not this group. For \(\cos(2\pi/q)\), \(q=5\) is excluded here already by Theorem 4.1 for the actual intersecting-axis pair, since that value is \(<1/2\); odd \(q\ge7\) gives the different signatures in Theorem 3.3. Hence Theorem 3.2 gives \(\kappa=\cos(3\pi/r)\) on the actual signature \((2,3,r)\). Since \(r\ge13\), this is strictly greater than \(1/\sqrt2\), and \(K>2\).

By the [prior five-passage reduction](poincare-r03-actual-five-passage-torus-relations-have-only-two-marked-residual-patterns.md), the only possibly surviving short relation now has five passages, with four translation entries and one reflection. We rule it out in the actual geometric projection, which suffices to rule it out in the true group.

## 2. All five-passage off-diagonal signs are impossible

Cyclically start just after the reflection to write the projective product as
\[
       C(u)C(v)C(z)C(y)P(w)=\pm I,\qquad
       u=\lambda^i,\ v=\lambda^j,\ z=\lambda^k,\ y=\lambda^\ell ,
       \qquad ijk\ell\ne0 .
\]
Retain \(C(u)=TD(u)\), \(D(u)=\operatorname{diag}(u,u^{-1})\), \(T=\bigl(\begin{smallmatrix}a&-s\\s&-a\end{smallmatrix}\bigr)\), and the old strictly positive \(P(w)\). Set \(G(u)=T D(u)T\). Then
\[
 G(\lambda^i)=
 \begin{pmatrix}
  a^2\lambda^i-s^2\lambda^{-i} & -as(\lambda^i-\lambda^{-i})\\
  as(\lambda^i-\lambda^{-i}) & -s^2\lambda^i+a^2\lambda^{-i}
 \end{pmatrix}.
\]
After dividing this matrix by the nonzero scalar \(as(\lambda^i-\lambda^{-i})\), call the diagonal entries \(A(i),-D_i\). A negative scalar changes both off-diagonal signs simultaneously and does not alter a same-sign test. For \(i>0\), writing \(\tau=a/s\in(0,1)\),
\[
        A(i)=\tau-\frac{1}{as(\lambda^{2i}-1)},\qquad
        D_i=\tau^{-1}+\frac{1}{as(\lambda^{2i}-1)} .
\]
For \(i<0\), \(A(i)=D_{|i|}\) and \(D_i=A(|i|)\). In fact \(A(1)>0\): with \(X=\lambda^2>1\) and \(a^2=KX/(X-1)^2\), its numerator \(a^2X-s^2=a^2(X-1)-1=((K-1)X+1)/(X-1)\) is positive. Thus for positive \(i\)
\[
        0<A(1)\le A(i)<\tau<1<\tau^{-1}<D_i\le D_1 ,
        \qquad
        \frac{D_1}{A(1)}
             =X\,\frac{X-1+K}{(K-1)X+1}\ \le X.
\]
The final inequality is exactly \((K-2)(X-1)\ge0\); even equality would not affect the open sign intervals below.

Indeed the displayed product would require \(G(u)D(v)G(z)D(y)=\pm P(w)^{-1}\). The two off-diagonal entries on the right have the same nonzero sign. Since \(D(y)\) has positive diagonal, and after discarding the common scalars, the two entries to compare on the left are
\[
                    -A(i)v+D_k/v,\qquad A(k)v-D_i/v.
\]
All four coefficients \(A(i),A(k),D_i,D_k\) are positive. The same-sign condition puts \(v^2\) strictly between \(D_k/A(i)\) and \(D_i/A(k)\), including no possible value if the two endpoints coincide. If \(i,k>0\) both numbers are in \((1,X]\); if \(i,k<0\) both are in \([X^{-1},1)\), by the swap rule. If \(i,k\) have opposite signs, the ratios compare either two numbers from \([A(1),\tau)\) or two from \((\tau^{-1},D_1]\). Both ratios are then strictly between \(X^{-1}\) and \(X\): their possible ratios and reciprocals are bounded by \(\tau/A(1)\) and \(\tau D_1\), each strictly less than \(D_1/A(1)\). In no case does the open interval contain \(v^2=X^j\) for any nonzero integer \(j\). This contradicts the genuine five-passage relation.

Thus \(k\ge6\) at the true opposite vertex. The already derived triangle of groups has other angles \(\pi/2,\pi/3\). The marked Gersten–Stallings embedding applies, giving an injection of the infinite true opposite group into the common orbifold group and of its infinite even part into \(Q\). The common quotient comes from the actual two fillings, so this proves the stated obstruction for every input in the indicated large-order branch.
