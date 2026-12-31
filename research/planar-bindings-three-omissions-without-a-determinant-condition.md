# Three omitted bindings without a determinant condition

**Research draft for independent review.** The small-page argument of [R827](R827-componentwise-clasp-cap-recognition-and-six-cycle-obstruction.md) works for all three omissions with nonzero surgery determinant and also for certain singular comparisons. A separating compression rim in a private genus-two bank is the difficulty at determinant zero. Cutting the bank of the comparison can leave it connected even when the source bank splits. We keep that connected bank and a map of its group into the free product of the two marked solid-torus groups. We also keep the whole family of closed factors on each side during the induction.

## 1. Result and geometric input

**Theorem.** Let $Q$ be closed, orientable and simply connected, with an actual ordinary planar open book. Leave between one and three binding components unoperated. Suppose the other binding components bound individual embedded disks in $Q$, intersecting each other only in disjoint clasps, with no triple points. In their actual multigraph count every clasp, including parallel edges. If every connected component has cycle rank at most two, then $Q$ is homeomorphic to $S^3$. No condition on the principal surgery minor is needed. No disks are needed for the unoperated components.

**Corollary.** In particular the conclusion holds for every full such presentation of cycle rank at most eight, with no minimality assumption. It also holds for every full simple physical graph on at most six vertices. For seven vertices it holds whenever there is a missing edge.

Here and below a **bank** is one of the actual compact connected manifolds cut apart along the marked surfaces. We use the following inputs of R827, with its notation for a common bank and two choices of private caps.

