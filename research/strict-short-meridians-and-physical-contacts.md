# Strict short meridians and physical contacts

Let $X$ be a compact link exterior with complete finite-volume hyperbolic interior in a closed oriented integral homology sphere $Q$. Fix **one** disjoint system of open horocusps. All lengths below are flat lengths on its horotori, with multiplicity. Write
$$
       L_j=\ell(\mu_j),\qquad
       B_-=\{j:L_j<6\},\qquad B=\{j:L_j\le6\}
$$
for the actual meridians. Use $\ell_i^0$ for the preferred longitude at $i$, $z_{ij}$ for the linking numbers, and $w$ for a common positive lower bound on the waists.

**Conclusions.**

**Finite order.** If any actual filling core has finite order in $\pi_1 Q$, in particular if $Q$ is simply connected, $B_-$ is nonempty. If also $Q$ is not the standard sphere, the sublink on $B_-$ cannot lie in a ball.

**Local spheres.** For a sphere essential in the exterior of a nonempty selection of labels, let $n_j$ count its transverse intersections with the other knots. Then
$$
                          \sum_{j\in B_-}(6-L_j)n_j\ge12.            \tag{1}
$$
In particular there are at least four strict short hits. If there are exactly four, at least two are on labels of length at most three.

**Physical disks.** For **any** embedded spanning disk of component $i$, let $n_j$ count its transverse hits on the other knots. Then
$$
       \sum_{j\in B_-\setminus\{i\}}(6-L_j)n_j
          \ge 6+\ell(\ell_i^0)+
                  \sum_{j\ne i,\ L_j>6}(L_j-6)|z_{ij}| .           \tag{2}
$$
Thus there are at least two strict short hits. If there are exactly two their lengths sum to at most $6-w$, so at least one has length at most $3-w/2$.

**Partial restoration.** The exterior of any nonempty retained set containing $B_-$ is irreducible, boundary incompressible and anannular. If it contains $B$, it is also atoroidal and its interior is hyperbolic.

For (1) and (2) unused labels have count zero. The estimates include repeated hits on the same knot, and the disks for different knots need not be disjoint.

## 1. The multi-cusp length inequality

For a compact connected orientable incompressible properly embedded surface $F$ of negative Euler characteristic with essential boundary, one has
$$
                         \sum_{\partial F}\ell(\gamma)
                                      \le -6\chi(F).                \tag{3}
