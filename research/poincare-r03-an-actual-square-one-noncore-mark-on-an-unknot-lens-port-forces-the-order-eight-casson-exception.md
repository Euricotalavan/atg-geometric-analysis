# An actual square-one noncore mark on an unknot lens port forces the order-eight Casson exception

Supply an actual knot in an oriented integral homology sphere \(Y\) with a genuine preferred integer filling \(Y_{\epsilon pQ}(K)=L\#N\), \(\epsilon=\pm1,\ p\ge2,\ Q\ge1,\ (p,Q)=1\). Supply the actual \(L\) as a genuine \(p/r\) unknot lens marking with \(r\equiv\pm1\bmod p\), and the actual surgery-dual projection as \(\pm k\) times its named meridian, where \(k^2=1\bmod p\) but \(k\not\equiv\pm1\bmod p\). The actual rational homology sphere \(N\) has homology order \(Q\) and **supplied** framed instanton rank \(Q\).

Then \(Y\) cannot have framed rank one unless \(p=8,Q=1\). In that exceptional case framed rank one forces the exact signed Casson relation \(\lambda(Y)=\lambda(N)-\epsilon\). In particular a genuine known \(S^3\) summand at \(Q=1\) gives a nontrivial \(SU(2)\) image of the original also in the exceptional branch. This is a supplied actual involutory mark test, with no claim for other projected core classes or an arbitrary topology that has not been marked.

## 1. A genuine unit phase with one large coefficient

Assume framed rank one. The actual marked linking congruence \(Qk^2r=\epsilon\bmod p\) gives \(Q\equiv\pm1\bmod p\). Let \(\ell\) be the positive shorter representative of \(k\) up to sign, so \(1<\ell<p/2,\ \ell^2\equiv1\bmod p\). The [actual rank-minimal complementary summand theorem](poincare-r03-the-actual-marked-lens-sum-torsion-bound-only-needs-a-rank-minimal-rational-homology-sphere-on-the-other-side.md) applies to \(N\) even at \(Q=1\). In the true character of the old meridian at each nontrivial \(p\)-th root, the centered Alexander quotient \(B\) satisfies
\[
                      |B(\zeta)|=\frac{|1-\zeta|^2}{|1-\zeta^\ell|^2}.
\]
Indeed the two numerator exponents are \(1,Q\) and the two actual denominator exponents are \(k^{-1},(kr)^{-1}\), with the indicated signs.

In the integral cyclic group ring \(\mathbb Z[t]/(t^p-1)\), set \(G_\ell(x)=1+x+\cdots+x^{\ell-1}\) and use the explicit real self-reciprocal element
\[
 P(t)=G_\ell(t^\ell)G_\ell(t^{-\ell})
                   -\frac{\ell^2-1}{p}\sum_{i=0}^{p-1}t^i .
\]
Its augmentation is one. At every nontrivial root \(\zeta\), it equals \(|B(\zeta)|\) as a strictly positive real number, since \(\ell^2\equiv1\bmod p\). Multiplication by \(P\) has integral determinant \(1\): its eigenvalues on the finite Fourier basis are these real positive ratios and the augmentation, and the product is one because the unit \(\ell\) permutes the nontrivial roots. Thus \(P\) has an integral inverse. The real cyclic residue of \(B P^{-1}\) has absolute value one at **all** roots including \(1\). Parseval makes the sum of squares of its integer coefficients one, and augmentation selects a positive monomial. This is the [integral cyclic phase argument](poincare-r03-an-exact-cyclic-group-ring-unit-makes-marked-torsion-magnitudes-rigid-up-to-rotation.md) with this explicit absolute reference. So the genuine cyclic coefficients of \(B\) are a rotation of those of \(P\).

Before the all-ones subtraction the constant cyclic coefficient in \(P\) is exactly \(\ell\): \(\ell(i-j)=0\bmod p\) for \(0\le i,j<\ell\) forces \(i=j\). After the subtraction it is
\[
                P_0=\ell-(\ell^2-1)/p>\ell/2.
\]
The case \(\ell=2\) would force \(p\mid3\), impossible with \(2<p/2\). The case \(\ell=3\) forces \(p\mid8\) with \(p>6\), hence \(p=8\). If \(\ell\ge4\), the integer \(P_0\) is at least three. For \(Q>1\), the actual alternating coefficient telescope bounds every cyclic coefficient of \(B\) by one in magnitude, so even \(\ell=3\) contradicts it. For \(Q=1\), \(B=D\) is the actual symmetric Alexander polynomial, with coefficients bounded by one and exponent span at most \(p+1<2p\) by the actual integral coherent-chain degree theorem. Thus no residue can have more than two terms, and every magnitude is at most two. This excludes every \(\ell\ge4\), leaving only \(p=8,Q=1\).

## 2. Exact exceptional sign, without recognizing the complementary sphere

At \(p=8,Q=1,\ell=3\), the coefficient vector of \(P\) is \((2,-1,0,1,-1,1,0,-1)\). The actual \(D\) is symmetric, so an allowed shift \(t^aP\) has \(2a=0\bmod8\), since \(P=P(t^{-1})\) is a unit. The actual degree is at most four. Its coefficient in residue four must therefore be even: either the paired coefficients at \(4,-4\) sum, or the residue is zero from both missing positions. The unshifted coefficient is \(-1\), so the actual shift is four. The resulting normalized Laurent polynomial is exactly
\[
       D=-1+(t+t^{-1})-(t^3+t^{-3})+(t^4+t^{-4}),
                              \qquad D''(1)/2=8 .
\]
The same exact computation and primary surgery formula are in the [true marked three-track screen, §2](poincare-r03-the-actual-three-track-far-lens-marks-alone-give-a-complete-rank-one-and-casson-screen.md#2-the-exact-q1-casson-correction). The actual signed linking congruence now reads \(r=\epsilon\bmod8\). Thus the genuine oriented Far unknot lens term is exactly the one for coefficient \(\epsilon8\), and ordinary Casson additivity on the complementary integral homology sphere gives
\[
                 \lambda(Y)=\lambda(N)-\frac{8}{\epsilon8}
                             =\lambda(N)-\epsilon .
\]
This does not set \(\lambda(N)=0\) unless separately known. When \(N\) is the known sphere, the actual nonzero Casson invariant excludes \(SU(2)\)-cyclicity. The earlier rank obstruction gives the usual nontrivial \(SU(2)\) conclusion separately in all nonexceptional cases.
