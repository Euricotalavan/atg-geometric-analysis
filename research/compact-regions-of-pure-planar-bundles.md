# Compact regions of pure planar bundles

Let $X$ be the compact exterior of a pure planar bundle with finite-volume hyperbolic interior. Its connected page $P$ has $b\ge4$ boundary circles, called rims. Write $\phi$ for time, and orient all rims by $P$. Then
$$
 H_1(X;\mathbb Z)=\mathbb Z^b,\qquad
 L=\ker\phi=H_1(P;\mathbb Z)
       =\mathbb Z^b/\langle(1,\ldots,1)\rangle .
$$
The last coordinates are rim classes. This follows from the mapping torus sequence, since the return preserves all the labels.

**Theorem.** Suppose $V\subset\operatorname{int} X$ is a connected compact irreducible orientable three-manifold with connected boundary $F$ of genus $g\ge2$. Suppose $F$ is incompressible in $X$ and $H_2(V;\mathbb F_2)=0$. Put
$$
 J=\operatorname{im}\big(H_1(V;\mathbb Q)\to H_1(X;\mathbb Q)\big).
$$
Then the following hold.

1. Time is nonzero on $J$. There is a partition of the labels into three nonempty sets such that $J$ contains all three sums of rim classes over the parts. Two of the sums are independent.
2. We have $g\ge4$. If $\dim J=3$ then $g\ge7$.
3. If $g=4$, the horizontal part of $J$ is spanned by the sums for a partition into **four** nonempty sets. At least one set has more than one label. In particular $b=4$ implies $g\ge5$.

The hypothesis on $H_2$ holds for an integral homology handlebody. A [companion application](deleting-intervals-at-a-summand-sphere.md) gives a test on the actual meridians of a tangle.

## 1. Three groups at a saddle