1. Take a regular neighborhood of the disks of the operated components. [The neighborhood proof](atg_r828_the_actual_clasp_disk_planar_open_book_of_any_nonstandard_simply_connected_source_has_cycle_rank_at_least_two_after_deleting_every_one_binding_vertex.md) collapses each disk to a tree relative to all its clasp intervals. Thus the components are handlebodies $H_i$ of the individual cycle ranks. Surgery is supported in their interiors. The operated components are null-homotopic inside their respective $H_i$, so the resulting private banks $H'_i$ have [boundary-compatible maps](atg_r828_the_actual_clasp_surgery_neighborhood_has_a_boundary_relative_map_from_its_classical_replacement_and_total_cycle_rank_two_already_recognizes_the_source.md) to $H_i$. On the drilled region use inclusion, extend across the new meridian disks by null-homotopy and across the remaining balls since $\pi_2(H_i)=0$. No surgery assumption is made on the unoperated link.
2. Fill the actual page slopes. The comparison $Y$ is an ordinary open book on the capped page. [R827's small-page proof, §1](atg_r829_every_actual_clasp_comparison_with_at_most_three_surviving_pants_ports_and_nonzero_page_surgery_minor_recognizes_the_source_whenever_each_retained_graph_bank_has_genus_at_most_two.md) identifies the geometry before imposing its homology restriction. For a disk or annulus this gives a sphere or a genus-one gluing. For pants the mapping torus is $P\times S^1$ in product coordinates that keep track of the filling slopes. A fiber cap gives a connected sum of genus-one gluings by capping a separating vertical annulus. Otherwise extending the circle fibration gives base $S^2$ with at most three exceptional fibers. All these statements include zero determinants.
3. We use [the componentwise comparison, §§1–2](atg_r829_every_actual_classical_comparison_with_boundary_compatible_private_handlebody_caps_of_genus_at_most_two_recognizes_the_simply_connected_source.md) for ordinary Heegaard genus additivity under connected sum and the independent recognition of a simply connected closed manifold of **actual Heegaard genus at most two**. Its genus-two input uses the hyperelliptic branched covering and [Wang–Zhou, Corollary 2, p. 668](https://www.ams.org/tran/1992-330-02/S0002-9947-1992-1031244-6/S0002-9947-1992-1031244-6.pdf#page=4). To make the knot hypothesis explicit, a simply connected double cover branched over a link in the sphere has just one branch component. The quotient of the link group by the normal closure of the squares of all meridians has kernel the closed cover group under the parity map to $\mathbb Z/2$, by filling the lifted meridians. Its abelianization has one independent mod-two generator per component, so trivial kernel forces a knot. We invoke the cited low-genus result only for actual genus at most two.

## 2. What is needed of the comparison manifolds

Let $\mathcal Y$ consist of the sphere, connected sums of genus-one gluings (including $S^2\times S^1$), and orientable small Seifert manifolds over $S^2$ with at most three exceptional fibers. We use the following facts.

- Cutting along any two-sided sphere and capping with balls gives members of the same class. A simply connected member of this class is the sphere.
- There is no connected, closed, orientable, **separating** incompressible surface of positive genus.
- If a member contains an embedded incompressible torus, its group is virtually abelian.

Here incompressible is used for two-sided positive-genus surfaces, equivalently injectivity on $\pi_1$ by the Loop Theorem. To verify the facts, genus-one gluings are lens spaces, sphere products or the sphere. Their connected sums have virtually free fundamental groups, so contain neither $\mathbb Z^2$ nor a positive-genus closed surface group. One can see virtual freeness by mapping the free product to the product of its finite cyclic factors. The finite-index kernel acts on the free-product tree with trivial or infinite cyclic vertex stabilizers and trivial edge stabilizers, hence is free. The surface exclusion follows by passage to a finite cover and Nielsen–Schreier. Sphere cutting for these sums follows from the classical prime decomposition theorem, including removal of a sphere-product summand at a nonseparating sphere. Simple connectivity leaves just spheres.

For the Seifert case use the classical irreducibility and vertical or horizontal surface theorems as in [Hatcher, *Notes on Basic 3-Manifold Topology*, Chapter 1, §1.2, Propositions 1.12–1.14](https://pi.math.cornell.edu/~hatcher/3M/3Mfds.pdf). The reducible exceptions here are already among the stated genus-one sums. In the irreducible case a closed orientable vertical surface is a torus with a solid torus on at least one side, since one complementary base disk contains at most one exceptional value. A horizontal surface has coherent nonzero intersection with the regular fiber because the base and total space are orientable, so cannot separate. For a horizontal torus its projection is a finite orbifold cover of the base. Pull back the Seifert fibration along this projection. The result is an ordinary circle bundle over that torus with a tautological section, hence $T^2\times S^1$. The map of total spaces is an honest finite cover, as in the local fibered-solid-torus model obtained by a free cyclic action on a disk times a circle. Thus the group is virtually abelian. Finally with fewer than three genuine multiple fibers there is a genus-one splitting. With three orders $p,q,r\ge2$ there is a surjection onto the nontrivial triangle group, realized by the orientation-preserving subgroup of the reflection group of a triangle of angles $\pi/p,\pi/q,\pi/r$ in the sphere, Euclidean plane or hyperbolic plane. This proves all three facts without excluding a horizontal torus in advance.

## 3. Keep both families of factors

Work with finite families of closed manifolds cut into connected banks. Each source factor is simply connected and each comparison factor lies in $\mathcal Y$. In each family every positive-genus interface joins a common bank to a private bank. The common banks are identical on the two sides, including their entire boundary markings. Their interfaces are thus individually identified on both sides. When the interfaces are empty, an isolated common bank is the same closed manifold on both sides.

The source dual graph is a forest, since each connected two-sided closed surface separates in a simply connected orientable closed manifold. The comparison dual graph can have cycles. We do not require the two lists of closed factors to be in bijection. The following is the complete list of permitted **private** configurations.

1. One genus-two surface bounds a source handlebody $H$ and a comparison bank $H'$, each with that single boundary. There is a homomorphism $\pi_1(H')\to\pi_1(H)$ compatible with the marked boundary.
2. A nonempty list of torus ports bounds a connected source bank $C$ and a connected comparison bank $C'$ with a boundary-compatible homomorphism $\pi_1(C')\to\pi_1(C)$. Every simultaneous solid-torus filling of $C$ has Heegaard genus at most two.
3. Two torus ports bound **separate** solid tori $V_1,V_2$ on the source side, but a single connected two-port bank $R$ on the comparison side. Keep a homomorphism

$$
\rho:\pi_1(R)\longrightarrow\pi_1(V_1)*\pi_1(V_2)
$$

compatible on each torus with the inclusion into the corresponding free factor. In particular the image contains conjugates of a generator of each of two different factors.

Compatibility means agreement on the whole group of a port up to one conjugation per port coming from its base path. A closed private bank without ports can be set aside immediately. On the source side require actual genus at most two for such a terminal bank. On the comparison side it is a closed member of $\mathcal Y$.

Initially the handlebodies and the maps in §1 give configurations 1 and 2. A genus-zero cap is a ball on the source side. Cap the corresponding comparison bank and its complementary side at their common sphere, discard the former closed comparison summand and absorb the common filling ball. Section 2 permits this, including when the discarded summand is nontrivial. This starts the induction without any assumption about first homology on the comparison side.

**Local disk existence.** If any interface remains, some comparison bank has a proper compression disk for one of its marked boundaries. Suppose not. By the Loop Theorem all edge groups inject into both incident vertex groups. The normal form theorem for amalgams and HNN extensions applied to each connected graph of groups injects every vertex and edge group in its ambient comparison group. A genus-two interface has a one-port private bank and therefore separates, impossible by §2. If there are no configurations of kind 3, the two dual graphs on the remaining ports are identical, hence forests. Every torus then separates, also impossible.

Otherwise take a bank $R$ of kind 3. A port torus injects into its ambient group, which must therefore be virtually abelian by §2. The injected subgroup $\pi_1(R)$ and its image under $\rho$ must be virtually abelian too. But a subgroup of the free product $\mathbb Z*\mathbb Z$ is free, and the indicated two conjugates have independent images in its ambient abelianization. The image is a free group of rank at least two, hence is not virtually abelian. This contradiction proves local disk existence. The free product in the target is essential. Separate homomorphisms to the two cyclic groups by themselves would not give this contradiction.

## 4. Genus-two compression

Induct lexicographically on the **total** numbers of genus-two interfaces and torus interfaces, in that order. Work with the actual comparison disk just obtained. For a genus-two interface use the following moves.

**Disk in the private bank.** Its marked rim is null-homotopic in $H$ by compatibility. By Dehn's lemma it bounds a proper disk there. Transfer the two disk tubes to the corresponding common bank. On both sides this adds the same two-handle along the same rim. Use identical compression scars on the new boundary.

For a nonseparating rim both private disks are nonseparating. Cutting leaves one torus boundary on each side, with a solid torus on the source side. Obtain the new map by inclusion of the cut bank into $H'$, the old map to $H$, and retraction onto the cut solid-torus free factor in $H$. For a separating essential rim the disk in $H$ cuts it into two solid tori $V_1,V_2$. If the disk in $H'$ also separates, use the same inclusion and retraction to get the two individual maps. These are configurations of kind 2. If it does **not** separate, its cut bank $R$ is connected. In this case keep the whole composite

$$
\pi_1(R)\longrightarrow\pi_1(H')\longrightarrow\pi_1(H)
      \cong \pi_1(V_1)*\pi_1(V_2).
$$

This is exactly kind 3. In all cases loops on a compressed surface can be moved off the scar disks, so the full compatibility follows from the old map and the actual one-handle reassembly. This is the step in which the two dual graphs can first differ.

**Disk in the common bank.** Transfer its tube to both private banks. This gives the same two-handle attachment along the marked rim. The group map descends through the corresponding normal-closure quotients. The resulting one or two torus ports belong to a single private bank on each side. The source bank has the required genus bound for *every* simultaneous filling. In fact fill its remaining boundary by solid tori and view the transferred two-handle in reverse. Adding the reverse one-handle to the filling solid torus, or joining the two filling solid tori by it, gives a genus-two handlebody opposite the original $H$. The common bank is cut literally the same way on both sides. All other ports stay on their actual pieces, even when their neighboring private banks differ between the two comparisons. This is kind 2.

Both operations decrease the first induction count.

## 5. Torus compression without matching connected factors

A collar of a torus port together with a thickening of a compression disk of rim slope $s$ is a punctured solid torus of meridian $s$. It has exactly one additional frontier sphere, so the connected bank has the form $\mathrm{ST}_s\#D$ with all its other ports in the capped remainder $D$. This follows by compressing the collar to a sphere and capping at that sphere, or by the reverse one-handle description. This decomposition is taken inside the bank and remains valid if the sphere is nonseparating in the closed ambient manifold.

Here is the bookkeeping for any one such operation. Cut the ambient manifold at that sphere and cap both new spheres. The marked neighbor gets filled by $\mathrm{ST}_s$, and $D$ keeps its other marked gluings. The edge at this port disappears. If the original edge was a bridge, there are two resulting closed factors. If it belonged to a cycle, there is a single resulting factor, with a sphere-product summand removed. Indeed the paths through the remaining banks are exactly the paths left when that edge is deleted. The source side always uses the separating case, hence its factors stay simply connected by van Kampen. The comparison side allows **either** case by §2. It would be incorrect to match the resulting connected factors without checking these paths.

**Kind 2, common disk.** Apply the bookkeeping to the common bank in both families. The two private banks are filled on this same port along $s$. The old map descends by the slope relation and is compatible on the remaining ports. The bound on all source fillings persists by specializing this one slope. The capped common remainder is identical in the two lists.

**Kind 2, private disk.** The comparison disk gives a genuine matching disk in the source private bank by compatibility and Dehn's lemma. Apply the bookkeeping to both private sides. The solid tori with the same meridian fill the adjoining common bank identically. The comparison remainder maps on fundamental groups to the source remainder by including its free factor into the old comparison group, applying the old map, and projecting to the source remainder factor. All other ports are in these remainders, which proves compatibility. The source filling bound also persists. Fill the original port along $s$ and choose arbitrary fillings of the others. The filled source bank is the connected sum of $S^2\times S^1$ with the filled remainder, by the equal-meridian gluing. Genus additivity gives the bound for the remainder, including when it has become closed.

**Kind 3, common disk at port 1.** The same common-bank operation fills $V_1$ along $s$ on the source side and $R$ at port 1 along $s$ on the comparison side. Set aside the closed source factor $V_1(s)$, a simply connected genus-one gluing. Project $\rho$ onto $\pi_1(V_2)$. This kills the **whole** first peripheral image, so descends to

$$
\pi_1(R(s))\longrightarrow\pi_1(V_2)
$$

with the required compatibility at port 2. What remains of this configuration is of kind 2, with the single solid torus $V_2$.

**Kind 3, private disk at port 1.** Compatibility into the first free factor makes its rim the meridian of $V_1$. Split $R=\mathrm{ST}_s\#D$ at this port. The bookkeeping fills the adjacent common bank on the comparison side exactly as absorbing $V_1$ does on the source side. There is no need to cut the source solid torus into a new nontrivial remainder. For the second port take

$$
\pi_1(D)\longrightarrow\pi_1(R)\xrightarrow{\rho}
\pi_1(V_1)*\pi_1(V_2)\longrightarrow\pi_1(V_2).
$$

This is of kind 2 again. The first arrow is inclusion of the remainder free factor, the last is the projection, and the second boundary lies entirely in the remainder. Interchange 1 and 2 for the other port.

All torus cases decrease the second count without adding genus-two interfaces. At termination each common closed source factor is a simply connected member of $\mathcal Y$, hence the sphere. Each private closed source factor has actual genus at most two and is recognized by §1. Reassembly on the source side involves only sums of these spheres and the earlier transfers of actual neighborhoods. Thus the original $Q$ is the sphere. This proves the theorem.

## 6. How many omissions are sufficient?

For a connected loopless multigraph of cycle rank $r$, at most

$$
f(r)=\max\{0,\lfloor(r-1)/2\rfloor\}
$$

vertices need be omitted to leave every component of cycle rank at most two. For a disconnected input add this bound over the components. This generalizes [the two-omission graph calculation in R827](atg_r829_every_loopless_clasp_multigraph_of_cycle_rank_at_most_six_has_two_vertex_omissions_leaving_only_components_of_rank_at_most_two.md).

*Proof.* Use induction, with nothing to do at $r\le2$. For a vertex $v$ of a connected graph the decrease in total cycle rank is

$$
d(v)=\deg(v)-c(G-v),
$$

by counting vertices, edges and connected components. If $d(v)\ge2$, omit it and apply induction to the remaining components of ranks at least three. If there are such components, their total rank is at most $r-2$, hence the sum of their bounds is at most $\lfloor(r-3)/2\rfloor=f(r)-1$. The same estimate holds if none need work.

If every $d(v)\le1$, all cycles are vertex-disjoint. Indeed each block incident at $v$ contributes its internal degree at $v$ minus one to $d(v)$, since deleting $v$ leaves each incident block connected away from $v$ and separates the different block branches. Thus a nonbridge block has all degrees two, and no vertex belongs to two such blocks. Parallel pairs count as two-edge cycles.

Contract each cycle to a vertex of weight one, keeping each bridge and giving the other vertices weight zero. This is a tree of total weight $r$. Root it anywhere. Take a deepest vertex whose descendant subtree, including itself, has weight at least three. Each child subtree has weight at most two.

- For a weight-zero vertex omit that actual vertex. Every detached child subtree is finished. Only the parent side might still need work and has weight at most $r-3$.
- For a weight-one vertex take any child of positive weight, which exists. Omit the **actual attachment vertex** of its bridge on the cycle. This breaks the cycle and detaches at least that child subtree, of weight one or two. Other branches might still be joined by the broken path. Even counting them all, the components still requiring work have total rank at most $r-2$.

The preceding induction estimate applies in both cases. This proves the graph bound.

Consequently $r\le8$ needs at most three omissions. If none are needed retain a single arbitrary binding instead of operating on every component. Vertex deletion cannot raise the cycle rank in a surviving component. The theorem proves the first corollary. For a simple graph on at most six vertices omit up to three to leave at most three, each component having rank at most one. For seven vertices with a missing edge keep four vertices including the nonadjacent pair in the operated graph. There are at most five edges on those four, hence rank at most two when connected. The disconnected case is immediate. This proves the remaining assertions. The complete graph on seven vertices leaves $K_4$ of rank three after every triple omission, so this test alone does not cover it.

## 7. Scope

The geometric comparison needs the actual marked maps, the capped ordinary planar bundle and the independent genus-two input. The graph estimate uses only incidence. It cannot put an arbitrary algebraic surgery matrix into the stated geometric setting. No argument here forces the three omissions for every rank, or proves a general recognition theorem for simply connected three-manifolds.
