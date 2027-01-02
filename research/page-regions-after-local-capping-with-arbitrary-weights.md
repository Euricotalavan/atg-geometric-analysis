# Page regions after local capping with arbitrary weights

An extra handle in the general Heegaard splitting of a filled bundle can be troublesome at the genus bound. With a genuine local set of page caps, a covering argument removes it for page graphs separated from just one inverse section. The lifted page can have positive genus and permuted rims.

Let $M$ be a closed connected orientable $3$-manifold with $G=g(M)>0$. Start with a compact connected orientable page $P$ with boundary, its mapping torus, and solid-torus fillings giving $M$. No restriction is placed on the time degrees of the filling meridians. Let $A$ be a nonempty collection of $s$ filling cores lying together in the interior of a ball in $M$. Each selected torus is to have a single page rim. Leave at least one rim unselected.

On the selected tori change the meridians to the actual page slopes. The bundle extends across those solid tori by disks. Denote its page by $P_A$, a selected inverse core by $J$, and the filled manifold by
$$
                  Y=M\# L,\qquad H=1-\chi(P_A)=1-\chi(P)-s.
$$
Indeed, the surgery takes place in the given ball. Capping its operated side by an external ball defines the closed manifold $L$. The core $J$ in that side is a section, meeting every capped page once. All unselected fillings are unchanged.

**Theorem 2.** Suppose $Z\subset\operatorname{int}P_A$ is a finite graph contained in a ball in $Y$ disjoint from $J$. Put
$$
        r=\operatorname{rank}\operatorname{im}
          \big(H_1(Z;\mathbb Q)\longrightarrow H_1(P_A;\mathbb Q)\big).
$$
Then
$$
                            G+r\le H.                                    \tag{1}
$$
If $b_1(L)>0$ the stronger bound $G+r+1\le H$ holds, and in that case the supporting ball need not avoid $J$. One can use disjoint supporting balls. The empty graph is allowed. In particular no unit filling and no individual spanning disks for the selected cores are needed.

For a planar page with $b$ rims and $s=b-1-G$, every simple closed curve on $P_A$ lying on an embedded sphere disjoint from $J$ bounds a disk on $P_A$. Equivalently, a closed level of such a sphere on the old page cannot separate two **retained** rims. For this application take a disk neighborhood of the curve on the sphere, enlarged slightly at the edge and thickened in $Y$. The sphere can be essential. The assertion applies, in particular, to the original separating sphere of the capped ball.

## 1. Reading a page graph by meridian disks

We first record a fact about an arbitrary connected bordered page $F$. Use an embedded finite graph $T\subset\operatorname{int}F$. Let $r_F$ denote the rank of its image on first homology in $F$, always with rational coefficients.

There is a subgraph $T_0\subset T$ of cycle rank $r_F$ such that every complementary region reaches $\partial F$. To see this, whenever a region missing $\partial F$ exists, choose an edge separating two distinct regions with at least one missing $\partial F$. Such an edge exists by following a transverse path to the boundary. Remove an open middle segment of the edge. The two regions merge. The oriented frontier of the region missing $\partial F$ gives a null-homologous cycle on the graph, using the edge with coefficient $\pm1$. This can be read by retracting the frontier of a thin regular neighborhood onto the graph. Subtracting a multiple of that cycle removes any passage through the deleted segment. Thus the image on homology is preserved. When every region reaches $\partial F$, inclusion of the graph is injective on first homology. In a triangulation including the graph, a bounding two-chain would have constant coefficient on each region, forced to be zero at the boundary.

Take a small surface neighborhood of $T_0$ built of vertex disks and edge bands. A circle component can be given a vertex. For each edge outside a spanning forest take its band cocore. These $r_F$ arcs extend disjointly through the complement of the neighborhood to proper arcs of $F$. Indeed each complementary component reaches an original boundary. Join the boundary circles carrying endpoints to an original one by a tree of disjoint connecting arcs, running parallel strips for all endpoints. Equivalently cut that component along arcs joining distinct boundary circles until all endpoints and an original boundary interval are on a common boundary, then route the endpoints in a thin collar, using parallel copies of the cutting arcs on regluing. Each extended arc hits $T_0$ exactly once, and cutting at all hits preserves its number of components.

Suppose a Heegaard handlebody contains a product $F\times I$ with $T$ on an interior level and is obtained from this product by adding boundary one-handles. The product disks of the extended arcs can avoid the attaching disks. Indeed a boundary isotopy of the product puts the disk rims away from finitely many feet, and extends in a collar missing $T$. Now [Theorem 1](local-graphs-and-disk-systems-in-heegaard-splittings.md) gives
$$
                      g(\text{ambient})+r_F\le h                         \tag{2}
$$
when $T$ is local and $h$ is the splitting genus. The disks need only read the subgraph $T_0$. This also works for a compact subsurface by taking a spine.

