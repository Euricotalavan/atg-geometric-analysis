# A genuine fibred genus-five alternating Alexander knot has no root-regular SU(2)-cyclic surgery between five and sixteen at denominator four or more

Supply a genuine fibred knot in an oriented Casson-zero integral homology sphere. Assume its actual symmetric normalized Alexander polynomial has degree five, with alternating nonzero coefficients of unit magnitude, and its actual positive support includes five and four. Let \(p/q\ne0\) be a genuinely reduced preferred surgery slope, \(q\ge4\), \(5\le |p|/q<16\), and assume the actual Alexander polynomial is nonzero at every \((|p|/\gcd(|p|,2))\)-th root. Then the true filling admits an irreducible SU(2) representation. In particular this rules out every genuine finite SU(2)-cyclic filling in that range when the original source is SU(2)-cyclic and the actual irreducible exterior is genus five: the genuine finite rank-minimality argument supplies precisely the given fibre and coefficient hypotheses, and the actual finite cyclic cover gives the root guard. There is no assumed finite group or old SU(2)-cyclicity for the primary signed obstruction.

## 1. Exact support and root registers

Mirror if needed so \(p>0\); the polynomial and old Casson-zero hypothesis are unchanged. Write \(b=\gcd(p,2)\), \(N=p/b\), \(D=\Delta''(1)/2\), \(y=t+t^{-1}\). The five and four support and augmentation one give exactly the eight rows below. In the cyclotomic rows the polynomial shown is \(t^5\Delta\); otherwise the displayed \(P_D(y)\) is the actual Laurent polynomial written in \(y\), with coefficients listed in ascending order:
\[
\begin{array}{c|r|l}
\text{positive support}&D&\text{polynomial}\\\hline
5,4&9&(-1,5,4,-5,-1,1)\\
5,4,3&18&(-3,2,4,-4,-1,1)\\
5,4,2&13&\Phi_6\Phi_{20}\\
5,4,3,2&14&(1,2,3,-4,-1,1)\\
5,4,1&10&\Phi_{12}\Phi_{14}\\
5,4,3,1&17&\Phi_6\Phi_{24}\\
5,4,2,1&12&(-3,4,5,-5,-1,1)\\
5,4,3,2,1&15&\Phi_{22}.
\end{array}
\]
This is an exhaustive enumeration, not a conjectural knot realization. The entries follow by substituting \(t^j+t^{-j}\) and the signed square formula for \(D\); the cyclotomic equalities can alternatively be checked by multiplying their monic integer factors.

For \(D=9,18,14\), the following are \(P_D',-\operatorname{rem}(P_D,P_D'),\ldots\) in their exact Sturm sequence, each rescaled by a positive rational to the displayed primitive ascending integer coefficients:
\[
\begin{array}{r|l}
9&(5,8,-15,-4,5);\ (20,-108,-45,54);\ (-64,-84,63);\ (-83,30);\ (-1)\\
18&(2,8,-12,-4,5);\ (73,-48,-48,44);\ (8,-25,96);\ (-1448,1165);\ (-1)\\
14&(2,6,-12,-4,5);\ (-27,-46,-33,44);\ (-13,-62,49);\ (67,18);\ (-1).
\end{array}
\]
Including \(P_D\) at the start, the signs at \(-2\) are \((-,+,-,+,-,-)\), \((-,+,-,+,-,-)\), \((-,+,-,+,+,-)\), respectively; at \(2\) they are \((+,+,+,+,-,-)\), \((+,+,+,+,+,-)\), \((+,+,+,+,+,-)\). The variation difference is three in every case, and the final nonzero constants imply simplicity. Each real root of \(P_D\) in \((-2,2)\) gives one simple upper angular root on the circle. For \(D=9\) these three real roots lie in \((-2,-7/4),(-1,0),(0,1/4)\) by exact sign changes. For example the endpoint numerators at \(-2,-7/4,-1,0,1/4\), after multiplying by their positive denominators to the fifth power, are \(-3,3589,1,-1,429\). Thus their respective angular parameters \(x=\arg(t)/(2\pi)\) exceed \(5/12,1/4,1/6\); here \(-7/4<-\sqrt3\), and \(1/4<1\). Their total interval weight \(\sum(1-2x)\) is less than \(4/3\).

