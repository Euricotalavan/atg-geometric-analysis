# Removing the other summand at three rims with at most two cones

Use the [R829 minimum](https://github.com/Euricotalavan/atg-geometric-analysis/blob/dfc2c5543498c53487e721e8c4a77403f2b5a22d/research/poincare-r03-seat2-R829_every_actual_planar_filling_containing_a_fixed_nonstandard_simply_connected_prime_has_a_reduced_hyperbolic_rational_chart_even_with_arbitrary_passive_factors.md) over pure rational planar fillings containing a prescribed hypothetical nonstandard simply connected prime $Q$ of genus at least three. Minimize the number $b$ of page rims. Let one such filling be $P\#Y$, where $P$ contains $Q$ and $Y\ne S^3$. Use an actual summand sphere $S$ transverse to the filling cores. Suppose it meets exactly three labels, twice each. Orient true meridians by positive time degree.

Cap the $b-3$ spare rims along their actual page slopes. Use a time-preserving product on the resulting pants bundle, allowing boundary motion in trivializing the pure pants return. In coordinates consisting of the oriented rim classes $x_i$ and product time $h$,
$$
          x_1+x_2+x_3=0,\qquad \mu_i=a_i x_i+m_i h,\qquad m_i>0 .
$$
The class $h$ is the central fiber of this product. Assume $a_1a_2a_3\ne0$ and at least one $|a_i|=1$. These are the nonaligned slopes with at most two genuine Seifert cone points.

**Theorem.** There is a pure rational planar filling on at most $b$ rims giving **$P$ itself**. The other summand is a nontrivial lens space or $S^2\times S^1$. Hence this case is impossible if among the minima we maximize the multiplicity of $Q$ and then minimize Heegaard genus. It is also impossible with just the minimum-genus tie-break. We do not use a maximum-genus tie-break.

The proof uses three distinct operations. A circle in the other side can be used to align a slope before passing to a finite cover. All-disk levels give a strict reduction by [the six-contact theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/62e5712b5824534bed2399990c8590ac0f97f76e/research/six-contacts-on-three-rims-with-disk-regions.md). The remaining case has one annular region at some levels in the order-two lens space. The [four-slot construction](four-slot-replacement-in-the-order-two-lens-space.md) cuts on a single disk and gives the same number of rims. A [compression argument](two-pants-from-a-nonseparating-compression.md) deals with the initial position of $S$.

## 1. What must be preserved

Every spare core lies on the $P$ side. Otherwise change its filling to the page cap away from the punctured $P$, reducing $b$. Choose the tubes small. Thus capping the spares has left the punctured $Y$, denoted $C$, unchanged. The closed cap manifold $N$ has genus at most one. Indeed fill the unit-coefficient rim first. The resulting space is a circle bundle over an annulus, hence a torus product. Filling its two ends gives the assertion. By Heegaard genus additivity $Y$ has genus one and the capped $P$ side is a ball $B$. We use genus zero and Schoenflies here and below.

By an inverse section we mean the core of a page cap, keeping the original filling slope on its drilling torus. The inverse sections $J$ of the spare caps all lie in $B$. Keep their actual restoring slopes. It suffices to place this marked ball in a standard sphere with the marked link still consisting of sections of a pure planar bundle with at most three rims before drilling. In fact it suffices to recover the marked link in the standard sphere formed by adjoining an empty ball to $B$. Drill just those $b-3$ sections, keep the sphere's binding fillings and restore the marked surgeries. This gives $P$ in the required number of rims.

By the [compression argument](two-pants-from-a-nonseparating-compression.md), a compressible six-punctured sphere already gives the conclusion. In the rest take the sphere incompressible in the original exterior, and use saddle position and the old arc essentiality of [§1 of the disk argument](https://github.com/Euricotalavan/atg-geometric-analysis/blob/62e5712b5824534bed2399990c8590ac0f97f76e/research/six-contacts-on-three-rims-with-disk-regions.md#1-degree-and-event-bounds). The saddle position and old essentiality there precede the disk tests. There are four saddles. Regular arcs on a page of the pants bundle have their ends only on the three true rims. The old page can be read by keeping the spare section points as punctures.

## 2. A circle in the other side

Suppose a regular page contains a circle in the interior of $C$ essential in the capped pair of pants. It is parallel there to a rim $i$. Write $j,k$ for the other rims. Insert $n$ page twists on that circle for an arbitrary integer $n$. This is surgery disjoint from the actual marked ball, supported also away from the filling tubes. The same twist is available in the old page. In the capped bundle choose the new product by trivializing the twist on the $i$ side. Up to choosing the sign of $n$, the changes are
$$
             a_i\longmapsto a_i+n m_i,\qquad
             [L]\longmapsto [L]+n\delta_L x_i\quad (L\subset J).
$$
Here $\delta_L$ is one for a section point between the circle and $i$ at the twisting time and zero otherwise. Nothing changes at $j,k$. To see both changes in the same coordinates, rotate the annulus on the $i$ side $n$ turns over a short time with cutoff across the twist collar. All sections avoid the collar during this short interval. The formula on a true meridian counts its $m_i$ passages. See also the [annulus twist construction](https://github.com/Euricotalavan/atg-geometric-analysis/blob/fa275695ced6f618937270edb5094f4ecbc70961/research/annular-completions-at-a-summand-sphere.md#3-twisting-in-the-other-summand).

Let $W$ be the exterior of the three binding intervals in $B$. Their meridians form an integral basis of $H_1(W)$ by excision in the ball. If $L$ has coefficients $w_{Lr}$ in this basis, then in the product
$$
                       [L]=\sum_{r=1}^3 w_{Lr}\mu_r .
$$
The coefficients in the actual $W$ are unchanged by the twist, so subtracting the equations before and after one twist gives
$$
                           m_i w_{Li}=\delta_L .
$$
This holds even when the three meridian images are dependent in the product.

If $m_i>1$, no section point lies between the circle and $i$. So the circle was peripheral on the old page. Page-framed surgery on it, supported away from the punctured $P$, splits off a genus-at-most-one summand and gives the original bundle with rim $i$ page-capped on the other side. Indeed use the parallelism to the rim on the collar torus and compress that torus along the surgery meridian. Both sides acquire the rim slope and the old filling tube side becomes a union of two solid tori. The smaller bundle must contain $Q$, contrary to minimality.

If $m_i=1$, take $n=-a_i$. The new true slope is $h$. The original exterior need not retain its old geometry under this operation. The marked ball survives with exactly one binding interval of each type. We apply the next construction to it.

## 3. Finite cover at the aligned rim

Suppose the slopes in a pants product are now
$$
                   h,\quad a_j x_j+m_jh,\quad a_k x_k+m_kh
$$
with $q=|a_j|\ge1$, $r=|a_k|\ge1$. In the closed filling the group is $C_q*C_r$ on the last two rim loops, since $h$ is killed. Use peripheral loops based by disjoint whiskers with the product relation, so $x_i$ acts as the inverse product up to conjugacy and order. In this paragraph $x$ denotes based loops when used in a group. We need a connected finite cover with three features.

1. The lifted pages are connected planar surfaces with a single $i$ rim.
2. Over a chosen homeomorphic lift of the ball, the filling tubes containing the $j,k$ intervals have full horizontal degrees $q,r$.
3. Time, including on the chosen sections, has its old degree.

Here is an explicit construction, including when a factor is trivial. Take the bipartite tree of the free product, with edges the group elements $g$ and vertices the cosets $gC_q,gC_r$. It is a tree by the reduced word theorem. The respective generators act by right multiplication as cyclic orders of edges at vertices of the two types. Base at the identity edge. To locate the protected vertices, use paths in $W$ from a basepoint to the boundaries of the $j,k$ tubes along the intervals in the ball. Compare each path with the fixed whisker to the same point, allowing transport in that boundary torus. It gives a word reaching an edge incident to the desired vertex. Changes by the corresponding peripheral subgroup preserve that vertex.

Use words spelled one generator or inverse at a time. Take a finite connected subtree containing the base edge and the successive edges of both word paths. Include all incident edges at both designated vertices. Complete any partial star of valence greater than one to its full star. The new edges end in leaves since the ambient graph is a tree. Keep the cyclic permutations at full stars and use fixed points at the other leaves. This gives a transitive permutation action satisfying the two relations of the free product. It still follows the specified paths, as all nontrivial steps in them use full stars. The product of the two permutations has a single cycle. Indeed a regular neighborhood of the cyclically ordered tree is a disk and every two steps of its boundary walk read this product on edges directed from one color to the other.

This action defines an ordinary cover of the closed filling. On the product it is a horizontal cover times the unchanged time circle. With $d$ edges the lifted page has characteristic $-d$. The $j,k$ rims count the $d+1$ vertices, and there is one $i$ rim, proving planarity. The ball based at the chosen sheet lifts homeomorphically. A whole physical interval meets just one lifted filling tube of its type. At the protected full stars the meridians are
$$
           \operatorname{sgn}(a_j)x'_j+m_jh,\qquad
           \operatorname{sgn}(a_k)x'_k+m_kh
$$
since the respective rim classes project with degrees $q,r$. The $i$ meridian is still $h$.

Change all other lifted $j,k$ fillings to their actual page caps. They miss the protected ball, using small tubes. Disregard unselected lifts of the sections. We now have three rims, with the displayed two unit coefficients and the time filling. This gives the genuine sphere. The two unit fillings give a circle bundle over a disk, with $h$ its longitude, and the last filling meets its meridian once. All the chosen sections still meet a page exactly once. Restoring their actual surgery markings as in §1 proves the conclusion in this case.

## 4. Circles and the ball side

We may henceforth assume there is no circle as in §2. There is then no regular level circle of the punctured sphere essential in the capped pants, since it could be pushed slightly into $C$ on its page. Neither can there be a level circle trivial in the pants. Take an innermost page disk bounded by such a circle. Its interior has no arcs because it misses all true rims. On $C$ it has no section points. On $B$ it is a relative disk of $W$ with zero intersection against every physical meridian, since its boundary misses the slots. It therefore pairs to zero with **every** marked section. All the local intersections are positive after coorientation by time, so it has no section points in this case either. It was a disk on the old page. By injection the circle would bound a disk on the punctured sphere and force an extremum of a real lift of time, impossible. This argument requires no nonsingularity of the matrix of true slopes.

We also need to know when a circle parallel in the pants to rim $i$ can lie in $B$. Such a circle is a push-off of $x_i$ on the torus between its filling solid torus and the side $D$ filled at $j,k$. Drilling it glues these two sides by an annulus of core $x_i$. The exterior must be reducible, since the circle is in a ball in $Y\ne S^3$. On the first solid torus the annulus injects because $m_i>0$.

The other side $D$ is irreducible. Cutting by a vertical annulus separating the two filling sites gives two solid tori and its fiber $h$ has nonzero winding in both. We use irreducibility under gluing irreducible manifolds along an incompressible annulus. If $|a_j|,|a_k|>1$, the class of $x_i$ has infinite order modulo the central fiber, by the free product description with the two nontrivial cyclic factors. This would also make the annulus for the drilled exterior injective, a contradiction. If one coefficient has absolute value one, $D$ is a solid torus. For $x_i$ to fail to inject it must be its meridian. In rational homology this gives
$$
                         m_j/a_j+m_k/a_k=0 .
$$
The fractions are reduced and one denominator has absolute value one. Consequently
$$
                 a_j=-a_k=\pm1,\qquad m_j=m_k,\qquad
                     |H_1(Y)|=m_i\ge2.                               \tag{1}
$$
The order follows by filling that meridian torus with $\mu_i$. In particular this configuration is unavailable in $S^2\times S^1$.

## 5. A disconnected system of arcs

Collapse the three rims of the capped pants to vertices, retaining the regular arcs as edges. A connected graph on this sphere has only disk regions when cut open. If this happens at every regular level, [the disk theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/62e5712b5824534bed2399990c8590ac0f97f76e/research/six-contacts-on-three-rims-with-disk-regions.md) gives at most $b-1$ rims for $P$ and contradicts the minimum.

Otherwise at some regular level there is an isolated rim $i$ in the sense that all its arcs return to it, each cutting off a disk in the pants. Indeed, if the other two rims are connected to one another no return on $i$ can separate them. If no two rims are joined, at most one rim can have a return separating the other two. Such an arc cuts the pants into annuli and forces the returns at the other rims to cut off disks. Around the chosen $i$ and its disk returns there is a circle parallel to $i$ disjoint from all arcs. It must be in $B$, so (1) applies.

The $m_i$ returning arcs on $i$ form a single nested stack. Indeed their disk sides are nested or disjoint, and each innermost disk is a singleton on $B$, by old essentiality. Two such singletons are impossible. Each must meet a section and the rows of both are $e_i$ in the physical meridian basis of $W$, so any section meeting one would meet both. The region between the first two nested arcs is a two-slot disk on $C$. A third would yield a two-slot disk on $B$ with row $2e_i$. A nonzero disk class is primitive, as one can close a dual path across a nonseparating disk. This rules out a third arc. Hence $m_i=2$ by (1).

Take a section meeting the innermost singleton. Its coefficient $w_i$ is one. With $d=m_j=m_k$ the time equation gives $1=2+d(w_j+w_k)$, forcing $d=1$. Thus $Y$ has order two and the degrees are $(1,1,2)$. At every disconnected level the only possible isolated rim of the specified kind is the same double rim. The two unit rims are joined, since otherwise at least two rims would have only disk returns. The [four-slot argument](four-slot-replacement-in-the-order-two-lens-space.md) now supplies the promised marked recovery on three rims.

In each same-count construction $P$ has exactly the original multiplicity of $Q$ by prime uniqueness, and its genus is one less than that of $P\#Y$. This proves both tie-break assertions.
