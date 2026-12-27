# An actual lens surgery of order twenty-two or twenty-four recognizes its simply connected source

**R615 — two exact supplied lens orders, not an interval claim.** Let \(Q\) be an actual closed oriented simply connected three-manifold and \(K\subset Q\) an actual knot. If an actual preferred rational surgery along \(K\) is a genuine lens space of order \(22\) or \(24\), then the original \(Q\) is the independently known \(S^3\). This statement does not treat orders \(19,20,21,23\), and none of its genuine lens or knot hypotheses is forced for arbitrary simply connected sources.

## 1. Complete integral support test for the two actual lens orders

Suppose \(Q\) nonstandard with such an actual surgery and put \(p=22\) or \(24\). The genuine lens residual used in [the portable small-order theorem](poincare-r03-an-actual-lens-surgery-of-order-at-most-eighteen-or-knot-genus-at-most-five-recognizes-its-simply-connected-source.md), §1, gives hyperbolic fibred exterior, connected genus-\(g\) fibre and actual integral preferred slope of magnitude \(p\), with \(2g\le p\le4g-2\). Reverse the entire actual pair if necessary to make its coefficient \(+p\); the conclusion about the known sphere is unchanged. Thus \(6\le g\le11\) at \(p=22\) and \(7\le g\le12\) at \(p=24\). In either range \(p>2g-1\). The actual inverse surgery to the homology sphere on the genuine lens L-space therefore meets Rasmussen's proper-fibre genus hypothesis, and the coherent-chain and next-to-top arguments of that §1 hold for these orders too. In particular the symmetric normalized Alexander polynomial has coefficients given by its descending positive support \(e=(g,g-1,e_2,\ldots,e_{k-1})\), where the remaining entries form any subset of \(\{1,\ldots,g-2\}\); the \(T^{\pm e_j}\) coefficients are \((-1)^j\) and the constant coefficient is \((-1)^k\).

The genuine integral lens surgery core is the actual meridional generator \(T\) of \(H_1\cong C_p\), up to sign. Its two genuine directed genus-one Heegaard cores have classes \(T^i,T^j\), where \(i,j\) are units, up to independent signs and exchange. The simultaneous all-character Reidemeister-torsion identity in §2 of the same small-order theorem was proved before its finite-order specialization. In the present actual cyclic ring it is
\[
             (T^i-1)(T^j-1)\Delta_K(T)=\epsilon T^u(T-1)^2
             \quad\text{in }\mathbb Z[T,T^{-1}]/(T^p-1).
\]
In particular characters of smaller exact order are included at these composite values, and augmentation gives exact ring equality from the common-phase identity. One can test only the positive sign representatives below \(p/2\), since every sign reversal changes just the common signed shift. These unit sets are \(\{1,3,5,7,9\}\) and \(\{1,5,7,11\}\).

The [exact deterministic replay](poincare-r03-orders-twenty-two-and-twenty-four-actual-lens-alexander-cyclic-replay.js) tests all such \(2^{g-2}\) supports and unordered unit pairs, and all \(2p\) signed shifts within each test. In particular it **adds** the coefficients at coincident residues, including \(g=-g\bmod p\) when \(g=p/2\). Its full tally is:

| \(p\) | \(g\) | Tests | Hits \((e;(i,j);u,\epsilon)\) |
|---:|---:|---:|:---|
| 22 | 6 | 240 | \((6,5,3,2;(3,7);15,-1)\) |
| 22 | 7 | 480 | none |
| 22 | 8 | 960 | none |
| 22 | 9 | 1920 | none |
| 22 | 10 | 3840 | none |
| 22 | 11 | 7680 | \((11,10,6,5,2;(5,9);6,+1)\) |
| 24 | 7 | 320 | none |
| 24 | 8 | 640 | none |
| 24 | 9 | 1280 | none |
| 24 | 10 | 2560 | none |
| 24 | 11 | 5120 | none |
| 24 | 12 | 10240 | none |

