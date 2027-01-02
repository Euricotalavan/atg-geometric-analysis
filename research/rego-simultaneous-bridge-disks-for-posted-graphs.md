# Simultaneous bridge disks for single-maximum arcs at a posted plat

Rêgo's [1988 thesis, printed pp. 43–45, 48, 75 and 83](https://web.archive.org/web/20231006085518id_/http://wrap.warwick.ac.uk/135031/1/WRAP_Theses_Rego_1988.pdf#page=87) invokes unbraiding extra strands to make a trivial relative arc system. Two issues are easy to overlook. Endpoints need not already lie on the base sphere, and several branches of a post may share the same stem. The following version deals with both. The bridge disks are simultaneous, so the neighborhoods of all the extra arcs can be transferred at once.

## 1. The pair to which the argument applies

Take a bottom ball $B$ in $S^3$. Above it use level spheres $S^2\times[0,H]$ with the upper end capped by a ball. The lower sphere is $\partial B$. All the graph data above the base are below the upper cap. Take an embedded finite tame graph $G$ meeting the base in distinct feet. Use finitely many strands smooth over the open regular height intervals, with the following elementary pieces.

- An ordinary strand is transverse to the levels.
- At a fork there is one lower strand and $k\ge2$ upper strands. An upper free end has one lower strand and $k=0$.
- A cap is a short arch with one maximum joining two lower strands.

Use the usual small unknotted vertex charts. There are no other ends, vertices or extrema above the base. The model includes a link with one minimum and one maximum per component, each minimum posted monotonically to the base or to a lower regular strand. It also allows more posted trees ending in free tips. In particular the minimum of a posted link component is a fork in $G$.

Let $N$ be a thin regular neighborhood of $B\cup G$ retaining the level-zero base outside the feet. Use an adapted neighborhood in which the frontier of the graph part above the base has no height minima away from the bottom circles. A regular strand has a product annulus. A fork splits a disk section into $k$ smaller disks by successive saddles. A free tip closes a disk. A cap joins two disks by a saddle and closes the resulting disk. These local models give such a neighborhood by gluing short product tubes. Round corners on the frontier inside the level region, leaving the bottom collars available. Separate the finitely many events in height if necessary.

Write $X=\overline{S^3\setminus N}$. Let $a_1,\ldots,a_t$ be pairwise disjoint properly embedded tame arcs in $X$. Each is strictly monotone or rises strictly from both ends to a single maximum. Endpoints are distinct, at the base or at regular frontier points, and each open arc is above the base. Use ordinary transverse pieces and simple turns, or the corresponding PL models. If starting with arcs on a spine picture, one must check these conditions on the actual arcs left after truncating at $N$.

**Theorem 3.** There are disjoint embedded disks $D_i\subset X$ with

$$
\partial D_i=a_i\cup b_i,\qquad D_i\cap\partial X=b_i,
$$

where the $b_i$ are disjoint arcs on $\partial X$ sharing just the respective endpoints with $a_i$. The exterior $X$ is a handlebody. Drilling the arcs leaves a handlebody. On its boundary the disks left from the $D_i$ meet the new meridian circles with geometric intersection matrix the identity.

Here the boundary arcs are free to move on $\partial X$. We do not require them to avoid additional marked curves or to lie in specified subsurfaces.

## 2. Sliding the endpoints to level zero

On the part of the frontier above the base, draw descending paths from all nonbase endpoints to bottom circles. At regular levels interpolate in the annuli. At a saddle every incident upper band has a passage to some lower band. At a maximum only the lower side is needed. There is no interior minimum and there are finitely many events, so each path can descend all the way. The starts may first be displaced slightly down along the frontier, avoiding other starts. Choose distinct landing points and avoid all intermediate starting points.

Take these paths in general position, with all crossings on regular product charts. At each crossing rejoin the two incoming ends to the two outgoing ends in order, exchanging tails. The bottom targets are unrestricted, so this preserves every requirement. Strict decrease prevents a closed component. We obtain disjoint paths with different lower ends. Continue them a little way across the bottom collars onto free base patches away from every foot and pre-existing endpoint.

