# Central contacts in a star of page arcs

In the [one-section setting](https://github.com/Euricotalavan/atg-geometric-analysis/blob/a60774b1ed874c45551828335f5e07c51f157e48/research/free-tangles-at-a-saturated-inverse-section.md), let $F$ be a planar page with $G+1$ rims, $G=g(M)\ge3$, and nonzero meridian weights. Assume that the genus-$G$ splitting below is strongly irreducible. This holds for an irreducible source with no closed orientable incompressible surface of positive genus, by minimality and Casson–Gordon. We keep this extra hypothesis explicit.

Use a minimum essential sphere in the section exterior. Fix a regular page on which, after cleaning the closed levels, no inside disk has just one slot. Suppose every arc touches a particular rim $w$ and at least one arc returns to $w$. All weights are allowed. We will count multiple physical intervals of the same label separately.

Write $p$ for the number of inside intervals on $w$, so the sphere meets the actual $w$ core $2p$ times. Let $r$ be the number of returning $w$ arcs and let $\Lambda$ consist of those arcs extended to the $2p$ physical punctures on the sphere. Let $c$ be its number of components, with isolates included. Set
$$
                    f=r-2p+2c .
$$

**Theorem.** Every component of $\Lambda$ contains a cycle, $f\ge3$, and
$$
 \begin{array}{ll}
 r\ge Gf/2                 & (f\text{ even}),\\
 r\ge G(f-1)/2+G-1         & (f\text{ odd}).
 \end{array}                                                         \tag{1}
$$
In particular
$$
                            p\ge G-1.                                  \tag{2}
$$
There is also an upper restriction when $G>2$, namely $(G-2)f\le4(p-c)$. These are conditions on the physical central label of a single such page. The proof does not assume that the individual central intervals have the same winding or that their windings have nonzero sum.

## 1. Which side has the disks

Use the [two-bank construction, §2](ball-pieces-of-a-heegaard-surface-and-integral-disk-rows.md). Put only the $w$ torus on the first product $X$, and all other tori on the other product $Y$. The genus is $G$ and the side $B$ of the sphere containing the section is a ball. Keep one page at the chosen time and vary the other page through the complementary open turn. The splittings vary by isotopy. They have two actual pages joined by one annulus per rim, using the vertical annulus of the product **not** receiving that torus.

We give the sphere sweep argument to specify the hypotheses needed for the count. Let $\Sigma$ be the current splitting surface. At any regular time the intersections on it which use page arcs are polygons alternating through the two pages. Their vertices are matched through the actual joining annuli by the physical meridian segments. Old closed intersections within a page can be ignored. We may make the Morse position generic away from a small product of the fixed cleaned page.

Every polygon is essential on $\Sigma$. Indeed all arcs on the fixed page are essential even after restoring the section point. A boundary-parallel arc would cut off a disk with no other retained rim. An outermost such arc gives a singleton inside disk or a forbidden bridge disk missing the section point, by [the page cleaning and bridge argument](https://github.com/Euricotalavan/atg-geometric-analysis/blob/a60774b1ed874c45551828335f5e07c51f157e48/research/free-tangles-at-a-saturated-inverse-section.md). On the moving page each disk cut off by a boundary-parallel arc must contain the section point since the arc is essential on the punctured page. Nested disks are allowed. The observation excludes two disjoint outermost disks.

Cut $\Sigma$ at the middle circles of the joining annuli, viewing the halves as page collars. If a polygon bounded a disk, the middle circles would cut this disk into a tree of disks. No middle circle can lie wholly inside, since each is essential on the double. Each leaf gives a page subarc cutting off a disk with a rim interval, on the corresponding page with its collar. No leaf can be on the fixed side. Take an innermost polygon disk if necessary, so its interior contains no other polygons. Then both leaf disks on the moving side have interiors clear of page arcs. Both must contain the section point of that page, impossible for disjoint leaves. In this argument the same innermost choice also justifies the fixed-side assertion if there are nested boundary-parallel arcs. Equivalently any boundary-parallel fixed arc would have an innermost one, which is impossible. The old closed levels, if present, do not affect the page arcs or the leaf disks.

Each polygon bounds a disk in the ambient manifold on the sphere. By [Scharlemann's no nesting lemma, as stated in Bachman–Schleimer, Lemma 2.1](https://arxiv.org/pdf/math/0212104#page=4), it bounds a proper disk on one of the two sides of $\Sigma$. All these disks must have the same side, since the polygons are disjoint and the splitting is strongly irreducible. For coincident rims take parallel copies. The side stays fixed as the page moves. At a saddle the before and after systems can be represented disjointly under the local identification of the splitting surfaces. The saddle exchanges two resolutions by a band on the surface, on a single side of the old curves since the sphere separates. A small neighborhood gives the old rims pushed to the opposite side and the new rims on the band side. Unchanged curves can be taken parallel. Centers do not affect the polygons. There is always a polygon since the page arcs have physical endpoints. Strong irreducibility therefore excludes a change of side.

When the product for $Y$ is very short, a returning $w$ arc gives a disk in $S\cap Y$, a strip with both ends free at $w$. Hence the side throughout is $Y$. Now take $X$ very short. The intersection $S\cap X$ thickens $\Lambda$ with strips terminating at the other rims. All its components are planar, and none is a disk by the side just determined. Thus every component of $\Lambda$ has a cycle. Its thickening has a total of $f=r-2p+2c$ boundary polygons, all bounding essential disks in $Y$. In particular $f\ge2c$.

## 2. Distances in a tree on the true page

Cap the $G$ rims other than $w$ by marked disks in the abstract page. Cutting the resulting disk on the $r$ returning arcs gives a tree of regions with one edge per cut. Mark the region of each of the $G$ caps, with multiplicity at first.

Different marks are at distance at least $f$. To prove this choose a closest pair. There is a proper page arc $\beta$ between two distinct noncentral rims, avoiding the spokes to $w$, crossing just the returning arcs of a shortest path once each. Here are details of the endpoint issue. If two marks lie in one region, a path there between distinct rims can be made disjoint from the spokes for some such pair. Choose a path with the fewest crossings over all pairs in that region. At a first crossing one can follow a parallel of the crossed spoke to its rim, shortening the path if the rim is different from the starting one. If it is the starting rim, use that parallel as the new start for the rest of the path. Remove any self-intersections. Thus the minimum is zero. Otherwise each end region of a closest pair contains just its own marked rim, and a path from the incident cut edge to that rim can follow a first encountered spoke to the rim. Intermediate regions are unmarked and contain no spokes. The paths can therefore be joined as asserted.

If the distance is $l$, the product disk $\beta\times I$ in the short bank $X$ has rim meeting the boundary polygons a total of $2l$ times. Take the interval short enough to preserve these intersections on both ends. The vertical ends miss all physical puncture segments. This disk is essential, since an arc joining distinct rims has a dual closed curve on the page and the disk is disjoint from the attaching annulus at $w$. Each of the $f$ polygons must meet its rim at least twice. Zero intersections contradict strong irreducibility, and one geometric intersection stabilizes the splitting, contrary to minimality. Hence $l\ge f$.

For $f=2j$, the paths of length $j$ from each mark toward another mark use disjoint edge sets, giving $r\ge Gj$. For $f=2j+1$ the radius-$j$ subtrees are vertex disjoint. Each has at least $j$ edges and at least $G-1$ additional edges are needed to connect them. This proves (1).

## 3. Excluding two polygons

Use the [integral cycle statement, §2](ball-pieces-of-a-heegaard-surface-and-integral-disk-rows.md) with the selected label set $\{w\}$. Let $x_0$ count inside disks having only central slots. Each such disk has at least two slots, by the assumed page choice, and contributes its entire degree to $r$.

Suppose $f=2$. Then $c=1$ and $r=2p$. The graph $H$ of the cycle statement has one vertex with $p$ loops. Thus the $x_0$ rows of pure disk counts span the full $\mathbb F_2^p$. In particular $x_0\ge p$. Since $2x_0\le r=2p$, equality holds, and each row has total two. All the rows then lie in the even-sum hyperplane, a contradiction.

Finally $2p=r-f+2c$. For even $f\ge4$, (1) gives $2p\ge (G-2)f/2+2c\ge2G-2$. For odd $f=2j+1\ge3$, it gives $2p\ge (G-2)j+G-2+2c\ge2G-2$. This proves (2). The upper restriction follows from $2r\ge Gf$. Equality in (2) requires $c=1$ and $f=3$ or $4$.
