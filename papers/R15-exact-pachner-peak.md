# R15 · Exact edge-cost barrier for a known triangulated sphere

**Theorem.** Let \(K_0\) be the boundary of the four-dimensional cross-polytope, with opposite label pairs \(\{i,i+4\}\) for \(i=0,1,2,3\). Assign a fixed nonnegative weight \(w(e)\) to every pair of its eight vertex labels. For a triangulation \(K\), set \(W(K)=\sum_{e\in K^{(1)}} w(e)\), summing over edges. Consider legal simplicial Pachner paths to a four-simplex boundary on any five retained labels, without any vertex insertion. Then
\[
 \min_{\text{such paths }(K_t)}\,\max_t\bigl(W(K_t)-W(K_0)\bigr)
 =\min_{0\le i\le3} w(\{i,i+4\}).
\]
In particular the peak is positive only if all four opposite pairs have positive weight. The number of tetrahedra similarly has exact minimal peak 17, starting from 16.

## Proof

Every initial edge belongs to four tetrahedra and every vertex to eight. This rules out the two decreasing moves: a \(3\to2\) move requires a degree-three edge and \(4\to1\) requires a vertex incident to precisely the four tetrahedra of the requisite star. Insertions \(1\to4\) are excluded. Any first move is therefore \(2\to3\). Each triangular face selects one vertex from three different opposite pairs, so its two adjacent tetrahedra have the two opposite vertices of the remaining pair as apices. Those vertices were not connected. Their new edge is the only change to the edge set in that move. This proves the lower bound and also shows that all \(4\cdot2^3=32\) first moves are legal, eight for each opposite pair.

For the upper bound, the [R01 certificate](R01-pachner-barriers.md) begins by adding edge \(\{3,7\}\). Read its succeeding edge differences:
\[
 +37,\quad -45,\quad -46,\quad -\{14,24,34,47\},\quad
 -56,\quad -\{05,25,35,57\},\quad -\{06,16,36,67\}.
\]
The terminal facets bound the simplex on \(\{0,1,2,3,7\}\). Thus after the first move the edge sets are nested by deletion, so the weight never increases again. A permutation of the four pairs carrying \(\{3,7\}\) onto a cheapest pair, optionally interchanging vertices within pairs, preserves the initial complex and transports this whole legal sequence. The weights themselves are not assumed symmetric: the path changes which edge is added, while the weights stay fixed on the target labels. Moving the terminal simplex is allowed. The tetrahedron counts along the replay are \(16,17,16,15,12,11,8,5\), which attains the separate tetrahedron peak bound.

## Tests and scope

The [reproducible finite test](../experiments/check_pachner_peak.mjs) verifies the 32 opening moves, the four descending choices after each first move, and the edge changes and terminal facets of the certificate. A second independent bit-mask audit ran all 384 label symmetries of the construction. These are finite controls. R01's fixed-placement ATG edge-length specialization is an instance with nonnegative weights. The theorem does not extend to arbitrary re-embedding or changing weights, non-simplicial identifications, or a prescribed terminal simplex. For example, prescribe the terminal simplex on labels \(\{0,1,2,3,7\}\) and set only \(w(\{3,7\})=1\), with all other weights zero. The minimum opposite weight is zero but the terminal cost increase is one; R01 attains that constrained peak. It supplies an exact local barrier **on an already known sphere**, not an existence result for unknown simply connected manifolds. A [Lean 4.19.0 audit](https://github.com/Euricotalavan/atg-geometric-analysis/actions/runs/50598652930) at source commit `e2f03a3811d3802d14de82d19d93ce17a65b6454` checks the opening census and four seven-step transported paths without axioms. `S1Cap.cap_iff` checks the abstract ordered-cost argument given its trace hypotheses and uses standard `propext`. The paper supplies the connection from the discrete paths to geometric move legality and real edge weights; it is not one end-to-end Lean theorem.
