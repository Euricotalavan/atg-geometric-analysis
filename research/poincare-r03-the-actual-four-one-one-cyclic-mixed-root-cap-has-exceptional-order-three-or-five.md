# The actual four-one-one cyclic mixed-root cap has exceptional order three or five

In the supplied genuine \((4,1,1)\) cyclic mixed-root cap, use the actual signed wave-cover register with exceptional order \(B\), nonexceptional orders \(q,r>1\), signed single returns \(v,w\), \(\beta=qr\), and \(A=rv-qw\). Then
\[
 B\in\{3,5\},\qquad
 \begin{cases}
 |A+\beta|=1,&B=3,\\
 |A^2+A\beta-\beta^2|=1,&B=5 .
 \end{cases}
\]
These are necessary conditions on a real cap. This does not assert occurrence for either order, nor extend the conclusion to other contact vectors.

## 1. The actual degree-\(B\) determinant is a Lehmer square

By the [two-wave augmentation theorem](poincare-r03-a-four-one-one-cyclic-mixed-root-rim-has-an-exact-signed-two-wave-cover-polynomial.md), the exact product of \(A-\beta(\zeta^s+\zeta^{-s})\) over the nontrivial \(B\)-th roots is a unit in \(\mathbb Z\), and \(\gcd(A,\beta)=\gcd(s,B)=1\). Reindex by \(\zeta\mapsto\zeta^s\). The [even-order full-word obstruction](poincare-r03-the-actual-four-one-one-cyclic-mixed-root-cap-cannot-have-even-exceptional-order.md) makes \(B\) odd. Also \(|A|<2\beta\), as in the [signed finite single-return register](poincare-r03-the-actual-four-one-one-cyclic-book-cap-has-a-uniform-finite-single-return-register.md).

Put \(a=A+2\beta>0\), \(b=A-2\beta<0\), and take
\[
   \alpha=(\sqrt a+\sqrt b)/2,\qquad
   \alpha'=(\sqrt a-\sqrt b)/2.
\]
The two are algebraic integers because \(\alpha^2+\alpha'^2=A\), \(\alpha\alpha'=\beta\), and both satisfy the monic polynomial \(T^4-AT^2+\beta^2\). They have \((\alpha+\alpha')^2=a\), coprime with their nonzero integer product \(\beta\). Their quotient is nonreal, since it satisfies \(\beta T^2-A T+\beta=0\) with negative discriminant. This irreducible polynomial is primitive and its monic normalization is not integral (since \(\beta>1\) and \(\gcd(A,\beta)=1\)); hence the quotient is not an algebraic integer and in particular not a root of unity. Thus this is a Lehmer pair in the exact sense of [Bilu–Hanrot–Voutier, author report RR-3792, physical PDF p. 7](https://scispace.com/pdf/existence-of-primitive-divisors-of-lucas-and-lehmer-numbers-42oopgc0q5.pdf#page=7).

The genuine determinant satisfies the exact identity
\[
\begin{split}
 \prod_{\substack{\zeta^B=1\\\zeta\ne1}}\big(A-\beta(\zeta+\zeta^{-1})\big)
 &=
 \prod_{\substack{\zeta^B=1\\\zeta\ne1}}
       (\alpha-\alpha'\zeta)(\alpha-\alpha'\zeta^{-1})\\
 &=\left(\frac{\alpha^B-\alpha'^B}{\alpha-\alpha'}\right)^2.
\end{split}
\]
The last step is the root factorization, with inversion permuting the same nontrivial roots. Since \(B\) is odd, the fraction is the \(B\)-th Lehmer number. Its square is a unit, so the term is \(1\) or \(-1\), in particular without a primitive prime divisor.

## 2. The exact defective orders and the retained congruences

[Theorem 1.4 and Table 2, physical PDF p. 10](https://scispace.com/pdf/existence-of-primitive-divisors-of-lucas-and-lehmer-numbers-42oopgc0q5.pdf#page=10) exclude \(B>30\), and [Theorem C and the following equivalence convention, physical p. 9](https://scispace.com/pdf/existence-of-primitive-divisors-of-lucas-and-lehmer-numbers-42oopgc0q5.pdf#page=9) make Table 2 exhaustive for odd \(6<B\le30\). The only such indices in the table are \(7,9,13,15\). For the table pair \((a_0,b_0)\), the absolute product of the two entries of the represented Lehmer pair is \(|a_0-b_0|/4\). Interchanging them or multiplying both by any of the permitted \(\pm1,\pm i\) preserves that absolute product. Reading the four odd rows gives the absolute product sets
\[
       7:\{2,3,4,5,9\},\qquad
       9:\{2,3\},\qquad 13:\{2\},\qquad 15:\{2,3\}.
\]
None is a product of two relatively prime integers both greater than one (the only value at least six is \(9\)). Since \(B>1\) is odd, this leaves just \(3,5\).

For \(B=3\) each nontrivial root has \(\zeta+\zeta^{-1}=-1\), giving product \((A+\beta)^2\). For \(B=5\) the two distinct real values of \(\zeta+\zeta^{-1}\) solve \(T^2+T-1=0\) and each occurs twice, giving product \((A^2+A\beta-\beta^2)^2\). These evaluations give the displayed necessary equations in the original signed marking.