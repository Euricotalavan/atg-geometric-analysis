# Free tangles at a saturated inverse section

Let $M$ be a closed orientable irreducible integral homology sphere of Heegaard genus $G\ge2$. Let a pure planar bundle of page $F$ with $G+1$ rims be filled along slopes of positive absolute time degrees $m_i$, giving $Y=M\# L$. Write $K_i$ for its filling cores. In the bundle suppose we have a section $J$ lying on the $L$ side, where $L$ is a rational homology sphere and the exterior of $J$ in the closed $L$ is a solid torus. Consequently
$$
          E=Y\setminus\operatorname{int}\nu J=M\#(S^1\times D^2).
$$
These are the one-section data after a saturated local capping in the [one-port theorem](atg_r833_every_saturated_actual_local_bank_in_the_primitive_planar_source_has_a_sphere_or_order_two_all_page_cap_and_all_one_port_complements_are_genuine_solid_tori.md). Other inverse sections are forgotten for this argument. All the $K_i$ and their fillings remain marked.

**Theorem.** Take an essential sphere $S$ in $E$ minimizing its transverse intersections with the $K_i$. Write $B$ for its side in $Y$ containing $J$.

1. There are $2k>0$ contacts. No whole $K_i$ is in $B$. Thus the cores there form $k$ proper intervals.
2. The exterior $W$ in $B$ of these intervals is a handlebody of genus $k$. In $W$ the actual section $J$ is a core of one handle. In particular drilling it gives a compression body with one negative torus, and filling it at **any** slope gives a handlebody with the same marked outer surface.
3. One can use a single true regular page on which the regions inside $B$ are disks, with one disk $D_0$ pierced once by $J$. All the other disks persist under every filling of $J$. The disk counts obey the signed equations in §4 below.

A free tangle here means precisely the handlebody assertion for its exterior. This leaves room for nontrivial tangles and for nontrivial changes of the meridian disks of the handlebody on refilling. The section need not have been identified with one of the physical interval meridians.

## 1. The minimizing sphere

Every essential sphere in $E$ separates a punctured $M$ from a punctured solid torus. Indeed $H_2(E;\mathbb Q)=0$, and cutting and ball-capping must distribute the two nontrivial irreducible factors by prime uniqueness. The torus boundary determines the solid-torus side. In particular the disk slope of this side at the torus is the kernel of the map on first homology to $E$, independent of the sphere. Restoring $\nu J$ makes that side a punctured copy of $L$.

Write $F^\circ$ for $F$ punctured at the section, and $X$ for the actual bundle with this page. Equivalently $X$ is $E$ drilled along all the $K_i$. The bundle is irreducible by cutting on a fiber or using the product universal cover. Hence the minimum cannot be zero. Each $K_i$ has even contact count since $S$ separates.

A whole $K_i$ inside $B$ would put a parallel copy of its true page rim in $B$ by taking a small tube. That rim is nonzero in first homology of $F$. This contradicts [the section-side estimate (1)](a-disk-budget-on-the-side-of-an-inverse-section.md) because $1-\chi(F)=G$. Thus all the inside portions are intervals.

Use small adapted tubes with meridional disk contacts, straightening their boundaries to transverse linear meridians in bundle coordinates. The punctured sphere $S'=S\cap X$ is incompressible. Otherwise compression yields two spheres each with fewer contacts. At least one remains essential in $E$. If both bounded balls, disjoint balls joined by the reverse tube would be a ball, and in the nested case the reconstructed sphere would lie in the outer ball. This contradicts the minimum. Nor can there be a bridge disk relative to the cores in $E$, since sliding through such a disk removes two contacts. These arguments keep the given cores fixed by moving the sphere.

## 2. One actual page

Fix a transverse page of $X$. Every closed intersection circle bounds a disk on $F$. Indeed push the circle slightly into $B$, or take the inward parallel curve on its page. The section-side estimate gives zero homology on $F$, which is planar. This disk cannot contain the section point. Its union as a chain with a disk on $S$ would be a closed two-cycle pairing to $\pm1$ with $J$, whereas $J$ is torsion in $Y$. Thus the circle bounds a disk on $F^\circ$.

Eliminate circles on this one page. For an innermost one on $F^\circ$ the disk is clear of $S'$ in its interior. Incompressibility gives a disk on $S'$. The sphere of the two disks bounds a ball in $X$ and the rest of $S'$ lies outside it, since it is connected off the disk and reaches $\partial X$. Push across and slightly past the page, decreasing the number of circles. This keeps the contacts and their physical meridians. We continue to call the adjusted sphere $S$.

Every remaining arc is essential on $F^\circ$. Otherwise take an outermost page disk cut off by a boundary-parallel arc. The interval along its rim contains no other endpoints. On the torus at $K_i$ the consecutive meridians appear in physical cyclic order repeated $m_i$ times, possibly reversing the order. There are at least two physical punctures on any touched core. The ends are thus on distinct consecutive meridians, even for $m_i>1$. The interval projects once along the intervening physical core segment and extends by a radial strip to it, giving a forbidden bridge disk.

