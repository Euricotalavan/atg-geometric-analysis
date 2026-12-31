# Five strands and one twist on the original page

Let $T_1,T_2,T_3,J_1,J_2$ be the strands of a closed pure braid with actual disk axis $A$ in $S^3$. Use the braid orientations. Write $T$ for the three-strand sublink, $J$ for the two-strand sublink, and $l$ for the signed linking of $J_1,J_2$. Assume all three pair linkings in $T$ are nonzero. Suppose there is a ball containing $J$ in its interior and disjoint from $T$.

**Theorem A.** Up to conjugacy the braid has the form
$$
                         f\,\tau_D^{\,l} ,                         \tag{1}
$$
where $f$ is supported in a disk containing just the three tips of $T$, and $\tau_D$ is a positive full twist on a disk containing just the two tips of $J$. The two support disks need not be disjoint. In fact the correcting twist can be made inside a splitting ball on a single actual page before taking conjugacy.

Consequently the two curves obtained by this correction admit simultaneous disjoint meridian disks meeting the **original** $A$ once apiece and missing $T$. The paths to the twisting disk relative to the three retained tips still matter.

**Theorem B.** Suppose $l\ne0$. Minimize the number $2k$ of contacts with $A$ among spheres separating $J$ from $T$. Then either $k=1$ or $k$ is even. In the latter case the two tips of $J$ share a region for exactly one interval between successive changes of the page matching, and the axis intervals on the $J$ side fall into two families of odd sizes. Each family lies in a ball attached to the sphere along a disk, meeting its corresponding tip strand in just one trivial arc. These two balls are disjoint. More precise information about the axis arcs in these balls is proved in §5.

The [tangle application](sixteen-contacts-for-two-inverse-strands.md) excludes $k=1,2,4,6$ when restoring these two strands must make the actual axis local after the three marked surgeries of a minimal ordinary page double. Thus at least sixteen contacts are needed in that setting.

## 1. The punctured splitting sphere

