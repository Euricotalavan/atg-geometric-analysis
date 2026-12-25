# An actual rational accumulation of SU(2)-cyclic surgeries forces a root-of-unity signature phase

Let \(K\) be an actual knot in an oriented integral homology sphere \(Y\) with ordinary Casson invariant zero. Use the true preferred slope coordinates. List the distinct zeros of its normalized Alexander polynomial \(\Delta\) in the open upper unit semicircle as \(z_i=\exp(2\pi i u_i)\), \(0<u_i<1/2\). Let \(c_i\) be half the signed jump of the actual Levine--Tristram signature as the angle increases through \(u_i\), and put
\[
        C=\sum_i c_i,\qquad U=\sum_i c_i u_i,\qquad
        D=\Delta''(1)/2,\qquad Z=\prod_i z_i^{\,c_i}.
\]
Supply pairwise distinct genuine \(SU(2)\)-cyclic filling slopes \(n_j/q_j\) tending to a finite rational limit \(r=p/s>1\) in lowest terms. Suppose each actual \(\Delta\) has no zero at any root of unity of order dividing \(N_j=n_j/\gcd(n_j,2)\); discarding finitely many terms is harmless. Then
\[
                |C-2U|=4|D|/r,\qquad
                Z^p=(-1)^{pC}.
\]
Thus the genuine signed signature phase \(Z\) must be a root of unity of order dividing \(2p\). A limit less than \(-1\) is handled by reflecting the actual oriented pair, so the same \(2|p|\) order obstruction holds. No rational accumulation theorem for arbitrary homology-sphere knots is asserted.

