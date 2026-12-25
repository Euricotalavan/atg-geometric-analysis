# Actual odd prime-power sphere surgeries below eleven are SU(2)-abelian only at trefoil or cinquefoil lens slopes

Let \(K\) be an actual nontrivial knot in the known oriented \(S^3\) and write the actual positive slope in lowest terms \(r=n/q\), \(n\) odd, \(5\le r<11\). Assume \(\Delta_K(\omega)\ne0\) for every \(n\)th root of unity. In particular this holds for every odd prime-power numerator. Then the actual filled group is \(SU(2)\)-abelian exactly in the two following cases:
\[
 \begin{array}{c|c}
 K & \text{marked slope condition}\\ \hline
 T(2,3)\ \text{right-handed} & |n-6q|=1\\
 T(2,5)\ \text{right-handed} & |n-10q|=1 .
 \end{array}
\]
Both exceptions really are lens spaces; every other actual filling in the stated range has an irreducible \(SU(2)\) representation. Mirror reflection gives the negative-slope statement. There is no claim for even numerators, for missing Alexander root nonvanishing, or for the endpoint \(11\).

## 1. The known genus bound and actual genus at most four

The [actual interval \(5\le r<9\) theorem](poincare-r03-actual-odd-prime-power-sphere-surgeries-from-five-to-nine-are-su2-abelian-only-at-trefoil-lens-slopes.md) covers that part of the assertion, so assume \(9\le n/q<11\) and that the actual filling is \(SU(2)\)-abelian. The same exact Baldwin--Sivek Theorems 1.5 and 1.15 apply to these sampled roots, giving a genuine instanton \(L\)-space knot of genus at most five, since \(2g-1\le n/q\). The genus-one and genus-two classifications and the signed fibre-distance calculation are as in that theorem, this time with the genuine distance-one cinquefoil cases allowed. The actual distance cannot be zero because \(n\) is odd. At distance at least two the genuine three-cone cap with odd cyclic homology is not \(SU(2)\)-abelian by Sivek--Zentner; distance one is a real lens cap. These give exactly the claimed exceptions in the low genera.

Write \(D=\Delta_K''(1)/2\) and
\[
                    S_n=\frac18\left|\sum_{m=0}^{n-1}\sigma_K(e^{2\pi i m/n})\right|.
\]
The [actual direct odd count](poincare-r03-an-actual-odd-cyclically-finite-knot-filling-has-a-direct-casson-representation-obstruction-without-an-integral-cover.md) on the recipient forces \(S_n=qD\) when \(D>0\), since the base known sphere has zero Casson invariant. In all cases below \(qD>nD/11\); we will instead prove \(S_n<qD\). Recall the genuine coarse bound \(g(n-1)/4\), and the actual fractional-root-angle bound
\[
                      S_n\le \frac n4\sum_i(1-2u_i)+\frac N4                 \tag{*}
\]
for \(N\) simple upper-half unit roots with angles \(u_i\in(0,1/2)\), proved in the preceding interval theorem from the true Hermitian signature jumps. The companion bound \(S_n\le N(n-1)/4\) follows just by bounding every signature by \(2N\).

For genus three use the previously computed \(3n/7+3/4\) at \(D=6\), and \(5n/12+3/4\) at \(D=5\). The \(D=6\) bound is less than \(6n/11\) for \(n\ge9\). For \(D=5,n\ge21\) the second bound is less than \(5n/11\), since \(5/12+(3/4)/21<5/11\). If \(n=9\), then \(q=1\) and that bound is \(9/2<5\). For odd \(11\le n<21\) the strict \(n/q<11\) gives \(q\ge2\), and the second bound is at most \(5\cdot19/12+3/4=26/3<10\le5q\).

For genus four, the \(D=11\) row is handled by \(S_n\le n-1<11q\). The \(D=10\) row has all central exponents present with alternating signs and actual \(t^4\Delta(t)=\Phi_6(t)\Phi_{18}(t)\) by expansion. Its four simple positive-half angles are \(1/6,1/18,5/18,7/18\). Their sum is \(8/9\), so (*) gives \(5n/9+1<10n/11\) for \(n\ge9\). The \(D=8\) row \(\Phi_{15}\) gives \(8n/15+1<8n/11\) for \(n\ge9\). The \(D=7\) row \(\Phi_{10}\Phi_{12}\) gives \(11n/20+1<7n/11\) for \(n\ge13\); the two remaining odd numerators are \(9,11\), for which the same bound is \(119/20<7q\) and \(141/20<7q\) (in the latter case \(q\ge2\)). These are the same physical genus-four normalized polynomials, now at the stronger slope range.

