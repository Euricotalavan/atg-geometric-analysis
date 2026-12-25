# The first four actual half-integer elliptic rows have exact orientation-cover branch-cycle strata

## Exact consequences of the actual low Euler budgets (R562)

In the scope of the [eight genuine hyperbolic half-integer T/I residual rows over an SU(2)-cyclic integral homology sphere](poincare-r03-a-genuine-half-integer-tetrahedral-or-icosahedral-filling-over-su-two-cyclic-has-only-eight-hyperbolic-slope-rows-without-finite-old-group.md), restrict to the first four genuine rows \(p=43,45,51,53\), with \(g=7,7,8,8\). Use the actual capped pseudo-Anosov return \(h\) on its true closed genus-\(g\) page, its genuine canonical orientation cover \(\widetilde F\), and actual lift \(H\) transporting the stable leaf orientation. As in that linked theorem, the real capped boundary point is fixed, every other actual point is not fixed for this freely isotopic representative, the genuine boundary prong count is \(N=(p\pm1)/2\), one actual prong orbit, and the actual Alexander polynomial has all roots of modulus one. In particular its foliation has a nonempty even number of actual odd-pronged points by the [genuine spectral/prong theorem](poincare-r03-a-genuine-hyperbolic-fibre-with-no-real-expanding-alexander-root-has-odd-prongs-and-a-sharper-finite-slope-bound.md). All statements below refer to these actual foliations, not to the realization of a candidate monodromy.

Put \(S=4g-2-N\), the genuine remaining interior Euler contribution. Across the four actual cases we have
\[
\begin{array}{c|r|cc|cc}
p&g&N_-&N_+&S_-&S_+\\ \hline
43&7&21&22&5&4\\
45&7&22&23&4&3\\
51&8&25&26&5&4\\
53&8&26&27&4&3
\end{array}
\]
Every actual interior singular orbit has length \(l\ge2\) because the true representative is interior fixed-point-free; if the points in that orbit are \(s\)-pronged, \(s\ge3\), it contributes \(l(s-2)\) to \(S\). Hence these low Euler sums completely fix the possible genuine interior singularity partitions:
* \(S=5\), with odd capped boundary prong number \(21\) or \(25\): each actual interior singularity has three prongs, with orbit lengths either \(5\), or \(3,2\). Indeed the least contribution of any orbit is two, and \(5\) can only be a single \(5\cdot1\) or \(3\cdot1+2\cdot1\); \(s-2\ge2\) would either use all five (impossible as a product with \(l\ge2\) and \(s-2\ge2\)) or leave only one. There are exactly five actual interior odd-prong points. The genuine branch cycles of \(\widetilde F\to F\) are \((1,5)\) or \((1,3,2)\), including the fixed odd-pronged cap.
* \(S=4\), with even cap prong \(22\) or \(26\): the possibilities for interior orbits before using nonorientability would be four 3-prongs in one orbit, two 2-cycles of 3-prongs, or a 2-cycle of 4-prongs. The last has all actual prongs even, including the even cap, contradicting the above genuine spectral/prong result. Thus the actual branch cycles are \((4)\) or \((2,2)\), with exactly four interior odd-prong points and the cap unbranched.
* \(S=3\), with odd cap prong \(23\) or \(27\): the only actual contribution is a single \(3\cdot1\) and thus a 3-cycle of actual 3-prongs. The genuine branch cycles are \((1,3)\), including the fixed odd-prong cap.

Let \(\chi_F(t)\) be the actual monic base homological polynomial, \(\chi_-(t)\) the actual integral characteristic polynomial on the anti-invariant rational first homology of the orientation cover. The [actual branched transfer factor theorem](poincare-r03-an-actual-branched-orientation-double-cover-has-an-exact-mod-two-anti-invariant-characteristic-factor.md), the [actual fixed rank formula](poincare-r03-an-actual-branched-double-cover-with-no-base-mod-two-fixed-homology-has-an-exact-branch-cycle-fixed-rank.md) and the [genuine deck-twisted Lefschetz register](poincare-r03-the-genuine-orientation-cover-deck-twisted-lefschetz-number-is-an-exact-reversing-orbit-register.md) specify the following exact secondary table. Write \(M_H\) for the actual closed mapping torus of the canonical orientation lift, not a Dehn-filled cap. The quotient \((\chi_-\bmod2)/(\chi_F\bmod2)\) and the indicated first Betti number are
\[
\begin{array}{c|l|l|r|r|r}
 S &\text{true branch cycles}&\text{mod-two quotient}
  &\deg \chi_- & b_1(M_H;\mathbb F_2)&\operatorname{tr}(H_*|-)\\ \hline
5 &(1,5)&\Phi_5\bmod2&2g+4&1&0\\
5 &(1,3,2)&(t-1)^2(\Phi_3\bmod2)&2g+4&2&0\\
4 &(4)&(t-1)^2&2g+2&2&1\\
4 &(2,2)&(t-1)^2&2g+2&3&1\\
3 &(1,3)&\Phi_3\bmod2&2g+2&1&0
\end{array}
\]
The quotient entries follow directly from \(\prod (t^l-1)/(t-1)^2\) for the genuine branch cycle lengths. The dimension of the true negative rational homology is \(2g+r-2\) by the same transfer formula (or the actual branched surface Euler characteristic), with \(r\) the true total branch-point count, six in the first two rows and four in the last three. Since the original knot is actually in an integral homology sphere, \(\chi_F(1)=1\), so \(1-h_*\) has no mod-two kernel; the exact invariant-space computation in the fixed rank theorem applies (it does not count characteristic multiplicity as geometric nullity). Specifically for some odd cycles the nullity is \(v-2\); for all even cycles \(r=4\) it is \(v\). Adding the one mapping-circle generator gives the displayed actual \(b_1\). The last column uses the real single boundary-prong orbit and actual lack of any other fixed base point: if \(N\) is odd the sole actual fixed point is branched, giving trace zero by the deck-twisted fixed-point count; if \(N\) is even the sole fixed point reverses the orientation sheets, giving trace one. Thus the table uses the actual canonical lift, not an arbitrary sign choice of deck translate. No stratum is asserted to occur; all remain necessary registers for the supplied actual residuals.
