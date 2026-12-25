# A genuine nonflat port below three times the other order always has the centered trefoil register

Supply a true preferred integer surgery \(Y_{\pm pq}(K)=N_p\#N_q\) on an actual knot in an oriented framed-rank-one integral homology sphere, with coprime orders \(p,q>1\). Both actual closed summands are rational homology spheres with their respective **supplied** framed ranks \(p,q\). Suppose the genuine \(p\)-port is nonflat and \(p<3q\). Then \(p>q\), and the actual centered quotient \(B\) of the genuine normalized Alexander polynomial by the centered mixed-root divisor satisfies
\[
       B(\zeta)=\zeta^q+\zeta^{-q}-1\quad(\zeta^p=1),
                    \qquad B(\xi)=1\quad(\xi^q=1).
\]
In particular the exact full polynomial alternatives in the [genuine close-order theorem](poincare-r03-an-actual-nonflat-rank-one-port-is-larger-and-nearby-orders-fix-its-centered-alexander-quotient.md) hold throughout this larger range: the displayed trefoil-register polynomial itself when one order is even, and the same polynomial plus the allowed odd-odd endpoint term when both are odd. If the actual \(p\)-summand is a lens, necessarily \(p<2q\), and the [genuine signed marked trefoil roster](poincare-r03-a-genuine-close-order-nonflat-lens-port-has-an-exact-signed-marked-trefoil-roster.md) applies. In particular \(2q<p<3q\) is impossible for a supplied nonflat larger lens. There is no sufficiency or occurrence conclusion.

## 1. The genuine bracket is a padded first difference, including the wrap

Use the [actual two-QHS binary theorem](poincare-r03-an-actual-rank-one-two-summand-surgery-has-a-pure-acyclic-port-with-marked-lens-torsion.md#1-the-pure-flat-port-does-not-use-a-lens-model) and its genuine pure character bracket in the \(p\)-coordinate \(z=\zeta^q\):
\[
                    1+(1-z)\sum_{i=0}^{p-1} R_i z^i
                             \quad\bmod z^p-1 .
\]
This bracket is the actual cyclic register up to cyclic shift and the displayed genuine unit reindexing. The nonflat hypothesis gives \(p>q\) by the actual close-order theorem's first comparison, and \(R\) is not nondecreasing. Its opposite sequence \(S\) is a step.

If \(S\) is a nonconstant step with first one at \(J\), the exact ambiguous interval for \(R\) is \([p(1-J/q),p(1-(J-1)/q))\); below it the entries are forced zero, and at or above the upper endpoint they are forced one. By \(p/q<3\) it contains at most three consecutive integer positions. When \(J\ge2\) both forced tails include actual grid endpoints: \(R_0=0,\ R_{p-1}=1\). The bracket coefficient at the wrap is \(R_0-R_{p-1}+1=0\). Therefore its genuine nonconstant part is the list of first differences of the ambiguous binary sublist padded with one zero on the left and one one on the right. When \(J=1\), the right threshold is exactly \(p\). Use a padded one at \(p\); its final difference \(1-R_{p-1}\) is precisely the coefficient at index \(0\) after reducing modulo \(z^p-1\), because the actual \(R_0=0\). This gives the same padded list in cyclic order, not a truncated difference.

If \(S\) is constant zero, exactly the initial interval \([0,p/q)\) can be ambiguous, with forced ones after it. Here \(R_{p-1}=1\), and the coefficient at index \(0\) is \(R_0-1+1=R_0\). This is exactly the first difference against a padded zero to the left of the initial interval. The constant-one case would make all \(R_i=0\) and is impossible. Thus in every case the genuine nonflat bracket is a cyclic shift of the padded first differences of a nonmonotone binary list of length at most three.

## 2. Reciprocity and the lens exclusion

At length two the only nonmonotone list is \(10\). At length three the possible lists are \(100,010,101,110\). Each padded difference has one negative coefficient and two positive coefficients, all of magnitude one at distinct cyclic residues. The two positive exponents lie at distances one on both sides of the negative exponent except for \(100,110\), where the two distances are one and two. These distances are in the \(z\)-index, so the actual \(t\)-exponent distances are multiplied by the genuine unit \(q\bmod p\). There is no collision: the three-index pattern fits \(p\ge3\), and a three-slot ambiguous list requires \(p>2q\) and hence \(p\ge5\).

The actual Laurent polynomial is integrally symmetric. Its cyclic coefficient vector is symmetric under index negation, and hence the unique negative index must be fixed. At odd \(p\) the only fixed index is zero. At even \(p\), the coefficient at a nonzero half-turn index of any symmetric integral Laurent polynomial is even, since every monomial exponent reducing to that index is nonzero and pairs with its distinct negative. Thus the negative coefficient is at zero also for even \(p\). The two positive indices must be exchanged by the reflection: with the single fixed negative index, there are not two further fixed indices available. Unequal distances one and two cannot give exchanged residues, since their signed sum is \(\pm q\), nonzero modulo \(p\). The remaining balanced cases give exactly the stated \(p\)-register. The genuine \(q\)-bracket from the step \(S\) is a unit monomial before centering. The same symmetry and half-turn parity put this sole coefficient \(+1\) at index zero. The formulas also hold at the trivial character by augmentation.

The actual ordered degree bound for \(B\), and the least common multiple of the two cyclic moduli, are the ones used in §2 of the close-order theorem independent of this interval. Insert the identical now-proved pure registers in that proof: the difference for one even order would be an integral multiple of the skew reciprocal least common multiple, so vanishes. For both orders odd it is
\[
              B-(t^q+t^{-q}-1)
                   =\eta t^{-(p+q)/2}(t^p-1)(t^q-1).
\]
The top coefficient criterion still applies, since \((p+q)/2>q\); a nonzero \(\eta\) becomes the highest actual Alexander coefficient and must equal \(+1\).

If the true larger factor is a lens, the pure register just proved permits exactly the root arithmetic in §§1–2 of the signed marked trefoil theorem through its equation \(6q\equiv\pm1\bmod p\). This part uses only the genuine pure values and actual lens exponents: orders two or three are excluded, and signed factor recovery at all nontrivial roots then gives the congruence. Were \(2q<p<3q\), writing \(6q=c p+\delta\) with \(\delta=\pm1\) would give \(c\in\{2,3\}\). Since \(p\) is odd, \(c\) is odd and hence is three, impossible modulo three. Equality at \(p=2q\) is excluded by coprimality. Therefore the actual lens branch is within the earlier \(q<p<2q\) interval, where the entire earlier signed marked roster now applies with its exact hypotheses.