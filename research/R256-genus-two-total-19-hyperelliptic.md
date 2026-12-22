# The genus-two total-19 boundary is incompatible with homology-sphere parity

In the [same actual genus-two setting and hyperelliptic quotient as the total-18 benchmark](R255-genus-two-total-18-hyperelliptic.md), suppose the splitting distance is at least three. **No integral homology sphere admits an ordered pair of complete disk systems of total geometric intersection 19.** Together with the independently audited total-18 finite-group exclusion, the simply connected high-distance lower bound is thus **20**. This is a bounded low-count obstruction, not a weak reduction from distance two or a genus-only existence theorem.

## 1. Normalize the new branch pattern

All four actual pair intersections are at least four by [Aougab–Huang, Theorem 2.17](https://msp.org/agt/2015/15-2/agt-v15-n2-p10-p.pdf#page=18), and the cross matrix of the opposite integral Lagrangians is unimodular. At total 19 the only invertible mod-two possibility is three entries five and one four: spending the excess three in partitions \(3\) or \(2+1\) has only one odd entry; \(1+1+1\) has three. Relabel the missing odd position as \((a_1,b_1)\). As before an odd pair shares one branch endpoint. The even pair cannot share both endpoints, since each of its arcs already shares a different endpoint in an odd pair and the same-side family has disjoint endpoints. Thus the quotient arcs share exactly **three** distinct points \(P_{00},P_{01},P_{10}\), with one separate end for each of \(a_1,b_1\) and one branch point unused by the entire graph. Orient the four quotient arcs as
\[
 a_0:P_{00}\to P_{01},\qquad
 a_1:P_{10}\to R,\qquad
 b_0:P_{00}\to P_{10},\qquad
 b_1:P_{01}\to S.
\]
Every opposite pair has exactly two interior crossings. These position and orientation choices are merely conventions on the actual marked sphere.

## 2. Exact variant of the ribbon and branched-cover computation

The [integer runner](R256-genus-two-total-19-hyperelliptic-exact-check.mjs) uses the same six interleavings on each arc, four partner-order bits and seven local sign bits (fix one sign by global reflection) as the total-18 proof. There are again \(2,654,208\) oriented candidates. This time the full connected graph has thirteen vertices and twenty edges, so the sphere test is nine oriented face cycles; precisely 2655 rows pass. Place the sixth unused branch point in each of these nine actual faces in turn. For any selected opposite pair, merge the full sphere face sides across all edges of the omitted arcs, and read every unused marked branch location in its respective resulting face. The marked branch point unused by the full quartet is read in its chosen original face. Filling of the lifted pair requires all unused marked points to lie in distinct resultant faces, exactly as in the total-18 proof. There are eight normalized sphere ribbon and branch-face placements that pass the four filling tests.

The double-cover edge-sheet equations use the same previous-dart toggle at the five actual marked graph vertices. The unique full face containing the unused branch point now has right-hand side one, not zero: a loop around just this puncture exchanges sheets, so the disk with one branch point has one lifted face with twice the boundary length. All other full face equations have right-hand side zero. The computed cover has seventeen face cycles, forty edges and twenty-one graph vertices; the additional branch is inside its one doubled face. The remaining four-by-two local sheet rules are unchanged. At \(P_{00}\) both oriented lifted curves leave on their chosen start sheet zero, giving sign \(+1\). At \(P_{01}\) the forward \(a_0\) ends while \(b_1\) starts; at \(P_{10}\) the forward \(b_0\) ends while \(a_1\) starts. At such an end, the oriented **outgoing** continuation of its lifted curve is on the sheet opposite the forward arrival sheet. Thus in the branch cyclic link \(a^0,b^0,a^1,b^1\) the sign is positive when the arrival sheet is one, and negative when it is zero. Interior contributions are again twice the signed quotient crossing modified by the relative forward sheets. This computes the true signed integral intersection matrix, not just its parity.

In the eight rows, the signed matrices listed as \((a_0b_0,a_0b_1,a_1b_0,a_1b_1)\) and their determinants are respectively
\[
\begin{array}{c|r}
(5,5,-5,0)&25\\
(5,3,-1,0)&3\\
(5,-5,-5,0)&-25\\
(5,1,3,0)&-3\\
(-3,-5,-5,-4)&-13\\
(-3,-5,-5,4)&-37\\
(5,-5,-5,0)&-25\\
(5,-5,-5,0)&-25 .
\end{array}
\]
None is unimodular. Changing sheet gauge or choosing the opposite curve orientations cannot change the absolute determinant. This excludes total 19 for the asserted integral homology-sphere diagrams. It does not make any assumption about realizing lower intersections by changing complete systems, nor about a finite orbit search in an arbitrary fixed splitting.

Replay from repository root: `node research/R256-genus-two-total-19-hyperelliptic-exact-check.mjs`.
