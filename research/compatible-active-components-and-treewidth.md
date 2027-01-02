# Compatible active components in physical clasp graphs

Let $Q$ be a hypothetical irreducible closed orientable simply connected three-manifold other than the standard sphere, of Heegaard genus $G\ge3$. Take any pure rational planar presentation with nonzero meridian weights and individual embedded spanning disks meeting only in disjoint clasps without triple points. Use the physical multigraph $\Gamma$ of these disks, one edge per clasp. Its simple support is connected by the [weighted tree identity, §3](poincare-r03-seat4-R832-an-actual-one-hit-disk-in-a-rational-planar-minimum-gives-a-same-source-meridian-euclidean-move-and-unit-weighted-page-cap-deletion.md). Use simple support for connectivity and treewidth, and physical multiplicities for cycle rank $\beta=|E|-|V|+c$, with $c$ the number of components. No extremum over disk systems or charts is needed.

For a label set $D$, write $Y(D)$ for the closed manifold obtained by capping exactly the page rims in $D$, keeping all other original meridians. Our input is the [mixed prime allocation of R832](R832-determinant-free-cap-budgets-mixed-prime-allocation-and-central-block.md). It gives one active component after each choice of up to three omissions. We compare these choices by using the same marked operation $Y(D)$ wherever the same component occurs.

**Theorem 1.** There is a family of vertex sets $\mathcal D$ such that for every $A\subseteq V(\Gamma)$ with $|A|\le3$ exactly one component of $\Gamma-A$ belongs to $\mathcal D$. Write $C_A$ for that component and also for its vertex set. Then

