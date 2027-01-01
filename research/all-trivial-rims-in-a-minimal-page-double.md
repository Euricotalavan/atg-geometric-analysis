# All the sphere circles can be trivial in a minimal page double

Let $Q$ be a closed oriented irreducible 3-manifold with a strongly irreducible splitting of positive genus $G$ given by an ordinary open book. Write $P_t$ for its pages and $K$ for its binding. The pages in the application are planar with $G+1$ cuffs. A page double is the union of two distinct pages, rounded at the binding, with the two handlebodies distinguished by the angular sectors. We use the model with the binding itself as the seams. Equivalently one can join the pages by annuli with the binding as their middle circles.

**Sweep lemma.** Let $S$ be an embedded sphere meeting the binding transversely. Suppose its regular levels off the binding consist of proper arcs, with only isolated Morse saddles at distinct times. For **every** regular $s$ there is a regular $t\ne s$ for which **all** circles of
$$
                      S\cap\Sigma_{s,t},\qquad \Sigma_{s,t}=P_s\cup_K P_t ,
$$
bound disks in $\Sigma_{s,t}$. The same conclusion holds simultaneously for finitely many disjoint spheres with the same hypotheses and distinct saddle times throughout.

**Application.** Start with an ordinary planar book on $b=G+1+e$ cuffs, $e>0$, in a hypothetical closed irreducible simply connected $Q$ of genus $G\ge3$. Suppose $e$ binding components lie together in a ball, with connected nonzero linking graph. Take a sphere minimizing any positive weighted sum of contacts with the other components among such balls. Use the arc-only position recalled below and cap exactly these $e$ page rims. Denote the new page by $P_t$, the replaced ball by $B$, and the surviving binding by $K$. For $2k$ contacts let $n_s$ count the components of $B\cap P_s$ at a regular page. Then
$$
 \boxed{\quad k+2-e\ \le\ 2n_s\ \le\ k+e\quad}                         \tag{1}
$$
at **every** regular time. More precisely some regular $t$ as in the lemma has $n_s+n_t\ge k+1$.

For $e=1$ this forces $k=1$. For $e=2$ and $k>1$, $k$ is even. The disk count alternates strictly between $k/2$ and $k/2+1$ at consecutive saddles. On every page with the larger count, two disks each have a single binding interval and a single inverse point. All other disks have two intervals and no inverse point. For the version with several disjoint balls and the knot type consequences, see the [two-label result](two-label-balls-and-local-knot-types.md) and [uniqueness](uniqueness-of-a-jointly-local-pair-at-excess-two.md). The alternation strengthens [the simultaneous bridge theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/f2817a2ca77f367431fb58a19318978fe35ba998/research/poincare-r03-seat4-R845-every-actual-saturated-ordinary-ball-sphere-with-more-than-two-contacts-forces-two-simultaneous-singleton-page-regions-without-any-hyperbolicity.md) in the same sphere position.

## 1. The sweep

