# Crossed-tripod native joint width and a contracted-block obstruction

The claim is about a genuine joint full price in fixed physical units. It does not exclude all crossed-tripod spectra or preserving just the two pure tripod price systems. It excludes retaining an independent point-amalgam **mixed** price or its full support scale while filling the crossed wires.

Let O and the two tip triples X={X₁,X₂,X₃}, Y={Y₁,Y₂,Y₃} have the exact crossed-product metric, with radii a,b>0, same-group distinct distances 2a or 2b, and \(d(X_i,Y_j)=R=\sqrt{a^2+b^2}\). Write \(w_X=\delta(X)\), \(w_Y=\delta(Y)\), \(w_6=\delta(X\cup Y)\), where \(\delta\) is the binary shared-label width. Adding the actual O to either group or their union costs zero because it is on every same-group endpoint segment. A common compatible price, not a separately selected width for each subset, is assumed throughout the necessary inequalities.

## 1. Exact pure subwidths and native six-site inequalities

Every choice of two X and two Y marks gives an actual convex Euclidean diamond with signed axis coordinates (±a,0), (0,±b). In a genuine CAT(0) enlargement O is both diameter midpoints. At O each cross angle is at most π/2 by Euclidean comparison; two such angles through an opposite pair must sum to at least π, so each is π/2. The flat triangle lemma thus fills each small right triangle; the angles at the four outer vertices are those of the Euclidean model also in the triangles spanning three outer vertices (the relevant direction toward the opposite same-axis tip is already the direction toward O). The flat quadrilateral theorem fills the diamond. Equivalently the stable-rectangle construction R184 at zero error gives the equal-radius case. By the Euclidean convex-patch mean-width formula, a diamond width is 2R, the two-X/one-Y triangle width a+R, and the one-X/two-Y width b+R.

Submodularity now gives four useful types of bound:
\[
\begin{aligned}
 w_6&\ge\max\{2R,w_X,w_Y\},\\
 w_6&\le 4R-a-b,\\
 w_6&\le 6R-2b-w_X,\qquad w_6\le 6R-2a-w_Y,\\
 w_6-w_X&\le3(R-a),\qquad w_6-w_Y\le3(R-b).
\end{aligned}
\]
For the second bound, unite the three diamonds with labels \((X_1,X_2,Y_1,Y_2)\), \((X_2,X_3,Y_1,Y_2)\), and \((X_1,X_2,Y_2,Y_3)\) in that order. Their two intersections with the running union have widths b+R and a+R. For the third bound take the two five-site sets \(X\cup\{Y_1,Y_2\}\) and \(X\cup\{Y_2,Y_3\}\); each has width at most \(3R-b\) by the first two-diamond merge, and the intersection has width at least \(w_X\). Repeat in the other axis. For the last bound, each single Y tip costs at most \(\delta(Y_j\mid\{X_1,X_2\})=(a+R)-2a=R-a\) by decreasing incremental widths; add the three sequentially. Thus the incremental six-label width is \(O(b^2/a)\) at a fixed a as b decreases, even though a genuine normal wire has first-order length b. The same incremental argument works for any finite collection of individual Y sites, summing their own triangle excesses. With unequal opposite X radii, one tip's bound is half the sum of the two corresponding square-root excesses.

All the first, second, and last upper bounds use only true 2×2 diamonds and triangles not containing the pair \(X_3,Y_3\). Hence the existing actual 20/21 folded metric satisfies these bounds for its full price too; these necessary cap checks cannot reject that source.

## 2. Point-amalgam six-width cannot survive the crossing