1. If $A\subseteq A'$ and $|A'|\le3$, then $C_{A'}\subseteq C_A$. Omitting additional vertices outside $C_A$ leaves $C_A$ unchanged.
2. Every active component satisfies
$$
\beta(C_A)\ge G+2(3-|A|),\qquad
\operatorname{tw}(C_A)\ge 3-|A|. \tag{1}
$$
3. In particular the graph contains a $K_4$ minor. Its [active central block](poincare-r03-seat4-R835-every-actual-minimum-clasp-graph-has-a-unique-active-central-block-with-at-least-four-vertices-in-the-mixed-prime-allocation.md) already contains a $K_4$ minor, even if other blocks have arbitrarily high rank.

**Theorem 2.** Suppose the active central block has four vertices. Then it is a physical $K_4$ with multiplicities. Every one of its vertices is an articulation of weight one. At each such vertex $x$ the subgraph consisting of $x$ and all its hanging branches has rank at least $G$. Within the central block there are at least two even-multiplicity pairs. In total,
$$
\beta(\Gamma)\ge 4G+5. \tag{2}
$$
At equality the two extra central edges double two adjacent pairs. For $G=3$ the bound is 17.

There is a geometric restriction on the equality of the central **order** to four, independent of equality in (2). At any one, two or three of the four vertices cap every hanging branch, leaving the four original central meridians. This gives $Q$ again. Each affected central core is now **nonlocal**, meaning it is contained in no embedded ball. All other surviving cores retain individual disks. Thus this simultaneous operation, despite preserving the source, has a precise obstruction to restoring the missing disks.

## 1. A predicate on components

For $1\le|A|\le3$, capping all rims except $A$ gives a disk, annulus or pants page with actual primitive remaining caps. The closed target is a genus-one gluing, a connected sum of such gluings, or a small Seifert space over the sphere with at most three exceptional fibres. The [three-omission calculation](atg_r832_every_actual_pure_rational_planar_disk_bound_chart_has_a_determinant_free_three_omission_genus_obstruction_and_total_clasp_cycle_rank_at_least_nine_if_nonstandard.md) includes the fibre-slope cases. None of these targets contains the indicated $Q$ prime. We use the [sphere](poincare-r03-seat4-R835-an-actual-two-sided-marked-sphere-comparison-allocates-the-source-prime-to-one-bank-and-controls-every-mixed-cap-completion.md), [genus-one sum](poincare-r03-seat4-R835-the-actual-all-mixed-bank-comparison-extends-to-genus-one-sums-with-an-exact-per-label-sphere-product-and-prime-allocation.md) and [small Seifert](poincare-r03-seat4-R835-the-actual-mixed-prime-allocation-extends-to-small-seifert-comparisons-by-the-real-horizontal-interface-cycle-obstruction.md) cases of R832.

Here the separate operated banks are small regular neighborhoods of the disks of the components of $\Gamma-A$. They are disjoint handlebodies of the respective cycle ranks. The omitted components may pass through them. Inclusion of a drilled bank into the old handlebody kills each operated meridian and preferred longitude, using the given disks. Thus it induces the required map from the replaced bank on fundamental groups, agreeing on the entire interface. The common outside remains unchanged.

Select components by the predicate
$$
D\in\mathcal D \quad\Longleftrightarrow\quad
Y(D)\text{ has no connected-sum factor }Q. \tag{3}
$$
We consider only vertex sets which occur as components for at least one allowed $A$. For each nonempty omission set the mixed prime allocation gives exactly one selected component. The rank of the component selected by (3) is at least $G$. For $A=\varnothing$ use $C_\varnothing=V(\Gamma)$, since capping all page rims gives the sphere mapping torus. Its rank is at least that of an active component at a singleton omission.

The point of (3) is that it is independent of $A$. The same physical disks, marked slopes and original caps define $Y(D)$ for every occurrence of $D$. For one further omission outside $C_A$, the component $C_A$ is still present and thus selected. For a further omission inside it, all other old components persist and are still unselected. The new choice must lie inside what remains of $C_A$. This proves nesting.

A useful form for an exact check is to write $N(D)$ for the open neighborhood of a connected vertex set $D$, excluding $D$ itself. The rows where $D$ occurs are precisely
$$
N(D)\subseteq A\subseteq V(\Gamma)-D,\qquad |A|\le3 . \tag{4}
$$
Selecting $D$ must cover *all* those rows. The selected columns in this incidence matrix must cover every row exactly once. For example, every selected $D$ obeys $\beta(D)\ge G+2(3-|N(D)|)$ by (1) at its smallest row.

## 2. Rank after further omissions

A connected loopless multigraph of rank $r\ge3$ has a vertex whose removal leaves **each** component of rank at most $r-2$. Indeed if some vertex $v$ has $\deg(v)-c(\Gamma-v)\ge2$ in this graph, even the total rank decreases by at least two. Otherwise all cycles are vertex-disjoint. To see this, each cyclic block through a vertex contributes its internal degree there minus one to the difference, with parallel pairs allowed as cycles. Thus each cyclic block is a cycle and no vertex belongs to two of them.

Contract the disjoint cycles to marked vertices in a tree. Take the median of three distinct marked vertices, the vertex common to their three pairwise paths. If it is unmarked, removing it separates at least three branches with cycles. If marked, take on its cycle the endpoint of the bridge leading toward one of the selected vertices of the triple distinct from the median. Removing this endpoint breaks the median cycle and leaves at least two distinct components with cycles. This works also when two bridges attach at the same endpoint. In either case every remaining component has rank at most $r-2$.

Apply the observation within $C_A$ while $|A|<3$. The next active component must be among those left inside $C_A$ by §1. There are $3-|A|$ such steps, each costing at least two in rank. The final component still has rank at least $G$. This proves the first bound in (1).

## 3. The tree obstruction

Recall that a tree decomposition of a graph assigns a bag of vertices to each node of a tree. Each graph vertex occurs in a nonempty connected subtree, and the ends of each edge occur together in a bag. Its width is the largest bag size minus one. Treewidth is the least width.

Suppose that for all deletions of at most $d$ vertices in a nonempty graph we can choose a nonempty residual component, nested under inclusion of deletion sets. In any tree decomposition with intersections of adjacent bags of size at most $d$, orient each tree edge as follows. Omit the intersection of the two bags. Every remaining vertex lives entirely on one side of the tree edge, and there are no graph edges across these two classes. Point toward the side containing the chosen component.

A finite oriented tree has a sink. Its bag must contain more than $d$ vertices. Otherwise omit the whole sink bag. By nesting, the chosen component lies on the sink side of each incident edge. But a vertex outside that bag occurs only in one of the outward subtrees. In a one-node tree the bag already contains all vertices, so the same contradiction holds. This proves treewidth at least $d$.

Apply the argument to the induced graph on $C_A$ with $d=3-|A|$. For $B\subseteq C_A$ of size at most $d$, $C_{A\cup B}$ is a component of $C_A-B$ by nesting. This proves the second bound in (1).

For the central block write $B_*$ for its vertex set. Each component outside it is a full branch at some articulation $v$ of the block, attached solely at $v$ and inactive at the omission $\{v\}$ by R832. If $A\subseteq B_*$, $|A|\le3$, the selected component meets $B_*$. Otherwise it would be one of these branches, still inactive by (3). Its intersection with $B_*$ is a full component of the remaining block, since excursions into hanging branches cannot connect distinct block vertices. The intersections are nested, so the tree argument applies to the central block itself.

For completeness, a graph without a $K_4$ minor has treewidth at most two. Induct on its order, starting with at most three vertices. Components or pieces at a cut vertex admit decompositions joined along the empty set or that vertex. In a two-connected graph with a two-vertex cut, split into smaller sides with both cut vertices on each side and add their edge if missing. Each side with this edge is a minor, using a path through the opposite side to supply the edge. Join the decompositions at bags containing that pair. Finally any three-connected graph on at least four vertices contains a $K_4$ minor. Delete one vertex, take a cycle in the remaining two-connected graph, and use the fan form of Menger's theorem to get three internally disjoint paths from the vertex to distinct points on the cycle, stopping at first contact. Contract to obtain the minor.

Conversely a $K_4$ minor suffices for compatible choices **if rank is ignored**. Of its four disjoint connected branch sets at least one survives intact after any three omissions. All intact sets are in one component because they have pairwise joining edges. Choose that component. The fixed predicate is that a component contains at least one whole branch set. Rank constraints make the test stricter, as illustrated in §7.

## 4. How much rank must remain at the center?

Write $k=|B_*|$, and let $H_x$ consist of $x\in B_*$ together with all the hanging branches at $x$, including the edges to $x$. If there are none, take $H_x=\{x\}$. Put
$$
r_*=\beta(\Gamma[B_*]),\qquad
a_x=\beta(H_x),\qquad a=\sum_{x\in B_*}a_x .
$$
Thus $\beta(\Gamma)=a+r_*$. For any $A\subseteq B_*$ with $|A|=j\le3$, write $D=C_A\cap B_*$. The selected rank is exactly
$$
\beta(\Gamma[D])+\sum_{x\in D}a_x\ \ge\ G+2(3-j). \tag{5}
$$
This follows by joining graphs at single vertices. In particular the inequalities apply to the component chosen coherently in §3.

Here is one bound independent of the selected components. Fix a spanning tree of the central multigraph. For a uniformly chosen $j$-subset $A$ of its vertices, the residual central rank is at most the number of edges off this fixed tree whose two ends survive. Each survives with probability $(k-j)(k-j-1)/(k(k-1))$. Count all surviving $a_x$ as an upper bound on their contribution, so (5) gives
$$
G+2(3-j)\le \frac{k-j}{k}\,a+
       \frac{(k-j)(k-j-1)}{k(k-1)}\,r_*.
$$
Equivalently, for each $0\le j\le3$,
$$
\beta(\Gamma)\ge
\frac{k}{k-j}\bigl(G+2(3-j)\bigr)+\frac{j}{k-1}r_* . \tag{6}
$$

Now take $k=4$. The minor of §3 requires all six pairs. For $A=B_*-\{x\}$, the selected component is exactly $H_x$. Hence $a_x\ge G$ separately at every $x$, so each $x$ is an articulation and has unit weight by the weighted tree identity.

The same identity, reduced modulo two, makes the number of spanning trees of the central multigraph odd. Indeed every spanning tree is specified by an independent tree in the block and one in each $H_x$. The four shared vertices have weight one, so the weight powers there are immaterial. The product of the signed weighted sums is a unit. In the central factor every physical edge has sign one modulo two.

Keeping only odd-multiplicity pairs does not change this parity. The complete simple $K_4$ has 16 spanning trees. Deleting one pair leaves eight. Deleting two disjoint pairs leaves a four-cycle with four. Thus at least two pairs have even physical multiplicity and, if exactly two, they are adjacent. It follows that $r_*\ge 8-4+1=5$, proving (2) with the stated equality restriction.

## 5. Simultaneous operations at the hanging branches

At **any** central order $k$, take $T\subseteq B_*$ with $1\le|T|\le3$. Each hanging branch at a vertex of $T$ is a full component of $\Gamma-T$. Its individual page cap gives the same $Q$ by the [omitted-articulation sphere comparison, §1](poincare-r03-seat4-R835-every-actual-minimum-clasp-graph-has-a-unique-active-central-block-with-at-least-four-vertices-in-the-mixed-prime-allocation.md). The operation itself is identical in the comparison omitting $T$. Therefore it is inactive there and its assigned comparison summand must be $S^3$, by prime cancellation in its individual completion. The mixed allocation formula gives the same $Q$ when **any collection** of these hanging branches is operated together. This uses the marked maps for the single comparison omitting $T$. All the surviving disks apart from those of the attachment vertices persist, since the given disks away from those vertices miss the operated banks.

Assume $k=4$ and operate all the hanging branches at $T$. In this copy of $Q$ take $x\in T$. Page-capping $x$ now is exactly the operation on $H_x$ together with the hanging branches at $T-\{x\}$. In the comparison omitting the three labels $B_*-\{x\}$ these are separate full components. The component $H_x$ is active and each indicated other component has sphere comparison summand. Hence the result is precisely $Y(H_x)$ and has no $Q$ factor. If the present $x$ lay in a ball, its surgery would retain a punctured $Q$ outside that ball and therefore give a $Q$ summand. This proves nonlocality for every affected vertex of the same filled chart. Capping all four attachment families simultaneously is outside this argument.

There is also a restriction on $H_x$ itself. Apply the preceding simultaneous operation to $T=B_*-\{x\}$. This is a planar chart of $Q$ with $|H_x|+3$ labels. The disks of $H_x$ are intact. Every induced forest on them lies in a union of disjoint balls, by taking regular neighborhoods of its component disk systems. These balls can be joined into one along disjoint tree arcs. Apply the [strict local cardinality theorem](atg_r833_every_actual_proper_local_sublink_of_a_disk_bounding_rational_planar_chart_has_a_strict_source_genus_cardinality_bound.md), which needs no disks outside the selected ball. Every such forest has at most $|H_x|+2-G$ vertices. Consequently at least $G-2$ vertices must be deleted from **each** $H_x$ to leave a forest. In particular $|H_x|\ge G-1$ and $b\ge4(G-1)$.

## 6. Trading vertices for rank

For any connected physical multigraph on $n\ge2$ vertices whose odd-multiplicity pairs connect the graph, if every induced forest has size at most $f$, then
$$
\beta\ \ge\ 1-\frac{3n}{2}+\frac{n^2}{f}. \tag{7}
$$
Choose a uniformly random vertex order and retain a vertex if at most one edge, counted with multiplicity, joins it to earlier vertices. The retained vertices induce a forest since the last vertex of a cycle would have at least two such edges.

At a vertex with $d$ distinct neighbors, $s$ of them joined by single edges, and total degree $D$, the retention probability is $(d+s)/(d(d+1))$. It counts being first among the vertex and its neighbors, or second with the first neighbor a single contact. This probability is at least $2/(D+1)$. If $s=0$, there must be a pair of odd multiplicity at least three, so $D\ge 2d+1$. Otherwise $D\ge 2d-s$ and
$$
(d+s)(2d-s+1)-2d(d+1)=(s-1)(d-s)\ge0 .
$$
Sum over vertices and use Cauchy–Schwarz. Then $f\ge 2n^2/(2|E|+n)$, giving (7).

Odd support is connected in $\Gamma$ by reducing the weighted tree sum modulo two. It remains connected within each $H_x$, as only $x$ attaches to the rest. The strict cardinality theorem applies to forests in the original chart, giving the general bound
$$
\beta(\Gamma)\ \ge\ 1-\frac{3b}{2}+\frac{b^2}{b-G-1}.
$$
For example at $b=G+3$ this is $1+G(G+3)/2$. Here a forest on all labels is impossible by the positive rank obstruction.

For a four-vertex center put $h_x=|H_x|$ and $t_x=h_x-G+2\ge1$. By §5 apply (7) in $H_x$ with $f=t_x$. Summing and using Cauchy–Schwarz once more gives
$$
\beta(\Gamma)\ \ge\ 9-\frac{3b}{2}+\frac{b^2}{b-4(G-2)}. \tag{8}
$$
In particular at equality in (2), each $a_x=G$. Equation (7) then forces $t_x^2+Gt_x\ge 2(G-2)^2$. At $t_x=G-3$ the difference of the two sides is $1-G<0$. Hence $h_x\ge2G-4$. For $G=3$ even $h_x=2$ is impossible at equality, since a two-vertex graph of rank three has four parallel edges, contrary to odd connectivity. Thus equality in (2) requires $b\ge4\max(3,2G-4)$.

## 7. Exact graph checks

The [Python checker](check_active_components.py) assigns one column to each distinct component and finds an exact cover of all omission rows, using (4). The column is available if its physical rank is at least $G$. In particular a choice cannot be silently changed at a different occurrence of the same label set. The program checks (1) for the ranks of returned choices. A successful cover is a necessary condition only.

Here is an example where the compatibility test adds information even in the presence of a $K_4$ subgraph. Start with the cycle on labels $0$ through $7$ in order. Give $01,23,45,67$ multiplicity seven and $70$ multiplicity two. Keep the other cycle edges single. Add labels $8,9$ with single edges $18,89$ and double edges $28,19,29$. This is a two-connected graph of rank 32. The odd pairs form a spanning tree, and signs can give total signed weight zero on the double pairs and one on the others.

For $G=3$, after at most three omissions at least one of the four sevenfold pairs is intact. With two or three omissions this suffices even for the rank refinement in (1). With one omission the graph stays connected and at least three such pairs survive. Thus every row separately passes. Yet decompose the original cycle into the path of bags $\{0,i,i+1\}$ for $1\le i\le6$ and attach the bag $\{1,2,8,9\}$ at the first one. The only possible sink is the four-element bag. Omitting $\{1,2,8\}$ leaves the isolated vertex $9$ on its side of the incident edge, so nesting requires a rank-zero choice. This is a graph example, with no topological realization presumed.

As a separate test, with no rank filter the checker considers all connected labelled simple graphs on one through six vertices and compares exact cover with a width-two test. For the latter, repeatedly delete a vertex of degree at most two and join its two neighbors if there are two. This preserves the width-two property in both directions. The reduction is a minor operation, and in reverse a bag containing the deleted vertex and its neighbors can be attached at a bag containing the neighbors. A graph of width at most two always has a vertex of degree at most two, by taking a leaf bag in a decomposition with no adjacent bag contained in the other.

| Order | Connected | Width at most two | Compatible without rank filter |
| ---: | ---: | ---: | ---: |
| 1 | 1 | 1 | 0 |
| 2 | 1 | 1 | 0 |
| 3 | 4 | 4 | 0 |
| 4 | 38 | 37 | 1 |
| 5 | 728 | 622 | 106 |
| 6 | 26,704 | 16,146 | 10,558 |
| Total | 27,476 | 16,811 | 10,665 |

The checker also counts the odd tree sums for all 64 central parity patterns. By number of even pairs from zero to six the counts are $0,0,12,16,0,0,0$. It tests the rank-32 example above and 30 positive multigraph examples. For (7) it tests all 2,466 labelled graphs on two through four vertices with multiplicities zero through three and connected odd support. It enumerates every induced forest and every vertex order, checking the retention probabilities and the bound. Four of these graphs attain equality in (7). The arguments of §§1–6 are independent of these enumerations.

[ActiveComponents.lean](ActiveComponents.lean) checks seven implications with Lean 4.19.0 and Std. These include the one-step consistency rules, the existence of a sink, the large-bag conclusion from the indicated side and nesting properties, the rank iteration and the arithmetic of (2) and its equality size bound. The mixed surgery theorem and the graph-to-tree hypotheses are mathematical inputs.

~~~sh
lean research/ActiveComponents.lean
python3 research/check_active_components.py
python3 research/check_active_components.py --graph counts.json --genus 3
~~~

The optional JSON input is the square symmetric matrix of nonnegative physical edge multiplicities, zero on the diagonal, with vertices numbered from zero.
