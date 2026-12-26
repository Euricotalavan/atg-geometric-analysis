# The actual free-cyclic Alexander norm gives prime-power valuation restrictions, leading-coefficient divisibility and finite noncyclotomic order bounds

**R596 — exact polynomial controls for actual finite free knot symmetries, with a sharp cyclotomic comparison.** Use the actual free cyclic exterior symmetry and genuine integral Laurent norm identity of [the Alexander-norm theorem](poincare-r03-the-actual-alexander-norm-of-a-free-cyclic-knot-symmetry-excludes-even-orders-for-nonsquare-determinant-and-odd-primes-with-insufficient-determinant-valuation.md). Write \(n\) for the actual free cyclic order and \(\Delta(t)\) for the true normalized reciprocal Alexander polynomial of the knot in its actual integral homology sphere. Put \(D=|\Delta(-1)|\), its positive odd determinant. Then:

* If an odd prime \(p\) divides both \(D\) and \(n\), then
\[
                           v_p(D)\ \ge\ 2v_p(n)+1 .                 \tag{1}
\]
Together with the even-order square condition this sharpens the fixed-determinant obstruction.
* Let \(h\ge0\) be the maximum exponent of \(\Delta\) and \(A\) the absolute value of its nonzero coefficient at \(t^h\). If \(A>1\), then \(n\) divides \(\gcd_{\ell\mid A}v_\ell(A)\), where \(\ell\) runs over prime divisors. In particular if \(A\) is not a proper integer power, no nontrivial such free cyclic knot symmetry is possible.
* If \(A=1\) and the monic ordinary polynomial \(t^h\Delta(t)\), made monic by its overall sign, is not a product of cyclotomic polynomials, then the given actual polynomial bounds \(n\) by the explicit finite algebraic radius test below. This is a finite effective bound for that fixed polynomial, without a geometric classification of its knot exterior.

Applied to any actual non-disk-bounding knot of this polynomial type in a hypothetical nonstandard simply connected irreducible source, the genuine finite-positive-exterior symmetry theorem makes every supplied faithful finite positive group cyclic and free, so these are bounds and restrictions on all such supplied groups. They are not a bound on arbitrary infinite mapping class groups. In contrast a fixed actual monic cyclotomic polynomial does not alone give a finite bound even in the known sphere: the genuine torus knots below realize arbitrarily large free cyclic orders while their Alexander polynomials stay fixed.

## 1. Actual odd prime-power determinant factors

Suppose \(p^a\) divides \(n\), \(p\) odd, \(a\ge1\). Restrict the actual free positive action to its real subgroup of order \(p^a\), still preserving the actual oriented knot. The [free quotient-surgery register](poincare-r03-an-actual-free-cyclic-exterior-symmetry-of-a-simply-connected-source-has-two-primitive-boundary-translations-and-an-exact-quotient-surgery-register.md) again supplies its genuine quotient exterior as an actual knot exterior of an integral homology-sphere cap. Write its normalized reciprocal polynomial as \(B(u)=P(u+u^{-1})\), with \(P\in\mathbb Z[s]\); this is the actual polynomial for this subgroup, not assumed equal to the full group quotient polynomial.

Use the integral Laurent norm identity for this actual order \(p^a\). The roots of \(u^{p^a}=-1\) are the negatives of the \(p^a\)-th roots of unity. Besides \(-1\), group them by the actual primitive order \(p^j\) of the positive root \(-u\), \(1\le j\le a\), and then pair by inversion. Choose a primitive root \(\zeta_j\) of order \(p^j\) and put
\[
 A_j=\prod_{\,k\in(\mathbb Z/p^j)^\times/\{\pm1\}}
                       P(-\zeta_j^k-\zeta_j^{-k}).
\]
Each \(A_j\) is an integer: it is a Galois-invariant algebraic integer because its entire unordered reciprocal-pair family is permuted by the cyclotomic Galois group. The genuine determinant evaluation gives
\[
                              D=|P(-2)|\prod_{j=1}^a A_j^2 .
\]
All factors are nonzero since \(D\) is odd. For each \(j\), \(\mathbb Z[\zeta_j]\to\mathbb F_p\) sending \(\zeta_j\mapsto1\) is well-defined, because the defining \(p^j\)-th cyclotomic polynomial is \((x^{p^j}-1)/(x^{p^{j-1}}-1)\) and has value \(p\) at \(1\). Its restriction to the integer \(A_j\) is actual reduction modulo \(p\). It follows that
\[
                 A_j\equiv P(-2)^{\varphi(p^j)/2}\pmod p.
\]
Since each exponent is positive, every \(A_j\) is divisible by \(p\) exactly when \(P(-2)\) is. If \(p\mid D\), at least one of these factors is divisible by \(p\), hence they all are. The displayed norm product yields \(v_p(D)\ge1+2a\). Taking \(a=v_p(n)\) gives (1). This is only a necessary lower valuation, not an equality for each actual action.

## 2. Leading coefficient and a finite explicit monic root-radius test

