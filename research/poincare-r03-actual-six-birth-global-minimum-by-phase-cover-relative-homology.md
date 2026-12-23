# Exact minimum six arbitrary-stem births in the actual strong rational genus-two fixture

The genuine [strong rational genus-two diagram](poincare-r03-actual-strong-rational-genus-two-square-birth-old-face-merger.md) with group \(\operatorname{Dic}_3\) has **minimum six** conjugate target-square additions for merging any two distinct old physical faces. The known six-word roster gives the upper bound. The lower bound below covers every arbitrary stem, either orientation, every choice of square color and every pair of old faces. This concerns the folded punctured carrier, not a geometric movie or a decrease of the signed root quota: the full marked-cover computation in the source proves the quota stays fourteen. The actual manifold is rational, not integral, and the joint map is not onto.

## 1. The arbitrary-stem lower certificate

Let \(F=F_A*F_B\), \(p:F\to P=F_A\times F_B\) be the quotient capping the commutator rectangles, and \(G\) be the actual old based immersed graph with subgroup \(H\le F\). Put \(P_0=p(H)\) and \(L=p^{-1}(P_0)\). The pointed \(L\)-cover \(Y^1\) of the signed rose is exactly the graph of the pointed \(P_0\)-cover of the filled rose product. Write \(j:G\to Y^1\) for the based map. Take the quotient vector space
\[
 \mathcal V=C_1(Y^1;\mathbb F_2)\,\big/\,j_\# Z_1(G;\mathbb F_2).
\]
No boundaries from caps are taken in this quotient. Let \(s_v\) be any old physical path from the base to face \(v\). For faces \(u,v\) with the same \(Y^1\) phase define \(w_{uv}=[j_\#s_u+j_\#s_v]\in\mathcal V\); this uses a cycle in the saturated graph and is independent of the two chosen old paths. At every phase and for every A/B color pair let \(c_{\mathrm{phase},i,j}\) be the class in \(\mathcal V\) of its unit square boundary in \(Y^1\).

Consider a roster of \(k\) arbitrary conjugates of oriented target-square words and its joined subgroup \(H^+\). Each added conjugate has trivial \(p\)-image, so \(H^+\le L\). If two old faces identify in the folded core of \(H^+\), they already have the same phase in \(Y^1\). Moreover the old path word \(s_us_v^{-1}\) is now a based loop in the joined graph and hence represents an element of \(H^+\). In the saturated rose cover every word from \(H\) contributes an old cycle class, zero in \(\mathcal V\). An added generator \(t r_{ij}^{\pm1} t^{-1}\) contributes exactly one of the displayed square columns: start the rectangle at the actual endpoint of the lifted stem \(t\); it closes there, since \(p(r_{ij})=1\), and the outward and returning stem chains cancel. A change of cyclic phase just registers the same column from its positive A-then-B corner. Thus \(w_{uv}\) is a sum of at most \(k\) phase/color columns over \(\mathbb F_2\), even if a word uses any generator many times. This is only a necessary condition, but it is entirely independent of the lengths, overlaps, or readability of the stems.

For a finite-index \(P_0\), the vector space, columns, and distance from zero to any \(w_{uv}\) in their addition graph are finite and exact. In the jointly onto case the saturated rose is the original rose and its square boundary 1-chains all vanish; the present certificate by itself cannot obstruct that case.

## 2. Exact lower bound for the physical \(\operatorname{Dic}_3\) diagram

Use the [standalone replay](poincare-r03-actual-six-birth-global-minimum-by-phase-cover-relative-homology-check.js), which constructs the spherical port diagram and folded physical graph from their literal data, then evaluates the marked groups and computes in \(\mathbb F_2\) by exact bit operations. With the numbering \(t^ks^\epsilon\leftrightarrow k+6\epsilon\) of the source, the twelve actual old face phases are
\[
 (0,11,3,1,9,7,2,8,6,4,2,7).
\]
Thus the only phase-eligible pairs are \((5,11)\) and \((6,10)\). The saturated graph has twelve vertices and forty-eight oriented positive edges. Number their basis vectors by \(4v+\lfloor \ell/2\rfloor\), with \(\ell=0,\ldots,7\) in signed-letter order \(\mathtt{aAcCbBdD}\), using the positive edge's source phase \(v\) also when it is traversed backward. An A step multiplies the phase on the left by its inverse in \(\operatorname{Dic}_3\), a B step on the right by its marked image. The replay checks both orientations of the old phase registration.

Choose a physical old spanning tree and push its edge-based fundamental cycles to the saturated graph. These generate the actual old image \(j_\# Z_1(G;\mathbb F_2)\); exact highest-bit elimination gives rank seventeen. In the resulting fixed quotient coordinates both possible merger classes reduce to the nonzero hex word \(\mathtt{550}\). The forty-eight phase/color columns reduce to thirty-four nonzero column occurrences and thirty-two distinct nonzero vectors. Breadth-first addition by all these vectors has consecutive exact layer sizes
\[
 1,\quad32,\quad487,\quad4646,\quad30592,\quad137682,\quad369305
\]
for radii \(0,\ldots,6\). The class \(\mathtt{550}\) is first reached at radius six. This is not a cutoff on group words: every arbitrary conjugate contributes just one of the forty-eight columns by §1. Hence no roster of at most five additions can identify any two distinct old physical faces. The original exact six-conjugate roster identifies the two pairs, as independently verified in its actual folded graph. This proves sharpness. The parity witness at depth six need not itself lift to a geometric or even an algebraic six-word merger; the separate supplied six-word roster is the upper certificate.
