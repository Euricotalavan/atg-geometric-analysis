# An actual finite noncyclic order-two complementary surgery has a closed Casson residue test and no small hyperbolic residual

## 1. Exact all-order Casson screen (R560)

Supply a genuine simply connected oriented framed-instanton-rank-one integral homology sphere \(Y\), a real positive-genus knot \(K\) with irreducible exterior, and an actual rank-minimal preferred integer surgery \(\epsilon 2p\), \(p>2\) odd, with precisely two nonunit prime factors of homology orders \(p,2\) and arbitrary genuine order-one factors. Require actual genus-at-most-two splittings of both nonunit primes, and finite noncyclic actual larger prime with actual full abelian cover an integral homology sphere. No additional endpoint or local polynomial hypothesis is needed: **the actual endpoint is zero**, since \(2p\) is even, by the genuine normalized local-factor register as stated in [the actual abelian-cover resultant theorem, equation (2)](poincare-r03-an-actual-larger-surgery-prime-has-an-exact-abelian-cover-alexander-resultant-and-group-rank-bound.md#1-exact-nontrivial-character-homology-and-torsion-of-the-actual-larger-prime).

The genuine local normalized polynomial \(P\), its integer \(D_P=P''(1)/2\), and the genuine larger-prime regular-fibre mark \(h\) satisfy \((p,30)=1\), \(h^2\equiv60\delta\bmod p\), \(\delta=\pm1\), as in the true marked Hopf model. Put \(\sigma=1\) when \(p\equiv1\bmod6\) and \(\sigma=-1\) when \(p\equiv-1\bmod6\); put \(\tau=1,0,0,-1\) for \(p\bmod5=1,2,3,4\), respectively. Then the following **exact** formula holds:
\[
\boxed{1440D_P=(15-\delta)p^2+
 \big(90(\delta-1)+72\delta\tau+20\delta\sigma\big)p+75+539\delta .}
\tag{1}
\]
In particular the actual \(p,\delta\) must lie in the following residue sets:
\[
\begin{array}{c|l}
\delta&p\bmod60\\ \hline
+1&7,11,17,43,49,53\\
-1&17,19,23,47,49,53 .
\end{array}
\tag{2}
\]
The actual square congruence \(h^2\equiv60\delta\bmod p\) and actual signed phase test remain additional restrictions. Equation (1) and (2) hold for all actual odd \(p\), not just primes or bounded computations.

Proof. Apply the [universal genuine signed relative Casson formula](poincare-r03-an-actual-finite-noncyclic-norm-one-larger-prime-has-a-universal-signed-relative-casson-formula.md) to the two supplied low-genus genuine factors. The true simply connected source is \(SU(2)\)-cyclic, and its true order-one recipient factors also have zero Casson by that theorem. Thus its left-hand relative Casson is zero. Its actual endpoint coefficient is zero by the genuine even integer parity above. With \(r_0=(p+5\sigma)/6\), its genuine signed formula at \(q=2\) reads
\[
 D_P=\frac p4\big(s(2,p)-\delta\sigma s(r_0,p)\big)+\frac{\delta\sigma r_0}{2}.
\tag{3}
\]
Here \(s\) is the ordinary Dedekind sum with the normalization in the cited theorem.

Use the classical two-term Dedekind reciprocity and Rademacher three-term reciprocity, both in Hall–Wilson–Zagier, *Reciprocity formulae for general Dedekind–Rademacher sums*, [physical p.1 / printed p.389](https://people.mpim-bonn.mpg.de/zagier/files/acta/73-4/fulltext.pdf#page=1). For the pairwise coprime triple \(p,5,6\), the homogeneous sum at modulus \(c\) satisfies \(s(a,b;c)=s(ab^{-1},c)\) by reindexing, and is symmetric in the two numerators. The actual \(r_0\) has \(6r_0\equiv5\sigma\bmod p\), so oddness, inversion invariance and the three-term formula give
\[
\begin{aligned}
s(2,p)&=\frac{p^2-6p+5}{24p},\\
\sigma s(r_0,p)
 &=s(5\cdot6^{-1},p)\\
 &=\frac{p^2+61}{360p}-\frac14
       -s(6p^{-1},5)-s(p5^{-1},6)\\
 &=\frac{p^2+61}{360p}-\frac14-s(p,5)+s(p,6)\\
 &=\frac{p^2+61}{360p}-\frac14-\frac{\tau}{5}
                       +\frac{5\sigma}{18}.
\end{aligned}
\]
Indeed \(6\equiv1\bmod5\), \(5^{-1}\equiv-1\bmod6\); the small-modulus sums follow immediately from the defining sawtooth finite sums. Insert these expressions and \(\sigma r_0=(\sigma p+5)/6\) into (3) and clear denominators to obtain (1).

For completeness write \(N_\delta(p)\) for the integer numerator in (1). Dependence of \(\sigma,\tau\) is modulo 30. In \(N_\delta(p+60)-N_\delta(p)\), divide by 60; modulo 24 the quotient is \(4(p-\sigma)\) for \(\delta=1\), and \(4(2p+\sigma+3)\) for \(\delta=-1\). Both are zero modulo 24 since \(p\equiv\sigma\bmod6\). Hence \(N_\delta(p)\bmod1440\) is periodic modulo 60. Direct substitution into this explicit quadratic gives the following complete table of \(N_\delta(p)/360\bmod4\) on its possible unit residue classes (these quotients are integers on every class):
\[
\begin{array}{c|rrrrrrrrrrrrrrrr}
p\bmod60&1&7&11&13&17&19&23&29&31&37&41&43&47&49&53&59\\ \hline
\delta=1&2&0&0&1&0&1&1&3&3&1&1&0&1&0&0&2\\
\delta=-1&2&1&1&3&0&0&0&1&2&3&3&1&0&0&0&3
\end{array}
\]
The actual integral \(D_P\) therefore forces (2). No phase interpolation or numerical approximation enters this residue test.

## 2. Genuine geometric consequence for small numerator or local degree

Under the stated genuine hypotheses, the **actual old \(Y\) is the known standard sphere** whenever \(p<43\), or whenever \(d=\deg_{\rm Laurent}P\le5\). Its actual knot is a genuine cable of a torus knot or of a genuine once-cabled torus knot. This conclusion uses the actual marked cable/finite-slope geometry, not a classification of arbitrary integer polynomials.

Indeed \(q=2\) already forces the actual endpoint zero. The [actual general order-two bounded-residual theorem](poincare-r03-an-actual-zero-endpoint-finite-two-prime-surgery-with-complementary-order-two-has-only-a-bounded-hyperbolic-residual.md) gives that actual geometric recognition except for a hyperbolic actual companion of genus \(d\ge2\), with \(4d-2<p\le8d-3\) and genuine \(\Delta_J=P\). Its actual rank-one rational theorem supplies coherent symmetric nonzero unit alternating coefficients. In positive exponents \(i_1=d>i_2>\cdots>0\), their signs start at \(+1\): symmetry and augmentation one force that sign for the alternating odd-length support including the nonzero center. Thus
\[
 D_P=\sum_j(-1)^{j-1}i_j^2\ge2d-1
\]
by grouping the successive differences of squares, with any final positive term. If the list has only one member its contribution \(d^2\) gives the same lower bound; if it has at least two, the first pair contributes at least \(d^2-(d-1)^2\) and the remaining pairs are positive.

For \(2<p<43\), (2) leaves only the actual values
\[
\begin{array}{c|c|c|c}
p&\delta&D_P\text{ by (1)}&\text{least possible hyperbolic companion genus by }d\ge2,\ p\le8d-3\\ \hline
7&+1&1&2\\
11&+1&2&2\\
17&+1,-1&3,1&3\\
19&-1&2&3\\
23&-1&3&4 .
\end{array}
\]
Every row contradicts \(D_P\ge2d-1\); no narrower square-congruence or phase test is even needed for this finite range. This eliminates the hyperbolic residual for \(p<43\). If \(d\le5\), the actual residual bound itself would give \(p\le37<43\), so this also eliminates that entire degree range. The remaining genuine Seifert and toroidal alternatives already recognize the standard sphere by the true cap arguments in the linked theorem. This gives no occurrence claim beyond those supplied geometric hypotheses and no recognition for arbitrary larger numerical residues. ∎
