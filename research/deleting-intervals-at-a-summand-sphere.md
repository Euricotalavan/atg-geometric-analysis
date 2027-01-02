# Deleting physical intervals at a summand sphere

Let $Q$ be an oriented integral homology sphere of Heegaard genus $G\ge3$. In a closed filling $M$ of a hyperbolic pure planar bundle $X$, suppose a copy of $Q$ minus $s\ge1$ open balls has boundary spheres $S_i$. Each sphere cuts off its own connected exterior on the side away from $Q$. Use the following hypotheses.

* Each $S_i$ meets at least two labels of filling cores. The label sets are disjoint. Every core not meeting the spheres lies in the punctured $Q$.
* Each interval of a core in the punctured $Q$ returns to its starting sphere. There are $k_i$ such intervals at $S_i$, and $\ell$ whole cores inside.
* The punctured spheres obtained in $X$ are incompressible. Take small filling tubes in standard position at the crossings. Orient all meridians $\mu_j$ of the filling cores by positive time degree $m_j$, assumed nonzero.

This includes the single-sphere situation with all labels touched. The multiple-sphere version allows linking between the different families of intervals. The hypotheses specify the position needed, independently of any rule for choosing a sum decomposition.

## 1. A test on disks

Write $W$ for the exterior of the intervals and whole cores in the punctured $Q$. At $S_i$ its boundary $\Sigma_i$ is obtained by joining the punctures in pairs with the lateral annuli of the intervals. It has genus $k_i$. Use regular page levels with the curves on each cusp straightened to parallel linear meridians in bundle coordinates. A lateral annulus on label $j$ then has $m_j$ slots on a page, each running from one end of the interval to the other.

Use actual disk components of the pages cut down to $W$. A disk with slots uses just one sphere, since across each slot we return to the same sphere. Record one column per physical interval, counting the slots on the disk with multiplicity. Also allow columns for the whole cores, with zero entries in these rows. The disks we use must be disjoint, as they are on separate levels or as distinct components of a level. Repeated choices can be separated using nearby regular levels.

Choose sets $R_i$ of intervals to retain. Starting with these sets, add an interval whenever a disk contains exactly one slot of that interval and **all** its other slots belong to intervals already present. Suppose all intervals are reached. Put
$$
                r_i=|R_i|,\qquad r=\sum_i r_i .
$$
There is always the choice of retaining everything. Given any finite collection of disjoint disks including those for the additions, let $D$ be the matrix of **all** its rows, with the whole-core columns included. Write $D_i$ for the rows at $S_i$ and put
$$
              d_i=k_i-\operatorname{rank}_{\mathbb Q}D_i,\qquad
              d=\sum_i d_i .
$$
Thus $d_i\le r_i$, by triangularity on the added intervals. Define the integral subgroup
$$
 \mathcal J=\left\{\sum_a x_a\mu_{j(a)} :
          x\in\mathbb Z^{\,\ell+\sum k_i},\quad Dx=0\right\}
                          \ \subset H_1(X;\mathbb Z),                  \tag{1}
$$
where $j(a)$ is the original label of the interval or whole core. A *partition condition* will mean that $\mathcal J$ contains the three rim sums for some partition of **all** labels into three nonempty sets. These sums are integral and any two are independent.

**Theorem.** The following restrictions apply to every successful choice of the sets $R_i$.

1. If $s\ge2$, then $d_i\ge2$ for **every** $i$, the partition condition holds, and $\mathcal J$ has rank at least three.
2. If $s=1$, either $G\le r$ or we have $d\ge2$, the partition condition, and $\operatorname{rank}\mathcal J\ge3$.
3. In the cases of part 1 or of part 2 with $r<G$, if $d_i=2$, at least one retained interval there has nonzero linking number in $Q$ with a retained interval at a **different** sphere or with a whole core. Close intervals on their respective spheres.
4. If $s=1$, $\ell=0$ and $r<G$, then $d\ge4$. We have $d\ge7$ if $\mathcal J$ has rank three and $d\ge5$ if $b=4$, where $b$ counts the page rims. If $d=4$, the horizontal part of $\mathcal J\otimes\mathbb Q$ is spanned by the sums over a partition into four groups, at least one nonsingleton.

In particular $r_i\ge2$ always, and two retained intervals never suffice for a single sphere with no whole core. For multiple spheres, even without making any additions, **all** available disk rows at each sphere have rank at most $k_i-2$. If that bound is sharp, the linking test applies.

## 2. The geometric cancellations