One useful lifting observation follows from the same construction. In a finite page cover, possibly branched at interior points off $T$, every region complementary to the preimage of $T_0$ still reaches a boundary. Lift paths to the boundary missing the branch values. Thus that lifted subgraph still injects on first homology. If it is a union of $l$ copies mapping homeomorphically to $T_0$, it contributes $l r_F$ independent classes.

## 2. The product inside the actual splitting

For an arbitrary filling of a bundle with page $F$, use the [arbitrary-cap construction, §3](atg_r831_cyclic_branching_over_each_actual_disk_bounding_cap_core_forces_an_exact_page_linking_divisibility_heegaard_budget_in_every_primitive_planar_filling_chart.md). Choose the cutting level different from the graph level. Give the solid tori, boundary collars, and tubes about a complete arc system at the cutting level to one bank. This joins the solid tori to a connected handlebody, since the arcs cut $F$ to one disk. It uses $1-\chi(F)$ tubes. The other bank cut along the remaining page disk is a product with collar indentations at the two ends. Straightening the indentations away from the graph level gives $F\times I$ with one returning one-handle on restoration of the disk. In particular (2) applies with
$$
                             h=2-\chi(F).                                 \tag{3}
$$
All thin truncations can miss the interior graph. Boundary circles may be permuted. With a unit meridian one can instead use the [actual product bank, §1](atg_r833_a_single_actual_unit_page_weight_improves_the_geometric_fibre_filling_genus_bound_and_saturated_local_caps_have_only_sphere_or_projective_passive_factors.md) and take $h=1-\chi(F)$ in (2). Equation (3) suffices below.

## 3. The finite-homology case

Suppose $H_1(L;\mathbb Z)$ is finite. Choose a prime $l$ not dividing its order. In the exterior of $J$ in $L$ there is a character to $\mathbb Z/l$ sending the meridian to one. Indeed the meridian generates the first homology over $\mathbb F_l$ by excision and the relative sequence, since $L$ is an $\mathbb F_l$ homology sphere. Extend trivially across the punctured $M$ side. Take the associated connected cyclic cover and fill over $J$ by the ordinary degree-$l$ branching model.

The closed cover contains $l$ disjoint copies of punctured $M$ attached along spheres to the connected covered side of $L$. Thus its genus is at least $lG$ by connected-sum additivity. The page upstairs is connected, of degree $l$ with one totally branched point. Indeed the small peripheral circle at the section generates the covering group. Cutting the bundle in time and lifting the punctured page product gives a product, and filling the section extends it by the branched disks. In particular
$$
               \chi(\widetilde P_A)=l\chi(P_A)-(l-1)=1-lH .
$$
The unselected fillings lift to genuine solid tori with their induced slopes.

The ball supporting $Z$ lifts trivially since it misses $J$. Its $l$ copies are disjoint balls and all $l$ copies of the graph occur on this one connected page. Section 1 gives at least $lr$ independent classes there. Equations (2) and (3) therefore yield
$$
                         lG+lr\le 1+lH.
$$
As $l\ge2$, integrality proves (1). There is no requirement that the cover of the $L$ side itself have genus zero.

## 4. The positive first Betti number case

Take a surjection from $H_1(L;\mathbb Z)$ onto $\mathbb Z$, reduce modulo $l\ge3$, and again use the trivial character on the punctured $M$ side. The connected unbranched cover has genus at least $lG$ as before. In the lifted bundle, the preimage of a page can be disconnected. The lifted exterior is connected since removing finitely many lifted core circles leaves it connected. Thus first return to one component gives a bundle on that exterior. Its page covers $P_A$ in some degree $d$ with $1\le d\le l$.

A supporting ball now lifts trivially without any condition at $J$. Each chosen connected page contains $d$ copies of the graph. Apply (2) and (3) to this page to get
$$
              lG+dr\le 2+d(H-1),
       \qquad (l-d)G+d(G+r+1-H)\le2.
$$
If $G+r+1>H$, the left side of the second inequality is at least $l$ since $G\ge1$. This proves the stronger bound and finishes the proof.

## 5. What this controls on the sphere

More generally take a finite collection of disjoint closed levels on one regular planar page of a sphere missing $J$. It lies in a single disk on the sphere after removing a small open disk away from the levels. If cutting the capped page on these circles leaves $t$ components containing retained rims, the homology rank of the circles is $t-1$. Indeed a planar surface has the boundary classes as generators with their one total relation. The circles give sums over the sides of edges of the dual tree, equivalently the sums of the rims within the $t$ nonempty regions subject to that one relation. Hence
$$
                           s+t-1\le b-1-G.
$$
The same bound applies to the rank of any graph drawn in a compact part of the page supported in a ball away from one chosen inverse section. At saturation, a circle enclosing only inverse points can still be essential on the punctured page. Removing such circles or producing a disk-preserving descent requires additional geometry.
