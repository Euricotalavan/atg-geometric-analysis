# One more central interval in a star

Under the [star hypotheses](https://github.com/Euricotalavan/atg-geometric-analysis/blob/23eba275b04e20e407309f6d262ff2936582c02f/research/central-contacts-in-a-star-of-page-arcs.md), keep the notation of [Exterior intervals](exterior-intervals-and-cycle-values-on-a-page-tree.md), cited here as **E**. In particular the central-cap splitting is strongly irreducible, $G\ge3$, and the cleaned regular page has no singleton inside disk. All its arcs meet $w$ and some return there.

**Theorem.** If $p$ is the number of physical inside intervals at $w$, then
$$
                             p\ge G+1 .
$$
Thus the minimizing sphere has at least $2G+2$ contacts with this one core. There is no restriction to unit or to nonunit weights.

We use the [bound $p\ge G$](https://github.com/Euricotalavan/atg-geometric-analysis/blob/23eba275b04e20e407309f6d262ff2936582c02f/research/strict-central-contact-bound-and-a-common-crossing-disk.md) and exclude equality. Henceforth $p=G$. Write $r$ for the number of returns, $c$ for the number of components on the $2p$ central punctures, and $f=r-2p+2c$. We have $f\ge3$, $f\ge2c$, and
$$
 r=2G+f-2c,\qquad
 r\ \ge\
 \begin{cases}
 Gf/2 & f\text{ even},\\
 G(f-1)/2+G-1 & f\text{ odd}
 \end{cases}                                                        \tag{1}
$$
by [the polygon bounds](https://github.com/Euricotalavan/atg-geometric-analysis/blob/23eba275b04e20e407309f6d262ff2936582c02f/research/central-contacts-in-a-star-of-page-arcs.md). Every two marks of the page tree $T$ have distance at least $f$.

Call unmarked inside vertices dark, and unmarked outside vertices light. They alternate on edges between unmarked vertices. Dark vertices correspond to pure central disks. If $c=1$, their rows generate $\mathbb Z^p$ by [the integral row theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/23eba275b04e20e407309f6d262ff2936582c02f/research/ball-pieces-of-a-heegaard-surface-and-integral-disk-rows.md). Hence there are at least $p$ dark vertices and some dark degree is odd. Every degree at an unmarked vertex is at least two.

## 1. Three or four polygons with connected central graph

Suppose $c=1$ and $f=3$ or $4$, so $r=2p+1$ or $2p+2$. Each edge occurs at most once at a dark vertex. The degree bounds and the odd degree imply there are exactly $p$ dark vertices. The possibilities are

* a single dark triple and $p-1$ dark pairs, leaving zero or one edge not incident to a dark vertex, or
* two dark triples and $p-2$ dark pairs, using every edge.

Here pairs and triples count the slots of the indicated disk. One degree four with only pairs would give no odd row.

Let $R$ consist of the edges incident to dark vertices. If one edge is omitted, it runs from a mark to a light vertex. Contracting it leaves distinct marks at pairwise distance at least three since in that case $f=4$. The remaining light vertices still have degree at least two. In $T_R$ every edge now has a dark end and a mark or a light end. No dark vertex is adjacent to two marks. Since there are $G$ marks and $G$ dark vertices, each mark is a leaf and each dark vertex has exactly one marked neighbor. There are two light vertices for a single triple, three for two triples, by counting vertices.

### A single triple

The $p$ dark rows form a unimodular matrix. The $p-1$ pair rows give a tree on the physical inside intervals. Indeed each joins distinct intervals by **E1**, and modulo two these incidence rows are independent. Color the intervals by signs $+1,-1$ opposite along each edge of this tree. The sum of the three slot signs on the triple is $\pm1$. To see this, multiply the unimodular matrix by the column of signs. The result is primitive and zero in every pair coordinate. Reverse all signs if necessary, so the triple sees two positive slots and one negative.

Consider $\Lambda_R$. Split each interval into its two punctures. Put $y_i$ of a positive interval and $x_i$ of a negative one into a first class, and the remaining punctures into a second class. Each pair disk gives an edge in each class, since its arcs are $y_i x_j$ and $y_j x_i$ for opposite signs. Thus we have two copies of the interval tree. Of the three arcs at the triple, one joins the two classes, the other two add one edge within each class. The joining edge is a bridge. In particular $c_R=1$ and the two simple cycles within the respective classes span the entire cycle space. Each cycle contains just one triple edge and at most one edge of any given pair.

The mark next to the triple is at distance four in $T_R$ from every other mark. Indeed the triple joins this mark to both light vertices, and each pair joins its mark to one light vertex. On each of these paths either simple cycle therefore occurs at most twice. It cannot occur exactly once by **E3**. Thus all mark values are equal for every cycle and $h_R=0$.

By **E2** each of the two light degrees must be at least $p$. Their sum is just $|R|-G=p+1$, impossible.

### Two triples

Here $R$ contains all edges and $f=4$. Every pair of dark vertices at a common light vertex has its marks at distance four. These pairs connect the set of marks, since removing the marked leaves leaves a connected tree on the dark and light vertices. The second test of **E3** gives $h_R=0$. The three light degrees must each be at least $p$, while their sum is $2p+2-G=p+2$. This too is impossible.

## 2. Four polygons with two components

Suppose $f=4$ and $c=2$, so $r=2G$. Equality in the mark distance estimate makes $T$ a star with arms of length two. Indeed the radius-two subtrees about the marks are edge-disjoint. Each contains a path of length two toward another mark. These paths exhaust the edges and can meet only at their far ends, which must all agree by connectivity.

The number of dark vertices is either one or $G$. There are at least $p-c+1=G-1$ by the [row rank formula](https://github.com/Euricotalavan/atg-geometric-analysis/blob/23eba275b04e20e407309f6d262ff2936582c02f/research/ball-pieces-of-a-heegaard-surface-and-integral-disk-rows.md), so all $G$ middle vertices of the arms are dark. They use all returning edges. Every remaining inside disk has just two slots as well. In fact in a marked region there is only its own noncentral rim. Before the spokes are cut this is an annulus. If there are spokes, each sector between successive spokes meets just one interval on that rim. An inside sector has no returning edge, so its other side is a single central slot. Without spokes the region cannot be an inside disk.

This holds on **every** regular page without a singleton. Indeed by [the two-time comparison, §2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/23eba275b04e20e407309f6d262ff2936582c02f/research/strict-central-contact-bound-and-a-common-crossing-disk.md) all such pages have the same center and the same $r$. One component would give $f=2$, and three or more would give $f\ge6$ and $r\ge3G$, both impossible. Thus the preceding argument applies on each of them.

Now take the next four-ended switch. One exists by [the exact count $2k-2$, §2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/39b6fe7d2b7ac7e204beb4e67664f185624d2f46/research/section-sphere-switches-and-primitive-disk-counts.md), where $k\ge p$ is the total number of inside strands. Splitting a pair would give two singletons, whereas only the pointed disk can be a singleton. Merging two pairs would give a page without singletons having a four-slot disk. Both alternatives are impossible.

## 3. Five or more polygons

For $G\ge5$ this is excluded by (1), already at $f=5$ and $6$ and hence for each larger value of the same parity.

For $G=4$ only $f=5,6$ remain. In both cases $c=1$ and equality holds in the distance count (1).

* For $f=5$, $r=11$. The four disjoint radius-two subtrees about the marks must be paths of length two. They use eight edges and the other three join them into a tree. The joins can only be between far endpoints by the distance bound. Thus pairs of marks at distance five connect the marks.
* For $f=6$, $r=12$. The four radius-three subtrees are edge-disjoint paths of length three by the same exhaustion argument as in §2. They meet at a common far endpoint, so every mark pair has distance six.

In each case **E3** gives $h_R=0$ for $R$ all the edges. There is a light vertex of degree two. For $f=5$ either a first neighbor of a mark is light or all four far endpoints would be light and joined directly to each other. For $f=6$ the first two neighbors along each arm have opposite sides. In either case **E2** excludes the degree two at $p=4$.

Finally suppose $G=3$. The three marks cannot lie on a path, since that would require $r\ge2f$ while $r\le f+4$. All leaves are marked, so the tree has three arms with one trivalent vertex. Each arm has length at most three by **E1**, since its intermediate vertices are unmarked of degree two. Hence $r\le9$. Using (1) for $f\ge5$ leaves only $f=5$, $c=1$, $r=9$. All three arms have length three. At the trivalent vertex, along each incident edge the two adjacent slots therefore lie on the same physical interval by the equality assertion of **E1**. This puts all three slots on a single interval, contradicting primitivity on that side.

These cases exhaust $p=G$, proving the theorem. The argument raises a necessary contact count. It gives no general reduction of the minimizing sphere.

## Independent check of the abstract tree cases

The [Python check](check_central_interval_tree_cases.py) enumerates unmarked tree shapes for $3\le p=G\le6$, then tries all eligible mark sets and both colorings on each component left by deleting the marks. The preliminary tests use the distance bound, $x\ge p-c+1$ for the dark count, and existence of an odd dark row when $c=1$. With NetworkX 3.7 this examines 32,494 unmarked trees and gives 42 choices passing the preliminary tests, counted with multiplicity. Each satisfies the corresponding structural assertions used above. This checks the small tree classification only. The cycle and disk arguments and the result for arbitrary $G$ are analytical.
