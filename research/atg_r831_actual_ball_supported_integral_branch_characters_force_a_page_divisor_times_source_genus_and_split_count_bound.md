# R831 — General integral branch character, true split count and page divisor budget

This combines the genuine ball-supported branched-cover sphere decomposition
[ball-supported cover decomposition](poincare-r03-seat2-R831_actual_rational_planar_page_covers_force_a_genus_budget_when_the_branch_support_lies_in_arbitrary_disjoint_balls_including_every_actual_induced_clasp_forest.md)
with the connected-fibre cover and arbitrary-surface-bundle Heegaard bound
[companion proof](atg_r831_cyclic_branching_over_each_actual_disk_bounding_cap_core_forces_an_exact_page_linking_divisibility_heegaard_budget_in_every_primitive_planar_filling_chart.md).
The new provision is the arbitrary primitive integral branch character (not necessarily the actual page character modulo the covering degree), its exact pair-minor divisor formula, and the resulting actual split-count bounds. The [special congruence-page-character asymptotic extension](poincare-r03-seat2-R831_every_actual_ball_supported_modular_branch_set_in_a_primitive_rational_planar_chart_obeys_a_stronger_asymptotic_genus_and_number_of_balls_budget.md) is complementary.

## 1. Actual statement

Let Q be an actual closed oriented simply connected 3-manifold of positive geometric Heegaard genus G. Supply an actual connected planar bundle exterior X with b original boundary tori, one actual fibre rim per torus, with prescribed arbitrary genuine meridian caps giving Q. Write K_i for its actual cap core link, m_i=φ(μ_i) for the true page character values on the real oriented meridians; gcd(m_i)=1. Let k=(k_1,...,k_b) be any primitive nonzero integral vector, defining the actual linking character χ(μ_i)=k_i. Here primitive means gcd_i |k_i|=1, so χ maps onto Z. Define its actual support S={i:k_i≠0}. Assume the actual selected core sublink S is contained in k_B≥1 pairwise disjoint genuine embedded balls, each containing a nonempty selected sublink and no other selected branch component. These genuine balls may meet any unselected binding knots. The selected link in each ball can be knotted or linked; no unlink hypothesis. In the primitive Rêgo clasp class, every actual induced forest satisfies this true guard, with one ball for each forest component.

Let d≥0 be the divisor of χ on the actual page subgroup, i.e. χ(π₁P)=dZ. Then
$
d\ge1,\qquad d\bigl(G+k_B-1\bigr)\le b-2,
qquad
d=\gcd_{1\le i<j\le b}|k_i m_j-k_j m_i|.
$
For a single actual disk-bounding selected core, k_B=1 and χ=e_i, this gives d_i=gcd_{j≠i}|m_j| and d_iG≤b−2; this exact divisor equals the weighted-linking formula from the preceding theorem by the real torus-page marking.

Consequently, in any such actual individual-disk primitive clasp chart, every actual induced forest with k_B nonempty components, in particular every independent set of genuinely disjoint supplied spanning disks, satisfies
$
k_B\le b-G-1 .
$
Thus at b=G+2 every actual induced two-vertex edgeless subgraph is forbidden: each pair of supplied disks in a clasp system must actually meet at a clasp (the underlying graph is complete), and no pair of actual core components can be placed in two disjoint genuine balls. This is not a converse, a forcing of such a pair, or an absolute bound on graph multiplicity.

## 2. True cyclic branched total space and connected page cover

For n sufficiently large (larger than all |k_i|), use the genuine character χ modulo n on the full actual exterior. It is onto since χ primitive and its support of nonzero mod-n cap meridians is exactly S. The actual branched filling cover over Q is obtained by filling lifted cusps with their actual branched meridian multiples, as in the [ball-supported cover construction](poincare-r03-seat2-R831_actual_rational_planar_page_covers_force_a_genus_budget_when_the_branch_support_lies_in_arbitrary_disjoint_balls_including_every_actual_induced_clasp_forest.md). For ball B_α with selected support S_α write d_α(n)=gcd(n,{k_i:i∈S_α}), q_α=n/d_α. The outside punctured actual Q is simply connected and lifts to n homeomorphic copies. The inverse image of each true ball consists of d_α copies of the actual local q_α-sheeted cyclic branched pattern (the character k_i/d_α mod q_α); cap it by the genuine outside model ball to form an actual closed cover C_α(n) of the classical known S³ over that supplied local pattern. We do NOT identify C_α(n) from its group or assume it standard. Each such piece is the actual C_α(n) punctured at q_α genuine balls. The connected sphere gluing graph has n+Σ d_α vertices and n k_B edges, so actual tree-sphere gluing gives
$
Q_n=\#^n Q\ \#\ \#^{\beta_n}(S^2\times S^1)\ \#\ \mathop{\#}_{\alpha}
 \#^{d_α(n)} C_α(n),\qquad