Isotope the closed incompressible surface into general position for the bundle foliation, with only saddles at distinct times. Use [Thurston, Theorem 4 and the following remark, p. 115](https://people.math.harvard.edu/~ctm/home/text/others/thurston/norm/norm.pdf#page=9). Every page meets a closed transversal, so circle tangencies can be removed. See also [the details for the bundle foliation](https://github.com/Euricotalavan/atg-geometric-analysis/blob/f2817a2ca77f367431fb58a19318978fe35ba998/research/poincare-r03-seat2-R844_the_actual_saturated_ball_sphere_and_private_torus_admit_a_genuine_arc_only_morse_isotope_by_thurstons_boundary_general_position.md). Extend the isotopy to $V$. There are $2g-2$ saddles. Time on $F$ cannot lift to the line because a maximum would be necessary. Each regular level circle is essential in the page, allowing peripheral classes. Otherwise it would be null on $F$ by incompressibility, and on a bounding disk in $F$ time would have an extremum.

A saddle interchanges a circle with two circles. Indeed the elementary cobordism is orientable with Euler characteristic $-1$ and meets both end levels. A small regular neighborhood of the saddle leaf on the page is a pair of pants, with cuffs parallel to the three smoothing circles. The neighborhood is planar and the two resolutions are the two sides of the critical graph. All cuffs are essential. The three complementary sides therefore contain nonempty sets $A,B,C$ of rims. Their oriented rim sums are represented up to signs by the nearby level loops on $F$. In particular they lie in $J$. Any two are independent, also over $\mathbb F_2$ when computed directly in $X$.

This gives assertion 1. The second homology hypothesis implies $b_1(V)=g$ over both fields by Euler characteristic. Hence $g\ge3$.

For regular $t$ let $V_t=V\cap P_t$ and $c(t)=-\chi(V_t)$. Every component has at least two boundary circles and contains no original rim. The integer $c$ is nonnegative and changes by one at each saddle.

If $\dim J=3$, the two independent sums span $J\cap L_{\mathbb Q}$. Every level loop cuts off a union of parts of this **same** partition. In fact its zero-one indicator must be constant on each part, even before quotienting by constant vectors. Thus each circle separates one of $A,B,C$ from the other two. On a given page the circles of each type are parallel by disjointness and planarity. The three families form stacks around the three sets. It follows that $V_t$ consists of annuli and at most one pair of pants. In particular $c\le1$.

## 2. The case of only annuli and pairs of pants

Suppose $c\le1$, initially without any restriction on $J$. There are $n=g-1$ intervals with one pair of pants, alternating with intervals having only annuli. The corresponding decomposition of $V$ consists of $n$ products of a pair of pants with an interval, joined along annuli.

Here are the attachment details. Cut at one regular time in each interval with only annuli. At an increase of $c$ a band turns one annulus into a pair of pants or joins two annuli into a pair of pants. An attachment joining the two different cuffs of one annulus would produce positive genus. At a decrease use the reverse description. Until that decrease there is only one pair of pants, which must be the component affected at the decrease. The other annuli pass by product. In particular the active piece between the cuts is $T\times[0,1]$, where $T$ is the intervening pair of pants. At either end the incident annulus or annuli are collars of **distinct** cuffs of $T$ on that face. To see this, cut the thickened band back along its co-core on the pants face. The resulting annuli are incompressible there, since their core circles are essential in the page. They are collars of one or two cuffs, with different cuffs in the two-annulus case since the co-core separates them. Extending the end face over those annuli just adds a collar. Here one may shrink each marked attaching annulus in the boundary of the product onto a thin neighborhood of its core in the open end face. This is a boundary isotopy, extended over a collar, since the annuli are disjoint. The description allows twists in the gluing and different attachments at the two ends.

Concatenate the product annuli into edges. No isolated annulus circuit occurs since $V$ is connected and has a pants piece. Every cuff of every $T$ is used at some end. Otherwise take a proper arc on $T$ from the unused cuff back to itself separating the other two cuffs. Its product disk misses the attaching annuli after taking collars thin. Its boundary lies on $F$, and its two local sides contain loops nonzero in $H_1(X)$, parallel to the other two cuffs. The disk cannot cut off a ball on either side. Its boundary is essential, since in an irreducible manifold a proper disk with inessential boundary on a connected positive-genus boundary cuts off a ball. This contradicts incompressibility.

Let $u$ count the pieces with four incident annuli, counting both ends of a loop. All others have three. The number of edges is $e=(3n+u)/2$. The graph of spaces sequence over $\mathbb F_2$ gives an injection
$$
     \bigoplus_{\text{edges}} H_1(\text{annulus})
                       \longrightarrow
     \bigoplus_{\text{vertices}} H_1(T).
$$
Indeed its kernel is the image of $H_2(V)$ by Mayer–Vietoris, using collars of the cutting annuli. The composite to $H_1(X)$ is zero. The second sum has dimension $2n$ and its map to $H_1(X)$ has rank at least two by the pants cuffs. Thus
$$
                  e\le2n-2,\qquad n-u\ge4.                         \tag{1}
$$
We must have $u>0$. With just three incidences everywhere, the sum of all edges is a nonzero kernel element since the three cuffs sum to zero at every vertex. In particular $n\ge5$.

Also $u\ne1$. Sum the homology classes in $H_1(X;\mathbb F_2)$ of **all** incidences. The two ends of each annulus cancel. At each pants piece one copy of each cuff cancels. Just one four-valent piece would leave the nonzero class of its repeated cuff. Hence $u\ge2$ and $n\ge6$. This proves $g\ge7$ whenever $c\le1$, and assertion 2 now follows from §1.

## 3. The genus-four case

Assume $g=4$. By §2 some page has $c\ge2$. On any regular page consider the tree dual to **all** the circles of $F$. Mark each vertex whose region contains a rim. If there are $q$ marked vertices, the level circles span exactly the space generated by the sums over the $q$ groups of rims, of dimension $q-1$. Each edge cuts off a union of groups, and conversely the boundary relation in each marked region expresses its sum in terms of edges.

Every unmarked vertex has valence at least two. The sum of valence minus two over the unmarked vertices is at most $q-2$, since each marked vertex has valence at least one when there are edges. The components of $V_t$ are unmarked, so
$$
                c(t)\le q-2,\qquad q-1\le \dim J-1\le3 .
$$
Here the inequalities are for nonempty cuts. In particular $c\le2$, and at $c=2$ there are four groups, giving the stated basis by any three of their sums. At all levels every circle cuts off a union of those fixed groups by the indicator argument of §1.

We reduce to connected sections $V_t$. Collapse the components of the time levels of $V$ to form a graph. At a saddle the vertex has one incoming and one outgoing edge, or one on one side and two on the other. The map onto the graph surjects on first homology, since paths along edges can be joined inside the connected vertex pieces. It kills the three independent horizontal classes found above. Thus the graph has rank at most one, and exactly one since time is nonzero. There are no leaves, so it is a circle and the time map on it is a covering of some degree $d\ge1$.

Lift $V$ using that graph map to the degree-$d$ time cover of $X$. This is a homeomorphic lift with one connected region on each regular page. Incompressibility persists. Each new region is one old component, so its complexity is at most two. The return is still pure. If the maximum were below two, §2 in this cover would give a contradiction.

Write $c'$ for the lifted complexity. There are six saddles and the cyclic walk of $c'$ takes values in $\{0,1,2\}$. There must be a consecutive
$$
                  0,1,0\qquad\text{or}\qquad 2,1,2 .
$$
Indeed there are three visits to even heights, and a cyclic binary list of length three has equal neighbors. The first pattern would give a pants product attached on both ends to just one annulus each. The unused cuff gives the compression disk of §2.

In the second pattern the lifted region at either high level is a four-holed sphere. Each of its four complementary regions contains one of the four groups of rims. At the decrease two of these outside regions merge by a band. At the increase they split back into the same groups, since the high partition is fixed. The other two regions are unaffected. If the merging groups both consisted of single rims, two outside annuli would merge to a pair of pants and split back into annuli. The incoming and outgoing annuli on this product are collars of the **two original rims** at both ends. The third cuff, lying on the lifted $F$, is unused. Again its returning arc separating the other cuffs gives a product disk with boundary on the lifted $F$. It misses the cusp tori, and each local side contains a nonzero rim class. The exterior side is irreducible since the cover is irreducible and the incompressible lifted $F$ cannot lie in a ball. Hence this is a compression on the exterior side, also impossible.

Thus at least one merging group is nonsingleton. The four groups at a lifted high level are the same as those found before lifting, as their four nonempty sets are unions of the original four parts. This proves assertion 3.
