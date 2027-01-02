# Section sphere switches and primitive disk counts

Use the [section tangle hypotheses](https://github.com/Euricotalavan/atg-geometric-analysis/blob/a60774b1ed874c45551828335f5e07c51f157e48/research/free-tangles-at-a-saturated-inverse-section.md). Thus $M$ is an irreducible integral homology sphere of genus $G\ge2$. A pure planar page $F$ with $G+1$ rims has a filled bundle $Y=M\# L$, with $L$ a rational homology sphere. The marked section $J$ on the $L$ side has solid torus exterior in $L$. All retained cores $K_i$ have positive absolute meridian degrees $m_i$. Keep only this one inverse section. Let $S$ be a minimum-contact essential sphere in the exterior of $J$, and $B$ its side in $Y$ containing $J$. There are $2k>0$ contacts and $k$ actual intervals $I_a$ in $B$.

The aim is to track actual endpoints even when a physical meridian appears several times in one page. We give four constraints valid at arbitrary contact number. They will be used in [the four-contact gap](the-four-contact-gap-for-saturated-sections.md).

## 1. Disk boundaries are cycles of a permutation

Use the punctured page $F^\circ$ with the section point removed by a small disk. Choose meridian circles on the retained tori in linear coordinates and a generic circle-valued Morse position of the punctured sphere $S'$ for bundle time, fixed near its boundary. Each regular page has
$$
                         N=\sum_{a=1}^k m_{i(a)}
$$
arcs of intersection, where $i(a)$ is the label of interval $I_a$. On the torus over the interval itself there are $m_{i(a)}$ pieces of the page rim. Call these pieces the slots of $I_a$. Each runs between the two physical meridians of that interval. Each page arc joins the end of one slot to the beginning of another. This follows by orienting the boundary of the page portion in $B$. In particular an arc always joins opposite signs of contact, and each of the two punctures of an interval has the same sign at all its appearances.

For any **one** regular page we can clean off its intersection circles without changing the arcs. As in [the tangle proof, §§1–2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/a60774b1ed874c45551828335f5e07c51f157e48/research/free-tangles-at-a-saturated-inverse-section.md), each circle bounds a disk on $F^\circ$ and a disk on $S'$. Remove circles innermost on the page across the balls in the bundle. The disks replaced on $S'$ contain no proper arcs, since they are clear of the physical punctures. The intervals and all their slots stay fixed. On restoring the section point every inside region is now a disk. Exactly one, $D_0$, contains that point. The sides of the arcs are fixed by the slots, so the disk boundaries can be read from the original arc data alone.

Index the slots individually at a regular time. Send each slot to the next one reached by the arc at its end. The resulting permutation $\sigma$ has one cycle per inside disk. This description needs no simultaneous cleaning of all pages.

**Primitive counts.** For each inside disk $D\ne D_0$, the numbers $n_{Da}$ of slots of the respective physical intervals on $D$ have greatest common divisor one. In particular $D$ uses at least two **different physical intervals**, possibly on the same label. A disk with just one slot must be $D_0$.

Indeed in the interval exterior $W$ in $B$, algebraic intersection with $D$ is a homomorphism taking the oriented interval meridians $u_a$ to $n_{Da}$ and $J$ to zero. It is nonzero since some slot occurs. Thus the proper disk is nonseparating and a loop dual to it makes the homomorphism onto. The meridians together with $J$ generate $H_1(W;\mathbb Z)$. Filling the intervals back quotients by the meridians, giving $H_1(L;\mathbb Z)$, and the core $J$ generates this cyclic group since its exterior is a solid torus. This proves primitivity. If only one interval occurs, it therefore occurs just once. Such a disk missing $J$ is a boundary-parallel arc disk on $F^\circ$, impossible by the bridge disk argument in the tangle proof.

## 2. The exact number of switches

Follow the arcs for a full turn, transporting the slots along the actual meridians. There are exactly $2k-2$ four-ended saddles. At each of these the partners of two ends are exchanged, hence the number of cycles of $\sigma$ changes by one. All other events preserve the matching and the isotopy classes of the arcs with moving ends in $F^\circ$.

Here is the count. As in [the closed-surface count, §2](atg_r843_every_actual_local_binding_has_a_touched_cuff_arc_of_uniform_displacement_at_most_three_by_a_real_punctured_sphere_section_graph_and_all_local_labels_have_no_common_low_arc_endpoint.md), join the $2k$ punctures of $S'$ in pairs by the $k$ actual annuli over the inside intervals. The closed oriented surface has genus $k$. Smooth the seams preserving transversality to time. The Reeb graph of time, which collapses each connected level to a point, has cycle rank $k$ by the decomposition into centers, pants and annuli. A submersion on the torus gives the circle case.

An edge representing a level polygon containing slots lies on a directed closed walk, by following a transverse meridian in the corresponding annulus. Its degree can be greater than one. Thus the edge survives pruning of all trees. Each other regular level circle is an old closed intersection circle, bounding a disk on $S'$ as above. Its edge cuts off a tree in the graph. Indeed the disk contains no punctures and its level decomposition has cycle rank zero, by the same Euler characteristic calculation with one boundary. Thus that edge is pruned.

After pruning and suppressing degree-two vertices the trivalent count is $2k-2$. Exactly the saddles with four external ends at the physical punctures contribute. For a four-ended star all adjacent levels through the star use slots. For a two-ended star a returning branch joins adjacent arms, since opposite arms have the same in/out direction in the oriented saddle model. One resolution has a closed circle disjoint from the slots. With no ends all adjacent levels through the star are closed circles. These last two types cannot retain three incident half-edges. A two-ended event only adds or removes a null circle at an arc. The band sum is isotopic to the arc in $F^\circ$ since the circle bounds a disk there, and the arc outside the band cannot enter that disk. Centers do not affect arcs. This proves the count and the asserted changes.

## 3. A returning arc on a nonunit rim cannot persist

Suppose both ends of an arc are on rim $i$ with $m_i>1$. Then in one full turn this arc must participate in a four-ended saddle.

Indeed after a turn each point of a fixed physical meridian advances by the same nontrivial rotation on the rim, by a fraction prime to $m_i$ with denominator $m_i$. Use straight torus coordinates with the page coordinate as time. If the arc never changes at a four-ended saddle, follow it back to the same page. Its initial and final arcs have disjoint interiors and distinct endpoints, since the endpoint signs distinguish the two ends and the rotation fixes neither. On the oriented rim take the interval from the negative to the positive end in both cases. These intervals have the same length. For two disjoint returning arcs the intervals are disjoint, nested, or together cover the rim with overlap. In the last case use their complements, also of equal length. Proper nesting is impossible by the length equality. Thus for one consistent choice of side the two intervals are disjoint.

After filling the other holes of the planar page by marked disks, the two page disks on these interval sides are disjoint. Before filling, each side contains at least one other rim, including the possibility of the section rim, by essentiality. Yet the marked set on the chosen side must agree at the start and finish by purity and persistence, a contradiction.

For example, if $k_i$ counts the physical inside intervals on label $i$, and every touched label is nonunit and has nonzero winding in the section exterior, one obtains
$$
            \sum_i k_i m_i \le 4k-4+k^2-\sum_i k_i^2 .
$$
Indeed at most $2(2k-2)$ initial arcs can have their first change in the turn. All remaining initial arcs join different labels. At most one joins a given pair of opposite-sign punctures on different labels by the [lifted circuit test](https://github.com/Euricotalavan/atg-geometric-analysis/blob/a60774b1ed874c45551828335f5e07c51f157e48/research/lifted-page-rims-and-circuits-on-a-section-sphere.md), giving the second term.

## 4. Two forests on the same page

Assume some retained weight is one. On a cleaned regular page let $\Lambda$ be the graph on the sphere, one vertex per physical puncture and one edge per arc extended radially in the meridian disks. Let $\Theta$ have vertices the inside page disks and the inside physical intervals, with one edge per slot between its disk and its interval.

**Forest implication.** If $\Lambda$ is a forest, then $\Theta$ is a forest.

Use the [actual one-unit splitting](atg_r833_a_single_actual_unit_page_weight_improves_the_geometric_fibre_filling_genus_bound_and_saturated_local_caps_have_only_sphere_or_projective_passive_factors.md) with the following choice of banks. Take a very short product about this regular page and adjoin all the filling tori except one unit torus, leaving that annulus free. The other product gets the entire omitted torus. The first side is a handlebody by the free-rim collar construction. On the second side the unit attachment extends a collar, so that side too is a handlebody. The genus is $G$. Hence $g(L)=0$ by additivity, so $B$ is a ball.

Write $X$ for the first bank. In its thin product the intersection with $S$ consists of strips on the actual arcs, since the cleaned page has a regular neighborhood with the same pattern. In the full tori add the meridian disks at the punctures. Thus $S\cap X$ thickens $\Lambda$, with any omitted unit vertex truncated at its one incident end. In particular all its components are disks under the stated hypothesis.

Inside $B$ the product consists of thickened page disks and the included tori contribute the balls about the inside intervals, joined along disks at the slots. The omitted unit intervals are just leaves of $\Theta$ and their omission does not change its cycle rank. Thus the pieces of $X$ on this side are handlebodies whose total genus is $\beta_1(\Theta)$. They are pieces of $X$ cut on the proper disks $S\cap X$. If one had positive genus, take a core loop with a dual disk in it, moving the disk rim off the finite scar disks. On regluing this is a local knot in $X$ with a single geometric hit by a proper disk. The [one-hit theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/5f9f0cfbcf88d86679684329103e3958f8beda98/research/local-graphs-and-disk-systems-in-heegaard-splittings.md) forbids that in a minimal splitting. This proves the implication.