The exclusion is effective without computing angles in this important case. If the centered polynomial of a genuine nontrivial knot in the known sphere is, up to sign, one irreducible reciprocal noncyclotomic factor with exactly one off-circle reciprocal pair and at least one upper-unit root, times any cyclotomic factors, then that knot has **only finitely many genuine \(SU(2)\)-cyclic slopes**, with no root-regularity hypothesis on the entire set. This known-sphere consequence is already contained in [Sivek--Zentner, Proposition 6.6, physical p. 29](https://arxiv.org/pdf/1710.01957#page=29); the argument here gives a separate exact phase obstruction for an actual sequence with absolute limit greater than one over an arbitrary Casson-zero source. No knot realization or recognition is inferred.

## 1. Exact normalized signature limit for a genuine sequence

For each sufficiently late term \(n=n_j>0\), \(q=q_j>0\), set \(b=\gcd(n,2)\), \(N=n/b\). Use the odd and even actual cyclically finite Casson count summarized in [the actual angular bracket criterion, §1](poincare-r03-an-exact-angular-bracket-certificate-screens-actual-casson-zero-knot-fillings-from-twelve-to-thirteen.md#1-a-general-certifiable-angular-envelope-test). The identity used there before its angular estimates does not require a degree, coefficient or slope-window bound: for the actual Casson-zero source with a root-regular slope \(0<q<n\), as is true sufficiently late here, absence of irreducibles gives
\[
       q |D|=\frac b8\left|\sum_{z^N=1}\sigma_K(z)\right|.
\]
In particular \(D\) may be zero. This is the genuine ordinary odd count or the direct even SU(2) zero test, not a parity extrapolation.

Normalize the signature to be zero near angle zero, and use its symmetry under conjugation. Both facts follow directly from the Hermitian Seifert matrix: near zero the nondegenerate leading skew part has balanced eigenvalues, and conjugation preserves signature. There is no zero at \(-1\), since \(\Delta(-1)\equiv\Delta(1)=1\bmod2\), nor at \(1\). Between successive actual unit zeros the signature is constant. By root regularity none of the sampled points is a jump. Accounting for both halves of the circle, and counting an even-sample midpoint once, the jump \(2c_i\) appears at exactly
\[
                        N-1-2\lfloor Nu_i\rfloor
\]
sampled points. Hence the exact equation is
\[
             4q|D|
                 =\left|\sum_i c_i b\left(N-1-2\lfloor Nu_i\rfloor\right)\right|.
\]
Here the \(c_i\) are signed integers, not absolute jump bounds. The expression inside the absolute value differs from \(n(C-2U)\) by a term of absolute value at most \(2\sum_i |c_i|\), because the error for each individual weight is \(b(2\{Nu_i\}-1)\). Pairwise distinct slopes converging to a finite nonzero value necessarily have denominators tending to infinity: there are only finitely many reduced fractions of bounded denominator in a compact interval. Divide by \(q\) and take the actual limit to obtain \(4|D|=r|C-2U|\).

Since \(2U=C\pm4|D|s/p\), exponentiation gives
\[
        \exp(2\pi i pU)=(-1)^{pC}\exp(\pm 4\pi i |D|s)=(-1)^{pC}.
\]
The middle exponential is one because \(D\in\mathbb Z\), directly from the normalized integral symmetric coefficients. Mirroring changes the sign of each signature jump and reverses slopes, without changing \(\Delta\); in particular it preserves the order of \(Z\). At an actual simple upper root the determinant of the Hermitian matrix has a simple zero, so precisely one eigenvalue changes sign; its half-jump is \(+1\) or \(-1\).

## 2. Remove the root-regularity issue for a known-sphere SU(2)-averse knot

Assume a genuine nontrivial \(K\subset S^3\) has infinitely many genuine \(SU(2)\)-cyclic slopes. [Sivek--Zentner, Theorems 1.1 and 1.4, physical pp. 1--2](https://arxiv.org/pdf/1710.01957#page=1) give its nonzero rational limit \(r\) and an integer \(A>0\) such that \(r+1/(kA)\) is \(SU(2)\)-cyclic for all but finitely many nonzero integers \(k\). Mirror if needed so \(r=p/s>0\). Let \(L\) be an even common multiple of the orders of every cyclotomic root of \(\Delta\), including \(2\) if there are no such roots. Take \(k=s^2 Lm\). The exact reduced preferred slopes are
\[
           \frac ps+\frac1{s^2 LAm}
                   =\frac{psLAm+1}{s^2LAm}\qquad(m>0),
\]
because the numerator is \(1\) modulo \(s\) and modulo \(LAm\). It is odd and \(1\) modulo \(L\). The sampled roots therefore miss all cyclotomic zeros and automatically miss the other zeros. The supplied known-sphere progression contains this genuine root-regular subsequence and §1 applies.

Now suppose the polynomial has the claimed irreducible reciprocal factor \(P\). Its two off-circle zeros are reciprocals, and every other root of \(P\) has modulus one. Only one of each unit conjugate-inverse pair is in the chosen upper semicircle. Each upper root of \(P\) is simple: the factor is separable in characteristic zero and noncyclotomic, so it does not meet the other factors. Choose one such upper root \(\alpha=z_i\), whose \(c_i\) is nonzero. In a common splitting field choose a Galois automorphism carrying \(\alpha\) to the off-circle root of modulus greater than one; this is possible by irreducibility. The reciprocal of that target has unique preimage \(\alpha^{-1}\), not another root in the selected upper semicircle. Hence each other selected \(P\)-root maps to a unit-modulus root; the cyclotomic roots also retain unit modulus. It follows that the image of \(Z\) under this automorphism has modulus \(|\tau(\alpha)|^{c_i}\ne1\). This contradicts the root-of-unity conclusion and precludes an infinite family of actual \(SU(2)\)-cyclic slopes.

For an exact polynomial test example, \(t^3+t^{-3}-t-t^{-1}+1\) has the stated noncyclotomic factor property. Writing \(x=t+t^{-1}\) gives \(x^3-4x+1\), irreducible by the integer-root test, with three real roots in \((-3,-2),(0,1),(1,2)\). The quadratic \(t^2-xt+1\) over the totally real cubic field is irreducible since \(x^2-4\) is negative at one real embedding. This gives the irreducible reciprocal degree-six factor, exactly one reciprocal pair off the circle, and two upper-unit roots. No actual realization of this illustrative polynomial is claimed.
