# An integral-homology-circle surface bundle has only separating invariant reduction curves

Let \(\Gamma\) be a genuine finite connected graph, allowing loops and multiple edges, with a graph automorphism \(\sigma\) fixing a specified vertex. If
\[
            \operatorname{coker}(I-\sigma_*:H_1(\Gamma;\mathbb Z)
                                  \longrightarrow H_1(\Gamma;\mathbb Z))=0,
\]
then \(\Gamma\) is a tree. In particular let \(F\) be a genuine compact connected orientable surface with a distinguished boundary circle preserved by a genuine homeomorphism \(f\), and suppose its actual mapping torus \(X_f\) has \(H_1(X_f;\mathbb Z)=\mathbb Z\). Every finite disjoint multicurve of genuine interior simple closed curves preserved as a set of isotopy classes by \(f\) consists entirely of separating curves.

The point is the **integral** zero-cokernel condition and the actual fixed graph vertex. A rational \(H_1\)-vanishing invariant-space condition alone need not suffice. No assertion about an arbitrary knot exterior being fibred is made.

## 1. The invariant integral boundary map of a rooted graph

Subdivide each actual edge at its midpoint, including loops and parallel edges. The graph action carries old vertices to old vertices and new midpoint vertices to new midpoint vertices. Consequently it has no edge inversions on the subdivided graph, and the specified fixed vertex is still fixed. The subdivision induces the equivariant integral isomorphism on \(H_1\); thus the asserted cokernel remains zero. From now on use this subdivided graph. Orient each edge consistently within each orbit, for instance from its old vertex toward its midpoint, so the action permutes the chosen oriented edges, without signs. It also permutes vertices. Because the graph is finite, its permutation action is finite.

Write \(r\) for the fixed vertex, \(C_0^0\) for the kernel of augmentation \(C_0(\Gamma;\mathbb Z)\to\mathbb Z\), and \(\partial\) for the genuine cellular boundary of oriented edges. Connectedness gives the equivariant integral exact sequence
\[
       0\longrightarrow H_1(\Gamma;\mathbb Z)\longrightarrow
         C_1(\Gamma;\mathbb Z)\xrightarrow{\partial} C_0^0
         \longrightarrow0 .
\]
The stated vanishing cokernel says \(I-\sigma_*\) is surjective on the finitely generated free abelian \(H_1(\Gamma;\mathbb Z)\), hence an isomorphism; in particular its invariant sublattice is zero. The induced boundary on invariant chain subgroups
\[
                    \partial:C_1^\sigma\longrightarrow (C_0^0)^\sigma
\]
is an integral isomorphism. Indeed if \(z\in(C_0^0)^\sigma\), take \(c\in C_1\) with \(\partial c=z\). Then \(c-\sigma c\in H_1(\Gamma;\mathbb Z)\). By the stipulated surjectivity it equals \(b-\sigma b\) for a cycle \(b\). Hence \(c-b\) is invariant and has the same boundary \(z\). This proves surjectivity of the displayed invariant boundary. Its kernel vanishes because the invariant sublattice of \(H_1(\Gamma)\) is zero.

An integral basis of \(C_1^\sigma\) consists of the sum of the consistently oriented edges in each actual edge orbit. An integral basis of \((C_0^0)^\sigma\) consists of
\[
                       z_V=\sum_{v\in V}(v-r)
\]
for each actual vertex orbit \(V\ne\{r\}\). Indeed a vertex invariant chain has constant integer coefficients on individual orbits, and its augmentation-zero condition determines the coefficient at the fixed vertex \(r\) uniquely from all other orbit coefficients. Thus the number of edge orbits equals the number of vertex orbits minus one. The actual quotient graph is connected (project any path) and has precisely those numbers of edges and vertices, with loops and multiple edges counted separately. It is therefore a tree.

Now orient the entire edge orbit for each edge of this quotient tree from its parent vertex orbit toward its child vertex orbit, beginning at the root \(\{r\}\). This merely changes signs of some previous basis elements and preserves the permutation property of the graph action. For an actual edge orbit \(L\) with parent orbit \(U\) and child orbit \(V\), its sum has boundary exactly
\[
                   \frac{|L|}{|V|}\,z_V
                        -\frac{|L|}{|U|}\,z_U,
\]
with \(z_{\{r\}}=0\). Each quotient endpoint count is constant on the indicated vertex orbit by equivariance. Both indicated ratios are therefore positive integers: the orbit of an edge maps onto its endpoint orbit, with equal-size fibres. The root convention is valid because the two endpoint sums have the same augmentation \(|L|\). This formula is for the actual orbit sums, not normalized averages.

