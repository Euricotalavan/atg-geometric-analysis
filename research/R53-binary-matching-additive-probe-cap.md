# R53: Binary perfect-matchings do not give an additive exclusion of the eight-point table

Use the center-deleted hyperbolic table of [R52](R52-center-deletion-hilbert-point-gluing-obstruction.md). On the same eight parties let a matching tensor \(T_M\) be the product of four binary identity wires on the edges of a perfect matching \(M\), with separate local legs as usual. We prove that every actual restriction
\[
 T_M\preceq T_{M_1}\oplus\cdots\oplus T_{M_k}
\]
passes the candidate price comparison
\[
 2^{d(M)/s}\le \sum_{i=1}^k 2^{d(M_i)/s}
 \qquad\text{for every }s\ge16/3,
\quad d(M)=\sum_{uv\in M}d(u,v).
\]
The restriction may use arbitrary partywise local maps. This is a statement about this tensor family, not a spectral realization or an assertion about arbitrary wire products or nonmatching resources.

## The two-summand structure

A transversal of \(M\) chooses one endpoint of each edge. On its \(4|4\) flattening \(T_M\) has rank \(2^4=16\). A matching resource that does not cross that cut on every edge has at most two crossing edges, because the number crossing a balanced cut is even. Its flattening rank is at most 4. Thus in a two-summand restriction at least one summand must fully cross each of the 16 transversals. In a one-summand restriction the single summand must do so. This is necessary by flattening subadditivity and rank monotonicity under the grouped local maps (regardless of the field).

Overlay \(M\) and a resource matching \(N\), with a common edge counted twice. The connected components are alternating cycles. A transversal of \(M\) is crossed by all of \(N\) exactly when its sides properly two-color every overlay cycle. There are two choices per cycle. If \(N\ne M\), there are at most three cycles, so at most eight such transversals. Equality requires exactly one alternating four-cycle and two doubled common edges.

Thus a nontrivial two-summand cover consists of two sets of eight transversals, disjoint. Each eight-element set is one parity constraint on the transversal choices for the two edges of \(M\) in the four-cycle. Two constraints on different edge pairs are consistent: the corresponding two distinct nonzero linear forms over \(\mathbb F_2\) are independent. To be disjoint they must use the same pair and opposite parities. Consequently the two resources are the two alternate swaps on those four vertices, with the other two edges of \(M\) unchanged. This is a necessary classification, not a claim that every cover gives a restriction. An [exact enumeration](../experiments/check-r53-matching-covers.mjs) independently checks all 105 target matchings and 630 unordered nontrivial two-resource covers.

Cancel the common price factor. The remaining three quantities \(p,q,r\) are the pair-distance sums of the three matchings of four sites, with \(p\) for the target. By taking the two possible two-edge paths for each of its edges and averaging the triangle bounds, \(p\le q+r\). Also \(p\le8\), since the metric has diameter 4. Hence \(p/s\le2\), and
\[
2^{q/s}+2^{r/s}\ge 2^{1+(q+r)/(2s)}\ge2^{1+p/(2s)}\ge2^{p/s}.
\]
This verifies the candidate comparison. If a summand equals the target no calculation is needed, and the one-summand only case is exactly that trivial one.

## Three or more summands

Every wire between distinct labels has length at least 1, so every matching has total at least 4. A cross wire is at most the sum of its endpoint radii, by the triangle inequality through the hyperbolic center, even though that center is not a tensor party. The same bound holds for an axial wire. Thus any matching has total at most the sum of all eight radii, which is 12. For \(s\ge16/3\), \(2^{8/s}\le2^{3/2}<3\), so three resource terms already dominate the largest possible target price. This proves the claim for every number of summands.

The result uses wires meeting both inner axes, so is not a consequence of the seven-point support argument in R51. It eliminates one natural additive probe class. Larger or nonmatching resources, and combinations on both sides of a comparison rather than this single-target class, remain outside its scope. No Lean formalization is claimed.
