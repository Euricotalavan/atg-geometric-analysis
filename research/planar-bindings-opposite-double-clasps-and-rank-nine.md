# A zero linking number at a pair of multiple clasps and the rank-nine obstruction

## 1. Statements

Let $Q$ be an oriented integral homology three-sphere with an ordinary planar open book. Orient the binding by its page. In a **full presentation** each binding component bounds an embedded disk. The disks intersect only along disjoint transverse clasps, each with one endpoint on each of the two disk boundaries, with no triple points. The physical multigraph $G$ has one vertex for each disk and one edge for every clasp. Its signs record the individual linking contributions.

**Theorem 1.** Suppose $U,V$ are joined by any positive number of clasps of signed sum zero. Apart from these clasps each of $U,V$ has exactly one incident edge. Write $X,Y$ for their respective other neighbors, allowing $X=Y$. Capping the page hole at $U$ gives a full presentation of the same oriented $Q$ with one fewer component.

The disk for $V$ is the issue. Twisting all its passages at once can give self-intersections. We obtain a new embedded disk by a calculation of the preferred longitude in a three-binding comparison. The final clasp count can change.

For the next statements take $Q$ simply connected. Minimize the number of binding components over all full presentations of this $Q$. This is the ordinary class supplied by Rêgo's theorem as in [R826](R826-global-planar-normalization-and-clasp-reduction-tools.md). There is no restriction on edge multiplicities in the minimization. Write $\beta(G)=|E|-|V|+c(G)$, where $c$ counts connected components.

**Theorem 2.** If a minimizing presentation has maximum physical degree at most three, then $Q$ is homeomorphic to $S^3$. This holds at arbitrary cycle rank, including graphs with parallel edges.

**Theorem 3.** If a minimizing presentation has $\beta(G)\le9$, then $Q$ is homeomorphic to $S^3$. More generally, for a nonspherical source and a minimizing presentation of odd rank $2k+1\ge5$, at most $k-1$ vertex omissions suffice to leave each component of rank at most two. The latter graph bound is one better than the general bound at every such odd rank.

