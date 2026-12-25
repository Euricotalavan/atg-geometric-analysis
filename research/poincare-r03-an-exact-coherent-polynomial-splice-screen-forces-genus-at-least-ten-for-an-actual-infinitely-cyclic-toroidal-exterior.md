# An exact coherent polynomial splice screen forces genus at least ten for an actual infinitely cyclic toroidal exterior

Supply a genuine positive-genus knot in an actual \(SU(2)\)-cyclic integral homology sphere, with irreducible actual exterior and infinitely many genuine \(SU(2)\)-cyclic slopes. If the actual exterior has an essential torus then
\[
                                 g\ge10.
\]
At equality, for **every supplied essential torus**, the genuine comparison invariants of the [actual marked splice](poincare-r03-every-essential-torus-of-an-actual-infinitely-cyclic-knot-has-winding-at-least-two.md) must be
\[
 |w|=2,\qquad g_P=6,\qquad g_X=2,\qquad |r|=120,
 \qquad D_P=\Phi_{10}\Phi_{24},\quad
 D_X=\Phi_{10},\quad
 D_E=\Phi_{10}\Phi_{20}\Phi_{24}.
\]
Here each \(D\) is the monic actual Alexander polynomial, not the normalized second derivative half. The equality row is only a necessary arithmetic screen; no manifold, knot, torus or cyclic progression realizing it is asserted. Thus for \(1\le g\le9\) the same true hyperbolic-or-known-torus-knot alternative follows as in the elementary splice result.

## 1. Exact overcount of the true comparison limits

The all-genus marked splice gives true positive comparison genera \(g_P,g_X\), with \(k=|w|\ge2\), actual monic polynomial identity \(D_E(t)=D_P(t)D_X(t^k)\), and actual signed limit identities \(r_P=r\), \(r_X=r/k^2\). Both comparison ambients are genuinely \(SU(2)\)-cyclic integral homology spheres and all three genuine knots have infinitely many cyclic slopes. Therefore the actual infinitude theorem and the coherent next-to-top calculation used in [the small-genus table, §1](poincare-r03-an-actual-positive-genus-at-most-three-knot-over-an-su2-cyclic-homology-sphere-has-only-integral-cyclic-accumulation-limits.md#1-exact-actual-alexander-support) constrain each actual polynomial: \(D(t)=t^g\Delta(t)\), with \(\Delta\) symmetric of augmentation one, whose nonzero coefficients alternate from leading \(+1\) and whose next coefficient is \(-1\). For \(g\ge2\), the positive support must contain \(g,g-1\), and every other positive support entry is among \(1,\ldots,g-2\). Each subset fixes every remaining coefficient by alternation, symmetry and augmentation one. For \(g=1\) the single row is \(t^2-t+1\). This enumerates an overcount of all true possibilities, not a list of actual realizations.

For a given such polynomial of genus \(g\), put \(B=\Delta''(1)/2\), the alternating sum of squared positive support exponents. The [actual infinitude mean formula](poincare-r03-infinitely-many-actual-su2-cyclic-fillings-over-an-su2-cyclic-homology-sphere-force-a-fibred-boundary-prime-and-a-cyclotomic-limit.md) expresses the absolute slope limit as
\[
   |r|=\frac{4B}{|\sum_j c_j(1-2j/m_j)|},\qquad
          |r|>\max(2,2g-1).
\]
The sum is over distinct upper cyclotomic roots \(e^{2\pi i j/m_j}\), \(0<2j<m_j\) and \((j,m_j)=1\); only genuine nonzero denominators are used. We do not require \(D\) to split completely into cyclotomic factors. At a root of multiplicity \(a\) in \(D\), its signed half jump \(c_j\) has absolute value at most \(a\) and parity \(a\bmod2\). Indeed the real-analytic Hermitian Seifert matrix has determinant vanishing to exactly order \(a\) there (the determinant differs from the actual Alexander determinant by a local nonzero factor, since the point is not \(1\)). The nullity is at most that order; hence at most \(a\) eigenvalues can cross and contribute. The parity of the number of sign changes equals parity of this determinant's vanishing order, and it also equals the parity of the signed half jump. This is the half-jump register proved in [the actual genus-29 arithmetic theorem](poincare-r03-an-exact-cyclotomic-signature-register-raises-the-actual-seifert-root-nonlocal-genus-bound-to-twenty-nine.md), without using that theorem's cabling topology or bound. Consequently taking each of the \(a\) copies of the weight with an independent sign includes **every** actual value of \(c_j(1-2j/m_j)\), even for repeated roots and possible cancellations. It may include extra values, which can only weaken this exclusion.

All possible cyclotomic orders are finite. For \(n=\prod p^a\) one has \(\phi(n)^2/n=\prod p^{a-2}(p-1)^2\ge1/2\) (only \(p=2,a=1\) can contribute less than one). Thus for degree at most 20 every order \(n\) of a cyclotomic factor satisfies \(n\le800\). The actual orthogonal two-splice equality needs no test for noncyclotomic roots. To obtain the numerator and sums exactly, use a common multiple \(L\) of the factor orders, use integer weights \(L-2jL/m_j\), and reduce each ratio \(4BL/|\sum \pm(L-2jL/m_j)|\) to lowest terms. Factors of orders one and two do not occur, because the polynomial has augmentation one and its value at \(-1\) is odd.

## 2. Exact exhaustion with no numerical roots

The [standalone literal replay](poincare-r03-actual-infinitely-cyclic-splice-genus-ten-replay.js) first sieves the bounded integer Euler totients up to 800, then constructs each relevant cyclotomic polynomial by exact monic division of \(t^n-1\) by earlier proper-divisor factors. It extracts exact repeated factors by division, and uses only arbitrary-precision integer coefficients, weights and slope cross-products. For each outer \(3\le g\le10\), it exhausts \(k\ge2\), \(g_X\ge1\), \(g_P=g-kg_X\ge1\), both exact positive comparison support registers, and every exact ratio in their respective overcounts. One entry is counted at the first gate for each fixed \((k,g_P,g_X,D_P,D_X,|r_P|)\) with \(|r_P|=k^2|r_X|\) in the exact comparison registers. It then requires the actual product \(D_P(t)D_X(t^k)\) itself to have the normalized coherent register, and finally requires its own exact slope overcount to contain \(|r_P|\).

Running the unchanged source with \(\texttt{const m=\{exports:\{\}\};Function("module",raw)(m);m.exports.run();}\) gives relevant maximum cyclotomic order \(66\), active comparison polynomial counts \(1,1,2,3,4,8,12,24\) for genera \(1,\ldots,8\), and
\[
\begin{array}{c|rrr}
g &\text{comparison ratios agree}&\text{coherent actual product}&\text{product limit agrees}\\\hline
3,4,5,6,7&0&0&0\\
8&3&0&0\\
9&3&0&0\\
10&4&1&1
\end{array}
\]
The last row returns \(k=2,g_P=6,g_X=2,|r_P|=120\); the three ordinary factor-order sets are respectively \((10,24),(10),(10,20,24)\), with positive supports \((6,5,4,3,1),(2,1),(10,9,5,4,2,1)\). The three support products are computed directly from the actual monodromy identity, not matched from roots numerically. All genuine possibilities must pass these necessary tests, proving the genus exclusion and the scoped equality register.