The manifold $W$ is irreducible and injects on fundamental groups in $X$. Indeed cutting on the incompressible punctured spheres gives the injection by van Kampen in normal form. A sphere in the interior of $W$ bounds a ball in $X$ and this ball cannot contain any of the properly embedded punctured spheres. Push $W$ slightly off the boundary of $X$ when considering its closed boundary surfaces. Each whole core has a parallel cusp torus as its boundary in $W$. Each outer complementary piece at $\Sigma_i$ contains precisely the cusp tori of the labels touched at $S_i$. This follows from the disjoint sets of labels and keeping a thin collar of the cusp in the complementary piece when pushing in.

The first homology of $W$ is free on the meridians of the physical intervals and whole knots. For instance in $Q$ the complementary neighborhoods consist of the $s$ balls with the corresponding interval tubes attached, and the whole knot tubes. They are disjoint handlebodies. Apply Mayer–Vietoris using $H_1(Q)=H_2(Q)=0$ and the meridian bases of the kernels on their boundaries. A regular disk row gives algebraic intersection against these meridians up to a common sign, since every slot meets a time-positive meridian once positively after orienting the level by time.

First cut $W$ along just the disks selected for additions. The result is connected. Indeed the submatrix on the added intervals is triangular with unit diagonal, so the relative disk classes are independent. A disconnected cut would give a relation from the frontier of a component, or of a proper union of components with nonempty frontier. Reattaching the disk handles adds free factors. Thus the cut manifold still injects on fundamental groups in $X$. It is irreducible by cutting on disks.

This cut manifold is also homeomorphic to the exterior $W_R$ of just the retained intervals and the whole knots in the punctured $Q$. Restore the discarded interval tubes in **reverse** order of the additions. Restoring one is a two-handle attachment along its lateral annulus. Its attaching circle meets the corresponding disk boundary once and misses the disks still to be used. It cancels the one-handle dual to that disk. More explicitly, after cutting on the disk, the rest of the attaching circle runs along a boundary arc joining the two disk faces. The handle pair thickens a neighborhood of this arc and the faces, a boundary disk, so it can be absorbed into a collar. This can be done relative to the other disks, which miss that arc and those faces. Induction gives the homeomorphism, respecting the boundary components indexed by $i$ and the whole-knot tori. This uses the actual single crossing. Integral row operations alone would not justify the cancellation.

Consequently we may use the cut embedding of $W_R$ in $X$, with outer boundaries $\Sigma'_i$ of genera $r_i$. The complementary pieces still contain their original cusp sets. In this embedding cutting a disk adds its thickening on the complementary side at that same boundary. Individual meridians of the retained tangle need not keep their old images under the collar identifications.

Now extend the chosen rows to a rational row basis of $D$ using actual disks from the collection. Cut also on these additional disks to obtain $W_*$. By the same independence argument the result is connected and still injects on fundamental groups in $X$. Moreover the boundary curves of the basis disks on each $\Sigma_i$ are independent in its first homology, by evaluating against the meridians there. Thus cutting and capping along them leaves a single boundary of genus $d_i$ at $i$. Indeed a disconnected surface cut would give a relation from the oriented boundary of a union of regions. This also shows that the $r_i-d_i$ additional curves on $\Sigma'_i$ are independent and jointly nonseparating.

In the original meridian basis, the homology of $W_*$ maps onto exactly the integral kernel of $D$. Reattaching the disk handles to this connected cut manifold adds free generators dual to the basis disks by intersection. Vanishing on those disks is equivalent to vanishing on every row. This gives precisely the image (1) in $X$.

## 3. Which surfaces remain after compression?

Compress the outer boundaries of $W_*$ as far as possible by disks inside. Work by cutting successively along the disks, keeping track of the side of each cut. The whole-knot tori already inject in $X$. At each stage the pieces are irreducible, and the fundamental group of each is a free factor of the old group, hence still injects in $X$. The sum of the genera of the descendants at $i$ is at most $d_i$. A terminal sphere bounds a ball piece by irreducibility. Each remaining positive-genus surface injects in $X$ by the Loop Theorem and the group injections.

For bookkeeping, include the complementary regions in $X$. A cut from the inside enlarges just the corresponding exterior region by a two-handle. It keeps that region connected with the same cusps. Each closed orientable surface here separates $X$. Indeed $H_2(X)$ is generated by the cusp tori, by the mapping torus sequence and the rim generators of the page. Thus all such surfaces have zero intersection with every closed curve. The graph of the complementary and remaining pieces along the final surfaces is a tree. One may leave sphere faces and the parallel whole-knot tori in this tree.

If $s\ge2$, follow the path from the exterior at $i$ to another exterior at $j$. The first surface on it is a descendant at $i$, with at least two cusps of $X$ on **each** side. It cannot be a sphere by irreducibility of $X$. Nor can it be an incompressible torus, since in the hyperbolic exterior such a torus is parallel to a single cusp. Hence for every $i$ there is a descendant $F_i$ of genus at least two.