Sliding the endpoints along these paths is an isotopy of the pair, with the boundary preserved as a set. To see the new arcs, append thin parallel copies of the paths pushed into $X$ except at the new endpoints, turning down to the base at the bottom. Use disjoint boundary strips and a small exterior collar. Away from the original endpoint germs the compact old arcs miss the strips on the boundary, so the push can miss the old arcs as well. In each strip the pushed extension is obtained by sliding the boundary endpoint along the strip and rounding the corner, which gives the indicated proper isotopy. Equivalently, pull back the final disks by isotopy extension.

The push can be strictly descending on each added portion. Choose the frontier paths transverse to the levels, use a sufficiently small smooth push on compact intermediate pieces, and turn in the foot collar at positive height before reaching the base. In the local product at a regular endpoint, a downward extension continues the old descending end or makes a single turn at the upper end of a monotone arc. Thus each extended arc now has both ends on the base and **exactly one maximum**. Arcs already based at both ends are unchanged. Denote this system by $A$. In the rest of the proof keep $A$ fixed.

## 3. Separating the branches of a stem

Once the endpoints are on the base away from the feet, the graph tubes can be narrowed without meeting $A$. Changing the size of a regular neighborhood gives a collar identification of exteriors, supported near the tubes and away from $A$. We describe a further local replacement and verify its effect **on the exterior pair**.

Choose a lowest remaining fork or free tip. Its lower strand goes uninterrupted to a foot, since a cap has no upper strand. Stop just above the vertex at the $k$ outlets, if any. The neighborhood of this stem and vertex can be chosen as a disk bundle $D\times[0,1]$ over height, attached to the base along $D\times\{0\}$. The rest of the neighborhood attaches at the top along disjoint inside disks $D_1,\ldots,D_k\subset\operatorname{int}D$. To obtain the bundle, trivialize small horizontal disks along the stem. Enlarge them locally in a vertex ball and cut just above the split so that one disk still contains the short outlet germs. This is a regular neighborhood of the local star with its outlet disks. The entire construction fits away from $A$ and the other strands. This uses only the unknotted vertex chart. There is no assumption that the long stem is straight in the original coordinates.

Replace the full stem by the $k$ products $D_j\times[0,1]$ attached separately at level zero. For $k=0$ remove the spike. At a fork the new upper branches descend along independent monotone strands to the base. These are chosen as product cores in the height trivialization, with the actual outgoing strands matched at the top. Write

$$
P=D\setminus\bigcup_j\operatorname{int}D_j.
$$

Up to rounding, the new exterior is the old exterior with $P\times[0,1]$ attached along

$$
F=(P\times\{1\})\ \cup\ (\partial D\times[0,1]).
$$

Indeed the former outer wall and the exposed top face are the parts in contact with the old exterior. The lower face and the vertical inner walls are now exposed. The pair $(P\times[0,1],F)$ is homeomorphic to the same product with attaching face $P\times\{1\}$ alone. In a collar of the outer boundary of $P$, a cross section is a rectangle. Carry the union of its top and outer edges to its top edge by a boundary homeomorphism fixing the inner edge, extend across the rectangle, and use the same map along the outer circle. This exhibits the attachment as extension of a boundary collar. In particular there is a homeomorphism of exterior pairs fixing $A$, since the attaching surface has a collar disjoint from $A$.

Repeat until no fork or free tip remains. Every step removes one such vertex and introduces none. What remains of $G$ is a family $C$ of arches from the base to itself, each with one maximum. We have identified the exterior with the complement of thin neighborhoods of $C$ above the base, preserving $A$. This argument deals with regular neighborhoods. Collapsing several punctures of a moving level sphere into one could have trapped a boundary path between them.

## 4. Building the disks by decreasing height

Consider $A\cup C$ in the ball above the base. A family of disjoint arches with one maximum each has simultaneous bridge disks to the base. Here are the details for different peak heights.