For \(D=12\) the five real roots include one \(y<-2\) because \(P_{12}(-2)=1\) and its monic degree is odd. The four remaining lie in \((-1,0),(1/2,1),(1,3/2),(3/2,19/10)\), from sign changes \(+,-;\ -,+;\ +,-;\ -,+\). The endpoint numerators at \(-1,0,1/2,1,3/2,19/10\), computed as above, are \(1,-3,-13,1,-3,8389\). These five distinct roots exhaust the degree, so each is simple. Their four upper angular parameters exceed \(1/4,1/6,1/10,1/20\): the last two comparisons follow from \(2\cos(\pi/5)=(1+\sqrt5)/2>3/2\) and \(2\cos(\pi/10)=\sqrt{(5+\sqrt5)/2}>19/10\), the latter by \(\sqrt5>111/50\). The total interval weight is therefore less than \(43/15\). The root \(y<-2\) contributes no circle sample.

For \(D=10\) the actual \(\Phi_{12}\) is integrally isolated from \(\Phi_{14}\). In \(\mathbb Z[t]/(\Phi_{12})\), the exact congruence \(t^6=-1\) gives \((1+t)\Phi_{14}(t)=1+t^7=1-t\). Both \(1\pm t\) are units, since \(\Phi_{12}(\pm1)=1\) and polynomial division gives their integral inverses. Thus there is a monic integral Bézout identity, and the [actual integral symplectic \(\Phi_{12}\) theorem, §1](poincare-r03-an-actual-integral-symplectic-phi-twelve-block-forces-opposite-signature-jumps-and-resolves-the-two-short-icosahedral-sign-rows.md) forces opposite genuine half-jumps at \(1/12,5/12\). Their signed combined interval weight is at most \(2/3\); the three \(\Phi_{14}\) angles \(1/14,3/14,5/14\) give total unsigned weight \(12/7\). Thus the usable combined weight is \(50/21\), not the all-same-sign value.

## 2. The actual signed equation excludes all eight registers

The [signed root-regular surgery equation](poincare-r03-a-genuine-knot-of-alternating-alexander-degree-at-most-five-in-any-casson-zero-integral-homology-sphere-has-an-exact-compact-representation-slope-screen.md#1-degree-controls-the-signature-envelope-even-when-genus-is-larger), in its genuine genus-independent form before the separate small-slope estimates, gives
\[
                   qD=-\frac b8\sum_{\zeta^N=1}\sigma_K(\zeta)
\]
if the actual filling is SU(2)-cyclic. Each simple upper angle has signed half-jump of magnitude one and contributes \(C_N(x)=N-1-2\lfloor Nx\rfloor\) in absolute half-signature count. The actual root guard makes this exact without endpoint corrections. The count satisfies \(C_N(x)\le N(1-2x)+1\), and for opposite half-jumps at \(x_1<x_2\) their combined absolute count is at most \(2N(x_2-x_1)+2\), by subtraction of the floors. Thus with usable interval weight \(L\) from the preceding simple-root estimates and \(M\) upper roots,
\[
                            D\le \frac{L}{4}\frac pq+\frac{Mb}{4q}.          \tag{1}
\]
The coarse bound \(D\le Mp/(4q)\) also holds from the genuine absolute bound on the step signature. Since \(q\ge4\) and coprimality forces odd \(q\) if \(p\) is even, \(b/q\le2/5\).

For \(D=18,14\) the three-root coarse bound is \(D<12\), impossible. For \(D=9\), use \(L=4/3,M=3\) in (1): the upper bound is \(16/3+3/10<9\). For \(D=12\), use \(L=43/15,M=4\) to obtain \(D<172/15+2/5<12\). For \(D=13,17\) the cyclotomic weights are \(8/3\) each: \(\Phi_{20}\) or \(\Phi_{24}\) has four upper roots with angular sum one, and \(\Phi_6\) contributes \(2/3\). The bound is \(D<32/3+1/2\), below either \(D\). For \(D=15\), the five upper \(\Phi_{22}\) angles are \(1,3,5,7,9\) divided by 22, giving \(L=30/11\); (1) yields \(D<120/11+1/2<15\).

Finally \(D=10\) has \(L=50/21,M=5\) from the true opposite pair. If \(p\) is odd, (1) gives
\[
                   D<200/21+5/16<10 .
\]
If \(p\) is even, \(q\ge5\) is odd and \(p<16q\) gives \(p\le16q-2\). Then (1) gives
\[
                   D\le 200/21+\frac{55}{42q}
                       \le 200/21+\frac{11}{42}<10 .
\]
All eight registers violate their exact \(D\). This proves the actual compact representation obstruction. In the finite SU(2)-cyclic specialization, the real ordinary numerator-cover rational homology guard follows from its actual finite fundamental group and the genuine lifted bundle cap, just as in the [actual genus-four denominator proof](poincare-r03-a-genuine-hyperbolic-genus-four-knot-with-finite-su-two-cyclic-surgery-has-denominator-at-most-three.md); its initial hypotheses follow from the genuine arbitrary-IHS rank-minimal fibre and alternating-polynomial theorem. ∎