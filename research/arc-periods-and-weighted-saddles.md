# Arc periods and weighted saddles in planar bundles

Let $X$ be the compact mapping torus of an orientation-preserving pseudo-Anosov class $f$ of a connected planar page $P$ with $b\ge4$ boundary circles. Assume the return fixes their labels. Use an actual bundle with time $\phi$ of period one. Each boundary torus $T_i$ carries one oriented page rim $\rho_i$. All proper arc classes below allow endpoints to move along their own rims.

**Theorem.** Let $F$ be a compact connected orientable, properly embedded, incompressible surface of negative Euler characteristic with essential boundary curves in $X$. Write $p$ for an individual boundary circle and put
$$
        d_p=|\phi(p)|,\qquad
        h(0)=0,\qquad h(d)=\lfloor d/2\rfloor+1\quad(d>0).
$$
Then
$$
                   \sum_{p\subset\partial F} h(d_p)
                                  \le 4(-\chi(F)).                   \tag{1}
$$
In particular the unrounded total of the degrees is strictly less than $8(-\chi(F))$. Neither the topology of $F$ nor the number of circles per torus is prescribed.

For example, for every nonzero integral character $u$ this gives
$$
                    \sum_i |u(\rho_i)| < 8x_X(u)
$$
with $x_X$ the Thurston norm. Take a minimizing surface without null components and with coherent essential boundary. Hyperbolicity rules out nonzero components of nonnegative Euler characteristic, and compression would reduce the norm. The absolute rim evaluation on a torus is the total time degree of those boundary circles, by torus intersection. The strict estimate also holds for nonzero real characters by taking the maximum of the convex left side on the rational polytope $x_X\le1$ at a rational vertex.

