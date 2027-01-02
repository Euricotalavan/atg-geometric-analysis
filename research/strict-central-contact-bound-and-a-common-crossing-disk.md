# Strict central contact bound and a common crossing disk

Assume the hypotheses of [Central contacts](central-contacts-in-a-star-of-page-arcs.md). In particular the chosen page has no singleton disk, the center is $w$, there is a returning arc there, $G\ge3$, and the splitting with just $w$ on one side is strongly irreducible. Keep the notation $p,r,c,f$ for the number of central inside intervals, returning arcs, components of the central sphere graph and boundary polygons. Let $k$ count the inside intervals on **all** labels.

**Theorem.** The central count satisfies
$$
                             p\ge G.                                    \tag{1}
$$
Moreover, if $f=3$ and $2p<3G-2$, all $k$ inside intervals admit a common product neighborhood of the form $D^2\times I$ in the ball, running between two disks on its boundary. In this product they are distinct vertical strands. There is an actual embedded disk in the ball bounded by the marked section $J$ meeting each interval transversely **once** and otherwise missing the retained cores. The intersections need not have equal signs. As throughout, the assertion is for this one section.

## 1. The missing endpoint of the count

Use the tree of regions cut by the returning arcs in [Central contacts, §2](central-contacts-in-a-star-of-page-arcs.md). The $G$ noncentral rims mark different vertices at pairwise distance at least $f$. All leaves are marked. Otherwise a returning arc cuts off a disk on the restored page, contrary to the absence of a singleton and the bridge disk veto as in §1 there.

An unmarked vertex contains no spokes, since any spoke from $w$ to another rim stays in the region containing that rim. Thus it is a whole disk on one side of the sphere. Call such vertices inside or outside accordingly. Adjacent unmarked vertices have opposite sides. The unmarked inside vertices are precisely the pure central disks. Indeed a disk with only central slots has boundary using only returning arcs and central rim segments. It occupies the entire region on that side of those cuts. Write $x_0$ for their number. Their degrees are at least two.

If $c=1$ the [integral cycle statement](ball-pieces-of-a-heegaard-surface-and-integral-disk-rows.md) gives $x_0\ge p$ and at least one pure central disk has odd degree, by full rank modulo two. Consequently
$$
                         r\ge 2x_0+1\ge2p+1.                           \tag{2}
$$
Each returning arc can count on just one inside disk.

Suppose $p=G-1$. By [the preliminary bound](central-contacts-in-a-star-of-page-arcs.md), $c=1$ and $f$ is three or four.

* If $f=3$, then $r=2G-1$. The radius-one subtrees about the marks are disjoint and together use at most $G$ edges, since connecting them requires at least $G-1$ further edges. Thus all marks are leaves, each joined to a different unmarked vertex. These are all the unmarked vertices, since the tree has $2G$ vertices. By (2) the pure central disks account for all $2G-1$ edges. Each unmarked neighbor of a marked leaf must be inside, since the marked vertex is not a pure central disk. This makes all unmarked vertices inside, impossible as they form a connected tree with $G\ge3$ vertices.
* If $f=4$, then $r=2G$. The radius-two subtrees about the marks are edge-disjoint and each contains a path of length two. They exhaust the tree and each is precisely such a path. In fact each mark is a leaf, since it has a path of length two to start toward another mark and any other incident edge would be extra. The paths can meet only at their far endpoints, so connectivity makes the tree a star with $G$ arms of length two. The number of unmarked inside vertices is either one or $G$, according to the side of its center. But (2) and $r=2G$ force $x_0=G-1$, a contradiction.

This proves (1).

## 2. Comparing different pages without singletons

