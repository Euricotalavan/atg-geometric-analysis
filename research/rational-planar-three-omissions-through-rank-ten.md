# Three omissions through cycle rank ten in the rational planar minimum

Use the [minimum with ordered weights](rational-hopf-pairs-and-the-lexicographic-minimum.md) in the [rational planar class with individual disks](https://github.com/Euricotalavan/atg-geometric-analysis/blob/d804a1a457734ab362f10c390eca7011654ff018/research/poincare-r03-seat3-R831-every-actual-irreducible-simply-connected-source-has-a-minimum-rational-planar-presentation-with-disk-bounding-cores-and-a-hyperbolic-binding-exterior.md). Thus the number of boundary circles is minimum first, and their positive cap distances, sorted in nondecreasing order, are lexicographically minimum second. Take any actual system of individual spanning disks meeting only along disjoint clasps without triple points. Denote by $D$ its physical multigraph, counting all parallel edges. Write $r(G)=|E(G)|-|V(G)|+c(G)$ for cycle rank, where $c$ counts connected components.

**Omission theorem.** Let the oriented closed source $Q$ be simply connected and suppose it is not homeomorphic to $S^3$. Under the preceding minimum conditions, if $r(D)\le10$, there is a set of at most three vertices whose deletion leaves every component of rank at most two.

**Topological consequence.** With the [genus-two comparison argument](https://github.com/Euricotalavan/atg-geometric-analysis/blob/3519e72c5d415dee3ab2a3eca7c16c70e111ba64/research/planar-bindings-three-omissions-without-a-determinant-condition.md) specified in §6, every such minimum on a nonspherical source has $r(D)\ge11$. The sole computer-assisted step in the omission theorem is a finite graph lemma at rank ten. We separate the graph calculation from the comparison of the actual manifolds.

## 1. Constraints on the physical graph

The preceding proofs establish the following properties. No tie-breaking by the number of clasps or linking numbers is needed.

1. $D$ has minimum degree at least two and a vertex of degree at least four. The ordinary graph joining pairs with **odd multiplicity** is connected, since odd multiplicity is equivalent to odd linking. See [the weighted tree identity and the leaf move](primitive-planar-weights-separators-and-forest-caps.md) and [the subcubic argument](rational-hopf-pairs-and-the-lexicographic-minimum.md).
2. If neither end of an edge has any repeated incidence, the edge is in a triangle. Both ends of every bridge have repeated incidences. These are the [two Hopf filling restrictions, §§1–3](rational-hopf-pairs-and-the-lexicographic-minimum.md).
3. There is no proper connected induced subgraph $A$ with at least two vertices and a root $a$, for which $A-a$ is a forest and the only edges out of $A$ are one or two physical edges at $a$. The [rational forest operation, §3](primitive-planar-weights-separators-and-forest-caps.md) would give fewer holes. For two distinct outside labels each linking with the root has absolute value one.

In any connected graph $G$ write
$$
d_G(v)=\deg_G(v)-c(G-v)=r(G)-r(G-v).
$$
If a component of $G-v$ receives $t$ incident edges from $v$, it contributes $t-1$ to $d_G(v)$. In a graph with connected odd-multiplicity support, a vertex with a repeated edge has $d_G(v)\ge2$. Indeed the component containing the other end receives at least three edges. With only the repeated pair there would be no odd edge across that cut.

## 2. The cost of deletions

Let $h(G)$ be the fewest vertices one has to omit to leave only components of rank at most two. For a connected graph of rank $r$ one has
$$
h(G)\le f(r)=\max\{0,\lfloor(r-1)/2\rfloor\}. \tag{1}
$$
For a disconnected graph of total rank $s$ with $p$ positive-rank components, addition over the components gives $h\le\lfloor(s-p)/2\rfloor$.

Here is the [general argument for (1)](https://github.com/Euricotalavan/atg-geometric-analysis/blob/3519e72c5d415dee3ab2a3eca7c16c70e111ba64/research/planar-bindings-three-omissions-without-a-determinant-condition.md#6-how-many-omissions-are-sufficient). Induct on the rank, starting at $r\le2$. If $d_G(v)\ge2$, remove $v$ and apply induction to the unfinished components. Their total rank is at most $r-2$. When no such vertex exists, the cycles are vertex-disjoint. In fact a nonbridge block contributes its internal degree at $v$ minus one to $d_G(v)$. Each such block must be a cycle and there cannot be two through the same vertex.

Contract these disjoint cycles to weight-one vertices of a tree, all other vertices having weight zero. Root the tree and take a deepest vertex whose descendant subtree, including itself, has weight at least three. Every child subtree has weight at most two. At a weight-zero vertex omit the corresponding vertex of $G$, leaving only the parent side possibly unfinished. At a weight-one vertex omit the actual attachment point on its cycle of a bridge to a positive-weight child subtree. This breaks the cycle and detaches that child subtree. In either case the unfinished parts have total rank at most $r-2$, so induction proves (1).

We will use an odd-rank observation. If $r=2k+1\ge5$ and $h(G)=k$, then
$$
d_G(v)\le2,\qquad d_G(v)=2\ \Longrightarrow\
G-v\text{ has only one positive-rank component}. \tag{2}
$$
Otherwise one omission would leave cost at most $k-2$, by (1) and the bound using $p$. Similarly, at rank ten, $h(G)>3$ implies
$$
d_G(v)\le3,\qquad d_G(v)=3\ \Longrightarrow\
G-v\text{ has only one positive-rank component}. \tag{3}
$$
When $d_G(v)=2$ at rank ten, the residual rank is eight. If there is more than one positive-rank component, there must be exactly two and their ranks must both be odd. Otherwise their combined cost is at most two.

## 3. Odd ranks and bridges

First consider a graph satisfying (2), with connected odd support and repeated incidences at both ends of every bridge. Such a graph has no bridge. At each bridge end $d_G$ is at least two by §1, hence exactly two. Each side of the bridge therefore has rank at least two, since deleting one end affects only the rank of its own side. By (2) that side must have rank exactly two, as the other side keeps positive rank. Applying this at both ends would give rank four.

A cut vertex now has exactly two components after removal, each using two edges to it, by (2) and absence of bridges. One component is a tree, and every vertex of that tree has degree two in $G$ if the graph has minimum degree two. Indeed the degree sum on the tree in $G$ is twice its order. For $G=D$ the tree with its root violates property 3 of §1. Thus in $D$ at odd rank $2k+1\ge5$ equality in (1) is impossible. With no cut vertex, (2) would give maximum degree three, also excluded in §1. This proves the omission theorem through rank nine, using (1) directly through rank eight.

Now suppose $r(D)=10$ and $h(D)>3$. Consider any bridge, with endpoints $u,v$ and connected sides $A,B$ containing $u,v$ respectively. Both sides have rank at least two by the repeated incidences. If $d_D(u)=3$, (3) leaves only $B$ with positive rank. Thus $A-u$ is a forest, forbidden by property 3. It follows that $d_D(u)=2$ and $r(A)\ge3$, again by property 3. The corresponding statements hold on side $B$.

After omitting $u$, both $B$ and the rest of $A$ have positive total rank. By §2 there are exactly two positive-rank components of odd ranks. To rule out additional tree components, observe that the component receiving a repeated edge from $u$ uses at least three edges and accounts for all of $d_D(u)=2$. Every other component receives just one edge, so cannot be a tree by the minimum degree. If the component with three contacts is itself a tree, its two outside edges at $u$ to the two remaining components give precisely the forbidden configuration. Thus $u$ has three edges on its own side and just the one bridge. The same holds at $v$.

The two side ranks are odd and sum to ten. Take the larger side $B$, with $r(B)=2k+1\ge5$. Omitting $u$ leaves $B$ and a component of rank $8-r(B)$. Their bounds in (1) sum to three and both must be attained, since otherwise three omissions would suffice in $D$. In particular $B$ satisfies (2).

The graph $B$ has minimum degree at least two, connected odd support, and the triangle restriction of §1. Removing the bridge has removed no repeated incidence, and a triangle cannot use a bridge. Both ends of every bridge of $B$ still have repeated incidences, since such an edge was also a bridge of $D$. The odd-rank argument therefore rules out bridges in $B$. At a cut vertex of $B$ the tree described at the start of this section would use only degree-two vertices of $B$. It cannot contain $v$, which has degree three in $B$, and $v$ cannot be its root, which would have degree four. Thus this same tree with its root violates property 3 in the original $D$.

Consequently $B$ is subcubic by (2). The graph calculation in [§5 of the Hopf pair note](rational-hopf-pairs-and-the-lexicographic-minimum.md#5-graphs-of-degree-at-most-three) applies to $B$ itself. Indeed its inputs were just minimum degree two, odd connectivity, the triangle restriction and at least four vertices. A subcubic graph on fewer vertices cannot have rank five. The calculation leaves a point, triangle, diamond or $K_4$ with at most one pair of leaves joined by a double edge, and no such pair at $K_4$. The rank is at most four. This contradiction rules out all bridges at rank ten.

## 4. Suppression of paths and pendant cycles

Continue under the assumption $r(D)=10$ and $h(D)>3$. Since there are no bridges, each component of $D-v$ receives at least two edges at $v$. Thus a noncut vertex has degree at most four by (3). At a cut vertex there are at most three components.

- If there are three, each receives two edges and just one has positive rank by (3). Take the two tree components with the root $v$. This contradicts property 3.
- For two components receiving two edges each, neither can be a tree, again by property 3.
- The only other possibility has two and three contacts respectively. Equation (3) leaves just one positive-rank component. A tree with three contacts would give the forbidden rooted forest with two exterior edges. Hence the tree has two contacts, and all its vertices have degree two in $D$. It is a path closing to a cycle through $v$.

In the last case record one mark at $v$ and discard the pendant cycle except for $v$. The old degree five at $v$ becomes three. Do this at all such vertices. The discarded paths have disjoint degree-two interiors. Suppress every remaining degree-two path to one edge between its ends. There is no entire component of degree two, and no resulting loop. A loop would have given a pendant cycle at a branching vertex, already ruled out or recorded by the cut-vertex analysis. At a marked vertex no second pendant cycle is possible because the remaining three edges could then include a bridge.

The resulting connected **kernel** $K$ is bridgeless. A bridge in it would give a bridge on the corresponding path of $D$. Its degrees are three and four. Write $t$ for the number of trivalent vertices, including $m$ marked ones, and $q$ for the number of degree-four vertices. Suppression preserves rank and each discarded cycle used one unit, so
$$
t+2q+2m=18,\qquad m\le t,\qquad q+m\ge1. \tag{4}
$$
The last condition follows from the existence of a degree at least four in $D$. Thus $0\le m\le6$, $6\le t+q\le17$, and no multiplicity exceeds three. Four edges on one pair would use the entire connected kernel on just two vertices.

For a set of omitted kernel vertices, assign to each remaining component its ordinary cycle rank **plus** its number of surviving marks. These are precisely the component ranks in $D$ after omitting those same vertices, apart from extra trees. Indeed a suppressed path whose end is omitted leaves only a pendant path or a detached tree. A deleted mark leaves only the interior path of its old cycle. Reinstating a surviving mark adds one cycle to its own component.

We need two conditions on the multigraph $K$ before testing deletions. A triangle in the support means one using three distinct vertices.

**Triangle condition.** Every kernel edge between vertices with no parallel kernel incidences belongs to a triangle in the support.

**Forced double pairs.** Consider an edge $ij$ outside triangles in the support, with no parallel kernel incidence at $i$. If the only repeated pair at $j$ is a double $jk$, remove the whole pair $jk$ from the support for a connectivity test. Determine all such pairs in the **unchanged** kernel first. The support after all these removals must be connected.

*Proof of both conditions.* Each recorded pendant cycle has length at least three by odd connectivity, since a double cycle with a private degree-two tip would isolate that tip in the odd graph. Thus every physical parallel pair at a kernel vertex still contributes parallel edges in $K$. In particular $i$ has no repeated physical incidence. The kernel edge $ij$ is single. If it is a path with an interior vertex, the first edge out of $i$ touches a degree-two vertex without any repeated incidence. The triangle required by property 2 must then close back to $i$ along the next vertex of the path. For one interior vertex this gives another kernel edge to $j$. With more interior vertices this is impossible by the degree-two condition on a path between distinct ends. Hence $ij$ is a physical edge.

If $j$ had no repeated physical incidence, property 2 would put $ij$ in a physical triangle. A degree-two third vertex would give a parallel kernel edge. Any other third vertex would yield a triangle in the kernel support. Both alternatives contradict the hypotheses. Therefore $j$ has a repeated physical incidence, proving the triangle condition. When $jk$ is its only possible repeated pair and has kernel multiplicity two, **both** copies are direct physical edges. This pair is absent from the odd graph. The odd graph of $D$ connects all kernel vertices. Its paths between kernel vertices project to walks after the forced removals, since a discarded pendant cycle cannot connect distinct vertices and each forced pair had no subdivision. This proves the connectivity test.

## 5. Finite lemma and exact replay

**Finite lemma.** Every connected bridgeless loopless multigraph of degrees three and four with trivalent marks as in (4), satisfying the two conditions of §4, admits three vertices whose omission leaves every component of marked rank at most two.

Here is the complete search in [check_rational_planar_rank_ten.cpp](check_rational_planar_rank_ten.cpp). It requires only a C++20 compiler and the standard library.

~~~sh
c++ -std=c++20 -O3 research/check_rational_planar_rank_ten.cpp -o /tmp/ten
/tmp/ten
~~~

The following explains coverage and the checks. The search is over labeled constructions with repetitions. Both an optimized run and a second run with undefined-behavior and bounds checks under GCC 14.2 gave the table below. There is no graph isomorphism oracle or table of input graphs.

1. Loop over $m,q$ satisfying (4) and set $t=18-2q-2m$. Start at a marked trivalent vertex when $m>0$ and at a degree-four vertex otherwise. Process vertices in discovery order. In the current row, take edges to any already discovered but unprocessed vertices in increasing label order, using the remaining degree capacities. Then introduce new neighbors until the row is full. Their multiplicities range from one through three. Order the newly discovered vertices by the pair consisting of their multiplicity from this vertex and their degree.
2. This covers every required graph. Starting from the designated vertex in any actual graph, assign labels in batches when the neighbors of the current vertex are first discovered. The batch can have the indicated order, with ties chosen arbitrarily. All earlier neighbors already assigned their edges. Connectivity ensures the procedure continues until all vertices are processed. Test the triangle condition at the completion of each row, only against neighbors whose own degrees are already filled. No future edge could then change either of those two neighbor sets. Enumerate all remaining marks among the other trivalent vertices.
3. Detect bridges by depth-first search, counting a parallel copy to the parent as a back edge. For each bridgeless construction try every three-element set until one succeeds. In each remaining connected component $C$ compute twice the marked rank as
$$
2+\sum_{u\in C}\left(\deg_C(u)-2\right)+2\,\#\{\text{marks in }C\}.
$$
Degrees count physical multiplicity in the kernel. Testing exactly three deletions suffices since further deletion cannot increase the rank in any descendant component.
4. For every construction without such a triple apply the forced-double connectivity test. The last column counts those still unresolved. The code exits with failure on any unresolved construction or any change of the stated counts.

| Marks | Generated after triangle test | Bridgeless | No successful triple | Unresolved |
| ---: | ---: | ---: | ---: | ---: |
| 0 | 24,324,668 | 16,769,091 | 74 | 0 |
| 1 | 2,375,962 | 1,518,443 | 0 | 0 |
| 2 | 1,345,500 | 824,621 | 0 | 0 |
| 3 | 296,063 | 175,961 | 0 | 0 |
| 4 | 30,753 | 18,258 | 0 | 0 |
| 5 | 1,135 | 800 | 0 | 0 |
| 6 | 8 | 8 | 0 | 0 |

For example, one of the 74 difficult records has vertex set $A$ through $O$ and the following edges, with a superscript denoting multiplicity.
$$
\begin{gathered}
AB, AC, AD, AE, BD, BF, CE, CG, DE, DH, EH, \\
FI^2, GJ^2, HK, IL, JM, KN^2, LM, LO, MO, NO.
\end{gathered}
$$
The three edges $BF,CG,HK$ force the direct pairs $FI,GJ,KN$ respectively. Removing those three pairs separates $I,J,L,M,N,O$ from the rest. This illustrates why a test for the presence of a parallel pair, with no check of the odd support, loses information.

This proves the finite lemma by exhaustion. Pulling the three omissions back through §4 contradicts $h(D)>3$. This finishes the omission theorem.

## 6. The comparison needed for the rank bound

For clarity we specify the geometric dependency in the numerical consequence. In the [three-omission comparison, §§1–5](https://github.com/Euricotalavan/atg-geometric-analysis/blob/3519e72c5d415dee3ab2a3eca7c16c70e111ba64/research/planar-bindings-three-omissions-without-a-determinant-condition.md), the theorem is stated for ordinary bindings. The same comparison works with arbitrary primitive meridian caps on the one to three omitted labels. Here are the changes of input and why they suffice.

- Operate at all other labels along their actual page slopes. The operated disk neighborhoods are handlebodies of genera given by the component ranks, here at most two, by the [R827 neighborhood proof](atg_r828_the_actual_clasp_disk_planar_open_book_of_any_nonstandard_simply_connected_source_has_cycle_rank_at_least_two_after_deleting_every_one_binding_vertex.md). The old drilled inclusion in each handlebody kills both peripheral generators on every operated torus. It therefore factors on fundamental groups through the new filling for **any** slope, giving precisely the required boundary-compatible homomorphism.
- Each page cap extends the monodromy across its disk. The one to three remaining labels keep their actual primitive meridians. The [small-page calculation](rational-hopf-pairs-and-the-lexicographic-minimum.md#4-comparisons-using-only-balls-and-solid-tori) gives a genus-one gluing, a sum of such gluings, or a small orientable Seifert space over the sphere with at most three exceptional fibers. For pants the three slopes in product coordinates may have arbitrary time coefficients. A fiber cap is handled by the vertical splitting annulus and all other caps by Seifert extension. This is exactly the comparison class of §2 of the cited argument, including its cases with horizontal tori.
- From there the compression induction of §§3–5 uses only these closed comparison spaces, the simply connected source, the individual genera and the marked boundary maps. In particular, a separating rim that leaves the comparison bank connected retains the map to the **free product** of the two solid-torus groups as in that proof. It requires neither an integer surgery coefficient nor a nonzero surgery minor. The final low-genus input is the actual Heegaard-genus-at-most-two recognition used in [R827](R827-componentwise-clasp-cap-recognition-and-six-cycle-obstruction.md), with its independent classical sources.

If the omission theorem supplied no omissions, leave one arbitrary core unoperated. Vertex deletion cannot raise the cycle rank of a surviving component. The comparison now recognizes $Q$ as $S^3$, contradicting the nonsphere hypothesis. Hence the rank is at least eleven under the stated inputs. This conclusion concerns the specified minimum. The finite search checks the graph lemma alone, and supplies no upper bound on the cycle rank of an arbitrary source.
