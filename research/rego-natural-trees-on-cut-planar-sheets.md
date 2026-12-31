# When can the minima on a cut sheet be joined by a natural tree?

**Research draft for independent review.** In §11.2 of [Eduardo Rêgo, *Characterizations of Homotopy 3-Spheres* (Warwick, 1988)](https://wrap.warwick.ac.uk/id/eprint/135031/), the proposed construction asks for a tree on each planar surface after excising a neighborhood of the singular set. The members of the tree must avoid the clasps and ribbons. The difficulty on printed p. 93 is whether a particular minimum can be joined to a lower one by an arc with only one maximum. The following test decides that question on a fixed sheet and constructs the arcs **simultaneously** whenever the individual tests pass.

References to the [archived thesis](https://web.archive.org/web/20231006085518id_/http://wrap.warwick.ac.uk/135031/1/WRAP_Theses_Rego_1988.pdf#page=102) use printed pp. 90–94, PDF pp. 102–106, especially Figures 83–86. Theorem 4.1 on printed p. 33 concerns the initial planar open book. The height problem arises later, in the proposed tagging argument.

## 1. Statement with fixed height and fixed obstacles

Let $S$ be the compact sheet left **after** removing the open forbidden neighborhoods. Round corners or specify a triangulation. Work with a height $h$ having distinct simple events. In the smooth case take a Morse function in the interior with nonvanishing differential at the boundary, Morse boundary restriction and distinct critical values including boundary events. In the piecewise linear case take distinct vertex heights, with at most four changes between higher and lower neighbors around an interior vertex link and at most two along a boundary link. This allows an ordinary saddle, and excludes multiple saddles. Take minima relative to $S$, including those on its boundary. Treat disconnected sheets component by component.

Use the following precise version of a natural tree. Its vertices are the actual minima, and each twig is a simple arc rising strictly from either endpoint to one maximum. The parent of a nonroot minimum has strictly smaller height. Interiors are in the sheet interior and disjoint from one another. For a forest the same convention applies to each tree. This convention gives the twigs required in §11.2 when the designated lowest boundary minimum is the unique root. We do not use extra branching vertices on a twig.

**Theorem 1.** Call a minimum forced if it has no single-maximum arc to any lower minimum. There is an embedded natural forest with **exactly** the forced minima as roots. In particular a prescribed lowest minimum can be the root of a spanning tree if and only if every other minimum has an individual arc to a lower one. For each nonroot, the infimum of the required peak height can be approached simultaneously, with arbitrarily small positive error.

One may also specify finitely many distinct regular starting points, off all event levels, and ask for disjoint strictly descending arcs to minima. These arcs can be taken together with the forest, disjoint except at minimum endpoints. Each can reach its **lowest** accessible minimum, so simultaneous strict upper bounds on their final heights can be tested separately. Such arcs are candidates for the descending portions of pseudo-tags. The theorem concerns their placement on the sheet.

**Allowed roots.** On printed p. 93 Rêgo also contemplates a forest rooted at boundary minima. For a specified set $B$ of allowed roots the exact test in this model is that every forced minimum belongs to $B$. Necessity follows from the outgoing twig at each nonroot. For sufficiency use the forest in Theorem 1. If all of $B$ must be roots, delete the outgoing twig of each remaining member of $B$. On any of the marked descents the final root has height at most that of the terminal minimum. This last statement controls a numerical height order only. An externally imposed order on tagged objects requires a separate check.

## 2. The finite test

Subdivide the Reeb graph at every event height. More explicitly, make a vertex for every connected component of the level at each event. Between consecutive event heights each component of the open slab is a product with fiber an interval or a circle. Put one directed edge for this band, from its upper to its lower incident vertex. Keep parallel bands distinct. Each edge decreases height. The sinks are exactly the minima.

For any vertex $x$, let $L(x)$ be the lowest sink reachable by a downward path, allowing a path of length zero. Compute these labels from bottom to top. For a nonsink keep one preferred edge to a successor with label $L(x)$.

Scan each edge $x\to y$ with $L(x)\ne L(y)$. It offers a twig

$$
m=L(y)\longrightarrow L(x)
$$

with peak at height $h(x)$ up to arbitrarily small error. Keep the lowest offer for each $m$. Minima receiving no offer are precisely the forced roots. The labeling and offer scan take linear time in the graph size given the level order.

**Why the local test is exact.** Let $m$ be a sink. A vertex reaching $m$ and some strictly lower sink is a common starting point for two descending paths. From such a vertex follow a path to $m$. Its first label is lower than $m$ and its last label is $m$. The first edge entering label $m$ gives an offer at no greater height. Conversely an offer at $x$ gives paths to both sinks, by following the preferred edges from $x$ and from $y$ respectively. This proves equivalence for every peak ceiling, including the least one. Strict descent on the selected parent relations excludes cycles.

Every actual twig gives just such a common starting point. Project its two descending halves to the graph. If the peak is in a regular band, both halves pass through the same lower end of that band before reaching different sinks. Use that lower end. Otherwise use the event containing the peak. In particular, a root with no offer cannot be removed just by choosing different simultaneous routes.

**Auxiliary vertices.** Even allowing extra vertices and monotone edges, the same forced roots and the same peak lower bounds persist if height is nonincreasing at **every** parent step. Indeed the first edge leaving a nonroot minimum $m$ cannot descend immediately. It must rise to one peak and then descend to a different parent point $p$ of height at most $h(m)$. Continue the projected path from $p$ down to a sink, subdividing a regular band at $p$ if needed. This sink is strictly lower than $m$. In the equality case $h(p)=h(m)$, the point $p$ cannot lie in a sink component, since a sink level component is an isolated minimum and all minimum heights are distinct. The peak therefore still supplies a common upper vertex for $m$ and a lower sink, or the lower endpoint of its regular band does. The preceding test applies without having to embed the continued path. Sufficiency already holds without auxiliary vertices. This argument would not justify ignoring the height of an intervening auxiliary vertex.

## 3. Realizing all offers on the surface

The converse needs a geometric construction. Projected paths may share arbitrarily long suffixes. The following argument splits them into separate arcs without adding peaks.

**Local passages.** A downward path through an event can pass from any incident upper band to any incident lower band. At a regular component use a product. At an interior simple saddle the two upper and two lower sectors alternate, so each upper sector shares a regular level arm with each lower sector. Cross on that arm away from the saddle. At a boundary tangency with both upper and lower incident bands the corresponding half-disk has one sector on one side and one or two on the other, again with the required adjacencies. An incident band can be followed to its sector since the regular parts of the connected critical level have product neighborhoods leading up to the unique critical point. The same description follows from the upper and lower links in the PL case. A band with a connected regular fiber allows arbitrary endpoint positions on that fiber at different heights by strictly descending interpolation.

**Launching a twig.** At an offer there are two different lower bands. They are the only lower bands of that event, so at most one twig is launched there. Place the peak and two small downward arms in a small chart at the saddle. For instance, for $h-h(x)=t^2-z^2$ take a short segment parallel to the $z$ axis at small positive $t$. In the boundary model $h-h(x)=t-z^2$ with $t\ge0$ use the same choice. Each arm reaches a different lower band. The peak can be made lower than $h(x)+\varepsilon$ for any prescribed $\varepsilon>0$. The PL sector models give the same construction with $|z|$ in place of $z^2$. Through passages at this event use the regular arms outside a smaller chart reserved for the launch.

**Continuing downwards.** From its two lower bands, each twig now follows the selected preferred edges. A marked start descends in its band and then also follows the preferred edges. At a boundary start first go slightly inward and downward. Within each band route the finitely many descending strands in general position. Use separate small passages at regular event points, and disjoint radial approaches to each terminal minimum. Avoid all other starts. This can be done with only finitely many transverse double points of strictly descending strands in regular product charts, away from the launches.

At any such crossing both strands have the **same terminal minimum**. In fact within a band every strand is headed to the label of its lower end, even on the nonpreferred first edge of an offer. In a small rectangle with height as vertical coordinate reconnect the two upper ends to the two lower ends in left-to-right order by disjoint strictly descending arcs. This exchanges the tails, preserving both intended terminals. Do this in disjoint small rectangles around all crossings. No turn is introduced, and no descending arc can close up. The two arms of a twig have different terminals and cannot meet after this operation. The result is the required embedded forest together with all the marked descents. This proves Theorem 1.

The construction permits rerouting on the cut sheet. It imposes neither a fixed relative homotopy class nor a fixed germ at a marked start. A target required to be below a given height is possible exactly when the label of the lower end of its starting band is below that height.

## 4. A three-minimum disk and an actual repair

Let $S$ be the graph of $f(x)+g(y)$ on $[0,5]\times[-1,1]$. Interpolate linearly in each variable, taking

$$
(f(0),\ldots,f(5))=(0,4,2,5,1,3),\qquad
(g(-1),g(0),g(1))=(1/7,0,1/3).
$$

The three minima have $x=0,2,4$, all at $y=0$, with heights $0,2,1$. The rightmost one can reach only the leftmost if its parent must be lower. Any arc making that trip must meet $x=3,2,1$ in that order somewhere along it. The corresponding heights are at least $5$, at most $2+1/3$, and at least $4$. This is impossible for an arc with a single maximum. The middle minimum can reach the left one along $y=0$. The sharp forest therefore has two roots, even though the sheet is a disk without obstacles.

Change only $f(2)$ to $1/2$ and interpolate again. This is an ambient isotopy of the isolated graph, by vertical displacement over its domain, extended over a collar. Now the center line gives a tree with two twigs of optimal heights $4,5$. The point on $y=0$, $2<x<3$ at height $7/2$ can descend below height one to a minimum in the new example, but could not in the original one. This example concerns the geometry of the sheet alone. It asserts no realization of the two-root obstruction by a complete surgery picture.

## 5. Verification and limits

The [mesh program](check_rego_trees.py) reads integer or rational vertex heights and triangle indices. The user supplies a triangulated cut sheet. The program validates the vertex links and simple events, slices the triangles at vertex heights and intermediate levels, and records the limits of the regular bands at both ends. Its output gives the original vertex indices of the roots, each chosen pair of descent routes, and the peak infima. A step $[i,j]$ uses the zero-based $j$-th outgoing band of event $i$. Parallel bands at a given step are ordered by the lexicographically least edge intersected. A marked start can be specified by an edge and a regular height in its interior. The optional field `below` is a strict height ceiling on its terminal minimum.

~~~sh
python3 research/check_rego_trees.py
python3 research/check_rego_trees.py --example original > /tmp/rego-original.json
python3 research/check_rego_trees.py /tmp/rego-original.json
python3 research/check_rego_trees.py --example lowered > /tmp/rego-lowered.json
python3 research/check_rego_trees.py /tmp/rego-lowered.json
lean research/RegoMinimumTree.lean
~~~

The default replay checks both triangulated disks and all 720 profiles obtained by permuting the six integers from zero to five along the center line. For each profile it compares the two diagonal choices across the grid and traces the reported routes to their endpoints. An independent test uses only the neighboring valleys. An arc to a nonneighbor must cross two peaks separated by a valley that stays strictly below both even at the largest transverse displacement $1/3$. Consecutive minima can use the center line and their intervening peak is optimal by the intermediate value theorem. The program also compares the local edge scan with an independent search through reachable sinks for all 33,867 directed graphs on one through six vertices with edges strictly decreasing in a fixed vertex order. The [Lean proof](RegoMinimumTree.lean) checks the all-ceilings graph equivalence under the stated label hypotheses and the absence of cycles for strictly decreasing parent relations. Both declarations report no axiom dependencies in Lean 4.19.0. Neither check verifies the geometric passages.

In applying the test to Rêgo, the actual post minimum must be the root and the actual forbidden neighborhoods must be removed. Each separate sheet must pass. A forest with multiple roots records the obstruction to this particular minimum-to-minimum construction at fixed height. If the parent order is tested only on selected vertices, the auxiliary-vertex argument in §2 need not apply. The fixed-height test does not establish the availability of suitable height changes in an arbitrary posted picture, simultaneous boundary parallelism in the complementary handlebody, the subsequent handle cancellations, or recognition of a general homotopy sphere.
