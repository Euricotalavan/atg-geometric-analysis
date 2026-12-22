# R02: the simultaneous-conjugacy inverse-hexagon residual is one actual marked orbit

Retain exactly the zero/zero, two inverse \(C_6\) case of [the exact runner and proof](R221-free-inverse-hexagons-exact-ribbon-closure.md): no supported directed ratio in either factor, and both of the formally pure cuffs in the residual word actually vanish in their nontrivial coordinate. This stipulation is in addition to the actual common-kernel systole setup. It is not an assumption of abstract equality between model units.

Number the six positive labels
\[
 +1=(a,b),\ +2=(c,d),\ +3=(e,f),\
 +4=(c^{-1},b^{-1}),\ +5=(e^{-1},d^{-1}),\ +6=(a^{-1},f^{-1});
\]
\(-i\) is the actual inverse label of \(+i\). On this roster consider the actual re-markings:

- \(R\): simultaneously cyclically re-name \(a,c,e\) and \(b,d,f\). On positive slots this is \((1\,2\,3)(4\,5\,6)\).
- \(S\): interchange the two original handlebody factors, then interchange the names of letters 2 and 3 in each new factor. It fixes \(+1,+5\), interchanges \(+2,+3\) and \(+4,+6\).

These preserve the sign roster and commute with negating a slot. Neither assumes an automorphism carrying the actual free-group elements to one another: they are bijective re-markings, with \(S\) also switching the names of the two original sides. A cyclic shift of visits moves only the starting cut. Reversing the orientation of the marked closed \(c\) reverses the visit order, but retains all intersection signs because both \(c\) and each of its translated copies reverse orientation. No ambient reflection or actual deck map is introduced. Regular-neighbourhood cuffs and the outside disks are carried by this re-indexing of the very same underlying embedded graph and surface; for \(S\) their side designations simply exchange.

The 12 cuff-residual cyclic classes of the prior runner are exactly the cyclic classes of
\[
 w_0,\ Rw_0,\ R^2w_0,\ Sw_0,\ SRw_0,\ SR^2w_0
\]
and their reversals, where
\[
 w_0=(+1,-6,+4,-1,+3,-4,+5,-3,+2,-5,+6,-2).
\]
For reproduction, run [the complete overlay checker](R241-simultaneous-conjugacy-residual-is-one-marked-orbit.cjs) with the canonical earlier runner as its source. It executes all of the earlier assertions intact, apart from collecting the already-counted 12 cuff-residual labelled words. It verifies exact slot substitutions on all 12 signed labels, all prior cuff-clause counts, the six distinct forward cyclic classes and exact set equality of the 12 full orbit classes. Result: \(\text{cuffResidual}=12\), \(\text{forward}=6\), \(\text{orbit}=12\).

Thus, after undoing one of these re-markings, simultaneous cuff vanishing is precisely the previously analysed prototype \(a=c^{-1}ec,\ b=fdf^{-1}\), up to conjugation or inversion of the cuff word used to record it. No further intrinsic coordinate-rank hypothesis occurs. In particular the [actual torus, winding and exterior two-hit result](R234-hexagon-conjugacy-actual-exterior-torus-and-two-hit-disk.md) and the [actual disk-boundary transfer](R239-hexagon-exterior-two-hit-disk-transfer-and-one-band-obstruction.md) apply in the entire residual family under those notes’ stated assumptions, not just to one chosen labelling. They give a pair of real opposite disks meeting at most twice. In the residual strongly irreducible case the pair gives distance exactly two: at most two by the common cuff disjoint from the inner opposite pair, at least two by strong irreducibility. No two-hit cancellation, arbitrary-genus weak reduction, or Poincaré conclusion is claimed.

Replay from repository root: `node research/R241-simultaneous-conjugacy-residual-is-one-marked-orbit.cjs research/R221-free-inverse-hexagons-exact-ribbon-closure.js`.
