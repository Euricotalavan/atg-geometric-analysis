# R157g: necessary occupancies for 26 matches and two new exact candidate systems

Consider eight distinct noncollinear hyperbolic marks and a literal Euclidean book with at most four pages. A wire is **bad** when distances actually disagree; for purely combinatorial tests one can designate additional untargeted edges as bad. The independently verified five-collinear lemma excludes 26 matches when five sites lie on a hyperbolic line. Thus in any hypothetical 26 match, no five labels lying in two page closures can be a complete good submetric: they would unfold in one Euclidean plane and would have to be collinear, by the four-convex and strict Fermi comparison arguments. The assigned book labels must also be distinct: a coincident pair already spends a bad wire, so at least five other labels would have both distances to it matched. In the hyperbolic table those five lie on the perpendicular bisector of the pair, contradicting the five-collinear obstruction. Let \(s\) count spine labels and let the sorted positive-page counts form a nonincreasing four-tuple \(n_1,n_2,n_3,n_4\), padded by zeros.

## Page count table and exact wire masks

For every unordered pair of pages let \(U\) contain its positive labels and all spine labels. Necessarily:
- \(|U|\le6\).
- If \(|U|=6\), both (necessarily two) bad edges are contained in \(U\) and vertex-disjoint. Otherwise deleting one of its labels leaves a complete good five-set.
- If \(|U|=5\), \(U\) contains at least one bad edge.

These are necessary, not sufficient, and give the following exhaustive occupancy table of masks that pass this combinatorial screen:
\[
\begin{array}{c|l}
s & (n_1,n_2,n_3,n_4)\\
0& (2,2,2,2),(3,2,2,1),(3,3,1,1),(3,3,2,0),(4,2,1,1),(4,2,2,0),(5,1,1,1)\\
1&(2,2,2,1),(3,2,1,1),(4,1,1,1)\\
2&(2,2,1,1),(3,1,1,1)\\
3&(2,1,1,1)\\
4&(1,1,1,1)
\end{array}
\]
This finite table follows by enumerating nonincreasing nonnegative four-tuples summing to \(8-s\) and pairs of distinct unordered edges on eight labels, testing only the three bullet conditions. Reject an edge pair if \(|U|>6\) for any \(U\), if some six-set misses an edge or the two edges meet, or if a five-set misses both edges. Check \(s=0,\dots,8\). The [replay](../code/atg-r157-occupancy-mask-screen.mjs) (`node code/atg-r157-occupancy-mask-screen.mjs`) checks all 53 sorted tuples and finds 771 surviving masks counted across fixed-label tuples. The table does not require geodesic or hyperbolic search. For two example consequences, with three nonempty pages the only counts are \(3+3+2\) and \(4+2+2\), with no spine marks. In the first exactly one internal wire from each 3-page is bad: the \(3+3\) set contains both defects, and both \(3+2\) sets need one, hence the defects lie in the two separate triples. In the second both defective edges are disjoint and internal to the 4-page, by intersecting the two six-sets. These architectures are distinct from the usual four-double scheme.

## A four-spine candidate has a strict geometric aperture

For \(s=4,\ n=(1,1,1,1)\), both bad edges must be internal to the spine: every six-set has all four spine labels and two off-spine labels, and their common intersection is exactly the spine labels. The bad edges are disjoint. In order \(t_1<t_2<t_3<t_4\) of the true spine coordinates, the pairing \(\{13,24\}\) is impossible: good \(12,23,34,14\) would imply that the four hyperbolic points are collinear with these distances and then even the two allegedly bad wires agree (and four collinear spine marks plus an exact off-spine mark already give a three-axis planar contradiction).

For every pair \(C,D\) of off-spine points their geodesic crosses at
\[
 t_{CD}=\frac{h_D x_C+h_C x_D}{h_C+h_D}.
\]
Necessarily \(t_{CD}<t_1\) or \(t_{CD}>t_4\). The good spine-edge graph is \(K_{2,2}\), whose edge intervals cover \([t_1,t_4]\) because the graph is connected. If the crossing is strictly inside a good edge interval, the Euclidean two-page unfolding of \(C,D\) and that edge's endpoints is a convex quartet (their diagonals meet in their interiors). This contradicts the exact six distances. If the crossing is a spine label not interior to any chosen interval, take any incident good edge: its endpoint at the crossing and \(C,D\) form one collinear triple in the unfolding, and the other spine endpoint lies off that triple's line. Its exact hyperbolic counterpart, with saturation ensuring the triple collinear and the fourth still off the line, is impossible by strict Fermi comparison. These conditions are only geometric aperture tests, not a realization.

## Alternative reflected candidate: omit the two within-orbit wires

A different, precisely calibrated 26-target slate starts with four signed stations \(t_1<t_2<0<t_3<t_4\) straddling a book spine. Use two reflected pairs in hyperbolic Fermi positions \((b_i,\pm r_i)\), \(r_i>0\), with matched physical book points at \((x_i,h_i)\) in two separate mirror pages. The book heights \(h_i\) are **free** because the two within-orbit wires are omitted. Retain all six station and all sixteen station-to-orbit wires, and all four cross-orbit wires (both sign types). This is neither the R155 slate nor R156 S/O.

For each chosen \(r_i\), the hyperbolic foot \(b_i\) is uniquely calibrated by the two secant intercepts of \(Q_i(t)=F_{r_i}(t-b_i)-t^2-r_i^2\) as in R156. This uses exactly the same weighted-ratio existence gate: the book parameter \(h_i\) changes the side slopes but not the requirement of one common intercept. Write \(I_i\) for the common intercept and \(A_i=(m_{R,i}+m_{L,i})/4\), \(B_i=(m_{R,i}-m_{L,i})/4>0\). With \(z=w^2\in(0,1)\), station-to-orbit edges fix
\[
 x_i=-A_i/\sqrt{1-z},\qquad h_i=B_i/\sqrt z,\qquad
 I_i+r_i^2=A_i^2/(1-z)+B_i^2/z.
\]
Let \(\mathcal D_{\mp}=\operatorname{acosh}(\cosh r_1\cosh r_2\cosh(b_2-b_1)\mp\sinh r_1\sinh r_2)^2\). Then \(\mathcal D_+-\mathcal D_->0\) and the required cross-orbit gap fixes \(z=4B_1B_2/(\mathcal D_+-\mathcal D_-)\). After this value is substituted, the two intercept equations above and the single equation
\[
 (x_2-x_1)^2+(h_2-h_1)^2=\mathcal D_-
\]
are necessary and sufficient in this nonvertical reflected architecture, with this actual set of retained wires. The vertical endpoint has to be checked separately without the displayed division by \(1-z\); no claim about that endpoint is made. These equations leave three actual scalars, and a prospective solution must ensure the eight labels distinct and genuinely noncollinear.

Symmetric station times \((-v,-u,u,v)\) with \(0<u<v\) are impossible in the nonvertical slate: the unique feet are \(b_i=0\), \(A_i=0\), and \(I_i<0\) by the strictly convex secant \(G_{r_i}\) through the two positive samples evaluated at zero. Therefore \(h_i<r_i\) for both, whereas equality of the cross-orbit gap at \(b_1=b_2\) requires \(h_1h_2=r_1r_2\). This excludes symmetry of station times only. In particular neither this filter nor the R156 asymmetry filter proves absence of a free-height witness elsewhere. If a nonvertical witness had either extra omitted within-orbit wire actually match, it would give at least 27; the candidate equations themselves do not rule this out.

The finite table, strict aperture, and nonvertical free-height criterion received independent review. No new 26-wire example or exclusion of all survivors is claimed.