Sweep downwards. Just below a top turn join its two points in the level sphere by a short interval in the turn chart. On a regular slab the finite family of strand intersections with the sphere moves by isotopy. Extend this isotopy to the sphere and carry the disjoint joining intervals along. Before each next maximum, move the existing intervals off its location, fixing their endpoints. This is possible in a sphere with finitely many marked points because the new maximum is away from those points. More explicitly, trivialize the through strands across a small slab around that maximum. In these coordinates a small isotopy of the intervals relative to the through points misses the new point. Choose a smaller disk about it disjoint from all the intervals and a shorter slab so the new turn lies there. Introduce its short interval within that disk. Disjoint charts work as well for simultaneous turns.

At height zero each joining interval is an arc on the base. The trace of an interval from its birth at a turn to the base is a disk, since the interval collapses at the upper tip. Different traces are disjoint at every level. Distinct levels cannot intersect. This gives disjoint bridge disks for the combined system in the ball.

The disks for $A$ miss the cores $C$ including their endpoints. By compactness they avoid sufficiently thin neighborhoods of $C$. Return to the chosen neighborhoods by collar identification away from $A$, undo the exterior identifications of §3 and pull back the endpoint slides of §2. This proves the asserted disk statement for the **original** arcs. A ball drilled along disjoint arcs admitting simultaneous bridge disks is a handlebody. Cutting the drilled ball along the truncated disks recovers a ball, as is seen by pushing the arcs into disjoint boundary collars along the disks. Apply this first to $C$ and then to $A\cup C$. Alternatively, the $D_i$ exhibit the second drilling as adding $t$ boundary handles to $X$.

For the last claim, truncate each $D_i$ by removing a small tube about $a_i$. Its new side on the tube runs once from one end to the other as a section in product coordinates furnished by the disk. Hence it crosses a middle meridian circle of that tube once, and all other tubes are disjoint from the disk. This proves Theorem 3.

## 5. Attachments to earlier arcs and prescribed meridians

The extra arcs used for a clasp or tag need not all have their ends on the **original** graph. The next consequence gives a simultaneous disk criterion in that setting. Marking the meridians is important, since moving a cross section through a branch can change its isotopy class on the final boundary.

Let $G_0$ be a posted graph as in §1, including its bottom ball in the following notation. Add a tame graph in the exterior, allowing attachments at regular points and at vertices of $G_0$ with exactly one lower strand, or at distinct free base points. Subdivide at turns and attachments, so the added edges run strictly from a higher vertex to a lower vertex. Use standard height-conical vertex charts, in which each half-edge is a straight ray with nonzero height slope after a level-preserving coordinate change. Assume every new vertex outside $G_0$ has a lower neighbor. Mark some added edges by one small transverse meridian circle each, away from their ends. These are the cross sections on the frontier of the full thickened graph.

**Corollary 4.** Suppose that at each vertex outside $G_0$ at least one downward edge is unmarked. Then the exterior of the full thickening has simultaneous disjoint disks meeting the marked meridians with geometric intersection matrix the identity. In fact the marked set extends to such a system having one meridian per extra handle relative to $G_0$.

*Proof.* At each vertex outside $G_0$ retain exactly one unmarked downward edge. Retain all of $G_0$ and no other added edges. Repeatedly following retained arrows reaches $G_0$ by strict descent and finiteness. The retained pieces are trees attached at single roots. Indeed in any undirected cycle through the new part, or in a path joining different roots there, a highest new vertex would have two retained downward edges. For the path argument the first edges from the roots go upwards. Equivalently one may add the new vertices from low to high, each with just one edge into the part built so far.

This retained graph is again a posted graph. A new vertex has one lower strand and any number of upper ones. At an old attachment above the base the extra retained branches all run upwards. Each omitted edge now has both ends on the retained graph. Its open interior misses every other edge.