\beta_n=n(k_B-1)+1-\sum_α d_α(n).
$
The sphere incidence graph and each genuine local cover are exactly as in the cited cover decomposition, with the actual values k_i replacing its m_i. Every d_α(n) is bounded independently of n by the positive gcd of the nonzero fixed integers on that ball. No general branch group recognition is invoked.

The drilled cover is also the actual character cover of the genuine mapping torus. Put e_n=gcd(n,d). An actual connected component of the lifted fibre is a degree n/e_n cover of the original planar fibre; the e_n components are cyclically permuted by the real first return, giving the SAME covered exterior as a connected surface bundle, as in §2 of the [arbitrary-cap genus bound](atg_r831_cyclic_branching_over_each_actual_disk_bounding_cap_core_forces_an_exact_page_linking_divisibility_heegaard_budget_in_every_primitive_planar_filling_chart.md). All real lifted solid-torus caps truly exist (branched or unbranched primitive peripheral lifts). Hence by the actual Heegaard construction in §3 of the [arbitrary-cap genus bound](atg_r831_cyclic_branching_over_each_actual_disk_bounding_cap_core_forces_an_exact_page_linking_divisibility_heegaard_budget_in_every_primitive_planar_filling_chart.md), which allows arbitrary boundary monodromy permutation and arbitrary actual Dehn caps,
$
nG+\beta_n+\sum_αd_α(n)g(C_α(n))
\le g(Q_n)\le\frac{n}{e_n}(b-2)+2.
$
Here the left expression is in fact equal to g(Q_n) by actual closed Heegaard genus additivity; the weaker inequality suffices. If d=0, e_n=n for arbitrarily large n, and the upper bound is b, inconsistent with nG. Thus d>0. Take arbitrarily large integer multiples n of d, so e_n=d. Drop only the nonnegative true local cover genera and divide by n. Since β_n/n→k_B−1 by the bounded d_α(n), the exact inequality d(G+k_B−1)≤b−2 follows. This is a true source inequality, not an abstract genus of a link surgery matrix.

## 3. The exact divisor is the integral pair-minor gcd

Because the genuine fibre is planar and every actual boundary label is pure (one fibre rim per actual torus), its monodromy acts identically on H₁(P): the actual boundary-circle classes generate H₁ of the planar surface and each is fixed. The actual mapping torus group is π₁P⋊Z. Its abelianization gives H₁(X)≅H₁(P)⊕Z, with actual page inclusion injective and image equal to the integral kernel of φ on H₁(X). In the genuine meridian coordinates of the IHS link exterior this kernel is
$
\{u\in\mathbb Z^b:\sum m_i u_i=0\}.
$
Thus χ(π₁P) is the image of this integral primitive kernel under k.

Choose an integral vector z with Σ m_j z_j=1, possible since φ primitive. The elements e_i−m_i z generate the entire integral kernel: for any u in it, summing u_i(e_i−m_i z) equals u. Their images under χ are k_i−m_i (Σ k_j z_j), whose gcd is therefore d. Every integer minor k_i m_j−k_j m_i is a combination of two such images, hence divisible by d. Conversely
$
k_i-m_i\sum_j k_j z_j=\sum_j z_j(k_i m_j-k_j m_i)
$
is a combination of these actual minors. The gcd agrees exactly. For the primitive single-component character e_i, every nonzero minor is ±m_j for j≠i. This gives d_i=gcd_{j≠i}|m_j|; its equality to the earlier gcd_{j≠i}|m_j l_{ij}| follows independently by calculating the actual primitive page rim on each torus, so this is additionally an exact forced equality of the marked linking register, not a separate abstract algebraic assumption.

## 4. Genuine graph consequences and scope

In a true clasp system, any induced forest of actual disks has one genuine ball neighborhood per connected forest component, with all chosen actual core curves inside, and these balls can be made disjoint from the other selected components as in the established actual disk-graph neighborhood proof. Use χ with k_i=1 on all these selected labels and zero elsewhere; this is primitive, hence d≥1 and the split bound follows. If b=G+2, any supplied pair of disjoint disks is impossible because their genuine disjoint neighborhoods give k_B=2. More generally any actual pair of split selected components (whether or not the originally chosen disks were disjoint) supplies two genuine disjoint balls and leads to the same bound. The result does not infer that an algebraically split pair is an actual split link or that every clasp chart has a large independent set. The actual signed multiplicities and full nonabelian source geometry matter.

The same theorem also provides the stronger congruence support obstruction: if a nonempty selected ball-supported set S contains the support of the actual primitive page character m modulo n, choose a genuine primitive integer character supported S or a compatible surjective mod-degree character as in the [congruence argument](poincare-r03-seat2-R831_every_actual_ball_supported_modular_branch_set_in_a_primitive_rational_planar_chart_obeys_a_stronger_asymptotic_genus_and_number_of_balls_budget.md); the crucial large-multiple procedure gives the appropriate divisor n when the page-minors vanish modulo n. We do not here assert a primitive integral lift exists for every prescribed support residue without checking gcd. The general integral theorem above is exact and does not need such a choice.

No general Poincaré proof or arbitrary group-to-manifold recognition is asserted.
