# Actual odd prime-power sphere surgeries from five to nine are SU(2)-abelian only at trefoil lens slopes

Let \(K\) be an actual nontrivial knot in the known oriented \(S^3\), and let \(n,q\) be positive coprime integers with \(n\) an odd prime power and \(5\le n/q<9\). The actual \(n/q\) surgery is \(SU(2)\)-abelian if and only if \(K\) is the right-handed trefoil and the actual fibre distance \(|n-6q|\) is one. The exceptions are genuine lens spaces. The implication also holds for any reduced odd numerator in this range **if** the actual knot Alexander polynomial is nonzero on all \(n\)th roots. Reflection gives the negative-slope statement with the mirror knot. No claim for even numerators, or in the presence of Alexander roots at the sampled parameters, is made here.

## 1. Force the real genus and retain the true surgery marks

For odd prime powers, \(\Delta(1)=1\) and integral cyclotomic division exclude all \(n\)th roots as in the [direct odd count](poincare-r03-an-actual-odd-cyclically-finite-knot-filling-has-a-direct-casson-representation-obstruction-without-an-integral-cover.md). Assume there is no actual irreducible \(SU(2)\) representation. [Baldwin--Sivek, Theorems 1.5 and 1.15 and the proof of 1.5](https://arxiv.org/pdf/1910.13374#page=4) give the instanton \(L\)-space condition, the actual fibre, and \(2g(K)-1\le n/q<9\). Theorem 1.5 applies because \(\Delta(\zeta^2)\ne0\) for every \(n\)th root \(\zeta\). Thus \(1\le g(K)\le4\). The genuine genus-one and genus-two knots here are the right-handed trefoil and the cinquefoil by [Baldwin--Sivek, Corollary 7.13](https://arxiv.org/pdf/1910.13374#page=55) and [Farber--Reinoso--Wang, Corollary 1.4](https://arxiv.org/pdf/2203.01402#page=3). Their actual fibre distances are \(|n-6q|\) and \(|n-10q|\). Distance zero is impossible in each case, since \(n\) is odd. In the cinquefoil's case \(n<9q\) gives distance at least \(q+1\), hence at least two. At distance at least two either marked filling is an actual three-cone Seifert cap of odd cyclic homology order, so [Sivek--Zentner, Theorem 1.2 and Remark 1.3](https://arxiv.org/pdf/1910.13270#page=2) rule out \(SU(2)\)-abelianness. The trefoil's distance-one filling actually is the union of two solid tori, hence is a lens space; its cyclic group supplies the converse.

For genus three and four, [Li--Ye Theorem 1.9, physical p. 4](https://arxiv.org/pdf/2107.11005#page=4), the graded Alexander Euler characteristic and the top-two-grade constraint for the genuine fibred knot give symmetric alternating nonzero coefficients, with \(t^g-t^{g-1}\) as top two terms and \(t^0\) present. See also [Baldwin--Sivek Corollary 2.3, physical p. 5](https://arxiv.org/pdf/2405.19197#page=5) for the leading terms; \(\Delta(1)=1\) fixes the leading coefficient \(+1\). For genus three these are exactly the two polynomials in [Baldwin--Li--Sivek--Ye, proof of Theorem 6.2](https://arxiv.org/pdf/2110.02874#page=21). For genus four the only optional positive exponents are \(2,1\). Writing \(D=\Delta''(1)/2\), the exact possibilities needed here are
\[
\begin{array}{c|c|c}
g & \text{support or polynomial} & D\\\hline
3 & t^3\Delta=\Phi_{14} & 6\\
3 & t^3\Delta=\Phi_6\Phi_{12} & 5\\
4 & \text{both optional } 2,1 & 10\\
4 & \text{only optional } 2 & 11\\
4 & \text{only optional }1:\quad t^4\Delta=\Phi_{15}&8\\
4 & \text{neither optional}:\quad t^4\Delta=\Phi_{10}\Phi_{12}&7 .
\end{array}
\]
Indeed \(D\) is the alternating sum of the squares of the nonzero positive degrees. The last two factorizations are the expansions of \(t^4(t^4+t^{-4}-t^3-t^{-3}+t+t^{-1}-1)\) and \(t^4(t^4+t^{-4}-t^3-t^{-3}+1)\), respectively. No realization claim for all four genus-four polynomials is required.

## 2. Bound the actual signature sample, not a surrogate from a different cap

The downstairs count must be zero by the hypothesis of no irreducible \(SU(2)\) representations. As the base is the known \(S^3\), the [direct odd count](poincare-r03-an-actual-odd-cyclically-finite-knot-filling-has-a-direct-casson-representation-obstruction-without-an-integral-cover.md) gives
\[
          0=\frac18\sum_{m=0}^{n-1}\sigma_K(e^{2\pi i m/n})+qD .
\]
In particular \(qD>nD/9\). The coarse signature bound, valid in genus \(g\) from the actual Seifert matrix of size \(2g\), gives absolute signature term at most \(g(n-1)/4\), using \(\sigma_K(1)=0\). This is strictly less than \(qD\) for the genus-four rows with \(D=10,11\).

For the other four rows use the genuine Hermitian signature along the upper half of the unit circle. Its signature starts at zero near \(1\) because its first nonzero linear term there is \(i\) times the nondegenerate skew intersection pairing. A simple root of \(\Delta\) on this half circle contributes at most a two-unit signature jump: the factor relating the Hermitian determinant to the Alexander determinant is locally nonzero, a simple determinant zero has matrix nullity one, and all remaining eigenvalues retain their signs locally. Non-root points contribute no jumps. All samples avoid the roots. Let \(u_i\in(0,1/2)\) be the fractional full-circle angles of the simple roots in that half. Conjugate angles give equal signatures, so
\[
 \frac18\left|\sum_{m=0}^{n-1}\sigma_K(e^{2\pi i m/n})\right|
   \le\frac12\sum_i\left(\frac{n-1}{2}-\lfloor n u_i\rfloor\right)
   \le\frac n4\sum_i(1-2u_i)+\frac{\#\{i\}}4.
\]
For genus three the angles are \((1,3,5)/14\) or \(1/12,1/6,5/12\), giving bounds \(3n/7+3/4\) and \(5n/12+3/4\). For \(n\ge7\) each is strictly less than \(5n/9\le nD/9\) (for example \(3/7+3/28=15/28<5/9\)). For the only smaller possible odd numerator, \(n=5\), one has \(q=1\), and the coarse genus-three bound is \(3<5\le qD\).

For the \(\Phi_{15}\) genus-four row the angles are \((1,2,4,7)/15\), giving \(8n/15+1\). For the \(\Phi_{10}\Phi_{12}\) row they are \(1/10,3/10,1/12,5/12\), giving \(11n/20+1\). For every \(n\ge5\) these are strictly less than \(8n/9\) and \(7n/9\), respectively, since \(8/15+1/5<8/9\) and \(11/20+1/5<7/9\). In all four rows the signature term therefore cannot cancel \(qD\). No ordinary cover needs to have integral homology, including when a repeated prime factor in \(n\) makes the order of homology upstairs nonunit. This finishes the stated real surgery classification.