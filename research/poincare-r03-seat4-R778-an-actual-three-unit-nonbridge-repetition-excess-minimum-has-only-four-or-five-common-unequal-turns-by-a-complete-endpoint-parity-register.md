# An actual three-unit nonbridge repetition excess minimum has only four or five common unequal turns by a complete endpoint parity register

This is a finite **necessary** register for a supplied actual minimum-ordinary-genus hypothetical nonstandard simply connected raw chart, not a realization result. It treats the true single K endpoint cycle, the actual common/rare cut types, and the full actual mod-two pairing. The register leaves survivors. Its useful conclusion is the exact possible number of physical common/common unequal ordinary crossings in this very low repetition-excess slice.

Assume the actual raw chart of the preceding X≥3 theorem CURRENT @11:31:11.782910Z13340B has b≥5 and exactly X=3, where X is the actual sum of (C_ij−1) over all opposite nonbridge pairs. By that theorem no-positive-bridge would force X≥|N|≥b−1≥4, and the symmetric statement holds for the negative bank. Therefore BOTH actual three-vertex cut graphs have exactly one rare bridge. All remaining b−1 roots of each bank are parallel genuine common roots, and every true spanning tree omits its rare root and one arbitrary common root. Let E be the actual single alternating endpoint cycle, with positive and negative root vertices. Let U be the physical common/common unequal support, R the set of repeated common/common pairs, and let q_ij be the actual number of unequal ordinary crossings for each such pair. We count t=sum q_ij, including repeated unequal events as separate physical crossings.

The preceding exact theorem proves:
- Every common/common pair has C_ij≥1. Every vertex incident U is incident R. No genuine one-common-root choice each sign covers U.
- A common root not incident R has zero crossing excess; both its actual K endpoint neighbors are nonrare (parallel), its whole actual common/common ordinary support has equal moving pairs, and its mod-two column or row consists of the two literal endpoint edges.
- The full mod-two pairing has zero rare row/column, and its common/common square restriction M has rank (b−2)=(b−1)−1, even parity of all row/column sums and no zero common row or column. M is the actual endpoint incidence on common vertices, toggled at each common/common cell where q_ij is odd. These are the real Heegaard cut-space relations. There is no assumption that an arbitrary formal matrix comes from a chart.

## 1. Exact possible repeated support shapes

If R has at most one edge, U is covered by a real omitted tree. If R has two edges meeting at one vertex, the same applies. If there are two disjoint repeated edges (now with C=3 and C=2), consider their two-by-two rectangle. Noncoverability by one common root per side forces the full rectangle U, because otherwise one can choose the omitted row and column leaving just an absent cell. As in the X=2 proof, the offdiagonal C=1 unequal cells must be actual physical endpoint adjacencies and have even upper pairing. Each active column has only one other potentially odd repeated cell; its nonzero cycle parity therefore requires its other actual endpoint neighbor outside the two active positive roots to be common. Otherwise that column would have at most one possible odd common entry. The symmetric argument applies to all active rows. Hence all active common roots have both endpoint neighbors common. The inactive ones do as well by zero excess. But then the actual positive rare root cannot have two distinct neighbors in the real K cycle: they would both need to be the sole negative rare root. This is impossible. This step does not depend on the exact odd count in the C=3 cell. Thus R has exactly THREE distinct edges, each C=2.

No sign can have only one active vertex (otherwise its one omitted common root covers U). Each sign has at most three active vertices. Up to separate permutations of the actual active positive (P) and negative (N) roots the complete R roster is:
- P2,N2: three cells of the two-by-two rectangle, e.g. (0,0),(0,1),(1,0);
- P2,N3: (0,0),(0,1),(1,2);
- P3,N2: (0,0),(1,0),(2,1);
- P3,N3: the three-pair matching (0,0),(1,1),(2,2).
These exhaust three distinct bipartite edges without isolated active vertices and with both sign cardinalities 2 or 3. The separate naming is just normalization of actual indices, not identification of unrelated moving sheet labels.

## 2. Compressing the actual endpoint cycle without a genus-bound assumption

Call the active common roots and the two real rare roots special. The true K endpoint cycle is alternating in sign and includes all these special vertices. Rotate it to start at the real positive rare vertex pR. Because every inactive common vertex has two true common neighbors, neither rare vertex can be adjacent to an inactive one. The cyclic arcs between consecutive special vertices consist entirely of alternating inactive vertices, of arbitrary lengths. We compress these arcs for the **mod-two necessary register only**, not by any claimed physical disk move.

For two consecutive special vertices:
- if either is rare, they are adjacent original vertices of opposite sign (no inactive allowed);
- if both are common of the same sign, the gap contains an odd positive number of inactive vertices; retain exactly one inactive vertex;
- if both are common of opposite signs, the gap either is empty (actual adjacency) or has a positive even number of inactive vertices; retain exactly two inactive vertices in the latter case.

