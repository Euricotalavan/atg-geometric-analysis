# R180: compatible prices on locally finite nonpositive Euclidean cone surfaces

**Theorem (under the fixed planar pricing input).** Fix one admitted field and full pure Euclidean plane price as in the R179 smooth Hadamard-surface theorem. Let \(S\) be a complete simply connected Euclidean cone surface without boundary, locally Euclidean away from a locally finite set of cone vertices, each of total angle at least \(2\pi\). Here cone neighborhoods are exact intrinsic truncated Euclidean cones. Then the complete length metric of \(S\) has one compatible spectral price system over the same field. This is a smoothing/metric-compactness transfer, not construction of a common price for arbitrary CAT(0) spaces or amalgamation of prescribed old tensors.

## A smooth nonpositive replacement cap

Consider a truncated Euclidean cone disk of old radius \(\rho>0\), angle \(2\pi k\) with \(k\ge1\), written \(ds^2+ (ks)^2 d\theta^2\) with \(0\le s\le\rho\), \(\theta\) periodic \(2\pi\). For \(k=1\) no replacement is needed. Choose a fixed smooth nondecreasing \(\chi:[0,\infty)\to[0,1]\), equal to zero on \([0,1/4]\) and to one on \([1/2,\infty)\). Put
\[
 f(0)=0,\qquad f'(r)=1+(k-1)\chi(r/\rho).
\]
This smooth function satisfies \(f(r)=r\) near 0, \(f''\ge0\), and for \(r\ge\rho/2\) is \(f(r)=k(r-a)\), where
\[
 a=\frac{k-1}{k}\,\rho\int_0^{1/2}(1-\chi(u))\,du\in[0,\rho/2).
\]
Replace the disk by the smooth rotational metric \(dr^2+f(r)^2d\theta^2\) up to radius \(\rho+a\). It is literally Euclidean at its pole, and away from the pole its Gaussian curvature is \(-f''/f\le0\). On a collar of the gluing circle, \(r=s+a\) identifies its metric exactly with the old cone collar. Thus there is smooth isometric agreement across the seam as Riemannian metrics, retaining the entire outside metric unchanged.

For an explicit disk homeomorphism sending the vertex to the smooth pole, keep \(\theta\) unchanged and use
\[
 r(s)=
 \begin{cases}
 (1+2a/\rho)s,&0\le s\le\rho/2,\\
 s+a,&\rho/2\le s\le\rho .
 \end{cases}
\]
It agrees with the collar isometry and induces a bijection of closed disks.

## Simultaneous caps, global metric control, and completeness

The complete locally compact old length space is proper by Hopf–Rinow for length spaces. A locally finite vertex set in this surface is countable, e.g. cover by growing compact balls. For any desired \(\varepsilon>0\) choose disjoint closed embedded old cone disks \(D_v\) centered at the nonflat vertices with radii \(\rho_v\le1\) and \(\sum_v \rho_v<\varepsilon/3\). Take each strictly inside its cone chart and of radius less than one third of the distance to any other vertex where there are other vertices; this ensures disjoint closed disks. The disk family is locally finite: centers of any disks meeting a compact set belong to a bounded closed old neighborhood of that set, which is compact, and hence only finitely many such vertices occur. Replace all disks as above. Local finiteness makes the resulting surface \(S_\varepsilon\) smooth, including all cap seams. The disk maps and the identity off the disks make a global homeomorphism \(F_\varepsilon:S\to S_\varepsilon\). The new curvature is everywhere nonpositive (zero outside the caps and their nonflat interiors controlled as above), and it is simply connected by the homeomorphism.

For arbitrary old marked points \(p,q\), the two length metrics satisfy the **global additive bound**
\[
 \big|d_{S_\varepsilon}(F_\varepsilon p,F_\varepsilon q)-d_S(p,q)\big|
 \le 3\sum_v \rho_v <\varepsilon .
\]
Here is a path proof not requiring either geodesic to cross a cap at most once. Start with any rectifiable path whose old length is arbitrarily close to \(d_S(p,q)\); its compact image meets only finitely many disks. Follow its unchanged exterior until its first contact with any remaining disk. Replace the portion from that first contact until its **last** contact with that disk by an actual radial-through-pole path in the new cap, and continue at that last point; this may skip other disks or exterior excursions, which only discards old nonnegative path length. Each disk can be processed at most once. If a disk is merely touched at a single time, use no replacement length; if an endpoint lies inside a disk, the same radial path handles it. Outside the replaced portions the map preserves length locally (including the glued collar), hence preserves the remaining curve lengths. Each replacement costs at most \(2(\rho_v+a_v)<3\rho_v\), proving the upper comparison after taking old path lengths to the infimum. For the reverse comparison use any rectifiable \(S_\varepsilon\)-path, apply the same chronological replacement in the old disks, and note its inverse image is compact and meets finitely many old disks because the map is a homeomorphism. An old radial replacement costs at most \(2\rho_v\). This proves the two directions of the bound. At an isolated boundary contact the unchanged map is a local isometry in the matched collar, so there is no extra metric error at a seam.

The new smooth Riemannian distance induces the manifold topology. By the uniform additive bound, the preimage of any closed bounded ball in \(S_\varepsilon\) is contained in a fixed compact ball of the old proper metric; it is closed by the homeomorphism, hence compact. Thus \(S_\varepsilon\) is proper and complete (not merely locally patched). The smooth Hadamard-surface theorem of R179 applies to \(S_\varepsilon\) over the fixed admitted field.

For every finite menu in S, its images under \(F_\varepsilon\) form one jointly priced menu in the single smooth \(S_\varepsilon\) whose distances differ by less than \(\varepsilon\). Different \(\varepsilon\) and menus may choose their smooth constructions afresh; the field remains fixed. The fixed-field simultaneous finite approximation criterion R143b therefore realizes exactly the given complete cone-surface metric with compatible prices. No retention of a particular full old character, and no assertion for cone accumulations or higher-dimensional singularities, is made.


## Optional one-sided identification

The same caps also admit a particularly convenient comparison map in the reverse direction: take \(s=f(r)/k\) with \(\theta\) unchanged from new cap to old cone, and the identity elsewhere. It is again a homeomorphism and agrees with the collar identification. Its radial derivative is \(f'(r)/k\le1\) while its angular length coefficient \(ks=f(r)\) is exactly preserved. Hence it is locally length nonincreasing away from the pole; across the pole use the same local argument on the two pieces of a short smooth minimizing segment, or the radial length bound \(f(r)/k\le r\) if the segment runs through the pole. Existence of such short local minimizing segments is only the local smooth metric fact and does not assume global completeness of the new surface. Thus this map \(\pi:S_\varepsilon\to S\) is globally 1-Lipschitz by subdivision of any path into local charts. Applying the old-to-new greedy path replacement to its inverse gives \(d_S(\pi p,\pi q)\le d_{S_\varepsilon}(p,q)\le d_S(\pi p,\pi q)+\varepsilon\). This sharpens the direction of the uniform estimate without any upper bound on the cone angles. The two-sided proof above remains available without using this radial map.