Use the true quotient polynomial \(B\) for the entire actual cyclic group of order \(n\). Write \(B(u)=\sum_{j=-k}^k b_j u^j\), \(b_k=b_{-k}\ne0\). In the exact Laurent norm \(\prod_{\zeta^n=1}B(\zeta v)\), \(v^n=t\), the unique highest possible \(v\)-exponent is \(nk\), obtained by choosing the top exponent from every factor. Its coefficient is \(\pm b_k^n\) and is nonzero; the same argument applies to the lowest exponent. The genuine integral Laurent normalization comparison with the upstairs reciprocal polynomial has no monomial shift (both are reciprocal), and its overall sign does not affect the extreme absolute value. Thus \(h=k\) and
\[
                                 A=|b_k|^n .                       \tag{2}
\]
If \(A>1\), taking prime valuations of this exact integer equality gives the claimed divisibility.

Now take \(A=1\) and denote by \(F(t)\) the monic polynomial obtained from \(t^h\Delta(t)\) by its overall sign. Its degree \(d=2h\); in the noncyclotomic case \(d>0\). It has constant coefficient \(1\) by reciprocal symmetry and no zero roots. Likewise the monic \(G(u)=\pm u^h B(u)\) has the same degree \(d\) and constant coefficient \(1\), by (2) and symmetry. Factoring the exact norm shows that the roots \(\lambda_1,\ldots,\lambda_d\) of \(F\), counted with multiplicities, are precisely the \(n\)-th powers of the roots \(\alpha_1,\ldots,\alpha_d\) of \(G\) as a multiset: for any nonzero root \(\alpha\), the product of \(u-\alpha\) over \(u^n=t\) is \((-1)^{n+1}(t-\alpha^n)\). Applied to all factors and the genuine normalizing monomials, this gives the exact root correspondence.

Put \(R=\max|\lambda_i|\). We have \(R>1\): a monic integral polynomial with nonzero constant coefficient and all roots of absolute value at most one has only roots of unity. One elementary proof is that for every positive integer \(r\), the monic polynomial on its roots' \(r\)-th powers has integral coefficients (they are Galois-invariant algebraic integers) bounded in absolute value by the degree binomial coefficients. Only finitely many such polynomials can occur. Thus for each nonzero root its infinitely many powers lie in the finite union of their root sets, so two powers repeat and the root is a root of unity. A monic integral polynomial all of whose roots are roots of unity is a product of their cyclotomic minimal polynomials, contradicting the noncyclotomic guard. It follows in the current situation that the actual downstairs root radius is exactly \(R^{1/n}>1\).

Here is the promised explicit finite set depending on the actual \(F\). Form all integer monic ordinary polynomials
\[
         G_0(u)=u^d+c_1u^{d-1}+\cdots+c_d,\qquad
         c_d=1,\qquad |c_j|\le\left\lfloor {d\choose j}R^j\right\rfloor .
\]
For each, compute the maximum modulus \(R(G_0)\) of its complex roots and retain those satisfying \(1<R(G_0)\le R\). This is a finite, nonempty set (the supplied noncyclotomic \(F\) itself occurs) and its minimum radius \(\rho>1\) is well-defined. All coefficient bounds and root modulus comparisons are effective algebraic comparisons, since the roots and their absolute values are algebraic numbers. By Vieta's formula the actual monic downstairs \(G\) belongs to this retained finite set: its root radius \(R^{1/n}\le R\) gives exactly the indicated coefficient bounds, and its constant is \(1\). Therefore
\[
                                      \rho^n\le R .
\]
In particular choose the least positive integer \(N\) for which \(\rho^N>R\) (exists since \(\rho>1\)); the genuine order satisfies \(n<N\). This is an explicit finite algebraic algorithm for a bound, with no numerical transcendental rounding required: successive comparisons of positive algebraic powers terminate. It is deliberately an upper bound, not an assertion that each enumerated polynomial or order is realized by an actual quotient knot.

## 3. Actual cyclotomic comparison in the independently known sphere

For a true torus knot \(T(r,s)\) with coprime integers \(r,s>1\) in the independently known
\[
                  S^3=\{(z,w)\in\mathbb C^2: |z|^2+|w|^2=1\},
\]
choose its actual standard embedding as the orbit \(z=z_0 e^{ir\theta},\ w=w_0 e^{is\theta}\) with both initial coordinates nonzero. The actual positive circle action rotating the two coordinates with weights \(r,s\) preserves this actual knot. For any \(n\) coprime to \(rs\), its order-\(n\) subgroup is a genuine free action on the whole known sphere: each nonidentity element rotates **each** coordinate by a nontrivial \(n\)-th root, and at least one coordinate of every point is nonzero. It acts on the actual oriented orbit by a genuine circle translation and restricts to a finite free symmetry on a real invariant knot exterior (take a small invariant tube). The genuine torus-knot Alexander polynomial is the fixed monic reciprocal normalization of
\[
                    \frac{(t^{rs}-1)(t-1)}{(t^r-1)(t^s-1)} .
\]
This follows from its real two-solid-torus annular group presentation and the usual primitive Fox calculation, and has only cyclotomic factors. These actual local rotations give unbounded orders \(n\) for that very same known knot and fixed polynomial, so the noncyclotomic guard in §2 cannot be dropped for a polynomial-only universal bound. In particular the actual trefoil, of determinant three, realizes such free positive symmetries for every \(n\) coprime to six, showing that the previous determinant-three order restriction cannot itself exclude these remaining orders. This comparison invokes no nonstandard source and makes no occurrence assertion for one. \(\square\)
