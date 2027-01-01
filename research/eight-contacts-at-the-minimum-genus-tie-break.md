# Eight contacts at the minimum-genus tie-break

Fix the [R829 minimum](https://github.com/Euricotalavan/atg-geometric-analysis/blob/dfc2c5543498c53487e721e8c4a77403f2b5a22d/research/poincare-r03-seat2-R829_every_actual_planar_filling_containing_a_fixed_nonstandard_simply_connected_prime_has_a_reduced_hyperbolic_rational_chart_even_with_arbitrary_passive_factors.md) on pure planar rational fillings containing the prescribed hypothetical simply connected prime $Q$ of genus at least three. Thus the number $b$ of rims is least, the original bundle is hyperbolic with pseudo-Anosov return, $b\ge4$, and each true meridian has positive time degree after orientation. Write the filled manifold as $P\#Y$ where $P$ contains $Q$ and $Y$ is nontrivial, meaning $Y\ne S^3$. Use an actual summand sphere $S$ transverse to the filling cores.

**Theorem.** If the total geometric contact count of $S$ is at most six, then $Y$ contains no copy of $Q$ as a prime summand and there is a pure rational planar filling on at most $b$ rims giving **$P$**.

Consequently, at minimum $b$, maximum multiplicity of $Q$, then minimum Heegaard genus of the filled manifold, **every** such sphere meets the cores at least eight times and on at least three distinct labels. The same conclusion holds for the minimum-genus tie-break alone after minimizing $b$. The sphere need not be chosen by a contact minimization. There is no assertion that any nontrivial other summand has to be present. These consequences do not use a maximum-genus choice.

This combines the [two-label reduction](https://github.com/Euricotalavan/atg-geometric-analysis/blob/271d33574afabf27a153b83db24cbdbe93968706/research/two-pants-from-a-nonseparating-compression.md#1-smaller-separating-spheres) and the [low-cone result](https://github.com/Euricotalavan/atg-geometric-analysis/blob/271d33574afabf27a153b83db24cbdbe93968706/research/actual-removal-at-three-rims-with-at-most-two-cones.md) with two further ingredients. An [aligned cover](retaining-the-summand-in-an-aligned-cover.md) protects a whole punctured summand even if it is not a ball. The [outside cancellations](outside-disk-cancellations-on-three-rims.md) force genus at most one in the three-rim all-disk case without a homology restriction on the outside.

## 1. The number of distinct labels

Every untouched core is on the $P$ side. Otherwise changing its filling to a page cap leaves a punctured $P$ untouched and lowers $b$. For at most two distinct labels use [the two-label argument](https://github.com/Euricotalavan/atg-geometric-analysis/blob/271d33574afabf27a153b83db24cbdbe93968706/research/two-pants-from-a-nonseparating-compression.md#1-smaller-separating-spheres). It applies without any contact bound. Zero or one is impossible. In the two-label case the other summand has genus one and one recovers $P$ by lifting the ball and its actual inverse sections in the annulus product.

Each touched label contributes at least two contacts, by separation. Thus the remaining case has three distinct labels, twice each. Page-cap the $b-3$ spares in the punctured $P$. The new closed manifold is $N=A\#Y$, with $A$ the closed result on that side. Use product pants coordinates, writing true meridians as
$$
            \mu_i=a_i x_i+m_i h,\qquad m_i>0,\qquad
                       x_1+x_2+x_3=0 .
$$
Here $h$ is the product time class and $x_i$ are the oriented rims.

## 2. At least one aligned rim

Suppose some $a_i=0$. By [§1 of the aligned cover argument](retaining-the-summand-in-an-aligned-cover.md#1-the-aligned-filling), $N$ is a connected sum of lens spaces and sphere products with total genus at most two. Hence $Y$ has no $Q$ summand, and $b_1(A)\le g(A)\le1$ since $Y$ is nontrivial. Each nonaligned rim has just one physical interval on the protected side, so the number of excess lifted tubes in that argument is zero. The cover construction gives $P$ on
$$
                           b-b_1(Y)
$$
rims. In particular a summand with positive first Betti number would already contradict the original minimum.

## 3. Nonaligned rims

If all $a_i$ are nonzero and some $|a_i|=1$, use [removal at three rims with at most two cones](https://github.com/Euricotalavan/atg-geometric-analysis/blob/271d33574afabf27a153b83db24cbdbe93968706/research/actual-removal-at-three-rims-with-at-most-two-cones.md). This gives exactly the assertion, including the non-disk stage of the order-two lens space and the possibility of a nonseparating compression.

Suppose then that all $|a_i|\ge2$. In this case $N$ is irreducible and has noncyclic fundamental group. Here are details to avoid any homology-sphere recognition assumption. The circle fibers in direction $h$ give a Seifert space with base sphere and orders $|a_i|$. Modulo the central fiber its group is the orientation-preserving triangle group of these orders, in particular noncyclic. For the latter assertion the products of reflections at the vertices of a triangle of angles $\pi/|a_i|$ act by rotations about distinct vertices, with their product one in cyclic order. Use the sphere, plane or hyperbolic plane according to the angle sum. On the sphere the vertices are not antipodal, so this image too is noncyclic.

By [Hatcher, Notes on Basic 3-Manifold Topology, Proposition 1.13](https://pi.math.cornell.edu/~hatcher/3M/3Mfds.pdf), the only possible orientable reducible exceptions are $S^2\times S^1$ and $\mathbb{RP}^3\#\mathbb{RP}^3$. The former has cyclic group. The latter has infinite dihedral group, with trivial center, so would itself be the triangle quotient. But three finite-order elements of the infinite dihedral group with product one generate at most a group of order two. Every nonidentity such element is a reflection, and two reflections with product one are equal. This proves the assertions.

Thus $Y=N$ and the capped $P$ side is a ball $B$ holding all the marked inverse sections. In particular $g(Y)\ge2$ and $Y$ is prime and is not $Q$.

The six-punctured sphere is incompressible in the original exterior. Indeed any compression disk on the $P$ side separates, by looking in $B$ and then restoring the surgeries disjoint from the disk. On the $Y$ side it separates by irreducibility, since a nonseparating disk would give a nonseparating sphere on capping the boundary. The two smaller separating spheres from compression each touch at most two labels by parity. As in the [separating compression argument](https://github.com/Euricotalavan/atg-geometric-analysis/blob/271d33574afabf27a153b83db24cbdbe93968706/research/two-pants-from-a-nonseparating-compression.md#1-smaller-separating-spheres), one separates a part containing $Q$ from a side still containing $Y$. This contradicts the two-label genus bound.

## 4. A circle gives alignment, absence gives disks

Use saddle position. Suppose first a regular page has a circle in the punctured $Y$ side essential in the capped pants. The twist argument of [§2 of the low-cone proof](https://github.com/Euricotalavan/atg-geometric-analysis/blob/271d33574afabf27a153b83db24cbdbe93968706/research/actual-removal-at-three-rims-with-at-most-two-cones.md#2-a-circle-in-the-other-side) uses only the marked ball on the other side. It forces time degree one at the rim parallel to the circle, since otherwise the circle is peripheral even before capping and page-framed surgery gives a strict reduction. Twist to align that rim. This preserves the whole marked ball and its three actual binding intervals. We may now use the aligned cover with $A=S^3$ and just one aligned rim, or directly the [finite tree construction](https://github.com/Euricotalavan/atg-geometric-analysis/blob/271d33574afabf27a153b83db24cbdbe93968706/research/actual-removal-at-three-rims-with-at-most-two-cones.md#3-finite-cover-at-the-aligned-rim). Either recovers $P$ on $b$ rims. The genus drop is measured against the **original** $Y$.

Otherwise no such circle exists. By [the zero-row argument](https://github.com/Euricotalavan/atg-geometric-analysis/blob/271d33574afabf27a153b83db24cbdbe93968706/research/actual-removal-at-three-rims-with-at-most-two-cones.md#4-circles-and-the-ball-side) there are no regular circle leaves. An essential circle in the capped pants cannot lie in $B$ either. Indeed between the rim to which it is parallel and the other two fillings, drilling the circle gives a gluing along an annulus. The core injects on the rim side by positive time degree and on the other side by the product of the two generators in the free product of the other two nontrivial cyclic groups, modulo the fiber. Both sides are irreducible by the same annulus argument cited there. This contradicts the circle being in a ball in $Y$.

Thus the graph of arcs on the three collapsed rims is connected at every regular time. Otherwise a frontier curve of a neighborhood of one graph component separates a nonempty proper subset of the vertices, giving just such a circle disjoint from the sphere. All regions are disks. The [outside cancellation theorem](outside-disk-cancellations-on-three-rims.md) forces $g(Y)\le1$, a contradiction. This completes the last case.

All recoveries retain the actual prime multiplicity by uniqueness of prime decomposition. Since $Y$ is nontrivial, the new manifold has smaller genus by genus additivity. This proves the tie-break conclusions.