Call a regular page good when its cleaned disks have no singleton. The sphere and the actual slots stay fixed in this comparison. Cleaning the circles on a page leaves its arcs unchanged, as in [the switch count, §1](https://github.com/Euricotalavan/atg-geometric-analysis/blob/39b6fe7d2b7ac7e204beb4e67664f185624d2f46/research/section-sphere-switches-and-primitive-disk-counts.md).

In the present hypotheses every good page has all its arcs incident to $w$. To see this, follow the disk side in [the sphere sweep, §1](central-contacts-in-a-star-of-page-arcs.md). Write the ordered pair of page times as $(s,t)$, with $X$ containing the product in positive time from $s$ to $t$ and the $w$ torus. Whenever at least one time is fixed at a good page, all polygon rims are essential and their common disk side is constant through the sweep. The proof there uses only the arc data on the fixed page. Closed levels within that page do not affect the polygon argument.

Start near the chosen page with $X$ short. The side is $Y$. Keeping the first time fixed, move the other to any other good time. Now keep that second time fixed and move the first forward so that $X$ is short there. The side is still $Y$. An arc missing $w$ would by itself give a proper disk in $S\cap X$ in this short product, with essential polygon rim, a contradiction. This shows the assertion without requiring the times between the two good ones to be good.

The number $Q$ of noncentral slots is fixed. Thus on every good page $r$ is the total slot count minus $2Q$, and is constant. Suppose now $f=3$ at the chosen page and $2p<3G-2$. Then $c=1$ there and $r=2p+1$. If another good page had $c\ge2$, it would have at least five polygons and therefore $r\ge3G-1$ by the tree distance estimate. This contradicts the hypothesis. Hence all good pages have $c=1$ and three polygons.

By (2), on each good page there are exactly $p$ pure central disks, one with three slots and the others with two. All returning arcs have been used. A mixed disk must alternate central and noncentral slots. It has just one run of selected slots for the selection $\{w\}$ by the forest assertion in [the integral cycle statement, §2](ball-pieces-of-a-heegaard-surface-and-integral-disk-rows.md), since the graph $H$ there has one vertex. Thus every mixed disk has two slots. The total disk count on every good page is $p+Q$.

The next four-ended switch after the chosen time exists, by $k\ge p\ge G$ and [the exact switch count, §2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/39b6fe7d2b7ac7e204beb4e67664f185624d2f46/research/section-sphere-switches-and-primitive-disk-counts.md). It changes the disk count by one, so the resulting state cannot be good. A singleton must be split off. Splitting a two-slot disk would create two singletons and is impossible. Thus the three-slot disk splits, and it is the **pointed** disk. Indeed the singleton contains the section point, which cannot transfer between unaffected regions. For precision, between four-ended switches the arcs are isotopic with their moving endpoints on the page punctured at the section. At the switch use the narrow band in that punctured page. In the arc-cut restored page the split subdivides one disk, leaving the section point in one of its two parts if it belonged to that disk. This identifies the pointed disk also back at the chosen good time.

## 3. The simultaneous product

The $p-1$ pure two-slot disks connect the $p$ physical central intervals in a tree. In fact each joins distinct intervals by [primitivity](https://github.com/Euricotalavan/atg-geometric-analysis/blob/39b6fe7d2b7ac7e204beb4e67664f185624d2f46/research/section-sphere-switches-and-primitive-disk-counts.md), and its row modulo two is the usual incidence row of an edge. These rows are independent since the $p$ pure rows have full rank. For every noncentral interval choose one of its slots. Its two-slot mixed disk connects it to a central interval. Adding these disks gives a tree of $k-1$ disjoint rectangles in the interval exterior $W$, all missing $J$.

Here the word rectangle records the two slot sides and two sphere arcs. Extend the slot sides radially to their physical intervals. The extensions may be made simultaneously. Different slots along a single interval are distinct sheets at every point of that interval, and their radial strips have just the interval itself in common. The resulting union of the tree rectangles with the intervals has a product thickening $D^2\times I$ with the stated strands. Explicitly, assign the interval coordinate at one strand, and extend it across each rectangle to the next strand, reversing the parameter there if necessary. There is no closing constraint since this is a tree. Each transverse slice thickens a plane tree to a disk. The rotations of the strips along a strand preserve their cyclic order, and the end disks lie on the sphere. Take the thickening thin enough to miss $J$.

The exterior of the product in the ball is $W$ cut along the chosen rectangles, with corners straightened. It is a solid torus. Indeed $W$ is a genus-$k$ handlebody by [the tangle theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/a60774b1ed874c45551828335f5e07c51f157e48/research/free-tangles-at-a-saturated-inverse-section.md), and the $k-1$ disks are jointly nonseparating. Their pairings with the interval meridians give the independent tree rows modulo two. A disconnected cut would give a nonempty cutset of disks whose mod-two sum is a relative boundary, contradicting this independence.

The section is a core of this solid torus. To verify the marking, drill $J$ first. By the tangle theorem this gives a compression body with negative boundary the section torus. Cutting on the same disjoint disks at the positive boundary gives compression bodies. The cut remains connected since drilling out a circle preserves connectivity. Its positive boundary is a torus, just computed, and its negative boundary is a torus. It is therefore a product. This proves the core assertion.

On the side annulus of the tangle product take the boundary of a transverse disk slice. It is a longitude of the exterior solid torus up to meridional twist. Indeed gluing the product back is attachment of a two-handle there, giving a ball, so its class generates first homology of the solid torus. Join that boundary to $J$ by an annulus in the exterior solid torus, then use the disk slice. The resulting embedded disk has precisely one hit on each of the $k$ intervals. No alteration of the marked filling slopes or of the retained core embeddings was used.
