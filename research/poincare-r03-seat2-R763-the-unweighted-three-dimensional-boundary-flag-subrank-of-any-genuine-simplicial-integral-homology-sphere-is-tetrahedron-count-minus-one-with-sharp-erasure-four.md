# The unweighted 3D Tomov boundary-flag subrank of a genuine simplicial integral homology sphere is tetrahedron count minus one, with sharp erasure four

R763 quantitative strengthening of the independently checked 3D cographic flag calculation @04:11:02.941495Z6821B. Supply ANY genuine finite **abstract simplicial complex** triangulation of a connected closed orientable integral homology 3-sphere Q. In particular adjacent tetrahedra are distinct and two distinct simplices share at most a single face; no Δ-complex repeated-face self-identifications allowed unless first genuinely subdivided to such a simplicial complex. Let G be the actual dual adjacency graph, vertex set D of n actual tetrahedra and edge labels E of true triangles. Form the unweighted Tomov rank-one middle-slice tensor with A=∂₂ edge-by-triangle and B=∂₃^t tetrahedron-by-triangle as in that prior proof. Then over every field, and for the unit-weight integral tensor, its subrank equals n−1. Furthermore at most three erased middle triangle labels never reduce this subrank, and the sharp minimum number of erasures that can reduce it is four; among sets of four erased labels, reduction occurs exactly for actual minimum dual edge cuts that disconnect G. This result needs only integral homology-sphere condition, not SC or standard Q. It sharpens the limitation that this particular unmarked boundary-flag subrank cannot provide a 3-sphere recognition or geometric destabilization theorem.

## 1. Actual simplicial 4-edge-connectivity

Every true tetrahedron has four distinct triangle faces, each with exactly one other incident tetrahedron (closed genuine simplicial manifold), so its dual graph is connected and 4-regular, without loops. For any nonempty proper subset of actual tetrahedra, its mod2 simplicial 3-chain has boundary equal to the actual dual cut: precisely those triangle labels with one incident tetrahedron on each side. The cut is nonempty by connectedness and its boundary as a mod2 simplicial 2-chain vanishes because ∂²=0. Every nonzero simplicial mod2 2-cycle has at least four actual triangle simplices: pick one triangle in its support; each of its three distinct edges must lie in another triangle of that support by parity, and no single distinct triangle can share two edges with the picked one (those would determine the same three vertices and hence the same abstract simplex). Thus at least three other distinct triangle labels exist. So every nontrivial actual graph edge cut has size≥4. The cut of the four edges incident to one tetrahedron realizes size4, hence the true minimum cut size is 4. This proof concerns actual simplicial faces, not a dual graph guessed from a matrix, and explains why a Δ-complex with self-identified faces is excluded.

For any set R of removed graph edges with complementary spanning graph having c≥2 connected components, every component vertex set is a nonempty proper subset, so summing its true cuts gives at least 4c. All intercomponent edges were removed, each counted twice, so |R|≥2c. We use this simple inequality below. It is not applied when c=1.

## 2. Exact unweighted subrank and two actual root choices

The earlier 3D flag theorem gives rank functions over any field
  r_A(J)=|J|+1−c(G\J),
  r_B(J)=n−c(D,J),
since H₂(Q;k)=0 makes ker A actual gradients on the dual graph, and B actual graph incidence. Tomov Lemma4.1 (primary https://hexagonmath.org/pdf/2612.06018v1, p13, verified arbitrary rank-one slices) gives for full active labels E
  Q_k=sr_k=min_{J⊂E} ( |J|+1−c(G\J) + n−c(G\J) )
       =n−1+min_J( |J|−2(c(G\J)−1) ).
For c=1 the final term is ≥0, and for c≥2 the cut inequality |J|≥2c makes it ≥2. Equality at J=∅. Thus Q_k=sr_k=n−1 regardless of the further actual fundamental group or attaching data of this IHS triangulation. By the previous exact integral left inverse proof for common cographic/graphic independent sets, the same unweighted integral subrank holds (rational upper bound). Matroid intersection also gives a real forest I of n−1 physical dual edges whose complement is connected, so I is a genuine dual spanning tree and its complement contains another genuine edge-disjoint dual spanning tree. These are actual distinct root omissions in the true dual handlebody, not destabilizing pairs.

## 3. Sharp erasure threshold

Let R⊂E be any erased labels, k=|R|, S=E\R active. For each J⊂S write
  c₁=c(G\J),    c₂=c(G\(J∪R)).
Then c₂≥c₁ and the actual tensor minmax for this active support is
  min_{J⊂S}( n+1+|J|−c₁−c₂ ).
Thus it is ≥n−1 if and only if every J satisfies |J|≥c₁+c₂−2. It never exceeds n−1 since r_B(S)≤n−1.

Suppose first k≤3.
* If c₁=c₂=1, the inequality is immediate.
* If c₁=1,c₂≥2, the actual component-cut inequality for J∪R gives |J|+k≥2c₂, hence |J|≥2c₂−3≥c₂−1=c₁+c₂−2.
* If c₁≥2, then also c₂≥2. The actual inequalities |J|≥2c₁ and |J|+k≥2c₂, added, give |J|≥c₁+c₂−k/2≥c₁+c₂−2.
Therefore no at-most-three erasures reduce subrank.

Now k=4 and assume S is connected. The two-component-count argument for c₁≥2 and the case c₁=c₂=1 remain unchanged. If c₁=1,c₂≥3, |J|≥2c₂−4≥c₂−1. If c₁=1,c₂=2, we need merely |J|≥1, which follows because S is connected (if J empty then c₂=1). Thus every size-four erasure with connected complement retains subrank n−1. Conversely, if S disconnected, choose J=∅ in minmax to get rank≤n−c(S)<n−1. The four edges at one tetra vertex disconnect it, giving a genuine sharp erasure set. By 4-edge-connectivity such size4 disconnecting sets are precisely the genuine minimum cuts. This proves the sharp criterion. Integral common-forest subrank for a retained unit-weight support agrees by the same integral-primitivity and rational upper bound as in the previous note, so this erasure criterion also holds there. Arbitrary nonunit weights require the separate actual divisibility analysis and are not covered by the integral unit claim.

The result further restricts what this particular 3D flag observable measures: its unweighted full subrank depends only on tetrahedron count for all genuine simplicial integral homology spheres, and its first erasure threshold is fixed by the actual simplicial local cycle condition. Other tensor functionals may retain additional data; no classification conclusion about them. These are true combinatorial/root-omission resources, not actual once intersections, weak disks, or proof of standardness. Independent hostile WHOLE requested.
