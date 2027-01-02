# Two Hopf fillings and the minimum list of planar weights

Consider the [rational planar disk-bound class of R829](https://github.com/Euricotalavan/atg-geometric-analysis/blob/d804a1a457734ab362f10c390eca7011654ff018/research/poincare-r03-seat3-R831-every-actual-irreducible-simply-connected-source-has-a-minimum-rational-planar-presentation-with-disk-bounding-cores-and-a-hyperbolic-binding-exterior.md). A member consists of an actual mapping torus of a connected planar page with boundary-fixing return map, and one primitive meridian filling at each boundary torus. The oriented closed manifold is a fixed simply connected $Q$. Every cap core must individually bound an embedded disk in $Q$. This class contains the ordinary presentations supplied by Rêgo, as recalled in R829.

Minimize the number $b$ of page holes. For $b\ge2$ every meridian has positive distance $w_i$ from its page circle, since a meridian of distance zero would simply cap that circle. Among presentations with $b$ minimum, minimize
$$
(w_{(1)},\ldots,w_{(b)}),\qquad w_{(1)}\le\cdots\le w_{(b)}
$$
in lexicographic order. Such a choice exists by successively minimizing the $b$ entries. Call it a **minimum** here. We impose no bound on the number of clasps. Any collection of the individual disks can be put in clasp form by the local construction of [Cimasoni, Lemma 1](https://arxiv.org/pdf/math/0406172#page=7).

## 1. Restrictions on every disk graph of a minimum

Use disks whose only intersections are disjoint transverse clasp intervals with one end on each of the two disk boundaries and no triple points. Let $D$ denote their physical multigraph. Write $\ell_{ij}$ for the signed linking numbers in the orientations with $\psi(\mu_i)=w_i>0$, where $\psi$ denotes the page character and $\mu_i$ a meridian. Put
$$
L_i=\sum_{j\ne i}\ell_{ij} w_j=\psi(\lambda_i)
$$
for the zero-linking longitude $\lambda_i$.

**Theorem.** Suppose $Q$ is not homeomorphic to $S^3$. Then in every such $D$ the following hold.

1. If $U,V$ have one clasp, no common neighbor and no repeated edge incident to $V$, then
$$
2w_V\le w_U,\qquad
\min_{k\in\mathbb Z}|L_U+k w_U|\ge w_V.
$$
There is no multiplicity restriction at $U$ away from $V$. If neither end has a repeated edge, the two inequalities obtained by interchanging the ends are incompatible. In particular **in a simple graph every edge belongs to a triangle**.
2. There is a vertex of degree at least four, allowing arbitrary parallel edges throughout the graph.
3. If $D$ is simple, at least **four** vertices have degree at least four. Deleting all vertices of degree at least four leaves just paths, isolated vertices and cycles.

The first step uses a zero filling on $V$ and a variable integer filling on $U$. A change in the weight at $V$ could spoil a decrease of the sum of weights. The order chosen above makes a smaller weight than both old ones sufficient. The last two conclusions use only comparisons with actual balls and solid tori.

## 2. A two-core change with the other individual disks retained

We first work without minimality. Assume the geometric hypotheses of part 1. For any integer $k$ change the two meridian slopes to
$$
\alpha_U=k\mu_U+\lambda_U,\qquad \alpha_V=\lambda_V. \tag{1}
$$
Keep every other meridian. The result is again $Q$ with all cap cores individually bounding embedded disks. The new distances are
$$
w'_U=|L_U+k w_U|,\qquad w'_V=|L_V|. \tag{2}
$$
A distance zero means we may erase the corresponding core and its page hole. We use this only with other holes still present.

*Source and new cores.* A regular neighborhood of the two disks is a ball, since the disks meet in one clasp. This is the two-vertex case of the [clasp-neighborhood argument in R827](atg_r828_the_actual_clasp_disk_planar_open_book_of_any_nonstandard_simply_connected_source_has_cycle_rank_at_least_two_after_deleting_every_one_binding_vertex.md). In that ball, after ignoring other components, $V$ is a meridian of $U$ by the annulus obtained by puncturing its disk at $U$. The disk of $U$ makes the pair a Hopf link in the ball capped off to a sphere. In the torus product outside this pair the zero longitudes identify, up to the common linking sign, with the opposite meridians. Thus the two slopes in (1) meet once in the product. Their genus-one gluing is the standard sphere, and each new cap core is an unknot. Removing the auxiliary ball leaves a ball by Schoenflies. Each disk can be kept off that auxiliary ball by innermost-circle surgery. Replacement relative to the outer sphere preserves the oriented source.

*An old core $J$ missing the disk of $V$.* Work with the pair and just this one $J$. The punctured disk of $V$ takes $V$ to a meridian of $U$ by an isotopy missing $J$. The filling returns the original tube of $U$ relative to its outer marking. To check this, put the small meridian into a tube of $U$ disjoint from $J$. Removing both curves there gives a pair of pants times a circle with circle slope $\mu_U$. It is the zero longitude of the small meridian, since adjacent meridians bound disjoint cross-sectional disks. Filling $U$ at distance one from this circle extends the circle product over a regular disk, leaving an annulus product with the circle. Filling $V$ along the circle now gives a solid torus with the original outer meridian $\mu_U$. The original exterior identification extends over this solid torus and preserves $J$. Thus the old disk for $J$ supplies a disk for its image. There is no requirement that $J$ meet the disk of $U$ just once.

*An old core $J$ meeting the disk of $V$.* There is precisely one clasp with $V$ and none with $U$. The disk of $J$ punctured at $V$ is an annulus taking $J$ to $\mu_V$ in the exterior of the pair. After filling, $\mu_V$ meets the new meridian $\lambda_V$ once. Hence $J$ is isotopic to the new $V$ core when considered individually. This supplies the required disk in this case as well.

These identifications are individual, as the definition of the class allows. The new exterior with both cores drilled is the same original mapping torus with the new marks. This proves (2). If a changed meridian is the page slope, extend the fibration over that cap by disk pages. All other meridians and their character values persist.

## 3. Descent at an edge

In a minimum at least four holes are present under the nonsphere assumption, by the disk, annulus and pants calculation of [R826, §4](atg_r828_every_actual_irreducible_simply_connected_source_has_a_minimum_rational_planar_page_presentation_whose_monodromy_is_pure_pseudo_anosov_and_whose_hyperbolic_exterior_has_no_page_meridional_cap_unless_the_source_is_standard.md). That calculation of the small capped bundles is independent of irreducibility of the filled source.

Choose $k$ minimizing the first distance in (2), and write $a=w'_U$. Then $2a\le w_U$ by taking a nearest residue. Neither replacement weight can be zero, since that would give fewer holes. If $a<w_V$, the new pair has an entry strictly smaller than both old entries. Adding the same multiset of other weights and sorting gives a strictly smaller list. Indeed the cumulative counts up to any threshold below the smaller new entry agree, and at that entry the new count increases. This contradicts minimality. Thus $a\ge w_V$, and $2w_V\le w_U$. Reversing the roles in the absence of repeated edges proves part 1.

In particular every bridge must have a repeated edge at **each** of its ends. The [weighted tree identity](primitive-planar-weights-separators-and-forest-caps.md) makes $D$ connected, excludes leaves in this minimum and gives weight one at both ends of a bridge, since both are cut vertices. An end without a repeated edge would contradict $2w_V\le w_U$.

## 4. Comparisons using only balls and solid tori

We record the recognition step needed below. Omit between one and three cores from page surgery, keeping their original primitive meridians. Suppose each connected component of the induced physical graph on the operated cores has cycle rank at most one. Then $Q$ is homeomorphic to $S^3$. The surgery minor can vanish.

Here is a proof for this precise range. The operated disk neighborhoods are balls or solid tori by R827. Denote one of them by $H$, its replacement by $H'$ and its marked boundary by $T$. The closed comparison $Y$ obtained by all these replacements has a disk, annulus or pants page before the remaining original caps are attached. In the first two cases it is a genus-one gluing. In the pants case use the pants product with the transported meridians, allowing the three circles to rotate in the identification. If one meridian is the circle fiber, take a vertical annulus on an arc from its base boundary back to itself separating the two other boundaries. Two filling disks close this annulus to a splitting sphere. The two pieces cap to genus-one gluings. If there is no fiber meridian the circle fibration extends over all three caps, with base sphere and at most three cone points.

Use the class consisting of the sphere, connected sums of genus-one gluings and these orientable small Seifert spaces. It has the following three properties.

- Cutting along a separating sphere and capping gives members of the class, by prime decomposition and classical Seifert irreducibility. The reducible Seifert exceptions here are genus-one gluings or their sums.
- A simply connected member is the sphere. A sphere base with three genuine cones gives a nontrivial triangle group quotient by killing the fiber. This is the orientation-preserving group from triangle reflections in spherical, Euclidean or hyperbolic geometry. At most two cones give a genus-one gluing, and for sums one uses the free product and the individual genus-one classification.
- There is no separating incompressible torus. For sums of genus-one gluings, the free product of cyclic groups has no subgroup $\mathbb Z^2$, by the subgroup theorem for free products. In an irreducible small Seifert member use the vertical and horizontal surface theorem. A vertical torus bounds a solid torus on at least one side. A horizontal torus has coherent nonzero intersection with a regular fiber and cannot separate.

For the classical Seifert facts see [Hatcher, *Notes on Basic 3-Manifold Topology*, Chapter 1, §1.2](https://pi.math.cornell.edu/~hatcher/3M/3Mfds.pdf). The last property allows horizontal tori in the comparison when they do not separate.

The common exterior of the original $H$'s is connected. Each private bank $H$ or $H'$ has one connected boundary. Thus each marked boundary separates in the corresponding closed manifold. For a ball $H$, cut $Y$ at $T$ and keep the capped common side. That amounts to replacing $H'$ by $H$ and stays in the class. Do this at all sphere boundaries.

For each remaining torus there is a boundary-compatible homomorphism $\pi_1(H')\to\pi_1(H)$. The inclusion of the drilled original bank in $H$ kills each meridian and longitude since all operated cores there bound disks in $H$. Thus it kills all new slopes, giving the map by van Kampen. If any tori remain, some one has a compression disk in a single incident bank on the comparison side. Otherwise the Loop Theorem gives injectivity of all the boundary maps, and amalgam normal form injects every torus group into $\pi_1(Y)$, contrary to the last property.

A boundary torus with a compression disk of rim $s$ has a collar together with a thickened disk forming a solid torus of meridian $s$ minus an open ball. Its frontier sphere gives the following two reductions.

1. For a disk in $H'$, its rim dies in $H$ by compatibility. It is the meridian of $H$ since $H$ is a solid torus. Cut the comparison at the frontier sphere and cap, keeping the common side with this solid torus attached. This replaces $H'$ by the actual $H$. Absorb $H$ into the common bank on both sides.
2. For a disk in the common exterior, cut both closed manifolds at the same frontier sphere and cap. On the source side the summand at this torus is a union of two solid tori. It is simply connected since it is a summand of $Q$, hence is $S^3$. The other side therefore retains the same source. On the comparison side keep that same other side capped, which stays in the class by the first property. The remaining private attachments have not changed.

In both cases the frontier sphere separates. The private bank has only this one boundary, and all other marked tori lie in the remaining common piece or on its boundary. Each step eliminates a torus. On termination the same closed manifold is simply connected and belongs to the comparison class. This proves the recognition step without any assumption on the homology of $Y$ or recognition in higher genus.

## 5. Graphs of degree at most three

Suppose the maximum degree is at most three. There are no leaves. There are no triple edges since their two ends would exhaust the connected graph and $b\ge4$. Delete both copies of each double edge temporarily and call the resulting graph $C$. By [Theorem 1 and §2 of the weighted identity](primitive-planar-weights-separators-and-forest-caps.md), the odd-linking graph is connected. It is exactly $C$. Each end of a double edge therefore has a remaining single edge and becomes a leaf. The double edges pair disjoint leaves. There are no other leaves in $C$.

Remove the leaves of $C$ to get its connected nonempty induced subgraph $F$. Both ends of every edge of $F$ have no repeated incident edge in $D$, so by part 1 each such edge lies in a triangle of $D$. Its third vertex must be in $F$. A deleted leaf has only one single edge, and neither of the other two vertices can be incident to a double edge.

A connected simple graph of maximum degree at most three with every edge in a triangle is a vertex, a triangle, a diamond ($K_4$ minus an edge) or $K_4$. To see this, start with a triangle. An edge leaving it must go to a vertex adjacent to a second corner, since its old end already had two neighbors. This produces a diamond. Its two vertices of degree three have no free incidence. An additional edge at one of the other tips must close the diamond to $K_4$ to be in a triangle.

If $F$ is a point, at most three leaves are available and their number is even, so $b\le3$. A triangle allows at most three leaves, a diamond two, and $K_4$ none. There is thus at most one double pair. With no double pair omit two vertices leaving a forest. With a pair omit one of its ends and either a triangle vertex or a degree-three vertex of the diamond. The remaining graph is a forest in both cases. The two-omission case of §4 gives $S^3$. This proves part 2.

## 6. Simple physical graphs

Suppose $D$ is simple. Let $Z$ be the set of vertices of degree at least four. It is nonempty by part 2. We claim $D-Z$ has maximum degree at most two. Otherwise some vertex $u$ of degree three has all its neighbors outside $Z$. All three incident edges belong to triangles. Thus in the graph on its three neighbors no vertex is isolated, giving a triangle or a path with two edges. The first case gives an isolated $K_4$. In the second case $u$ and the middle neighbor saturate the middle edge of a diamond. If a tip has one more edge, it must belong to a triangle. The other two neighbors of that tip are already saturated, so its only possible extra neighbor is the other tip. Thus the diamond or $K_4$ forms a whole connected component, impossible since $Z$ is nonempty and $D$ is connected.

Consequently $D-Z$ consists of paths, isolated vertices and cycles. If $1\le |Z|\le3$, §4 applied with the cores of $Z$ omitted gives $S^3$. This proves part 3.

## 7. Arithmetic and graph replays

[RationalHopfPairs.lean](RationalHopfPairs.lean) uses Lean 4.19.0 and Std. Its five statements check the nearest residue, the cumulative count comparison with any other entries present, the two weight implications and the inverse of the signed two-row surgery matrix. Zero weights in the list calculation are harmless since they already permit a decrease in the number of holes.

[check_rational_hopf_pairs.py](check_rational_hopf_pairs.py) uses only Python 3.10 or newer.

~~~sh
lean research/RationalHopfPairs.lean
python3 research/check_rational_hopf_pairs.py
~~~

- For $1\le w_U,w_V\le40$, $|L_U|\le64$ coprime to $w_U$ and five possible second replacement weights, direct sorting gives 597,804 decreases, including 146,280 with cap deletion. All 30,396 cases without a decrease pass the stated weight gap.
- On three through seven labeled vertices the program constructs subcubic multigraphs of minimum degree two with at most double edges. It tests the 88,828 with connected odd support. Exactly 251 pass the necessary condition of part 1 at all edges with neither end incident to repeated edges. An independent search in each case finds two omissions leaving a forest.
- In the same size range the program traverses all simple graphs by Gray order. Of 1,064,765 connected ones of minimum degree at least two, 375,719 have every edge in a triangle. In each with any vertices of degree at least four the program checks the degree and cycle-rank conclusions after their deletion. There are 133,993 cases with one to three such vertices.

These finite tests do not check realizability or formalize the manifold arguments. The minimum is taken over the whole rational class with individual disks. The graph restrictions do not assert that an arbitrary supplied presentation is minimal.
