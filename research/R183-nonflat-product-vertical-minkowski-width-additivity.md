# Exact vertical Minkowski width increments on a genuine product

**Lemma.** Let Y×R^m have one genuine compatible spectral price, and let A be any nonempty finite set of actual points in the product (its base coordinates may differ). If K is a nonempty compact Euclidean polytope in the displayed Euclidean factor, then
```
W(A+K) = W(A)+W_E(K).
```
Here A+K means the union of the translates of K based at the factor coordinate of each a∈A while its Y coordinate stays fixed; for a finite width computation use the finitely many translates of the vertices of K. Adding or deleting the remaining points in those factor convex hulls is free. W_E is the Euclidean mean width normalized to equal a segment's length. No given product decomposition of the spectral functional, or projection inequality for base moves, is assumed.

Scale logarithms consistently so that W is the physical price of a binary diagonal. Every common vertical translation preserves genuine prices: joint convexity makes a translated placed tensor price a convex function along the entire translation line, and transport to a common site translated by the same vector bounds it uniformly. Ordinary diagonal monotonicity, submodularity on intersecting sets, and copying in actual convex hulls follow from the primary spectral geometry. The Euclidean mean-width identity holds on each complete factor fibre.

**Upper estimate.** List the vertices k_1,…,k_s of K and fix a_0∈A. For L≥1, first supply one common diagonal on each translated copy A+Lk_j, costing W(A) each. Supply one additional diagonal on the s points a_0+Lk_j in the single Euclidean factor fibre, costing L W_E(K). At each such anchor equate its two label indices by a local contraction and retain one copy at every required site. This supplies the common diagonal on A+LK; at collisions tensor slots remain separate until the local identification. Thus W(A+LK)≤s W(A)+L W_E(K). Regard all s copies of the slots of A as a fixed-arity diagonal whose position interpolates from the placements at A to those at A+LK by actual pure factor segments. At the initial endpoint duplicate slots locally, so the price is W(A). Joint price convexity at fraction 1/L yields
```
W(A+K)≤W(A)+W_E(K)+(s−1)W(A)/L.
```
Let L grow. This upper estimate applies to any mixed A and any vertical polytope.

**Lower estimate for segments and triangles.** Write I=[0,v], ̄A_j=A+jv. Width of A+[0,nv] equals width of the union of the n+1 slices ̄A_0,…,̄A_n by free copies on each true vertical segment. Append ̄A_{j−1}∪̄A_j with its common overlap ̄A_{j−1}; submodularity and translation invariance give
```
n‖v‖ ≤ W(A+[0,nv]) ≤ W(A)+n(W(A+I)−W(A)).
```
The first bound is the diameter of a single translated segment. Thus lower and upper estimates agree for every segment, and induction proves additivity along all sums of segments, in an arbitrary mixed base A. For a vertical triangle T, the difference body T+(−T) is, up to translation, a sum of its three oriented edge segments, and W_E(T+(−T))=2W_E(T). Apply the upper inequality at the mixed base A+T with polytope −T:
```
W(A)+2W_E(T) = W(A+T+(−T)) ≤ W(A+T)+W_E(T).
```
The original upper estimate gives equality for T, and hence for arbitrary finite Minkowski sums of scaled triangles.

**General K.** By [Euclidean geometry, Lemma 5.4, p.27](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=27), for each ε>0 there are Minkowski sums of scaled Euclidean triangles P_+,P_- such that K+P_- and P_+ are within Hausdorff distance ε. For any two such nearby vertical polytopes U,V, contain each in the other plus ε times a fixed Euclidean cube containing the unit ball. Monotonicity under actual factor convex hulls and the proved cube additivity bound |W(A+U)−W(A+V)| by ε W_E(cube). Since adding P_- to the mixed base A+K is already additive, this comparison gives
```
W(A+K)−W(A) = W_E(P_+)−W_E(P_-) + O(ε).
```
The ordinary Euclidean support integral makes the right side W_E(K)+O(ε), proving the result.

In particular the same identity applies to the actual ambient parallel sets obtained by optimal-free-track localization. It only controls a common Minkowski addition in the displayed factor. It does **not** yet show W(A)≥W_E(proj_R^m A), a price-nonincreasing projection of arbitrary external points onto the old product, or the missing controlled-vector rate for a curved epigraph.