Order the nonroot vertex orbits by increasing depth in the rooted quotient tree, and order the edges by the corresponding child vertex. The invariant boundary matrix is triangular, with diagonal coefficients \(|L|/|V|\) in these bases, since the only possible off-diagonal term in a column is its parent at strictly smaller depth. Its integral determinant has magnitude one by the actual isomorphism proved above. Thus every positive diagonal coefficient equals one. Summing \(|L|=|V|\) over all quotient tree edges gives
\[
                     \#E(\Gamma)
                        =\sum_{V\ne\{r\}} |V|
                        =\#V(\Gamma)-1 .
\]
The actual subdivided graph is connected, so it is itself a tree, not merely a graph with tree quotient. Suppressing the added degree-two midpoint vertices gives the same conclusion for the original actual graph.

The fixed root and the integer, rather than rational, determinant are essential to this elementary argument: the invariant boundary of the sum of a transitive pair of parallel edges to one fixed child, for example, has child coefficient two, not one.

## 2. Apply the lemma to an actual invariant cut of a surface

Take the actual surface \(F\), its distinguished \(f\)-invariant boundary circle, and the genuine pairwise disjoint multicurve. If the multicurve was supplied as preserved isotopy classes, choose disjoint actual representatives and isotope \(f\) in the interior to preserve their union as a set. This standard isotopy of a finite embedded multicurve changes the return by isotopy and does not change the actual boundary marking of its mapping torus. The connected components of the actual cut surface are the vertices of a genuine dual graph \(\Gamma\), with one edge for each original cut curve, joining its two adjacent components (a loop if both coincide). The graph is connected. Its vertex containing the distinguished boundary is fixed by \(f\). The actual \(f\) permutes this graph, possibly reversing some edges before subdivision; call its graph automorphism \(\sigma\).

Collapsing the actual cut-surface regions to vertices and each of the actual intervening annular collars to its transverse edge specifies a continuous map \(F\to\Gamma\). It is surjective on integral \(H_1\): given a closed edge path in the graph, follow the specified actual annular crossings, and in each actual connected cut-surface component join the incoming and outgoing collar endpoints by a path entirely in that component. Closing the initial and final endpoints in the same component gives a genuine loop in \(F\) projecting to the chosen graph loop. This does not require the chosen joining paths to be disjoint. Such paths generate the graph's first homology.

The induced homomorphism on first homology is equivariant for \(f_*\) and \(\sigma_*\), even if the chosen annular collars were not literally invariant. To see this directly, a transverse loop's class in the graph is the signed chain of its successive crossings of the cut curves, after collapsing its portions inside the components. The actual homeomorphism carries each curve and each component to the indicated curve and component, with the proper reversal of edge orientation if its two sides are exchanged. It therefore reads precisely the automorphism of that graph chain. In particular the equivariance is on the true integral homology maps.

The actual mapping torus homology sequence gives the split exact first-homology description
\[
 H_1(X_f;\mathbb Z)\simeq
  \mathbb Z\oplus\operatorname{coker}(I-f_*:H_1(F;\mathbb Z)\to H_1(F;\mathbb Z)),
\]
where the first factor is the genuine primitive circle degree. The supplied integral \(H_1(X_f)=\mathbb Z\) makes the latter cokernel zero. The actual equivariant surjection \(H_1(F)\to H_1(\Gamma)\) therefore gives zero graph cokernel as well: lift any graph class, write its lift as \((I-f_*)\) of another class, and project equivariantly. With the root fixed, §1 proves that the dual graph is a tree.

Finally, an individual actual cut curve separates \(F\) if and only if its edge is a bridge in this dual graph. Indeed cutting only that curve is the same genuine cut surface as cutting on all curves and then rejoining along the other edges, so its connectedness is precisely that of the graph with the one edge deleted. The tree result makes every edge a bridge. Thus all the actual curves are separating.

In particular this is applicable to any canonical reduction system of an actual one-boundary homology-circle surface bundle (using actual invariant disjoint representatives). It does not require irreducibility of the characteristic polynomial, genus restrictions, or a geometric recognition theorem.