In the restored page $F$ only proper arcs remain. The inside regions are disks by the section-side estimate and the injection of arc-cut components on first homology. One disk $D_0$ contains the section point. Each disk touches one or more actual rim intervals. If it touches just one it must be $D_0$, by the essentiality on $F^\circ$ just proved.

## 3. Cut the tangle exterior

In $X$ cut along this one $F^\circ$, obtaining the handlebody $H=F^\circ\times I$. The pieces $R$ of $S'$ cut along the page arcs are properly embedded in $H$. Each injects on fundamental groups in $H$. Indeed each injects in $S'$ since the cuts were proper arcs, and $S'$ injects in $X$ by incompressibility and the loop theorem. The resulting injection factors through $H$.

Consequently each component of $H$ cut on all the $R$ is a handlebody. Here are details. Each component injects on fundamental groups into $H$ by van Kampen in graph-of-groups form, since the incident surface groups inject in the total space. Its group is therefore free. It is irreducible since any sphere in its interior bounds a ball in $H$, and every $R$ has boundary on $\partial H$ and misses the sphere, so misses that ball. A compact orientable irreducible manifold with nonempty boundary and free fundamental group is a handlebody. Compress its boundary maximally. All pieces remain irreducible, and their groups are free factors. A closed positive-genus incompressible boundary would inject a closed surface group into a free group. Thus only spheres remain, giving balls by irreducibility. Reverse the cuts.

On the $B$ side this describes $W$ drilled at $J$ and cut on the page disks, with $D_0$ punctured. The entire vertical annulus of the section lies on one of these pieces. There is an actual disk there meeting the annulus in one spanning arc. To see this, cross an arc from the section rim to an old rim with $I$ in $H$, rounding corners. Arrange transversality to the $R$ and remove intersection circles by disk exchange. A circle bounds a disk on its $R$ by injection. Use an innermost such disk on the $R$ and push a copy slightly off it to replace the corresponding subdisk of the product disk. Its interior is clear of all remaining intersections, including arcs since their ends lie on the boundary. No boundary changes. After circle removal the piece of the product disk at the section annulus is a disk and retains the single spanning arc.

Put back the cut-open tube of $J$. This attaches a two-handle on that annulus. The spanning-arc disk gives a cancelling one-handle, so the result is a handlebody and the core arc of the returned tube is boundary parallel. Explicitly, cut the handlebody at the disk, then the two-handle runs once over the restored one-handle. A longitudinal strip of the tube joined to the disk also exhibits the bridge disk for its core arc.

Now restore the unpunctured page disks by gluing their pairs of scars. Each such gluing adds a one-handle or joins two handlebodies along disks. Restore $D_0$ last. The two ends of the core arc already lie in the same component. The bridge disk can be kept off the interiors of the other scars, by moving its boundary path around the finitely many disjoint disks. Thus the final handle closes a boundary-parallel arc, giving the asserted core position of $J$. The boundary of $W$ is the sphere with $2k$ holes joined in pairs by $k$ annuli, hence has genus $k$. Reading $W$ from a neighborhood of the one core and the remaining handles proves the compression body and filling assertions.

## 4. A signed count on the physical intervals

Write $I_a$ for the $k$ intervals in $B$ and $u_a$ for a meridian of each, oriented to have positive time degree $m_{i(a)}$ where $i(a)$ is its label. Put $d=|H_1(L;\mathbb Z)|$. Filling the intervals back amounts to adding two-handles on these meridians, so they span an index-$d$ lattice in $H_1(W;\mathbb Z)=\mathbb Z^k$. Write, uniquely,
$$
                         d[J]=\sum_a z_a[u_a],\qquad z_a\in\mathbb Z ,
$$
orienting $J$ by increasing time. For a disk $D$ of the chosen page in $W$, let $n_{Da}$ count the sheet intervals along $I_a$ belonging to that disk. With the fiber coorientation each such passage has the same sign in the pairing with $u_a$. Consequently
$$
 \sum_D n_{Da}=m_{i(a)},\qquad
 \sum_a n_{Da}z_a=
 \begin{cases}
 d & D=D_0,\\
 0 & D\ne D_0 .
 \end{cases}                                                        \tag{3}
$$
These are equations on actual disks in a single page. In particular a disk away from $J$ meeting an interval with nonzero coefficient must also meet one with the opposite sign. The existence of the disks and the primitive position in §3 were proved before making any homology calculation.

See [the cyclic test](lifted-page-rims-and-circuits-on-a-section-sphere.md) for a further restriction on the arc endpoints, and the meridian conclusion when there are just two contacts.