The recognition assertion in Theorem 3 uses the [three-omission comparison](planar-bindings-three-omissions-without-a-determinant-condition.md) of this draft, including the singular case, and the two-exterior result of [R828](https://github.com/Euricotalavan/atg-geometric-analysis/blob/f768a40918fa1b7958def7fa11670737efb65324/research/R828-rooted-clasp-forest-deletion-and-peripheral-transfer.md). Theorem 2 does not need the three-omission comparison. The number of omissions given by the general conclusion can exceed three.

## 2. Transferring one longitude

Consider an ordinary planar book in an integral homology sphere $M$ with a distinguished binding $K$. Suppose all components except $K$ and one or two specified others are null-homotopic in $M-\nu K$, where $\nu$ denotes an open tube. One can for instance supply disks missing $K$. Call the components to be capped $B$. Cap exactly their page holes. Write $L$ for the resulting closed manifold, keeping the markings at every remaining component.

There is a homomorphism
$$
\pi_1(L-\nu K)\longrightarrow\pi_1(M-\nu K)
$$
which preserves the whole marked peripheral group of $K$ up to base paths. Indeed, on the common exterior of $K$ and $B$ use inclusion into $M-\nu K$. The slope at each member of $B$ is a parallel of its core once the old meridian is filled, and hence dies in the target. The homomorphism descends by van Kampen. We will transfer the **original** preferred longitude $\lambda_K$. If its image on the left is trivial, Dehn's lemma and the annulus back to the core give an embedded disk for $K$ in $M$.

With just one specified neighbor the comparison has annular page. The exterior of both survivors is a torus product, since a boundary-preserving annulus monodromy becomes isotopic to the identity when the two boundary circles can rotate. Filling the neighbor gives a solid torus. The displayed map is surjective as well, since the common exterior surjects onto the target by meridional filling. The target is then cyclic and $\lambda_K$ dies there by abelianization since $M$ is an integral homology sphere.

Now keep $K,X,Y$ with $X\ne Y$. Denote their oriented page circles by $p_K,p_X,p_Y$ and their actual meridians by $\mu_K,\mu_X,\mu_Y$. On the three-component exterior use the product of a pair of pants with a circle. Indeed a pure pants monodromy is isotopic to the identity allowing boundary rotations, by the trivial pure mapping class group of the three-pointed sphere. In the resulting product let $h$ be the time circle. The actual slopes in each boundary torus satisfy
$$
\mu_i=h+n_i p_i,\qquad n_i\in\mathbb Z.
$$
The coefficient of $h$ is one because each meridian has value one on the fibration character. In the homology of the product we have $p_K+p_X+p_Y=0$, with $p_K,p_X,h$ independent. Write
$$
x=\operatorname{lk}_M(K,X),\qquad y=\operatorname{lk}_M(K,Y).
$$
In the original exterior all linkings of $K$ with $B$ vanish by the null-homotopy assumption. Consequently the page identity
$$
p_K=x(\mu_X-\mu_K)+y(\mu_Y-\mu_K)
$$
holds in its first homology and survives capping $B$. Substitute the three meridian expressions and use independence to obtain
$$
x n_X=y n_Y=-1-(x+y)n_K. \tag{1}
$$

**Lemma.** If $y=0$ and $x\ne0$, then $K$ bounds an embedded disk in $M$. The same holds with $X,Y$ exchanged.

*Proof.* Equation (1) forces $n_X=0$ and $x n_K=-1$. On the actual boundary of $K$ its preferred longitude is
$$
\lambda_K=p_K+x\mu_K=(1+x n_K)p_K+xh=xh.
$$
This last equality is on the torus itself, so it is an equality of peripheral group elements in additive coordinates. Filling $X$ along $\mu_X=h$ kills the time circle in the product group, including its copy on the $K$ torus. Thus the preferred longitude dies on the left of the transfer map. This proves the lemma, even for $n_Y=0$. No cyclicity of that three-binding comparison is required.

For another special case, if $x=-y=\pm1$, equation (1) gives $|n_X|=|n_Y|=1$. Both meridian fillings are regular for the product circle fibration, leaving a solid torus. The cyclic argument gives the disk in this case as well.

## 3. Recovering the disk after one twist

*Proof of Theorem 1.* The zero signed sum gives $\ell_{UV}=0$. Write $\ell_{UX}=s$ and $\ell_{VY}=t$, both units. The page coefficient of $U$ is $-s$. Since $U$ has a disk, that filling returns the same oriented manifold by a unit twist. Work in this actual filled book. Every surviving component other than $V$ still has an individual embedded disk. For $X$ exactly one strip meets the twist, so the single-strip case of the [disk repair](planar-bindings-local-clasp-surgeries.md#2-restoring-the-disks-after-a-full-twist) suffices, ignoring $V$. Equivalently $U$ is a meridian of $X$ when viewed only relative to $X$. For every component outside $\{U,V,X,Y\}$ the original disk missed both $U$ and $V$. It therefore still supplies a disk missing the new $V$.

In the new homology sphere the linkings of $V$ with all survivors are unchanged. The change with $i$ is $s\ell_{VU}\ell_{Ui}=0$ by the [unit-filling formula](planar-bindings-local-clasp-surgeries.md#3-the-single-surgery-and-its-sign). If $X=Y$, use the annular transfer of §2. If $X\ne Y$, the two linkings are $0,t$, so the lemma with labels exchanged supplies an embedded disk for $V$.

We explain why individual disks suffice. This is the local disk case of [Cimasoni, Lemma 1, pp. 7–8](https://arxiv.org/pdf/math/0406172#page=7), also used in [R828](https://github.com/Euricotalavan/atg-geometric-analysis/blob/f768a40918fa1b7958def7fa11670737efb65324/research/atg_r829_every_actual_rooted_clasp_forest_bank_with_one_outside_attachment_vertex_admits_a_strict_same_source_page_deletion_in_arbitrary_cycle_rank_by_two_peripheral_group_maps.md). The paper states the lemma in the sphere. Here is the local argument in the present ambient manifold. Start with transverse disks, only transverse interior triple points, no quadruple points and no boundary through a triple of sheets. A disk can be indented along a simple arc from its boundary, deleting a narrow notch about the arc. Avoid the finitely many piercings by other link components. The boundary motion is an isotopy of the link, since the swept patch misses all other boundaries. The other sheets may stay in place during this change.

- End the notch just past a chosen triple point in one sheet, avoiding other triple points and crossing other traces transversely. The smaller sheet removes that point without creating any new triple. Repeat until none remain.
- Cut each remaining intersection circle open by a notch crossing it. Crossing other traces can split them, but a restriction of an interval cannot create a circle.
- A remaining intersection interval is either a clasp or has both ends on the boundary of the same disk. In the latter case it lies entirely in the interior of the other disk. Reach its middle from the boundary of that other disk without crossing any other interval. Indeed the finitely many disjoint proper arcs cut a disk into disks each touching the old boundary, and slits with at least one interior end do not disconnect a region. A notch there turns the interval into two clasps without changing the others.

Round the cuts in the sheets in general position. Pull back the final disks by the inverse ambient isotopy of the link, using isotopy extension. This gives the full presentation, and proves Theorem 1. We used no bound on the number of new clasps.

## 4. A spanning-tree estimate at pairs of leaves

Let $C$ be a connected loopless multigraph with all edge weights $+1$ and at least three vertices. Choose $k$ disjoint pairs of leaves. At each pair add two parallel edges of equal sign, allowing a different sign for each pair. If $\tau$ denotes the weighted sum of spanning trees, the enlarged graph $G$ satisfies
$$
|\tau(G)|\ \ge\ 3^k\,\tau(C). \tag{2}
$$

*Proof.* Sum each added parallel pair into one edge of weight $w_i=\pm2$. A tree cannot use both copies. For the $i$-th pair the three consecutive weights from one original parent to the other are $1,w_i,1$. The parents may coincide. A spanning tree has to use at least two of these edges to reach both leaves. Using two does not join distinct parents and the sum of its three possible weights is $1+2w_i$. Using all three joins the parents with weight $w_i$, and is impossible if they coincide.

Delete the paired leaves of $C$ and call the remaining connected graph $C_0$. For each pair insert in $C_0$ an edge between its parents of weight $w_i/(1+2w_i)$, ignoring loops. Call the result $C_+$. Then
$$
\tau(G)=\left(\prod_i(1+2w_i)\right)\tau(C_+).
$$
Indeed, for a tree on the smaller graph expand each used new edge into the full path and each unused pair into one of its three two-edge forests. This also accounts for an ignored loop. Conversely contracting the full paths to edges and removing the attached trees recovers exactly this choice. All added weights in $C_+$ are positive, either $2/5$ or $2/3$. Thus $\tau(C_+)\ge\tau(C_0)=\tau(C)$ and $|1+2w_i|\ge3$. This proves (2) even when several leaf pairs use the same parents.

## 5. No subcubic minimum

*Proof of Theorem 2.* Suppose $Q$ is not homeomorphic to the sphere. We may assume at least four components, by the elementary small pages or the [forest test](planar-bindings-local-clasp-surgeries.md#6-a-stopping-test-using-a-forest). The actual signed tree sum has absolute value one by [R826](poincare-r03-every-actual-planar-clasp-binding-has-a-unimodular-signed-clasp-laplacian-and-a-leaf-free-minimum-must-have-a-mixed-sign-cycle.md). In fact the page matrix is the negative signed Laplacian and every principal cofactor is a unit, since capping all but one leaves the actual disk book. In particular the graph is connected.

There are no leaves by the [single-clasp deletion](poincare-r03-an-actual-one-clasp-leaf-in-a-planar-binding-disk-complex-admits-a-genuine-same-source-planar-deletion-by-the-marked-meridional-pattern-and-stallings-fibering.md). There is no triple edge, since its two ends would exhaust the connected subcubic graph. Delete both copies of every double edge, for now only in the graph, obtaining $C$. The parity of the spanning-tree sum does not change. Indeed the Laplacians agree modulo two. Thus $C$ is connected. Each end of a double edge must have a third edge in the original graph and becomes a leaf of $C$. Opposite signs at a double edge are excluded by Theorem 1. All double pairs therefore have equal signs within each pair.

We check that every pair of incident edges in $C$ has the same sign.

1. At a vertex with three different neighbors in $G$, mixed signs would give page coefficient $1$ or $-1$. The [single-vertex operation](planar-bindings-local-clasp-surgeries.md#1-statements) strictly reduces the presentation. Thus these vertices are monochromatic.
2. Suppose a degree-two vertex has a change of sign. Its neighbors are distinct by connectivity of $C$. If they are nonadjacent, the [band contraction](planar-bindings-meridian-trees-and-disjoint-bands.md#6-keeping-the-last-disk-by-a-band) strictly reduces the presentation. If they are adjacent, there is a triangle. A double edge between these neighbors would exhaust the graph on three vertices. Thus if both neighbors have degree three, both have three distinct neighbors and the shared edge would have two different signs by step 1. Otherwise the triangle has two degree-two tips and a single outside edge at the remaining vertex.

For this last triangle, its signed tree sum is a unit since the graph sum factors at the joining vertex. Equivalently, it is mixed. The [one-neighbor theorem of R828](https://github.com/Euricotalavan/atg-geometric-analysis/blob/f768a40918fa1b7958def7fa11670737efb65324/research/atg_r829_every_actual_rooted_clasp_forest_bank_with_one_outside_attachment_vertex_admits_a_strict_same_source_page_deletion_in_arbitrary_cycle_rank_by_two_peripheral_group_maps.md) applies. There is also a short direct proof here. The two tips form a Hopf pair with one coefficient zero, since at least one tip has opposite incident signs. Cap those two. The pair restores the source by the [zero-meridian calculation](planar-bindings-local-clasp-surgeries.md#5-retaining-just-a-specified-collection-of-disks) with only the joining disk set aside. The sole remaining disk to recover is at the joining vertex. All components other than that vertex and its one outside neighbor have old disks missing the joining knot in the filled book. Use the annular transfer of §2, then normalize by §3. This contradicts minimality.

All edges of $C$ now have one sign by connectivity. Reverse every graph sign if necessary in the tree-sum calculation, which does not change its absolute value. The graph $C$ has a nonleaf since it is connected on at least four vertices. Equation (2) excludes every same-sign double pair. Thus $G=C$ has only one spanning tree and must itself be a tree. This contradicts the absence of leaves. This proves Theorem 2.

## 6. An improved omission count at odd rank

*Proof of Theorem 3.* Use the same minimum and suppose the source is not the sphere. In particular $G$ is connected and leafless. We first prove the claimed omission count. Suppose $\beta(G)=2k+1$, $k\ge2$, and $k-1$ omissions do not suffice. We use the [general omission bound, §6](planar-bindings-three-omissions-without-a-determinant-condition.md#6-how-many-omissions-are-sufficient). For a connected loopless multigraph of rank $r$ the cost of getting each component down to rank at most two by vertex omissions is at most
$$
F(r)=\max\{0,\lfloor(r-1)/2\rfloor\}.
$$
For several components add their costs. In particular total rank at most $2k-2$ costs at most $k-2$. The same is true at total $2k-1$ if at least two components have positive rank, since summing $(r_i-1)/2$ over the positive ranks gives at most $(2k-3)/2$ and the cost is integral.

Omitting a vertex $v$ decreases total rank by $d(v)=\deg(v)-c(G-v)$. The preceding estimates after budgeting for this first omission therefore give
$$
d(v)\le2,\qquad
d(v)=2\ \Longrightarrow\ G-v\text{ has just one component of positive rank}. \tag{3}
$$

**Bridges.** Both sides of a bridge have positive rank since $G$ has no leaves. First suppose both ranks are at least two. Write them $2a$ and $2b+1$, so $a+b=k$ and $a,b\ge1$. Starting at the bridge, follow the odd side through any degree-two vertices to the first vertex $v$ of degree at least three in $G$. Such a vertex exists since the branch has positive rank and no terminal leaf. Move the bridge cut along this bare path to just before $v$. The side ranks are unchanged.

Omit $v$. The even side costs at most $a-1$. Within the odd side the degree of $v$ had been at least two. If deleting it decreases rank there, the residual total is at most $2b$, costing at most $b-1$. If it does not, the number of residual components equals that degree and each is joined to $v$ by just one edge. Each has positive rank by leaflessness of $G$. Their total cost is at most $\lfloor(2b+1-2)/2\rfloor=b-1$. Thus the entire graph costs at most $1+(a-1)+(b-1)=k-1$, a contradiction.

The only other bridge split has a side of rank one. That side is a cycle with possibly a bare path from its attachment, by leaflessness. The cycle is induced and all exterior contacts are at its one attachment vertex, along just one edge. Removing that vertex from the cycle leaves a forest. The [one-neighbor deletion of R828](https://github.com/Euricotalavan/atg-geometric-analysis/blob/f768a40918fa1b7958def7fa11670737efb65324/research/atg_r829_every_actual_rooted_clasp_forest_bank_with_one_outside_attachment_vertex_admits_a_strict_same_source_page_deletion_in_arbitrary_cycle_rank_by_two_peripheral_group_maps.md) contradicts minimality. This excludes bridges.

**Cut vertices.** If $v$ is a cut vertex, every component of $G-v$ uses at least two edges to $v$ since there is no bridge. Thus (3) forces exactly two components with two contacts each. One is a tree by (3). Take the induced bank consisting of that tree and $v$, with root $v$. Deleting the root leaves a forest. There are exactly two physical exterior edges, both at $v$. If their outside endpoints coincide, apply the one-neighbor theorem. Otherwise the [two-neighbor theorem of R828](https://github.com/Euricotalavan/atg-geometric-analysis/blob/f768a40918fa1b7958def7fa11670737efb65324/research/poincare-r03-seat3-R829-every-actual-rooted-clasp-forest-bank-of-arbitrary-rank-with-two-outside-neighbors-has-strict-page-deletion-except-the-classical-opposite-five-lens-row.md) applies with exterior framing in $\{-2,0,2\}$. Its exceptional absolute framing five is impossible. Both theorems give a strict same-source decrease, a contradiction.

Now $G-v$ is connected for every $v$, so (3) says $\deg(v)\le3$ everywhere. Theorem 2 supplies the contradiction. This proves the improved count. At rank nine take $k=4$, giving at most three omissions. The [three-omission comparison, §§1–6](planar-bindings-three-omissions-without-a-determinant-condition.md) recognizes the sphere there as well as at every rank through eight. This proves Theorem 3.

## 7. Scope and checks

Theorem 1 is a local operation with a global longitude test. The product calculation here is for at most two exceptional outside labels. Theorems 2 and 3 concern the minimum number of binding components, even when a decrease introduces more clasps. They give no upper bound on the rank of a minimizing graph. The extra unit of rank in Theorem 3 relies on the marked geometric comparison cited in §6. The graph estimates alone cannot recognize the manifold.

In [ClaspPivot.lean](ClaspPivot.lean) the statements from `longitude_factor` through `odd_bridge` check the two specializations of (1), the leaf factor signs and three integer budget inequalities. The file uses Lean 4.19.0 with Std. It does not formalize the topology.

The [finite replay](check_clasp_rank_nine.py) runs with `python3 research/check_clasp_rank_nine.py`.

- It checks 2,032 zero-sum pairs, with two to eight physical clasps. The outside labels are joined by all signed paths of length zero through six. This includes 16 instances of coincident neighbors. The contact test without the transfer loses precisely the disk at the other end.
- It compares 40,276 integer cofactors with the formula of §4. Use every connected simple core on one through four labeled vertices and two added leaf pairs with all choices of parents and signs. Independent counts of the smaller trees use direct connectivity after selecting exactly the required number of edges. The bound is attained 649 times.
- For odd ranks five through 29 it checks 38,013 component partitions after deletion and 93,574 bridge budgets. Components of rank zero cost nothing and are omitted from these lists.

These computations have no role in asserting that a signed graph is realized by actual clasp disks.