For verification the replay merely obtains \(b_x\) by reducing the signed Laurent coefficients, forms \(b_x-b_{x-i}-b_{x-j}+b_{x-i-j}\) at each residue, and compares the resulting integer vector with every cyclic shift of \(\pm(1,-2,1,0,\ldots,0)\). The counts are \(15120\) tests at order \(22\) and \(20160\) at order \(24\). Therefore order \(24\) has no possible row over the hypothesized nonstandard source.

## 2. The two different order-twenty-two obstructions

**Genus six.** Put \(S_j=x^j+x^{-j}\) for \(x>1\). The actual polynomial from the sole genus-six support gives
\[
                \Delta_K(-x)=1+S_6+S_5-S_3-S_2>0 .
\]
The two inequalities \(S_6>S_3\) and \(S_5>S_2\) follow from strict increase in the positive index for \(x>1\). But the genuine surgery is the critical \(p=4g-2\) row. The [actual strict integral lens prong theorem, §3](poincare-r03-an-actual-strict-integral-hyperbolic-lens-surgery-has-a-single-marked-boundary-prong-orbit-and-an-exact-interior-singularity-register.md#3-exact-prong-deficit-and-the-orientation-obstruction), applied to this actual hyperbolic fibred knot exterior and its true lens and original meridional caps, supplies one \(22\)-prong singularity and no interior singularities; the all-even orientation argument there forces a real Alexander root less than \(-1\). This contradicts the displayed strict positivity.

**Genus eleven.** Use both marked Heegaard core exponents in the sole row. To recover the actual unoriented lens parameter, take a genuine meridian–longitude basis \((m_0,l_0)\) on the first Heegaard solid torus. The other meridian is \(q_0m_0+p l_0\), after the permitted sign choices, and an actual second longitude has form \(a m_0+b l_0\). Its basis determinant gives \(q_0 b\equiv\pm1\bmod p\). In the actual closed lens group the first core is the class of \(l_0\), and the second core is \(b\) times that class. So \(q_0\equiv\pm i j^{-1}\bmod p\), up to exchanging the tori and inverting the denominator. Thus here the actual unoriented lens type is \(L(22,3)\), since \(5\cdot9^{-1}\equiv5\cdot5\equiv3\bmod22\). This determines the genuine solid-torus gluing type, not just its order or linking-form isometry class.

The source has \(\lambda(Q)=0\): the Casson intersection count of irreducible \(SU(2)\) representations is empty for the actual trivial fundamental group. In particular no recognition from \(\lambda(Q)=0\) is assumed. Use the convention that \(L(p,q)\) is positive \(p/q\)-surgery on the known unknot, and the Casson-normalized Walker invariant. The Boyer–Lines surgery formula (Theorem 2.8) and lens formula in [Ni–Wu, *Cosmetic surgeries on knots in \(S^3\)*, Propositions 3.1 and 3.3, printed and physical p. 9](https://www.its.caltech.edu/~yini/Published/Cosmetic.pdf#page=9) give, for any actual nullhomologous knot in a rational homology sphere,
\[
     \lambda(Q_{22}(K))=\lambda(Q)+\lambda(L(22,1))+
                      \frac{\Delta_K''(1)}{44},\qquad
     \lambda(L(p,q))=-\tfrac12 s(q,p).
\]
The exact supported symmetric polynomial has
\[
      \Delta_K''(1)=2(11^2-10^2+6^2-5^2+2^2)=72.
\]
The defining finite sums give \(s(1,22)=35/22\) and \(s(3,22)=7/22\): in the integer numerator \(\sum_{h=1}^{21}(2h-22)(2(qh\bmod22)-22)\) over \(4\cdot22^2\), the two sums are \(3080,616\). Consequently the genuine \(+22\)-surgery would have invariant \(-35/44+72/44=37/44\), whereas either orientation of its actual \(L(22,3)\) type has value \(\pm7/44\). The absolute discrepancy is independent of which actual orientation of that lens occurs. This contradiction excludes the other order-\(22\) row.

Both orders therefore recognize the supplied original simply connected source, without a general spherical recognition step or an identification of the surgery knot from its polynomial. \(\square\)