## 2. The genuine genus-five signature register

The same Li--Ye alternating support theorem and the genuine two leading coefficients leave just the choices of optional positive degrees in \(\{3,2,1\}\), after \(5,4\). There is also the mandatory degree-zero term; the reflected negative coefficients are identical. Thus the possibilities for \(D\) in the respective optional sets
\[
     \varnothing,\ \{3\},\ \{2\},\ \{3,2\},\
       \{1\},\ \{3,1\},\ \{2,1\},\ \{3,2,1\}
\]
are
\[
                         9,\ 18,\ 13,\ 14,\ 10,\ 17,\ 12,\ 15 .
\]
For every \(D\ge14\), the genuine genus-five coarse bound \(5(n-1)/4\) is less than \(14n/11\).

Use \(x=t+t^{-1}\) and the recurrence \(C_0=2,\ C_1=x,\ C_j=xC_{j-1}-C_{j-2}\), so \(C_j(x)=t^j+t^{-j}\). The remaining four normalized Laurent polynomials equal \(P_D(x)\). The following exact coefficient and Sturm sign table uses ascending powers of \(x\), the sequence starting with \(P_D,P'_D\), and negative Euclidean remainders followed by positive primitive rescaling. A zero sign is deleted when taking variations; the \(x=1\) column for \(D=13\) is not used.
\[
\begin{array}{c|r|cccc|c}
D & P_D\ \text{coefficients} & -2 & -1 & 1 & 2 & \text{last Sturm degree}\\\hline
9 & (-1,5,4,-5,-1,1) & -+-+-- & +-++-- & +----- & ++++-- &0\\
12& (-3,4,5,-5,-1,1) & ++-+-+ & +-++-+ & +0---+ & ++++++ &0\\
13& (-5,5,5,-5,-1,1) & -+-+-+ & --++-+ & 0++--+ & ++++++ &0\\
10& (-3,6,4,-5,-1,1) & -+-+-+ & --+--+ & +0---+ & ++++++ &0
\end{array}
\]
All these signs are exact integer evaluations, with an [executable exact replay](poincare-r03-actual-genus-five-signature-sturm-replay.js) that prints the entire sequences and variations for all eight optional supports. The final nonzero constant means the four polynomials used have only simple roots. The table gives no roots at the endpoints \(-2,2\) and the change \(x=2\cos(2\pi u)\) bijects roots in \((-2,2)\) with the actual simple Alexander roots in one half of the unit circle.

For \(D=9,12\), the variation differences from \(-2\) to \(2\) are \(3,4\), respectively. Therefore \(S_n\le3(n-1)/4<9n/11\) or \(S_n\le n-1<12n/11\), respectively. For \(D=13\) there are five roots, two strictly below \(x=-1\) (variations \(5,3\) at \(-2,-1\)). The corresponding angle sum is greater than \(2/3\), since each of those two angles exceeds \(1/3\). Thus (*) bounds \(S_n\) by \(11n/12+5/4<13n/11\) for every \(n\ge9\).

For \(D=10\) there are five roots, two below \(-1\), and three below \(1\) (variations \(5,3,2\)). The third angle therefore exceeds \(1/6\), and the total is greater than \(5/6\). Now (*) bounds \(S_n\) by \(5n/6+5/4<10n/11\) for \(n\ge17\) because \(5/6+5/(4\cdot17)<10/11\). The sole reduced slope in \(9\le n/q<11\) with odd \(n<17\) is \(9/1\): a denominator of at least two would require \(n\ge18\), and denominator one gives just the odd integer \(9\). At \(9/1\) the same bound is \(35/4<10\).

Hence the actual signature term cannot cancel the marked surgery term in any genus five case, nor in genus three or four by §1. This concludes the asserted classification of actual known-sphere markings.