For $l=0$ the sublink $J$ is an unlink by the pure two-braid description. It is an unlink inside the given ball too, by cutting spanning disks off the sphere, or by identifying its interior with punctured $S^3$. Apply [the split-unlink theorem, §§1–3](https://github.com/Euricotalavan/atg-geometric-analysis/blob/fbda77adf1faf980ff6a6784437de15aef3a18ce/research/exchange-rigidity-and-simultaneous-root-restoration.md) directly for (1). Assume henceforth that $l\ne0$. Both $T$ and $J$ are nonsplit.

Use a minimizing sphere $S$ and drill its contacts with $A$, yielding $S'$ in the exterior of the braid and axis. Each strand links $A$ once, so $k\ge1$. The surface $S'$ injects on fundamental groups. Indeed a compression on either side cuts off two balls there, and only one can meet the strands on that side by nonsplitting. The ball containing them has strictly fewer contacts on its sphere by essentiality of the rim, contrary to minimality. Use the loop theorem and the injective amalgam.

Put $S'$ in generic Morse position for angle, keeping radial collars at the contacts. On any regular page there are $k$ arcs pairing up the $2k$ physical contacts and possibly some circles. Each of the latter bounds a disk in the page containing no tips by linking, and bounds a disk in $S'$ by injection. When $k=1$ the two tips of $J$ are in the same region of the page cut along its one arc. One can go directly to §6 in this case.

Let $k\ge2$. We use the following facts as in [four-strand separation, §§1–2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/48d0842db929c8fdf1154b904825b374448e3915/research/a-four-strand-separation-theorem-and-meridian-disks.md). The arguments here work with all five tips.

* Each regular arc is essential on the punctured page. Otherwise the interval of outer boundary it cuts off gives a conjugacy of two axis meridians along this arc, up to sign. Injection would give that conjugacy on $S'$ between different punctures of a sphere with at least four holes.
* Ignore level circles. An event changing the matching is a saddle with four ends on the axis, called a switch. A returning separatrix involving a single arc adds or removes only a detour about an empty disk. The arc systems between switches can therefore be identified by isotopy relative to tips and outer endpoints in a trivialization.
* Each region of the regular disk cut along the arcs is a disk. Its intervals on $A$ and its tips are all on the same side of $S$, and its numbers of arc sides and intervals are equal. Count each interval and each tip as one mark. Every region has at least two marks. In particular an isolated interval needs a tip by essentiality. At a switch a chord across a region joins different arc sides and divides it into two regions, while the two neighboring regions on the other side merge.

Assign to each oriented axis interval $s$ its five-component vector $v_s$ of intersections with oriented spanning surfaces for the separate strands in their own balls. Use the positive page boundary orientation, with the linking of one whole axis and each strand equal to one. In each region $P$,
$$
              \sum_{s\subset P}v_s=\sum_{i\in P}e_i .             \tag{2}
$$
Here $e_i$ is the unit vector for the tip $i$. Compute linking around the boundary of $P$. Its other sides on $S$ miss the spanning surfaces, and each enclosed tip counts once. The fixed vectors $v_s$ are essential to the argument.

## 2. Counting switches with all intervals retained

There are exactly $2k-2$ switches. We will also use that the regions on either fixed side, followed through the merges and splits, form a connected graph.

For detail, attach to $S'$ the $k$ annuli along the intervals on the chosen side in the axis tube. This is a closed connected orientable surface of genus $k$. Its regular levels consist of the old circles and polygons made of arcs and annular intervals. The latter polygons correspond to the regions on the chosen side. Each is visited by a section of the angular motion on one of the annuli. Use the [section graph argument, §2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/6f2566e83ae1171feee736886f93240e01410706/research/atg_r843_every_actual_local_binding_has_a_touched_cuff_arc_of_uniform_displacement_at_most_three_by_a_real_punctured_sphere_section_graph_and_all_local_labels_have_no_common_low_arc_endpoint.md) on this surface.

In brief, cutting between events into disks, annuli and pairs of pants gives a connected dual graph of rank $k$ by Euler characteristic. Each section traverses a directed closed path, so its edges survive pruning of trees. Every old level circle cuts off a tree, by the disk it bounds in $S'$. Thus after pruning and suppressing degree two we retain just the changes of the polygons, exactly the switches. Indeed a returning separatrix has a level circle off the annuli on one side of the event, while all three branches at a switch visit annular intervals. The connected trivalent graph has $2k-2$ vertices. This also gives the claimed connectivity for either choice of side.

## 3. Perfect matchings on one side

There are $k+1$ regions with $2k+5$ marks altogether. The sum over regions of their numbers of marks minus two is three. On the $J$ side this excess has the parity of $k+2$ and on the $T$ side the parity of $k+3$. Use the side of **even** excess, with $r$ tips. Thus $r=2$ for even $k$ and $r=3$ for odd $k$. At each switch the excess there changes by two. It alternates between zero and two.

At zero it gives a perfect matching on the fixed set of $k$ intervals and $r$ tips, with
$$
                             q=(k+r)/2
$$
pairs. A tip is matched with an interval. The other pairs are of intervals. At excess two, just two of these pairs have merged into a four-mark disk. At the next switch this disk must split, since no other disk can. Call the passage from one zero state to the next a step. There are $k-1$ steps in cyclic order. There are two kinds.

1. The matching changes on the four marks. We call this a flip.
2. The same two pairs return. This can happen only when the disk contains two tips. We call this a return.

Here is the check of the second assertion. For zero or one tip, a repeated partition gives the same two arc sides for the two chords and the same placement of the possible tip relative to the chord. The chords are isotopic in the disk with their ends allowed to slide on those two sides. In the one-tip case one can see this by cutting off the disk on the side without the tip.

Take the paths on the two singular stars between one endpoint of each of those arc sides. Join their ends along the puncture sections over the intervening interval. The resulting loop on $S'$ crosses the regular arc on the first side once modulo two, after pushing the section paths slightly in. The other section is incident to the other regular arc. Hence this loop is nontrivial. In the drilled exterior it contracts, because after smoothing into the intervening disk the two paths follow the sides and the isotopic chords. The isotopies across the empty-circle detours in §1 suffice for this contraction. This contradicts injection. This is the same relative chord argument as in [four-strand separation, §3](https://github.com/Euricotalavan/atg-geometric-analysis/blob/48d0842db929c8fdf1154b904825b374448e3915/research/a-four-strand-separation-theorem-and-meridian-disks.md).

Conversely when two tips are in the disk the same pairs must return. The two interval weights in (2) are the two distinct unit vectors, determining the partners.

## 4. Counting the returns

Let $C$ be the graph on the $k+r$ marks consisting of all the pairs at all zero states. Assign weight $-e_i$ to tip $i$ and keep $v_s$ on intervals. The ends of an edge have opposite weights by (2). Each component contains at most one tip. At each flip all four participating marks belong to the same component, since the two matchings on them form a four-cycle. A return connects two components that both have tips. Since the region graph of §2 is connected and these are all the interactions, every component has a tip. Thus $C$ has precisely $r$ components.

Start at any zero state $M_0$. Superpose its matching with the current matching $M$, counting a common pair as a two-edge cycle. Initially and finally there are $q$ alternating cycles. A flip changes this count by at most one. Every time two formerly disconnected components of the cumulative pair graph first join, the flip acts on different alternating cycles and decreases the count by one. These joins occur $q-r$ times. There must also be at least $q-r$ increases. Hence the number $b$ of returns satisfies
$$
           b\le k-1-2(q-r)=r-1 .                                  \tag{3}
$$
At least $r-1$ returns are needed to connect the components by §2. Equality follows. The graph of the returning tip pairs is a tree.

We recall why two tips on this side that are never together have zero linking. Each interval in a region with tip $j$ has zero coordinate at a different tip $i$ never sharing a region with $j$. At a zero state this follows from the pairing. At a four-mark disk with one tip it follows from the flip, which puts all four marks in the same component of $C$. A four-mark disk with two tips has only their two weights.

As in [the logarithm argument, §4](https://github.com/Euricotalavan/atg-geometric-analysis/blob/48d0842db929c8fdf1154b904825b374448e3915/research/a-four-strand-separation-theorem-and-meridian-disks.md), use complex page coordinates with zero linking for constant strands. Choose one fixed point $p_s$ on each interval of this side. For a region missing $j$, sum
$$
 \sum_{s\subset P}(v_s)_i\log(p_s-z_j)
        -{\bf1}_{i\in P}\log(z_i-z_j)
$$
using a logarithm on the region, where $z_i,z_j$ are the moving tips. This is independent of the branch by (2). Set the contribution to zero on regions containing $j$. There every coefficient vanishes. At merges and splits, logarithms can be matched at the band if $j$ is absent. If it is present in the merged region, all terms from its two constituents vanish too. Ignored circles give only empty-disk detours. The total is continuous around the angle circle. Every boundary term has winding zero, so $z_i-z_j$ also has winding zero.

For $r=3$ there would be at most two pairs together, contradicting the three nonzero linkings in $T$. Therefore $k$ is even. For $r=2$ there is exactly one return, proving the shared-region assertion of Theorem B.

## 5. Actual balls for the two families of intervals

The component of $C$ containing tip $i$ has one more interval of weight $e_i$ than of weight $-e_i$ by any perfect matching. In particular the number of intervals there is odd. Within that component the graph of **interval pairs alone** is connected on its intervals, including the case of one vertex. Indeed start at the tip partner in one zero state and track the partner around the circle. When it changes from $s$ to $t$, the fourth mark is an interval paired with $t$ before and with $s$ after. Thus all tip partners are already connected without using the tip. Removing the tip does not disconnect the others.

Choose a spanning tree of the interval pairs in each family and one tip pair in that family. Take a separate regular page witnessing each of these selected pairs. Each interval pair gives a rectangle on the $J$ side between the two axis intervals, with two sides on $S$, missing all strands. The tip pair gives a disk from its interval to $S$, meeting just the corresponding strand once.

For clarity one can remove the ignored circles on these finitely many pages first. Take a circle innermost in the page and use the disk it bounds on $S'$. Their union bounds a ball in the drilled exterior, an irreducible punctured disk bundle. The remaining part of $S'$ reaches the boundary and is outside the ball. Isotope the surface disk across it to a slight parallel of the page disk. No selected regular arc lies in the removed disk since those arcs reach the axis. The new patch adds no circles on any of the selected pages. Iteration preserves their arc systems and all prescribed pairs. We can pull back at the end.

Rectangles at distinct angles meet only on shared intervals, likewise for the disks. Their ends on the sphere are disjoint except for the corresponding endpoints. In each family take first the disk with one strand hit. Its small regular neighborhood on this side is a ball meeting $S$ along a disk and containing one trivial subarc of that strand. Grow the tree outwards by the rectangles. Each new rectangle adds a previously unused interval. It is attached along one old interval, with its two end sides continuing along $S$ to the new endpoints. A thin regular neighborhood adds a ball along a disk, extending the disk on $S$ by two disjoint strips with rounded free ends. More explicitly, at a used interval take a thin tube with end disks on $S$ and let each incident rectangle leave along a separate radial sector. Thickening the new rectangle and its new interval meets the old tube on a single longitudinal strip. Neither the ball type nor the trivial arc changes. The two resulting neighborhoods are disjoint. This proves the last assertion of Theorem B.

## 6. Isolating the twist

For $k=1$ use the page in §1. For even $k$ use a regular page during the unique return of §4. The two tips of $J$ are in one region on their own side. Join them there by a simple arc missing any closed level circles. Those circles cut off disks containing no tips, so this is possible. A small disk about the arc and both tips lies in the interior of the ball on the $J$ side and avoids $T$.

In a short product about this page insert $-l$ full twists of the two strands in this disk. The whole modification stays in that ball. It preserves the axis, the retained strands and purity. The resulting two-strand sublink has linking zero and hence is an unlink. It is still split from $T$. The [split-unlink theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/fbda77adf1faf980ff6a6784437de15aef3a18ce/research/exchange-rigidity-and-simultaneous-root-restoration.md) now gives simultaneous one-hit disks and conjugacy of the corrected braid to one supported on the three retained tips. Restoring the twist at the seam of the product and conjugating both factors gives (1). One can choose the seam on either side by cyclic conjugacy. This proves Theorem A.

In particular one must keep the **image** of the twisting disk under this conjugacy. It can run through the supporting disk of $f$ in the new coordinates. Formula (1) gives no right to commute the two factors. It does not say that an arbitrary product of the form (1) has split closure.
