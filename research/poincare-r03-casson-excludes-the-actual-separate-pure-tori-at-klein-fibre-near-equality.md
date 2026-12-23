# Casson excludes the actual separate pure tori at Klein–fibre near equality

In the supplied simply connected genus-two primitive hyperbolic cuff branch, at \(q=G-1\) the two pure circuits of the actual Klein–fibre ribbon cannot bound two separate once-holed torus regions. Thus the actual near-equality chart consists of its genuine mixed disk and a single genus-one two-rim region joining the pure circuits. This is an exclusion within the [actual near-equality chart](poincare-r03-the-actual-klein-fibre-ribbon-has-two-odd-families-and-a-short-near-equality-roster.md), not a realization or a recognition of the original splitting.

## 1. The quartic quotient and the same marked Casson coefficient

Use \(p=|s|\) for the positive odd determinant and \(q=|r|\) for the actual winding. In the separate-pure-tori alternative the cited genuine near-equality theorem, §3, gives \(p=2q-1\) and the actual monic factor
\[
       D(t)=\frac{t^{2q-1}+1}{t+1}
                  \ \big|\ t^G\Delta_b(t).
\]
Here \(D\) has degree \(2q-2\), and \(t^G\Delta_b(t)\) is monic and reciprocal of degree \(2G=2q+2\): the true fibredness and the normalized coherent Alexander polynomial fix its leading sign. Monic division gives an integral monic quotient of degree four. It is reciprocal since both the dividend and the divisor are reciprocal of their displayed degrees. Hence in symmetric Laurent normalization
\[
 t^{-(q-1)}D(t)=\Delta_{2,\,2q-1}(t),\qquad
 \Delta_b(t)=\Delta_{2,\,2q-1}(t)\,[\,t^2+u t+v+u t^{-1}+t^{-2}\,]
\]
for integers \(u,v\), using the displayed torus polynomial only as an algebraic factor. The factor evaluates to one at \(t=1\), so \(v=-1-2u\). Its absolute evaluation at \(-1\) is \(2q-1=p=|\Delta_b(-1)|\), so the bracket evaluates to \(1-4u\) with \(|1-4u|=1\). Since \(u\) is integral, \(u=0,v=-1\). The bracket is thus precisely \(t^2-1+t^{-2}\).

For symmetric normalized Laurent polynomials the first derivative at \(1\) vanishes and the second derivative at \(1\) divided by two is additive under multiplication. The coefficient for the alternating \((2,2q-1)\) factor is \((q-1)q/2\), by summing the alternating squares at exponents \(1,\ldots,q-1\); the bracket contributes \(4\). It follows that the actual coefficient must be
\[
                     \frac{\Delta_b''(1)}{2}=\frac{q(q-1)}2+4.
\]

On the other hand the [same actual marked Casson–Alexander formula](poincare-r03-the-actual-primitive-klein-cap-determines-the-casson-alexander-coefficient-and-excludes-odd-large-winding-at-breadth-two.md), with the actual orientation sign \(\epsilon=\pm1\), is
\[
 \frac{\Delta_b''(1)}2
   =\frac{(4q-1)(2q-1)}{12}
       +\epsilon\left[\frac p4-2q\,s(p,q)\right].
\]
Since \(p=2q-1\equiv-1\bmod q\), the genuine Dedekind term is \(s(p,q)=-s(1,q)=-(q-1)(q-2)/(12q)\). The bracket is \((2q^2+1)/12\), and the two possible values of the coefficient are therefore \(q(q-1)/2\) and \(q(q-1)/2+(2q^2+1)/6\). Neither is \(q(q-1)/2+4\): the second would require \(2q^2+1=24\). Both actual signs are covered. This contradiction eliminates only the separate pure-torus layout.
