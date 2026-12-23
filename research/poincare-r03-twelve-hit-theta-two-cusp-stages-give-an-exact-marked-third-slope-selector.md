# An exact marked 1123-row third-slope selector for the actual theta chart

Take the genuine twelve-hit theta–theta chart with all four named original restoring slopes of nonunit Eisenstein norm. Keep the original assumption that the restored manifold is simply connected; the argument uses it only through vanishing first homology and the filling obstruction to finite fundamental group. Normalize the actual first slope and the actual second slope by the earlier [marked selector](poincare-r03-twelve-hit-theta-nonunit-original-restorations-have-marked-parity-and-second-slope-pruning.md). The resulting 27+6 true two-cusp stages are hyperbolic by the [first certificates](poincare-r03-twelve-hit-theta-twenty-seven-actual-second-fillings-have-certified-hyperbolic-interiors.md) and the [six actual re-triangulations](poincare-r03-twelve-hit-theta-all-six-remaining-second-fillings-are-hyperbolic-on-marked-retriangulations.md).

The [exact third-slope program](poincare-r03-twelve-hit-theta-actual-third-slope-selector-rational-verifier.md) computes 1123 labeled candidate prefixes, 931 from the first 27 stages and 192 from the last six. At least one of the two original remaining slopes must occur as the third mark of one such prefix. For each row the program also gives the necessary signed last-slope line. No unmarked isomorphism, new independent cusp basis, or subsequent hyperbolicity claim is made here.

## 1. Exact cusp comparison in the actual two-cusp stages

In each supplied second-filling certificate the shape root lies closer to its rational center than \(10^{-10}\) in complex sup norm. Indeed the proof gives a contraction bound \(Q<0.024\) and center error \(R<3.6\cdot10^{-11}\) for the 27, or \(Q<0.079\) and \(R<1.5\cdot10^{-12}\) for the six. The fixed-point bound \(R/(1-Q)\) has the indicated strict size in both cases.

For each surviving true cusp retain the ordered signed geometric generators, in the applicable bases \((u,-v),(q,-p),(r,s)\). Use the same actual face-side similarities as in the verified filling equations. Compose the full affine similarities (not just their multipliers) along the two exact paths to get their terminal translations \(B_1,B_2\). If the two paths start at different triangle occurrences in a moved chart, their two complex coordinates must **not** be divided directly. A true path in the same cusp link from the first start triangle to the second gives an affine comparison taking the second local chart to the first, with multiplier \(S\). Such a path is found by the actual face-side adjacency; different choices differ at the complete cusp by a translation and give the same \(S\). In the first local coordinate the genuine ratio of translations is then
\[
                         \tau=S B_2/B_1 .
\]
The invariant \(\tau\) is used with its actual signed real and imaginary parts, not with an independently reoriented basis. The program checks the denominator in the outward rational interval arithmetic and \(\Im \tau\ne0\). These affine comparisons take place on a complete remaining cusp, in the same positive filled structure: the artificial ideal vertices at the already filled ports are not cusp ends in this step.

Choose the simultaneous horospherical neighborhoods of systole one. They can be taken pairwise disjoint up to tangencies by [Shimizu's lemma, Series, Lemma 2.22](https://indico.ictp.it/event/a04195/session/7/contribution/5/material/0/0.pdf#page=12) (use its unit translation normalization at each end). Indeed, if normalized systole-one horoballs based at \(\infty\) and \(g\infty\) intersect, conjugating the unit translation from the latter into the first normalization makes a nonzero lower-left entry of modulus smaller than one, contrary to Shimizu. This argument applies to distinct lifts of the same or of different cusp ends. A slight simultaneous shrink makes the neighborhoods embedded, while preserving any strict \(>6\) lengths. By [Lackenby, Theorem 3.1](https://arxiv.org/pdf/math/9808120#page=12), if both genuine remaining restoration slopes have lengths \(>6\) in the systole-one limit, their simultaneous restoration has infinite fundamental group. Thus at least one is short. This obstruction is used only in the indicated direction.

## 2. Finite inequality and actual homology feasibility

In the normalization with the first geometric translation equal to one, put \(\sigma=\min_{(a,b)\ne(0,0)}|a+b\tau|\). Length on the systole-one torus is \(|m+n\tau|/\sigma\). To obtain a rational upper bound on \(\sigma^2\) the verifier uses the minimum of \(1\) and the outward upper bounds for \(|a+b\tau|^2\) with \(-12\le a\le12,\ 1\le b\le9\). This is an upper bound, not an assumption that the auxiliary test vectors contain a shortest lattice vector. Denote it by \(M\). A necessary short-slope test is
\[
             (m+n\Re\tau)^2+(n\Im\tau)^2\le 36M .
\]
If \(h>0\) is the lower bound on \(|\Im\tau|\) and \(J\) the upper bound on \(|\Re\tau|\) from the intervals, it suffices to consider \(n^2 h^2\le36M\), \(|m|\le6+nJ\). The verifier uses the rational lower bound in the displayed test to drop only pairs proved too long. The overall sign is fixed using \(n>0\): the only primitive \(n=0\) possibility is excluded by norm one. Drop nonprimitive slopes and those with \(m^2+n^2+mn=1\) in the true original Eisenstein basis.

Now compute in actual integral original homology with ordered basis \(x,y,u,v\). The first-row choices are \((1,2,0,0)\) and \((3,1,0,0)\), and the remaining true ordered rows are
\[
 V:\ (0,0,1,0),(0,0,0,-1),\quad
 W:\ (1,2,2,2),(-1,1,2,0),\quad
 W':\ (0,2,2,1),(-2,0,1,-1).
\]
These are the markings proved in the true next-slope selector, not the real parts of the cusp numbers. Form three exact rows \(r_1,r_2,r_3\) from the indicated restorations. Let \(e,f\) denote the two old signed rows of the **remaining** actual port, and put
\[
 A=\det(r_1,r_2,r_3,e),\qquad B=\det(r_1,r_2,r_3,f).
\]
If its original slope has coefficients \((a,b)\), zero first homology of the original manifold requires \(Aa+Bb=\pm1\). Accordingly \(\gcd(A,B)=1\) is necessary already on the third prefix. The checker applies this test, returns the true last pair \((A,B)\) at every retained prefix, and does not infer that a solution with vanishing first homology is simply connected.

The exact program returns the two claimed counts together with all actual prefixes and signed final lines. Its conservative interval and upper-shortest estimates may retain extra prefixes; the argument needs only to include every genuinely possible one.
