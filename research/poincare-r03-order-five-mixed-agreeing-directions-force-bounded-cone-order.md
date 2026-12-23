# Mixed three-hit opposite with agreeing sector directions has bounded cone order

Use the genuine infinite noncyclic opposite \(N_B\) and actual mixed three-hit \((2,3)\) opposite of the selected order-five connected four-cuff rank-three carrier in original simply connected least-genus-three \(M\). In the [actual sector and triangle marking](poincare-r03-infinite-order-five-mixed-three-hit-ribbon-and-marked-sector-linking.md), §§4–5, write the actual base quotient as
\[
G=\langle z,h\mid z^p=h^3=(hz^{-1})^2=1\rangle,
\]
and the genuine cap-meridian quotient of \(C_5*G\) by the relation \(A z^\epsilon A^{2\sigma}h^\delta\), where \(A\) is its actual order-five generator and \(\epsilon,\sigma,\delta\in\{1,-1\}\). This quotient must be trivial by the original simple connectivity. If the actual sector directions agree, \(\epsilon=\delta\), there is an absolute bound for \(p\), independent of the manifold and of both remaining sign choices. The argument below does not compute a numerical bound or treat the opposite sector directions or coherent three-hit chart.

## 1. Fixed algebraic matrices for the two actual order-five directions

Let \(a=-(1+\sqrt5)/2\), so \(a^2+a=1\), and choose a real \(b>2\) satisfying
\[
                      (a+1)b^2+(a+3)b+1=0 .
\]
Indeed the left side at \(2\) is \(6a+11=8-3\sqrt5>0\), its leading coefficient is negative, and the value tends to \(-\infty\). Its leading coefficient \(a+1=1/a\) is an algebraic integer unit, so \(b\) is an algebraic integer. Let \(\lambda>1\) be the larger root of \(X^2-bX+1\), and put \(\omega=\lambda^2>1\). Both \(\lambda\) and its inverse are algebraic integers, so \(\omega\) is an algebraic integer unit and not a root of unity.

For \(\sigma=+1\) put \(a'=a\), \(c=-b-1/a'\); for \(\sigma=-1\) put \(a'=-1-a\), \(c=a'b-1\). Choose \(\xi\) satisfying \(\xi+\xi^{-1}=a'\). The golden relation implies \(1+\xi+\xi^2+\xi^3+\xi^4=0\) after multiplication by \(\xi^2\), so \(\xi\) is a primitive fifth root. Set \(A_\sigma=\operatorname{diag}(\xi,\xi^{-1})\). Choose \(B_\sigma\) with determinant one, trace \(b\), and trace of \(A_\sigma B_\sigma\) equal to \(c\): take entries \(u,v\) on the diagonal by solving \(u+v=b\), \(\xi u+\xi^{-1}v=c\), and use off-diagonal entries \(1,uv-1\). Put \(R_\sigma=A_\sigma B_\sigma A_\sigma^{2\sigma}\).

The Cayley–Hamilton trace recurrences give \(\operatorname{tr}R_\sigma=1\): the needed traces are \(\operatorname{tr}(A_\sigma^3 B_\sigma)=-a'(b+c)\) and \(\operatorname{tr}(A_\sigma^{-1}B_\sigma)=a'b-c\), respectively. Also the two-term trace identity gives
\[
 \operatorname{tr}(R_\sigma B_\sigma)=
       c\,\operatorname{tr}(A_\sigma^{2\sigma}B_\sigma)
                       -\operatorname{tr}(A_\sigma^{1-2\sigma}).
\]
For \(\sigma=+1\) this is \((a'+1)b^2+(a'+3)b+1\); for \(\sigma=-1\) it is \(-a'b^2+(2-a')b+1\). Both equal the displayed zero by the choice of \(a'\). These are the same trace identities as in the [explicit field check](poincare-r03-infinite-order-five-mixed-three-hit-ribbon-and-marked-sector-linking.md), §6, but \(b\) and all matrices here are fixed algebraic numbers, not chosen anew at each \(p\).

## 2. A prime ideal giving the prescribed cone order

Choose a number field \(K\) containing these two matrices and \(\lambda\), and a finite set \(S\) of prime ideals of \(\mathcal O_K\) containing the denominator primes of all their entries and all primes over \(2,3,5\). The unit \(\omega\) has a finite multiplicative order modulo each prime of \(S\). By [Postnikova–Schinzel, Theorem 1, p. 153](https://www.mathnet.ru/links/cfcc23c6b4a0479fe47732d55f638061/sm3975_eng.pdf#page=1), for coprime algebraic integers with quotient not a root of unity, the difference of their \(p\)-th powers has a primitive prime ideal divisor for every sufficiently large \(p\). Apply it to \(\omega,1\) in \(K\). Such a prime ideal \(\mathfrak q\) is one at which \(\omega\) has order exactly \(p\): it divides \(\omega^p-1\) and no \(\omega^j-1\) for \(0<j<p\). When \(p\) is also larger than all the finitely many orders at \(S\), \(\mathfrak q\) is outside \(S\).

Reduce the fixed determinant-one matrices for the given \(\sigma\) modulo \(\mathfrak q\), then project to \(\operatorname{PSL}_2(\mathcal O_K/\mathfrak q)\). The reduced \(B_\sigma\) has eigenvalues \(\bar\lambda,\bar\lambda^{-1}\) in the residue field, distinct because their ratio \(\bar\omega\) has order \(p>1\). Its projective order is the order of that ratio, exactly \(p\). The reduced \(A_\sigma\) retains projective order five: the fifth root \(\bar\xi\) cannot equal \(1\), since the cyclotomic polynomial at \(1\) is \(5\), a unit at \(\mathfrak q\). The preserved trace identities give \(R_\sigma\) and \(R_\sigma B_\sigma\) projective orders three and two, respectively; in this characteristic their trace-one and trace-zero characteristic polynomials have distinct roots.

Assign \(z=B_\sigma^\epsilon\), \(h=R_\sigma^{-\epsilon}\) projectively. The exact triangle relation for \(hz^{-1}\) holds because for \(\epsilon=-1\) this product is \(R_\sigma B_\sigma\), and for \(\epsilon=+1\) it is the inverse of the conjugate product \(B_\sigma R_\sigma\). The other triangle relations hold by the exact projective orders. Since \(\delta=\epsilon\), the genuine meridian word maps to \(R_\sigma R_\sigma^{-1}=1\). But the image of \(A\) has order five, contradicting triviality of the true quotient. This leaves at most finitely many cone orders in this sign branch, not a complete exclusion of the mixed or coherent residuals.