Fix $s$ and run $t$ once around the open turn starting just after $s$. Use $+$ for the sector from $s$ to $t$ and $-$ for the complementary sector. Suppose at every regular $t$ there is a circle essential in the double. At least one such circle bounds a compression disk on one of the two sides, by [Johnson, Lemma 3.2](https://arxiv.org/abs/math/0411065). For clarity, on a sphere with such circles take an innermost one among those essential on the double. In the sphere disk it bounds, the holes cut by the other intersections have nullhomotopic rims on the double. The piece next to the chosen circle lies on one side. Filling those holes by maps to the double makes this circle nullhomotopic in that handlebody. Dehn's lemma gives the disk.

Label the interval by the side where some essential intersection circle bounds a disk. The label is unique, since disjoint circles giving opposite disks would weakly reduce the splitting. For coincident circles take parallel boundary copies. This also gives uniqueness across different spheres. Between saddle times the pair consisting of the double and both sides is identified by isotopy, and the intersection system varies by isotopy.

At a saddle, identify the nearby doubles through the family, including the two banks. For example, close to the moving page use the page products and vary the angular coordinate, keeping the fixed page and the binding fixed. The two resolutions can be realized disjointly on the common surface. Indeed in the critical double the singular graph has a single transverse four-valent vertex. All smooth strands of this graph have sides given by the sphere. The two smoothings follow opposite sides of its thin regular neighborhood, connecting the adjacent half-edges through the respective opposite pairs of sectors at the vertex. Elsewhere use parallel copies. The rest of the circles and the other spheres are clear of that change. This description also works if the two affected strands were on the same circle. Hence opposite labels on the adjacent intervals would again give disjoint opposite disks. The label is constant.

Near the beginning, the small positive sector meets each sphere in disk strips, one per arc with the ends closed at the binding. Every essential circle there gives a positive disk. Near the end the corresponding disks are negative. This contradiction proves the sweep lemma. The proof does not require every intersection circle to remain essential up to a change of label.

## 2. What is supplied by the cap

Here are the precise inputs for (1). They also suffice on their own if the strong irreducibility is supplied directly.

* By the [minimum sphere argument](https://github.com/Euricotalavan/atg-geometric-analysis/blob/f2817a2ca77f367431fb58a19318978fe35ba998/research/poincare-r03-seat2-R843_every_actual_connected_saturated_local_ordinary_bank_has_a_loop_free_minimum_ball_sphere_and_a_real_one_or_two_inverse_hit_page_bridge_in_the_hopf_pair_row.md) and [arc-only position](https://github.com/Euricotalavan/atg-geometric-analysis/blob/f2817a2ca77f367431fb58a19318978fe35ba998/research/poincare-r03-seat2-R844_the_actual_saturated_ball_sphere_and_private_torus_admit_a_genuine_arc_only_morse_isotope_by_thurstons_boundary_general_position.md), the same sphere $S=\partial B$ has $2k>0$ contacts, $2k-2$ saddles and no centers. Its punctured surface is incompressible in the full old exterior. Every regular arc is essential in the old page.
* The page caps are local surgeries. The resulting page double has genus $G$, while the result of surgery is $Q$ summed with the closed classical local factor. Genus additivity makes that factor genus zero, so the new ball and the ambient source really are as stated. The inverse cores are $e$ disjoint interior sections of $B$, each meeting every page once. Drilling them restores the old exterior and punctures the page at the corresponding points. All surviving binding components are nonlocal. Otherwise a further local page cap would give genus at most $G-1$ while preserving a $Q$ summand. Strong irreducibility follows from minimality and Casson–Gordon, since irreducibility rules out a minimal reducible splitting and simple connectivity rules out a positive-genus closed two-sided incompressible surface. See also [the page-double construction](https://github.com/Euricotalavan/atg-geometric-analysis/blob/f2817a2ca77f367431fb58a19318978fe35ba998/research/poincare-r03-seat2-R844_a_real_arc_only_saturated_ball_sphere_forces_a_postcap_boundary_parallel_page_arc_by_a_continuous_family_of_actual_minimal_Heegaard_splittings.md).
* There are $k$ physical binding intervals in $B$, called slots. No whole component of $K$ lies in $B$. By the [disk decomposition, §§1–2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/f2817a2ca77f367431fb58a19318978fe35ba998/research/atg_r844_an_actual_saturated_local_ball_after_its_true_page_caps_has_a_disk_block_handlebody_tangle_exterior_and_a_hyperbolic_hopf_pair_has_distinct_inverse_section_cycles.md), the inside pieces of every regular page are disks, each incident to at least one slot. The boundary alternates between slots and sphere arcs. One may first truncate at small binding tubes and then extend radially. Each saddle merges two disks or splits one disk into two, preserving the physical slots.

In particular a disk incident to just one slot, called a singleton, must contain an inverse point. Otherwise its sole sphere arc would already have been boundary-parallel in the old page. No assumption about spanning disks of the retained components is needed.

## 3. Counting on a double with trivial circles

Choose $t$ by the sweep lemma for the given $s$. Put $\Sigma=\Sigma_{s,t}$ and cut it along the intersection circles. Exactly one component has genus $G$. It is outside $B$. Indeed any one binding circle could be isotoped on $\Sigma$ off the finitely many disjoint outermost disks into that genus component. If the component were inside, this would make that binding local.

Every disk component is inside. To check this, take such a disk $D$. Every intersection circle crosses the seams since the regular levels have only arcs. Each seam is essential on the double in this planar setting. Thus the seams in $D$ are proper arcs. An outermost one cuts off a disk on one page bounded by a cuff interval and one sphere arc. The latter was essential before capping, so the page disk contains an inverse point. Its interior lies in $B$. The connected interior of $D$ misses $S$ and is on that same side.

The outside therefore has one genus-$G$ component with at least one boundary circle, and only planar components with at least two boundary circles besides it. Its Euler characteristic is at most $1-2G$. Subtracting from $2-2G$ gives
$$
                   1\le \chi(\Sigma\cap B)=n_s+n_t-k.                 \tag{2}
$$
The equality follows by gluing the inside disks of the two pages along the $k$ actual slot intervals. With equality in the inequality, the outside genus component has just one boundary circle and every other outside piece is an annulus.

At any regular time $u$ let $\ell_u$ be the number of singletons. The total degree of the disk vertices is $k$, so
$$
           2n_u=k+\ell_u-\sum_{D\subset P_u\cap B}
                                 \max(0,\deg D-2)\ \le\ k+e ,
$$
where $D$ runs over components. Apply this at $t$ in (2) for the other bound at $s$. This proves (1).

If $k>1$ there are saddles and every one changes $n$ by one. Thus $e=1$ is impossible, as is $e=2$ with $k$ odd. In the remaining two-cap case the upper value of $n$ forces equality in the degree estimate, giving the asserted two singletons and all remaining degrees two. Each lower page can be paired by the lemma only with an upper one, with equality in (2). The [next note](pairing-the-saddles-of-a-two-cap-sphere.md) uses the resulting alternation.
