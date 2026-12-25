# Both actual odd marked lens ports and Casson fix the entire Alexander polynomial

**R556, complementary odd-order lifting and the named-core specialization.** Let \(Y\) be an oriented integral homology three-sphere of framed instanton rank one, \(K\subset Y\) an actual knot, and suppose its true preferred integer \(\epsilon pq\)-surgery, \(\epsilon=\pm1\), is supplied as a genuine sum \(L_p\#L_q\) of lens spaces of coprime orders \(p,q>1\). The same result allows \(q=1\) using the standard \(S^3\) as that genuine factor. For every factor of order \(d>1\) keep an actual orientation-compatible identification with the genuine unknot model \(S^3_{d/r_d}(U)\), \(r_d\) a signed unit modulo \(d\), and the actual projected surgery-dual class \(k_d\) times its reference meridional generator up to sign. A reversing initial comparison can be replaced by its actual reflected unknot model, reversing \(r_d\).

If \(p,q\) are both odd, these genuine marks, together with the actual ordinary Casson invariant \(\lambda(Y)\), determine the entire actual normalized symmetric Alexander polynomial, with an exact integral candidate construction below. There is no assertion of occurrence of a knot or a rank-one ambient merely from passing the candidate tests. The even-order counterpart needs no Casson value, by the [actual even two-port reciprocal lift](poincare-r03-both-actual-marked-lens-ports-determine-the-entire-alexander-polynomial-over-framed-rank-one.md).

In particular, for **all** coprime \(p,q>1\), if the actual projected dual on each lens is, up to sign, the class of one of its two genuine named Heegaard cores, and \(\lambda(Y)=0\), the genuine Alexander polynomial is exactly the centered mixed-root polynomial
\[
          T_c(t)=t^{-(p-1)(q-1)/2}
                     \frac{(1-t^{pq})(1-t)}{(1-t^p)(1-t^q)} .     \tag{1}
\]
Here \(T_c\) is the normalized torus-knot polynomial, not a claim that the actual knot is a torus knot. Without the Casson hypothesis, in this both-named-core case the only alternative is possible for \(p,q\) both odd, as described exactly in §3.

## 1. Genuine pure registers and the odd reciprocal ambiguity

The [actual marked norm theorem, §§1–2](poincare-r03-an-actual-marked-lens-sum-filling-over-rank-one-has-an-explicit-peripheral-torsion-norm-bound.md) gives the actual alternating polynomial \(D\) with leading coefficient \(+1\), Laurent degree at most \(\lfloor(pq+1)/2\rfloor\), and its genuine centered integral quotient \(B=D/T_c\) with augmentation one. Assume first \(p,q\) both odd. Put \(h=(p+q)/2\in\mathbb Z\); the true support of \(B\) is contained in \([-h,h]\) by subtracting the Laurent degree \((p-1)(q-1)/2\) of \(T_c\). For \(q=1\) put \(T_c=1\), and the same bound holds.

At a genuine lens port of order \(d=p\) or \(q>1\), denote the other order by \(s=pq/d\) and put \(\gamma=k_d^{-1},\delta=k_d^{-1}r_d^{-1}\bmod d\). The actual pure character magnitudes are
\[
     |B(\zeta)|=\left|
       \frac{(1-\zeta)(1-\zeta^s)}
            {(1-\zeta^\gamma)(1-\zeta^\delta)}\right|,
         \qquad \zeta^d=1,\quad\zeta\ne1 .
\]
The signed actual linking comparison gives \(s k_d^2 r_d\equiv\epsilon\bmod d\) by the [true linking constraint](poincare-r03-the-actual-marked-lens-sum-torsion-bound-only-needs-a-rank-minimal-rational-homology-sphere-on-the-other-side.md#2-the-same-actual-coefficient-bound-and-the-signed-order-twelve-consequence); hence \(s\equiv\pm\gamma\delta\bmod d\). The [exact cyclic group-ring phase theorem](poincare-r03-an-exact-cyclic-group-ring-unit-makes-marked-torsion-magnitudes-rigid-up-to-rotation.md) applied to \((1,\gamma\delta,\gamma,\delta)\) now gives the sole cyclic register of \(B\) up to rotation by its explicit integral unit \(Q_d\). Its symmetric rotation is unique for odd \(d\): if \(u,v\) are its two geometric-sum lengths, then \(Q_d(t^{-1})=t^{-a}Q_d(t)\) with \(a=\gamma(u-1)+\delta(v-1)\). Since \(Q_d\) is a unit, \(t^\ell Q_d\) is symmetric precisely at \(2\ell=-a\bmod d\), with unique solution. Write the two centered registers as \(B_p,B_q\); when \(q=1\) the latter simply means \(B(1)=1\). This construction concerns the same actual marked torsion characters as in the even counterpart, not any independent signs of values at individual roots.

Take \(X=t^hB\) of degree at most \(2h=p+q\) and define
\[
       L=\frac{(t^p-1)(t^q-1)}{t-1},\qquad
       M=(t^p-1)(t^q-1).
\]
These are the monic least common multiple and the product of the two actual cyclic moduli, because the orders are coprime. The degree of \(L\) is \(2h-1\); it is skew-reciprocal with respect to that degree. The degree of \(M\) is \(2h\); it is reciprocal. Two ordinary lifts of the same prescribed residues differ by \(L(A t+B_0')\) for integers \(A,B_0'\) within this window. If both lifts are reciprocal with respect to \(2h\), reversing the polynomial gives \(-L(B_0't+A)\) and therefore \(B_0'=-A\). Thus their difference is an integer multiple of \(M\).

An actual finite integer construction of one reciprocal lift is as follows. Use the canonical ordinary representatives \(R_p,R_q\) of \(t^h B_p,t^h B_q\) modulo the respective cyclic polynomials. They both have augmentation one. Write \(X_0=R_p+(t^p-1)S_0\), with \(S_0\) of degree at most \(q-1\). The congruence modulo \(t^q-1\) is the cyclic equation \(S_{j-p}-S_j=C_j\), where \(C_j\) are the coefficients of \(R_q-R_p\) reduced in that cyclic register. Because the shift is a single cycle and \(\sum C_j=0\), starting with one specified coefficient zero gives an integral solution (when \(q=1\), take \(S_0=0\)). All lifts in the larger degree window differ from \(X_0\) by \(aL+bM\), \(a,b\in\mathbb Z\); the degree quotient is at most one and these two polynomials span all such differences.

The reciprocal involution \(X\mapsto X^*=t^{2h}X(t^{-1})\) preserves the two prescribed residues, by symmetry of \(B_p,B_q\) after the common centering. Thus \(X_0-X_0^*=L(A t+B_0')\) with integral coefficients. It is anti-reciprocal, so reversing shows \(A=B_0'\). Also \(L^*=-tL\). Consequently \(X_0-A L\) is reciprocal and still has the prescribed residues: the correction subtracts \(A(1+t)L\) from the anti-reciprocal difference. Define its centered integral lift to be \(B_0\). All symmetric lifts with the actual degree bound are exactly
\[
                             B=B_0+c\,t^{-h}M,\qquad c\in\mathbb Z.
                                                                  \tag{2}
\]
Each still has augmentation one, since \(M(1)=0\). This computation includes \(q=1\), where \(L=t^p-1\).

## 2. Actual Casson value fixes the one remaining coefficient

The signed oriented surgery formula in [Ni--Wu, Proposition 3.1 and Proposition 3.3, printed/physical p.9](https://www.its.caltech.edu/~yini/Published/Cosmetic.pdf#page=9) agrees with the ordinary Casson invariant on the genuine homology sphere \(Y\), and in the actual reference convention \(L(d,r)=S^3_{d/r}(U)\) gives
\[
          \lambda(L(d,r))=-\tfrac12 s(r,d),\qquad
          \frac{D''(1)}2
            =\epsilon pq\,
              [\lambda(L_p)+\lambda(L_q)
                -\lambda(S^3_{\epsilon pq}(U))-\lambda(Y)].
                                                                  \tag{3}
\]
For \(q=1\) the standard reference factor contributes zero. The sum additivity here follows as well from their rational-homology-sphere surgery identity by making each actual reference unknot surgery in a ball in the other lens, with actual Alexander numerator 1. The signs in (3) are the signed actual integer surgery and actual oriented reference signs, not signs chosen to fit the magnitude-only torsion comparison.

Put \(D_0=T_c B_0\). The correction in (2) adds \(cT_c t^{-h}M\) to \(D_0\). Because \(T_c(1)=1\), \(M(1)=M'(1)=0\) and \(M''(1)=2pq\), this changes \(D''(1)/2\) by exactly \(c pq\). Therefore the actual known Casson invariant and the actual reference lens parameters in (3) determine \(c\) uniquely. If it is not an integer the proposed rank-one surgery is impossible. Otherwise recover \(D=T_c B\) with (2) and test the necessary actual alternating coefficient property. This is the asserted exact odd marked construction. It makes no claim that passing the tests implies an actual surgery; even the existence of the supplied markings is a hypothesis.

## 3. Both genuine named-core marks

Assume now that on each actual lens factor its projected surgery dual class is, up to sign, a genuine named Heegaard-core class. In the genuine reference meridional generator these are precisely the values \(k=\pm1\) or \(k=\pm r^{-1}\). Equivalently one denominator exponent in the pure-character formula is \(\pm1\). The exact signed linking constraint forces the other exponent to be \(\pm s\bmod d\). Hence the actual quotient has \(|B(\zeta)|=1\) at every pure root of both orders, including the trivial root. Integral Parseval makes each cyclic register one monomial of coefficient \(+1\); symmetry fixes its position to zero (for even order a nonzero half-turn index has even coefficient for a symmetric integral Laurent representative). Both registers are therefore precisely 1. Equivalently this follows from the flat-port interpretation in the [actual binary two-port theorem](poincare-r03-an-actual-rank-one-two-lens-surgery-has-a-marked-core-port-and-a-short-opposite-coefficient-register.md#2-one-ordered-binary-sequence-is-a-step-determine-its-actual-lens-mark).

If one order is even, the [even reciprocal uniqueness theorem](poincare-r03-both-actual-marked-lens-ports-determine-the-entire-alexander-polynomial-over-framed-rank-one.md) gives \(B=1\) already. If both are odd, take the reciprocal solution \(B_0=1\) in (2). The alternative is
\[
                           B=1+c t^{-h}M .
\]
If \(c\ne0\), its highest exponent is \(h\) with coefficient \(c\), because \(h>0\) and \(M\) is monic. Since \(T_c\) is monic at its highest Laurent degree and the actual alternating \(D\) has leading coefficient \(+1\), \(c=1\). Thus only \(B=1\) or \(B=1+t^{-h}(t^p-1)(t^q-1)\) is possible, the latter only in the odd case.

To express its Casson value, drill the actual named core in each lens. Its exterior is the other genuine solid torus with a collar. As in the [actual named-core denominator computation](poincare-r03-a-supplied-named-heegaard-core-mark-on-an-actual-lens-filling-fixes-the-unknot-denominator-and-recognizes-the-source.md), choose the genuine standard unknot reference by a filling of this exterior at distance one from its meridian disk. The current reference dual is now the actual named core, so \(k=\pm r^{-1}\) in this chosen true reference. The signed linking constraint becomes \(r\equiv\epsilon s\bmod d\), and a longitude change of the true reference meridian makes the denominator exactly \(\epsilon s\) while keeping the replaced core fixed. Consequently the genuine oriented summands are the known unknot models \(L(p,\epsilon q)\), \(L(q,\epsilon p)\), with no torus-knot surgery recognition assumed.

The classical Dedekind reciprocity law in the normalization of the sawtooth definition, e.g. [Hall--Wilson--Zagier, printed p.389, physical p.1](https://people.mpim-bonn.mpg.de/zagier/files/acta/73-4/fulltext.pdf#page=1), gives
\[
   s(p,q)+s(q,p)= -\frac14+\frac{p^2+q^2+1}{12pq}.
\]
Together with \(s(1,pq)=(pq-1)(pq-2)/(12pq)\) this yields
\[
     \lambda(L(p,\epsilon q))+\lambda(L(q,\epsilon p))
               -\lambda(L(pq,\epsilon))
                  =\epsilon\,\frac{(p^2-1)(q^2-1)}{24pq}.
\]
Also (1) satisfies
\[
                 T_c''(1)/2=\frac{(p^2-1)(q^2-1)}{24}.
\]
To see the latter without identifying any actual knot, put \(t=e^x\), write (1) as the quotient of \(\sinh(pqx/2)\sinh(x/2)\) by \(\sinh(px/2)\sinh(qx/2)\), and expand at zero to order two; \(T_c'(1)=0\) by symmetry. Applying (3) and (2) now gives \(\lambda(Y)=-\epsilon c\), where \(c=0\) in the even case. Thus a Casson-zero rank-one source under both named marks has \(B=1\) and (1) as claimed. For an odd pair with nonconstant correction the only possible \(c=1\) gives \(\lambda(Y)=-\epsilon\). The conclusions are exact Alexander and invariant restrictions, not a characterization of the actual knot or a general sphere recognition.