The proof also records a count at each positive-degree circle. It builds on the [ordinary section argument in R843](https://github.com/Euricotalavan/atg-geometric-analysis/blob/6f2566e83ae1171feee736886f93240e01410706/research/atg_r843_every_actual_local_binding_has_a_touched_cuff_arc_of_uniform_displacement_at_most_three_by_a_real_punctured_sphere_section_graph_and_all_local_labels_have_no_common_low_arc_endpoint.md), especially the distinction between essential and null circle events. We use an abstract double for arbitrary degrees, then exclude two full consecutive turns in any unchanged arc. A [separate graph test](bipartite-graph-of-persistent-bridges.md) handles intervals longer than one turn.

## 1. The two-turn obstruction

For any essential proper arc $a$ in $P$,
$$
        a,\ f^n a\ \text{cannot have disjoint interiors if } |n|\ge2 .
                                                                    \tag{2}
$$
For $|n|=1$, disjointness requires two distinct end labels, and the two sectors between the arcs must each contain a spare rim.

First, no nonzero power preserves an essential arc class. The frontier of a small neighborhood of the arc and its end rims contains an essential nonperipheral circle. A power would preserve a finite nonempty system of such circles, contrary to pseudo-Anosov irreducibility. Here $b\ge4$ is used, including for an arc returning to its own rim.

Two disjoint returning arcs based on one rim with the same partition of the other labels are isotopic. Indeed the second arc lies on one side of the first. In that cut surface the region between them has no other rims, since both arcs cut off the same labels on the far side. This is a parallelism disk. Purity preserves the partition, so this case is excluded even at one turn.

Now suppose there are two distinct end labels $i,j$. Disjoint nonparallel arcs from $i$ to $j$ cut the page into two sectors. Each must contain another rim, since an empty sector gives a parallelism. Choose a rim in each, and cap all but these two spare rims, keeping $i,j$ as marked points. The return extends fixing both points and acts trivially on the first homology of the resulting annulus. Orient the arc from $i$ to $j$ and extend to the points inside the caps. In the annulus
$$
                    [f^n a-a]=n[fa-a]\in\mathbb Z
$$
by telescoping, also for negative $n$. The class of the difference is independent of the endpoint adjustments in the caps. The two disjoint representatives form a simple loop through the points separating the two spare rims, so their difference is a generator. This proves (2).

## 2. Proper arcs and significant saddles

Straighten the boundary curves in bundle coordinates on each torus. A positive-degree circle has $d_p$ distinct intersections with each page and runs transversely around time. Put degree-zero circles on distinct regular boundary levels with submersive one-sided collars. This uses the product near the boundary, and the disjoint slopes on any one torus are parallel. Use a generic interior Morse position with critical values distinct and away from these marked boundary values. The assertion is immediate if there are no transverse circles.

Every proper regular level arc is essential on its page. To see this, orient $F$ and orient the regular level sets by the time coorientation. The two ends of any arc have opposite boundary crossing signs. Each transverse circle has just one sign, so the two circles are distinct, even when their ambient torus is the same. If the arc were parallel into its page rim, it would conjugate one peripheral subgroup of $F$ into the same torus group as the other. The two groups, based using the arc, would commute in $X$. They cannot commute in $\pi_1 F$, as distinct boundary circles of a negative Euler surface represent distinct peripheral subgroups with noncommuting generators. This contradicts injection by the loop theorem. Regular closed level curves are null on their page exactly when null in $F$, since both inject into $X$.

Count the following significant saddles.

* Two arcs re-pair to two arcs. Mark all four endpoints.
* One arc exchanges a non-null closed circle by a split or merge. Mark the two endpoints.

A mark is at the actual point of the transverse boundary over that critical time, so different slots on one circle count separately. Orientability excludes a one-arc to one-arc single saddle with no circle. Its elementary cobordism would be a strip with one band, of Euler characteristic zero and just one boundary circle. Centers and pure circle events do not affect the arcs. Exchanging a null circle preserves the arc by isotopy with the given endpoint motion. The old arc and the band leading to the null circle are outside its page disk, and absorbing that disk along the band is an isotopy of the arc. This only concerns one arc, with no requirement to keep the other level curves fixed.

At any significant saddle, an incoming and an outgoing participating arc can be represented with disjoint interiors, **even for different marked slots**. At a re-pairing take the four legs of the singular level in a narrow ribbon. Each smoothing joins adjacent legs. An incoming and an outgoing pair share one leg and can be separated along it by small parallel displacements towards their respective other legs. At a circle exchange use the two sides of the band and the boundary of a neighborhood of the circle, alongside the old arc. Unaffected arcs are disjoint from the event. We will use these assertions also at the endpoints of closed intervals of time.

## 3. Counting on a double

Double $F$ only on its transverse circles, reversing the orientation on the second copy. This gives a connected orientable surface $D$ with $\chi(D)=2\chi(F)$. The remaining boundary consists of horizontal circles on the two copies. Use the same time on both, smoothing across the transverse seams in product collars where time is independent of the normal parameter. Separate the critical and horizontal boundary values of the second copy by a small constant rotation, cut off to zero near the seams. In each such collar the angular derivative along the seam direction stays nonzero. The collar level intervals still run straight across topologically. Thus this adjustment preserves the second copy's saddle types and its distinction between arcs, null loops and essential loops.

In the Reeb graph of this circle-valued Morse function, mark horizontal boundary leaves. Regular level circles crossing seams are essential in $D$. Each has nonzero algebraic intersection with any one seam it crosses, since all crossings with that oriented seam have the same sign. Regular non-null old loops remain essential by the retraction of the double onto either copy.

Cut at regular levels between events. A saddle gives pants, a center a disk, and a horizontal boundary leaf a collar annulus. Allow also ordinary annular pieces. Prune unmarked terminal disks and suppress degree-two vertices. This simply fills one leg of pants by a disk to make an annulus, absorbing annuli into the adjoining pieces. A pruned branch bounds a disk and no essential regular circle is lost. The process cannot consume the whole surface since a transverse seam meets regular levels. In the surviving decomposition every piece outside the remaining pants has Euler characteristic zero. There are exactly $-\chi(D)$ trivalent vertices.

Every significant saddle in either copy survives as a trivalent vertex. For a re-pairing all three incident level circles meet seams. For a circle exchange two do so and the other is an essential old loop. Consequently the number of significant saddles in one copy is at most $-\chi(F)$. If $s_p$ is the number of marks at $p$, we have
$$
                         \sum_{d_p>0}s_p\le4(-\chi(F)).              \tag{3}
$$
All marked slots at one $p$ have the same sign, so a given saddle places at most two marks there.

## 4. Gaps on the actual circles

Traverse a transverse $p$ in increasing time. Its period is $d_p$. Between consecutive marks the incident arc continues by isotopy in the bundle trivialization, with its two actual endpoints moving as prescribed. Both ends participate whenever it is broken by a significant saddle. Hence an open interval of continuation at one end has a matching interval of exactly the same duration at the other. This holds on the actual circles, including when an interval passes the time chosen as origin.

An interval of length greater than two would give an arc and its second return on a common regular page, with disjoint interiors or equal classes. This contradicts (2). In particular a circle with no marks is impossible, by following it repeatedly. At length exactly two the two limiting ends of the interval occur at the same critical value. The outgoing smoothing at the start and the incoming smoothing at the end have disjointable interiors on the identified page by Section 2. Transport through the open interval relates them by the second return, again impossible. Thus **every gap is strictly shorter than two**. The same reasoning rules out even one full turn for a returning arc on one rim. Summing lengths gives $d_p<2s_p$, proving (1).

For comparison with the ordinary estimate, choose a regular page and any one slot of $p$ there, with incident arc $a$. Following the slot around the whole circle costs at most one arc-graph edge at each mark. In the graph with edges for disjoint interiors this gives
$$
                       d_{\mathcal A}(a,f^{d_p}a)\le s_p .
$$
The convention replacing the return by its inverse makes no difference to the distance.

Call a gap *long* if its length is strictly greater than one. Write $l_p$ for their number. Both ends of a long gap have degree at least two. Otherwise two regular times a turn apart in its interior give the same physical endpoint, hence the same arc, contradicting the absence of a fixed arc. The end labels are distinct by Section 1. Finally
$$
               s_p+l_p\ge d_p+1\qquad(d_p\ge3).                    \tag{4}
$$
If $l_p>0$, use the strict upper bound two for each long gap and one for each other gap. If $l_p=0$, equality $s_p=d_p$ would put every mark over one critical time, with at most two slots available at that saddle. This proves (4).