The compression deletes successive opposite-sign pairs of inactive vertices from a longer gap until the stated minimum remains. To check exact rank preservation, at any deletion let i,j be the two consecutive inactive vertices of opposite sign. Their common pairing row and column each has exactly two odd entries, its two actual K neighbors. The pivot entry M_ij=1 is real in this necessary register, and the only elimination update is to toggle the edge joining the remaining two neighbors of that deleted pair. This new edge was absent: we retain at least one or two inactive vertices in the original nonempty gap, so at least one of its new endpoints is still inactive, and the old cycle neighbors give no such other connection. All unequal toggles are between active vertices and therefore cannot add a preexisting link to the inactive vertex. The resulting shorter mod-two matrix is exactly the compressed endpoint-cycle matrix with the SAME active-cell toggles; its rank has decreased by one while its size decreased by one. Thus nullity one, the even row/column parity, and nonzero common rows and columns are preserved. Row and column degrees along the compressed gap still equal two, and the special neighbor degree is unchanged by the replacement adjacency. None of the adjacencies between special pairs is changed by the compression. In particular the noncoverability support U and all q_ij are unchanged, as is rare adjacency. This reduces arbitrary b to a finite alternating marked-cycle roster, with no assumption that b is bounded or that the compressed rows are realized by an actual lower chart.

## 3. Complete finite q and rank register

For the four R shapes above, enumerate all cyclic orders of the named special vertices starting at pR, with gap choices as in §2. The actual compressed cycle has equal numbers of positive and negative vertices. Remove the rare row and column, and form E_c by literal shared tips of the remaining common vertices. Every R cell has actual C=2, so it contributes q∈{0,1,2}. A nonrepeated active cell has C=1; if it is not an actual endpoint adjacency then q=0, because a sole unequal ordinary crossing would give the real once destabilization. If it is an actual endpoint adjacency, allow q∈{0,1}. No inactive row or column has any q>0. These allowances are a complete **overdomain**; no planar realization of the indicated ordinary crossings is inferred.

Check in this order:
1. U={q>0} is not covered by one positive and one negative common root. Since all U vertices are active, testing these active choices suffices; omitting an inactive root cannot improve a cover.
2. The common pairing matrix M=E_c⊕(q mod 2) has even row and column parity and every common row nonzero. Rank condition below and even parity also imply nonzero columns.
3. Its F2 rank is the common matrix size minus one, equivalently the left kernel consists of zero and the all-ones vector.

A finite row record contains the complete marked compressed alternating cycle and the entire q-list over the three ordered R cells followed by all nonrepeated active endpoint cells in row-major order. All other q's vanish. Thus rare adjacency and t=sum q are literal in that record, not inferred from a number of support cells.

Two independently implemented enumerators compute the whole literal necessary output. A uses permutations of special vertices followed by allowed gap choices, ternary/binary q recursion, and Gaussian F2 elimination. B generates alternating expanded compressed words directly, with the same intrinsic rare restrictions, uses integer ternary and bit-mask enumeration, and independently tests nullity by enumerating all proper nonempty row XOR subsets. Both perform the same mathematical cover and parity criteria. They agree on the entire sorted record archive, not just counts. Across the four shapes the exact outputs are:

| P,N shape | compressed cycles | q assignments | cover rejected | parity rejected | rank rejected | surviving literal records |
|---|---:|---:|---:|---:|---:|---:|
| 2,2 | 96 | 3402 | 3162 | 234 | 4 | 2 |
| 2,3 | 528 | 25704 | 22664 | 2992 | 20 | 28 |
| 3,2 | 528 | 25704 | 22664 | 2976 | 36 | 28 |
| 3,3 | 6480 | 538164 | 325020 | 209760 | 732 | 2652 |

Every survivor of each of the first three shapes has rare roots adjacent and t=5. Among the last shape 2196 records have rare roots adjacent and t=5, and 456 have rare roots nonadjacent and t=4. No record has another t value. Thus in the supplied actual X=3 minimum chart, if rare roots are adjacent on the true single lower knot then the number of physical common/common unequal ordinary crossings is exactly FIVE; if nonadjacent it is exactly FOUR. Tail expansion of the compressed inactive gaps cannot change the conclusion because all those inactive roots have q=0.

The 2710 literal records include relabelings/reflections, and are necessary mathematical phases only. They do not certify actual branch-chart realizability or nonstandard simply connected sources. This computation does not exclude X=3. It exposes an exact small physical unequal-turn residual (4 or 5) for geometric follow-up. In the adjacent rare case these are the genuine barrier turns in the established local decoder; we did not assume bounded coverage genus or apply any minimum-coverage descent to a raw minimum.

## 4. Exact reproducibility register

Support stem: `poincare-r03-r778-seat4-X3-one-rare-physical-endpoint-parity-register-`. Exact A.js @11:35:15.339978Z2904B and B.js @11:35:15.273773Z3653B are standalone source strings evaluated with `Function(source)()()`. Exact manifest.json @11:35:37.854735Z1676B gives all paths, timestamps and byte lengths, and the seven raw-part*.txt chunks in literal concatenation order. Total raw length 294515 ASCII bytes; concatenate all seven parts without inserting separators and compare `JSON.stringify(result)` from both source runs. Fresh author reread all exact source and raw files; A 2738 ms and B 3460 ms both returned literal equality with all 2710 sorted records, not just aggregate counts. All source and support were frozen before this synthesis.

Dependencies: actual physical X≥3/zero-excess/full cut-space theorem CURRENT @11:31:11.782910Z13340B, actual weak/once criterion CURRENT @11:17:35.055987Z9771B, genuine raw connected equal-moving-pair recognition CURRENT @11:05:45.330493Z11112B. The arbitrary-length endpoint gap rank compression and complete q count are proved here. Independent WHOLE and literal A/B replay requested; no arbitrary favorable configuration or general recognition.
