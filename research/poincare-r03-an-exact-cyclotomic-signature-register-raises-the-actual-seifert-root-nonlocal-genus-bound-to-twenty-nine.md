# An exact cyclotomic signature register raises the actual Seifert-root nonlocal genus bound to twenty-nine

Let \(K\) be an actual positive-genus knot in a genuine oriented SU(2)-cyclic integral homology sphere, with its true preferred marking and a supplied actual Seifert boundary root in the canonical torus decomposition of its boundary-prime exterior. If \(K\) has infinitely many genuine cyclic slopes, then either it is an actual ball-local torus knot or
\[
                                      g(K)\ge29.
\]
At equality the actual geometric cable supplied by the router has a genuine genus-five companion \(J\), with
\[
 t^5\Delta_J(t)=\Phi_6(t)\Phi_{20}(t),\qquad
 |r_J|=39/2,\qquad
 (|p|,w)=(39,2),\qquad |\sigma_J(-1)|=10 .
\]
These are necessary; the arithmetic equality candidate is not asserted to occur, and there is no ambient or knot recognition.

## 1. Exact finite arithmetic reduces the genuine cable possibilities

The [actual Seifert boundary-root router](poincare-r03-an-actual-seifert-boundary-root-of-an-infinitely-cyclic-exterior-is-a-single-marked-cable-or-the-local-torus-case.md) supplies, in the nonlocal case, a genuine \(C_{p,w}(J)\) of an actual positive-genus infinitely cyclic companion, with \(w\ge2\) and unique true \(r_J=p/w\) reduced. Use the exact true cover computation in [the elementary actual cable genus bound](poincare-r03-a-genuine-nonlocal-torus-infinitely-cyclic-knot-with-a-seifert-boundary-root-has-genus-at-least-fifteen.md). The verified consequences are
\[
  \begin{gathered}
   g=g(J)\ge4,\qquad |p|>w(2g-1),\\
   g(K)=wg+\frac{(w-1)(|p|-1)}2
        \ \ge\ \frac{w^2(2g-1)+w}{2}\ \ge\ 4g-1 .
  \end{gathered}
\]
Thus \(g\ge8\) already gives \(g(K)\ge31\). It remains exactly \(4\le g\le7\).

The actual companion coherent chain has alternating integral unit Alexander coefficients, with degree \(g\), leading sign \(+1\), and all nonzero graded groups of dimension one. The top and next-to-top terms are \(t^g-t^{g-1}\) by the actual fibre and [Baldwin–Sivek, Theorem 1.7](https://arxiv.org/pdf/1801.07634#page=3), exactly as in [the actual genus-at-most-three limit screen, §1](poincare-r03-an-actual-positive-genus-at-most-three-knot-over-an-su2-cyclic-homology-sphere-has-only-integral-cyclic-accumulation-limits.md#1-exact-actual-alexander-support). The remaining supported positive exponents are an arbitrary subset of \(1,\ldots,g-2\). Once chosen, symmetry determines their opposite terms and the center is the sign making \(\Delta(1)=1\). This gives \(4,8,16,32\) candidates for \(g=4,5,6,7\), respectively; no other allowed support is removed.

For each candidate factor \(t^g\Delta_J(t)\) by extracting every cyclotomic divisor with multiplicity. This is finite: the elementary bound \(\varphi(n)^2/n\ge1/2\) follows on multiplying the prime-power factors \(\ell^{a-2}(\ell-1)^2\) for \(\ell^a\parallel n\); each is at least one except possibly \(\ell=2,a=1\), which gives \(1/2\). Thus an order appearing in degree at most \(2g\) has \(n\le2(2g)^2\le392\). The noncyclotomic factors need not be identified: the [actual cyclotomic signature limit theorem](poincare-r03-the-actual-cyclotomic-signature-jumps-alone-determine-the-limit-of-a-su2-cyclic-rational-progression.md), applied as in the actual infinitude theorem to the true odd regular subsequence, discards their aggregate contribution to the **limit**, independently of which individual roots of those factors lie on the unit circle.

## 2. Exact sign possibilities even at a repeated root

For a distinct upper root \(z=e^{2\pi i u}\) of multiplicity \(m\), let \(c\) be the true signed half-jump of the Levine–Tristram signature across \(u\). Locally the true Hermitian Seifert matrix is real-analytic in the angle, and its determinant is the actual Alexander determinant times a nonvanishing factor for a root off \(1\), so the determinant has zero order exactly \(m\). At the root, choose a constant unitary basis separating an invertible block from the null space of dimension \(k\). In an interval the invertible block keeps constant inertia. The complementary real-analytic Hermitian Schur complement has size \(k\) and vanishes as a matrix at the root, so its determinant vanishes to order at least \(k\), proving \(k\le m\). The jump \(c\) is the change in positive eigenvalue count of that size-\(k\) block across the root. In particular \(|c|\le k\). The signs of the full real Hermitian determinants on the two sides differ by \((-1)^m\), and their sign ratio is also \((-1)^c\). Hence \(c\equiv m\bmod2\). This proves that every actual half-jump is among the sums of \(m\) independent signs. Treating repeated weights as \(m\) independent copies is an upper enumeration of actual possibilities, not a realizability premise.

Let \(L\) be the least common multiple of the extracted cyclotomic orders. For every primitive root of order \(n\) with \(u=j/n\in(0,1/2)\), the exact integer weight is \(L-2(L/n)j\), with one copy for each multiplicity. With the sign choices above use \(S>0\) for the absolute signed sum of these integer weights and \(D=\Delta_J''(1)/2\). The true mean limit has nonzero denominator, so the actual absolute limit is \(4DL/S\). Reducing this fraction gives the exact candidate \((|p|,w)\). Discard \(w=1\) and every \(|p|\le w(2g-1)\); insert each other pair in the actual cable genus formula. This is a finite exhaustive necessary calculation.

## 3. Untouched exact replay and output

The companion raw source [actual Seifert-root cable genus replay](poincare-r03-actual-seifert-root-cable-genus-twenty-nine-replay.js) uses only exact monic integral polynomial division and integer operations on these support and signed-weight lists. It computes the monic \(\Phi_n\) successively by dividing \(x^n-1\) by the earlier \(\Phi_d\) for proper divisors \(d\mid n\); exact division is checked. To avoid an orientation assumption it uses the absolute value of every signed sum. Run the unchanged source with:
```js
const m={exports:{}};
Function('module', raw)(m);
m.exports.run();
```

The exhaustive output is as follows. The final column is the unique minimizing arithmetic numerator/denominator for the indicated genus, not a genuine cyclicity claim.
\[
\begin{array}{c|c|c|c|c}
g &\text{supports}&\text{supports with a cyclotomic root}
 &\min\text{ possible outer genus}&\text{minimizing }|p|/w\\\hline
4&4&3&30&45/2\\
5&8&4&29&39/2\\
6&16&8&44&65/2\\
7&32&12&39&51/2
\end{array}
\]
The sole minimum \(29\) has positive support \(5,4,2\), factors \(\Phi_6\Phi_{20}\), \(D=13\), \(L=60\), and integer weights \(40,54,42,18,6\). Here \(S=160\), their full sum, so all the true five simple upper-root jumps have identical sign; the signature at \(-1\) has absolute value \(2\cdot5=10\) since it starts at zero near \(1\) and \(-1\) is not a root. Higher companion genus gives at least \(31\) by §1. These are rigorous restrictions on any actual case supplying the marks, not an existence result for the phase data.