For $s=1$, suppose first that there is no such descendant. Each remaining piece has just one face towards the single outer region. Indeed all these faces meet that same region on the other side, so two such faces at one piece would give a cycle. Whole-knot cusp collars are leaves in this description. A torus face is parallel to a single cusp on the side away from the outer region, which already contains at least two cusps. Thus the piece at this face is a torus product up to the collar of a whole-knot torus. The other pieces are balls.

Restore the whole knots by the original surgeries in the retained tangle description, transporting the slopes through the identifications. Any filling at one end of a torus product gives a solid torus. Reversing the compression cuts and the additional basis cuts back to $W_R$ now joins balls and solid tori by one-handles. This gives a handlebody with boundary of genus $r$. Its complement in $Q$ is a ball with the $r$ interval tubes attached, hence also a handlebody. This proves $G\le r$.

In all other cases there is a closed incompressible surface of genus at least two in the cut manifold, allowing a push of its boundary into the interior. Apply the saddle argument of [§1 of the compact region theorem](compact-regions-of-pure-planar-bundles.md). That argument on a single surface gives two independent horizontal classes from three rim sums and a class of nonzero time. The level circles give the sums **integrally** in $\mathcal J$, since the whole surface comes from $W_*$. This proves the partition condition and the rank assertion.

When $s=1$ and $\ell=0$, each remaining piece has just one boundary. Such a piece embeds in the homology sphere $Q$ and has vanishing second homology over $\mathbb F_2$, by separation and Mayer–Vietoris. We can apply the entire compact region theorem to any piece with boundary of genus at least two. Its genus is at most $d$ and the image of its first homology lies in $\mathcal J$. This proves part 4, using also $\operatorname{rank}\mathcal J\le d$ when $d=4$.

## 4. The linking test

If $r<G$ in the single-sphere case, or for any $i$ in the multiple-sphere case, §3 produces a descendant $F_i$ of genus at least two. This gives $d_i\ge2$. The image of $H_1(F_i)$ in $H_1(W_R)$ lies in the image from $\Sigma'_i$. Indeed loops can be taken off the capping disks of each compression and then pushed back to the preceding boundary. This image from $F_i$ has rank at least three by its classes in $X$. It vanishes under intersection with the additional basis disks. On the other hand intersection with the $r_i-d_i$ additional disks at $i$ has rank $r_i-d_i$ on the image from $\Sigma'_i$, by the jointly nonseparating curves above. Thus
$$
        \operatorname{rank}\operatorname{im}
           (H_1(\Sigma'_i)\to H_1(W_R))\ \ge\ 3+r_i-d_i .
$$

Use the retained tangle embedding in $Q$. The image from $\Sigma'_i$ contains its $r_i$ meridians. Modulo those meridians it is generated by the interval longitudes closed on the sphere. Their coefficients on all other meridians are the linking numbers with the other closed intervals and whole knots, up to orientation. To see this, evaluate by linking with the loops in each complementary handlebody that cross the respective meridian disks once and miss the others. These evaluations are dual to the meridian basis. Changing a closing path on one sphere cannot affect the linking with loops at other spheres or with whole knots. If all these cross terms vanished the image would have rank just $r_i$. This proves the required nonvanishing when $d_i=2$.

## 5. Integral checks on the disk rows

Every independent selection of the rows gives a surjection from the integral meridian lattice onto the row coordinates by evaluation. Indeed cut only along those disks. The result is connected, so one can join the two sides of any cut by an arc in the cut manifold, giving a loop crossing just that disk once. In particular, independence over the rationals implies independence modulo every prime. In a minimal dependence the relatively prime coefficients have absolute value one. Otherwise reduction at a prime dividing one coefficient would give a nontrivial relation on a proper subset.

At a sphere make a graph on its physical intervals using the two-slot disks, with the slots as ends of the edge. This graph is bipartite. A loop would give twice a coordinate. On an odd simple cycle the edge rows would be independent by alternating signs around the cycle, but their sum would vanish modulo two. Both are impossible.

Each connected component, including an isolated vertex, now contributes exactly one dimension to the kernel of the two-slot rows by alternating signs. A spanning tree in each component permits starting the addition rule with just one interval per component. In a multiple-sphere system each such graph has at least two components. If it has exactly two, the linking test applies and **every** other disk row there has zero signed sum separately on both components. Indeed the two-slot rows already have the largest permitted rank $k_i-2$, so every other row annihilates the two alternating vectors. These statements concern the side of the punctured homology sphere, where all physical meridians give a basis.