$$
The same estimate applies to planar maps as in [Lackenby, Lemmas 2.2–2.4](https://arxiv.org/pdf/math/9808120#page=8), homotopically incompressible and homotopically boundary incompressible, with each boundary mapping nontrivially to a cusp.

Here are details of the simultaneous use of [Agol, Lemma 4.1 and Theorem 5.1](https://arxiv.org/pdf/math/9906183#page=6). Replace the boundary components by punctures and pleat by an ideal triangulation. In the embedded case the surface group injects. Distinct lifted punctures have distinct image centers since their peripheral subgroups in the surface group do not commute, whereas a parabolic stabilizer is abelian. This also gives homotopical boundary incompressibility. In the map case the essential ideal edges straighten by the stated boundary condition.

At every puncture take a sufficiently deep horocycle in the pleated metric. Near the puncture the finitely many corners in one period lift to vertical strips at its image center. The intrinsic horocycle has length at least that of the corresponding slope on the deep ambient horosphere, by Euclidean length of the broken path. Enlarge the intrinsic horoballs by precisely the respective distances back to the chosen ambient horospheres. In the universal covers the enlarged intrinsic horoballs still map into their assigned closed ambient horoballs, by the distance-decreasing property. Intrinsic and ambient horocycle lengths grow by the same respective factors.

The enlarged intrinsic interiors are disjoint. In the embedded case this follows at once from distinct centers. More generally grow from deep neighborhoods by a common distance to first contact, choosing the initial depth equally far back at each cusp. If overlap were to occur, the first tangency before the final size gives a simple essential arc between punctures, possibly the same puncture. Indeed join the two distinct ideal centers to the contact by radial segments inside the disjoint cusp interiors. In the quotient the segments are embedded and disjoint up to the contact, since at a self contact they come from different radial lines modulo the cusp stabilizer. In the target the two lifts must lie in the same ambient horoball since they meet before the final size. The arc is homotopic into the cusp, contradicting the boundary condition. This argument uses all punctures at once, independently of how many ambient cusps they use.

Now the total intrinsic cusp area is at most $3/\pi$ times the surface area by the horodisk packing bound used by Agol. It equals the total intrinsic horocycle length. Gauss–Bonnet gives (3).

## 2. A finite-order core

Suppose a power of a core bounds a mapped disk in the filled manifold. Use a collar along a longitude of the solid torus for that power. Put the interior transverse to the cores and drill, giving a planar map in $X$. It has one distinguished boundary nonparallel to its filling slope and all others meridional. By [Lackenby's Lemma 2.4](https://arxiv.org/pdf/math/9808120#page=9) one can take this map homotopically incompressible and homotopically boundary incompressible, allowing nonzero multiples of meridians and allowing the distinguished boundary to change. A disk is impossible by peripheral injection. An annulus is impossible by the distinct parabolic fixed points for distinct lifts and the abelian stabilizer at one point.

If there are $N$ meridional boundaries, (3) gives a total length at most $6(N-1)$. If all $L_j\ge6$ the meridional boundaries alone have length at least $6N$. This proves the strict assertion. The proof uses no hyperbolization of a closed filling.

## 3. Actual spheres and disks

For (1) put the sphere transverse to the cores being restored. After taking out their small neighborhoods, all punctures have actual meridian slopes. Compress in $X$ whenever possible and cap the punctures back when considering the resulting spheres in the selected exterior. At least one sphere stays essential. Indeed if both bound balls then the original sphere, obtained by tubing, bounds a ball as well. For disjoint balls use their union with the tube, and in the nested case use the sphere inside the outer ball. Keep an essential sphere and repeat. Each compression separates the punctures into two nonempty sets, so no label count increases and the process ends. All counts on any capped sphere are even individually by separation in $Q$.

A sphere with zero remaining punctures is impossible by irreducibility of $X$. Two punctures would give an incompressible annulus in $X$, hence a boundary-parallel annulus on one filled torus. Its meridian caps give a ball-bounding sphere in the selected exterior, by the product between the two meridian disks. Thus the final punctured sphere has negative Euler characteristic. If $n'_j$ are its counts, (3) yields
$$
                        \sum_j(6-L_j)n'_j\ge12 .
$$
Drop the nonpositive terms and use $n'_j\le n_j$ to get (1). Two strict short hits contribute less than twelve, so evenness gives at least four. Four hits all of length greater than three are also impossible, and a label with length at most three occurs an even number of times.

If a nonempty selection lies in a ball and $Q$ is not the standard sphere, the boundary sphere of that ball is essential in the selected exterior. Its ball side contains at least one removed knot, and the other side cannot be a ball. This proves the assertion about $B_-$.

For (2) remove the longitude collar of the spanning disk at $i$. Puncture at every other knot and compress in $X$, always keeping the component containing the longitude. The retained component caps back to an embedded spanning disk with counts
$$
                            |z_{ij}|\le n'_j\le n_j .
$$
Zero punctures contradict boundary incompressibility. One puncture gives an incompressible annulus joining different tori, also impossible. Apply (3) to get $\sum_{j\ne i}(6-L_j)n'_j\ge6+\ell(\ell_i^0)$. Use the upper counts on positive coefficients and the lower counts on negative ones, giving (2). If there are two strict short hits of lengths $l_1,l_2$, then
$$
             l_1+l_2+\ell(\ell_i^0)
                +\sum_{j\ne i,\ L_j>6}(L_j-6)|z_{ij}|\le6 .
$$
The same argument with any compressing disk for a retained boundary uses its essential boundary slope in place of the longitude. If every filled length is at least six this is impossible even without the linking lower counts.

## 4. Annuli, tori and the equality threshold

Let $M$ be the exterior of a nonempty retained set containing $B_-$. The sphere and disk arguments prove irreducibility and boundary incompressibility. Suppose $F$ is an essential annulus or torus there. Minimize its transverse intersections with the restored cores by isotopy. The punctured surface is incompressible in $X$. Otherwise the compressing circle bounds a disk on $F$ by incompressibility in $M$. That disk has a puncture. Together with the compressing disk it bounds a ball by irreducibility, and the rest of $F$ is on the outside since it carries nontrivial fundamental group in $M$. Isotopy over the ball decreases the count.

With no punctures, $F$ would already be essential in $X$. In particular a torus parallel to a filled boundary in $X$ compresses in $M$. With $N>0$ punctures, (3) gives total length at most $6N$. Those punctures alone cost at least $6N$, excluding the annulus by its two remaining boundaries. A torus requires every puncture to have length exactly six, impossible if $B$ is retained. In this last case the compact exterior is Haken, with incompressible boundary, atoroidal and anannular. The Seifert possibility is excluded by the elementary boundary classification, since a boundary-injective orientable Seifert space with torus boundary has a vertical essential annulus. Thus the hyperbolic conclusion uses only hyperbolization in the Haken setting.

## 5. The weight bound

Suppose the original time has connected planar page with one rim $\rho_i$ on each of $b\ge4$ tori, and put $m_i=\Delta(\mu_i,\rho_i)$. Choose the [simultaneous system](simultaneous-cusp-areas-on-link-exteriors.md) with areas $A_i$ bounded below by $C=C_4$ or $C_5$ as applicable. Since $A_i m_i\le L_i\ell(\rho_i)$ and (3) applies to the page,
$$
       \sum_i \frac{A_i m_i}{L_i}\le6(b-2),\qquad
       \sum_{i\in B}m_i\le\frac{36}{C}(b-2).                        \tag{4}
$$
In fact for a retained selection $I$ the first sum restricted to $I$ is at most $6(b-2)-w(b-|I|)$, using the other rims. Thus the estimate keeps track of omitted labels even if their degrees are very large. For $B_-$ nonempty with positive degrees the second inequality for $B_-$ is strict.

There is a separate use of (3) for [testing arbitrary times after actual restoration](norm-bounds-after-filling-long-meridians.md), with no requirement that those times lift to fibrations on $X$.