For clarity, the tubes can be chosen to truncate all the omitted edges in the form required in §1. In a vertex chart center the retained lower ray vertically and put the retained upper rays in a narrow cone. Put the omitted rays on either side of the level in much wider directions, pairwise distinct. Such changes of direction for two finite point sets in the upper and lower horizontal sections are made by plane homeomorphisms supported on disks. Scale each by the absolute height difference from the vertex, as for the [polyhedral tip chart](rego-lowering-minima-along-posts.md#3-moving-a-tip-and-preserving-the-incoming-branches). The changes fit in the vertex chart, using short interpolations of the sections at its outer ends. An ordinary round cylinder through the vertex then meets each omitted ray once on its lateral wall, before the retained upper branches split into their separate tubes. Choose the splitting or closing part above these crossings and the lower product tube below them. Use distinct crossing heights if necessary. On the base use separate ports. The marks lie outside these arbitrarily small charts.

The omitted edges truncated at this frontier are disjoint monotone arcs. Apply Theorem 3, then drill them. The transverse circles can be taken at the chosen marks, since one can move a section within the same unbranched tube. All desired disks occur together. There is one omitted edge for each added handle, since the retained trees contribute no genus. This proves the corollary.

**Successive tags.** Suppose arcs are added one by one, each monotone or single-maximum, with endpoints on the earlier graph and interior missing it. Allow later endpoints on earlier arcs, away from their turns and vertices, with the local charts just specified. For each monotone arc mark the first subedge below its upper endpoint. For each arch mark either subedge issuing downwards from its peak. These choices meet the condition of Corollary 4. At a later attachment point on an earlier arc its old downward continuation is unmarked. At a peak one of its two downward continuations is unmarked. Thus there is one simultaneous dual disk per added arc, at these precise positions, even with attachments to earlier arcs. If the required marks are prescribed elsewhere, the downward-edge test must be made on the actual marked subdivisions.

**Example.** Take the repaired three-minimum graph in [§4 of the cut-sheet note](rego-natural-trees-on-cut-planar-sheets.md#4-a-three-minimum-disk-and-an-actual-repair). Put the base at height $-1$ and join each minimum vertically down to it. The three posts have free tips. The two center-line arches attach to those tips, meeting each other only at the middle minimum. Mark a meridian on one side of each peak. At each peak retain the other side, and at each minimum retain the post. Corollary 4 gives a genus-two exterior and two disjoint disks with the specified geometric identity matrix. This calculation concerns the thickened graph. It imposes no requirement that the bridge disks miss the original sheet.

## 6. What transfers to a surgery picture?

Dehn surgery on disjoint link cycles inside the retained neighborhood leaves the exterior pair literally unchanged. For a posted plat one can see the inside as solid tori and vertex balls joined by tubes. Filling an interior core replaces a solid torus by a solid torus, with a new boundary identification. The post and added tubes still attach along disks. The regenerated inside is a handlebody, and the extra tube meridians away from the fillings retain their actual positions. The same exterior disks work.

For example, the [post order test](rego-lowering-minima-along-posts.md) can produce a tree of posts along with single-maximum twigs and descending leads. To use this note, the posts have to attach the extra tips to an actual posted graph or the base. Every twig and lead must meet that graph, or the stated earlier arcs, at actual endpoint ports. The full family, including any required clasps and ribbons, must have the indicated shapes and disjoint open interiors. A trapped ribbon with an unposted minimum is outside the hypothesis. Neither the order test nor the bridge-disk result guarantees those properties for all the arcs of a given surgery presentation.

The disks here are obtained **before** canceling the original handles. They may intersect the longitudinal disks used for that cancellation. For the separate ordered clasp argument see [the signed extraction and transfer proof in R826](https://github.com/Euricotalavan/atg-geometric-analysis/blob/7bb6aa36b24f6417e8025c47a5eecd95d766ef8d/research/atg_r828_a_genuine_finite_signed_or_normal_subgroup_weighted_singular_disk_register_has_a_disjoint_embedded_geometric_disk_register_with_no_larger_budget_and_repairs_the_ordered_clasp_cancellation.md), which requires the stated actual local cancellation geometry. In particular this note does not infer preservation of the disk markings through arbitrary subsequent cancellations.