The primary [Shared-label prices, §2 and Theorem 10.1, equation (10.1)](https://hexagonmath.org/pdf/2612.03435v1#page=21) gives an actual point-gluing price that preserves both entire pure prices and adds the two projected shared-label costs. This is the specific additive point-gluing construction, not a claim that every spectral price on the same wedge metric is additive. On the six tips the projections add O to the respective old triple, which is free. Thus its joint six-tip width is exactly \(w_X+w_Y\), not an arbitrary choice of rescaling. The mass inequality in the same primary paper gives \(w_X\ge8a/3\), \(w_Y\ge8b/3\), by uniform mass on each tripod's three equidistant tips.

In contrast, assuming \(a\ge b\), any exact crossing preserving the pure tripod prices requires loss from the joint width of at least
\[
 (w_X+w_Y)-w_6\ge w_Y-3(R-a)
 \ge [8/3-3(\sqrt2-1)]b>0.
\]
Here \(R-a\le(\sqrt2-1)b\) for \(a\ge b\), either by rationalizing or by monotonicity in a at fixed b. For \(b\ge a\) interchange the roles. In the unit case the three-diamond upper bound gives the stronger universal loss \(22/3-4\sqrt2>0\). The precise excluded operation is retaining the actual mixed six-party diagonal value of the additive point-amalgam choice, or that same full abstract scale, after changing the mixed wires. This is independent of whether the new construction has flat, cyclic or nonflat pages.

## 3. A nonmonomial mixed contracted tensor gives a strict gap too

In the unit case choose \(q=3\) and \(M=I+E_{12}\) over the chosen field; it is invertible in every characteristic. On the six tips let
\[
 U_M=\sum_{i,j=1}^{q} M_{ij}\,e_i^{\otimes X}\otimes e_j^{\otimes Y}.
\]
It is produced by taking a shared q-label on X plus its actual O copy and a separate shared q-label on Y plus its actual O copy, applying the local functional M at the two O-slots, then contracting O. By the actual [point-amalgam calculation, Shared-label prices equation (10.4)](https://hexagonmath.org/pdf/2612.03435v1#page=22), all invertible M of this form have price \((w_X+w_Y)\log_2 q\) in the one selected additive point-gluing character. In particular this exceeds 8 since \(w_X+w_Y\ge16/3\) and \(\log_2 3>3/2\).

In any genuine crossed price the SAME tensor has four simple-tensor terms, hence is a restriction of the full six-party diagonal of dimension four. Its price is therefore at most
\[
 w_6\log_2 4\le 8\sqrt2-4<8.
\]
This strict gap tests a nonmonomial mixed tensor, not only a binary wire or the binary six-diagonal. For general radii choose any sufficiently large integer \(q\) and \(M=I_q+E_{12}\); the point-amalgam uses \(\log_2 q\) and the universal crossed rank bound uses \(\log_2(q+1)\), so the strict positive width gap proves a similar discrepancy for a fixed finite q. No estimate for arbitrary dense M follows from this sparse rank argument.

## 4. What nonadditive old sources do and do not evade

The exact width bounds do not forbid every old compatible selection on the two pure tripods. For example the ordinary six-star metric before point-sum normalization has a genuine jointly minimum price supplied by [Shared-label prices Theorem 1.1](https://hexagonmath.org/pdf/2612.03435v1#page=1): the common width is \(C(V)=10/3\) because all six tip distances are 2 and uniform mass maximizes \(4(1-\sum p_i^2)\). Both pure tripods are actual full restrictions of this one character and each has width \(8/3\). Here \(10/3\) lies in the target's proven necessary width interval and obeys the incremental bounds. The same sparse q=3 tensor has old price at most \(20/3<8\) by rank, so the preceding point-amalgam lower obstruction does not transfer to this nonadditive source. This chooses the two pure prices as genuine simultaneous restrictions, not as arbitrary independently prescribed characters.

Similarly the already constructed 20/21 crossing source passes the width cap tests that avoid its missing pair. Neither source yields a crossing selector from width compatibility alone. Exact preservation of all old mixed tensor prices is in fact impossible if a mixed binary wire rate changes. The meaningful open possibility is to retain the pure restrictions and a selected finite compatible set of mixed invariants while changing the specified last mixed rows, all in one fresh selected character. A width in an admissible interval neither supplies that character nor proves a nonflat attachment.
