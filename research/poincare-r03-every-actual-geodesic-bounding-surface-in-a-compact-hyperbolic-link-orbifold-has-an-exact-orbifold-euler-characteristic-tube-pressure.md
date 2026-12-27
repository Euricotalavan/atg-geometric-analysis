# Every actual geodesic-bounding surface in a compact hyperbolic link orbifold has an exact orbifold Euler-characteristic tube pressure

**R655 — a portable sharp marked cone-area bound, not a minimal-surface or incompressibility theorem.** Supply a genuine oriented compact hyperbolic three-orbifold \(\mathcal U\) whose singular set is a link with cyclic axial rotation groups (no vertices). Supply a genuine embedded closed oriented geodesic \(R\) in its underlier which is either a full singular component or a nonsingular geodesic disjoint from the singular set. Let its actual length be \(L>0\). Supply an actually embedded connected orientable genus-\(g\) surface \(F\) in the underlier, with its single genuine boundary \(R\), transverse to the other singular components at exactly \(w\) actual interior points. At the \(j\)-th actual point let \(m_j\ge2\) be the true local rotation order of its singular component, for \(1\le j\le w\). The interior of \(F\) misses \(R\) and has no further singular contacts. Equivalently write
\[
                   \chi_{\rm orb}(F)=1-2g-\sum_{j=1}^w(1-1/m_j)
\]
for the Euler characteristic of the induced abstract surface with those interior cone orders, ignoring any boundary inertia on \(R\). No orbifold subgroup injectivity of this surface is assumed. Take any supplied genuine embedded hyperbolic metric tube of radius \(r>0\) around the actual \(R\), disjoint from the other actual singular components. Then
\[
             \boxed{\qquad L\sinh r
                       \ \le\ -2\pi\chi_{\rm orb}(F)
                 =2\pi\left(2g+\sum_{j=1}^w(1-1/m_j)-1\right).
                   \qquad}
\tag{1}
\]
In particular the right side is strictly positive. This holds also at the supremum of such actual tube radii in this fixed metric (without asserting embeddedness of the frontier at that radius).

The area bound is proved by a real finite chain of geodesic triangles with the true single longitudinal boundary integral. It is not an asserted bound on the area of the given physical surface \(F\) itself, and no least-area surface has to exist. The decisive strengthening over the uncorrected polygon estimate is that the true paired side geometry contributes at least \(\pi\) total corner angle at the common boundary vertex. The proof of that angle statement is explicit, including the possible degenerate triangles. No original source recognition, arbitrary orbifold hyperbolicity, or uniform tube geometry is inferred.

## 1. Actual surface word with the genuine boundary axis

The universal metric development is \(\pi:\mathbb H^3\to\mathcal U\), with the actual faithful orientable lattice \(\Gamma\) acting on the left. Truncate a genuine small collar of the actual boundary \(R\) in \(F\), and genuine small disks around the real transverse singular contacts. The resulting compact oriented genus-\(g\) surface with \(w+1\) boundary circles lies in the actual nonsingular exterior. Its actual longitudinal boundary rim over \(R\) projects to an element \(\tau\) of \(\Gamma\) whose action on one chosen lifted genuine \(R\)-axis is translation along it by a single oriented length \(L\), possibly with an axial rotational part. Indeed the actual rim runs longitudinally once around \(R\), and any transverse meridian shear either dies in the regular tube or acts by one of the finite rotations in the genuine singular tube. It fixes the line pointwise in either case. The genuine lifted line quotients to this actual circular geodesic, with the given longitudinal marking. If \(R\) is singular, an orientation reversal of that line cannot occur in its stabilizer, since it would fix an axial point while the true point isotropy group is cyclic axial and fixes that line pointwise. The same observation holds at nonsingular points (trivial point isotropy). Thus the actual \(\tau\) is loxodromic with precisely this genuine invariant line and its nonzero translation. We orient that line by \(\tau\).

Choose a true standard surface basis of loops and based contact meridians in the punctured surface, based at the chosen outer rim: \(a_1,b_1,\dots,a_g,b_g\) are the usual paired handle loops and the \(w\) remaining loops surround the actual contact rims and return along genuine access paths. The usual orientable surface boundary relation, obtained from its genuine polygon cut along these loops and access paths, gives in the carried ambient group, with compatible orientation choices,
\[
              \tau=\prod_{\ell=1}^{g}
                         [a_\ell,b_\ell]\ \prod_{j=1}^w s_j,
              \qquad [a,b]=aba^{-1}b^{-1}.
\tag{2}
\]
Here we use the same symbols for the genuine projected elements in \(\Gamma\), and each \(s_j\) is the genuine order-\(m_j\) meridian rotation, or its inverse, transported by the corresponding actual access path. In the actual local orbifold chart a small transverse meridian traverses one full loop of the punctured cone disk, hence gives one local rotation generator of order exactly \(m_j\); faithful development preserves its exact order. Each \(s_j\) is therefore nontrivial and fixes its genuine geodesic axis pointwise. The actual angular rotation about that line has smaller angle at least \(2\pi/m_j\), in fact equality for the signed genuine single meridian. If choosing the opposite surface-boundary orientation, reverse the marking of \(\tau\) and choose the corresponding standard ordered surface relation; this does not affect \(L\).

The basis relation (2) does not require that the actual surface group inject, that the \(a_\ell,b_\ell\) are nontrivial projected elements, or that meridians associated to different actual contacts have different axes. Those possibilities are retained in the geometric chain below. If \(g=w=0\), (2) makes \(\tau=1\), impossible. If \(g=0,w=1\), it makes the loxodromic \(\tau\) equal a finite rotation, also impossible. Thus the expanded word length
\[
                            n=4g+w
\]
is at least two in every supplied row.

## 2. Genuine polygon, side correction, and integral boundary

Expand the true word (2) to the ordered sequence \(c_1,\ldots,c_n\) of individual handle letters \(a_\ell,b_\ell,a_\ell^{-1},b_\ell^{-1}\) followed by the genuine rotations \(s_1,\dots,s_w\). Choose any real point \(x\) on the genuine \(\tau\)-axis with the chosen marking. Put \(g_0=1\), \(g_i=c_1\cdots c_i\), and \(x_i=g_i x\) for \(0\le i\le n\). Then \(x_n=\tau x\) and the final real geodesic edge \([x_n,x_0]\) projects to one reversed traversal of the actual \(R\).

Take the genuine geodesic triangle fan in smooth universal hyperbolic space
\[
                   Z_0=\sum_{i=1}^{n-1}[x_0,x_i,x_{i+1}].
\tag{3}
\]
Every oriented triangle is the standard geodesic planar triangle of its actual finite vertices; if collinear or coincident, use a degenerate simplex of zero area. Thus the internal fan edges cancel as actual oriented parameterized paths, and \(\partial Z_0\) consists of the \(n\) consecutive true edges \([x_{i-1},x_i]\) plus the true closing edge \([x_n,x_0]\). Overlap of triangles is permitted because this is a true finite chain, and throughout we bound the **sum** of their nonnegative areas.

For each genuine cone letter \(s_j=c_i\), let \(y_j\) be the orthogonal foot of \(x\) on its actual fixed rotation axis (use \(y_j=x\) if \(x\) is on the axis). Add the genuine oriented correction triangle
\[
                    Z_j^{\rm cone}=[x_{i-1},g_{i-1}y_j,x_i].
\tag{4}
\]
The old side of \(Z_0\) is canceled by the reverse boundary edge of this triangle, and replaced by the two successive wedge edges via the foot. Pulled back by the true deck transformation \(g_{i-1}^{-1}\), its three vertices are exactly \(x,y_j,s_jx\). If \(x\) is off that axis, the true rays from \(y_j\) to \(x\) and \(s_jx\) are perpendicular to the axis and make their actual smaller rotation angle at least \(2\pi/m_j\). Thus the genuine hyperbolic triangle angle-defect formula gives
\[
                     \operatorname{Area}(Z_j^{\rm cone})
                                      \le\pi(1-2/m_j).
\tag{5}
\]
If \(x\) is on that axis or the angle is \(\pi\), the triangle is degenerate with zero area, and (5) also holds. Write \(Z=Z_0+\sum_j Z_j^{\rm cone}\).

For any actual orbifold smooth one-form \(\eta\) on \(\mathcal U\), let \(\widehat\eta=\pi^*\eta\), its actual smooth deck-invariant lift. The two handle edges for a letter \(a\) and its inverse \(a^{-1}\) have opposite integrals: a side corresponding to \(a\) pulls back by its genuine prefix to \([x,ax]\), whereas the \(a^{-1}\) side pulls back to \([x,a^{-1}x]\), which is the translate by \(a^{-1}\) of the reversed \([x,ax]\). The exact same argument holds for each \(b\). Consequently every actual handle pair of sides cancels in the lifted integrals. The two corrected wedge edges for \(s_j\) pull back by their genuine prefix to \([x,y_j]\) and \([y_j,s_jx]\). The actual rotation carries the first to the reverse of the second, so those integrals cancel exactly too. This uses the genuine projected loops from \(F\) in one subgroup of the actual ambient lattice, not arbitrary axes in an unrelated hyperbolic space.

The only remaining side of the chain is \([x_n,x_0]\), whose oriented integral is \(-\int_R\eta\). Ordinary Stokes on each of the actual smooth universal triangles therefore gives
\[
                          \int_Z d\widehat\eta=-\int_R\eta.
\tag{6}
\]
Degenerate triangles contribute zero and their alternating boundary integral vanishes by cancellation of the collinear or zero-length oriented edges. This computation remains valid even if projected triangles pass through actual singular axes, because all integrations and Stokes are performed on the smooth universal hyperbolic space and on its genuine invariant differential forms.

## 3. The exact total angle budget; no unjustified link-geometry assumption

We prove
\[
                      \operatorname{Area}_{\rm sum}(Z)
                         \le 2\pi\left(
                             2g+\sum_{j=1}^w(1-1/m_j)-1\right).
\tag{7}
\]
If any of the \(n-1\) fan triangles in (3) is degenerate, it contributes zero area. All other fan triangles have area at most \(\pi\). Applying (5) to the genuine correction triangles gives directly
\[
     \operatorname{Area}_{\rm sum}(Z)
       \le (n-2)\pi+\sum_{j=1}^w\pi(1-2/m_j)
       =2\pi\left(2g+\sum_{j=1}^w(1-1/m_j)-1\right),
\]
as desired. This handles all zero-length original polygon edges as well: if two successive vertices are equal then at least one actual fan triangle has repeated vertices (also for the first or last original side).

It remains to consider the case in which **every** fan triangle is nondegenerate. Its sides and fan diagonals are then nonzero length. Thus all original side directions are defined. A cone wedge cannot have \(x\) on its rotation axis, because then the corresponding original side would have zero length. If its true rotation angle is strictly less than \(\pi\), its actual correction triangle is nondegenerate, and all its side directions are defined. If the angle equals \(\pi\), the actual \(y_j\) lies between \(x,s_jx\) on their geodesic segment, since the half-turn about that axis reverses their genuine normal geodesic through the foot. In this collinear wedge we assign the actual limiting angles \(0,\pi,0\) at its three ordered vertices. The two endpoint side directions in the wedge coincide, so their zero angle is exact; the two rays at the foot are opposite. This convention gives the actual zero area by angle defect, and a length-zero spherical corner path at each endpoint. It applies in particular to order two and would also be valid for any half-turn angle allowed by a local order. Thus in this remaining case each triangle of \(Z\) satisfies the ordinary angle-defect equality with actual well-defined endpoint direction angles, allowing just this specific collinear cone wedge convention.

We show the sum of all these actual triangle corner angles at the **primary** polygon vertices \(x_0,\ldots,x_n\) is at least \(\pi\). These are the vertices before adding the intermediate cone feet. Occurrences at abstract polygon corners are counted separately, even if two nonadjacent \(x_i\) happen to be the same point in \(\mathbb H^3\). No assertion of embeddedness of the polygon in \(\mathbb H^3\) is involved. At each primary polygon corner, its incident fan triangles and, where appropriate, adjoining cone correction triangles have their ordinary cyclic order in the abstract triangulated polygon: the fan is the literal triangulation from vertex \(0\), and each wedge is attached along its old side to replace that side with two. The corner angles of triangles adjacent there form a consecutive path of directions in the unit tangent sphere at the actual \(x_i\): the spherical geodesic arc between the two unit outgoing side directions of a genuine nondegenerate triangle has length equal to its angle. Along an internal shared fan or wedge diagonal, these arcs have exactly the same endpoint direction, because that shared oriented segment has the same two actual endpoints. The collinear wedge at a primary corner supplies its indicated constant direction path, also with matching ends. The concatenated path at this corner connects the directions toward the incoming and the outgoing boundary edges of the corrected polygon, with length the full sum of triangle angles at that primary corner.

Transport this entire spherical path at \(x_i\) by the genuine derivative of \(g_i^{-1}\) to the one unit tangent sphere at the real point \(x\). At a paired handle side the corresponding transported endpoint directions are identical, as can be checked without a geometric extension of any mapping class. If its first occurrence is the positive edge with endpoints \(g x,g a x\), the unit direction at its start transported back by \(g^{-1}\) is the direction toward \(ax\). At the terminal endpoint \(h a^{-1}x\) of the actual inverse edge \(h x\to h a^{-1}x\), transport back by \((h a^{-1})^{-1}\); the direction toward the actual other endpoint \(h x\) becomes the direction toward \(ax\) too. The other pair of corresponding endpoint directions both become the direction toward \(a^{-1}x\). The identical calculation works for each \(b\). This is an equality of actual direction vectors at paired endpoints, independent of the previous word prefixes and even if the actual group elements have unexpected relations. Nonzero original sides in the present case make these vectors defined.

At the two primary endpoints of a cone-wedge block with letter \(s_j=c_i\), the genuine new edge at the start points toward \(g_{i-1}y_j\); transporting back by \(g_{i-1}^{-1}\) yields the direction toward \(y_j\). At the terminal endpoint \(g_i x=g_{i-1}s_j x\), the direction toward the same actual wedge foot transports by \(g_i^{-1}\) to the direction toward \(s_j^{-1}y_j=y_j\). Again the endpoint directions match exactly, including the collinear half-turn case.

For completeness the combinatorial path in the primary link is a *single actual concatenation*, not a claim that arbitrary corner directions separately sum to a distance. Start at the first primary corner of the standard boundary polygon at its incoming closing-edge direction. Each handle block \(a,b,a^{-1},b^{-1}\) has successive local primary corners \(v_0,v_1,v_2,v_3,v_4\). Following the corner direction paths, and using the just-verified matching across the oriented paired handle edges, the link segment passes through their corner paths in the order
\[
                             v_0,\ v_3,\ v_2,\ v_1,\ v_4 .
\tag{8}
\]
Indeed the outgoing \(a\) ray at \(v_0\) matches the incoming inverse-side ray at \(v_3\). Its outgoing \(b^{-1}\) ray matches the incoming \(b\) ray at \(v_2\); its outgoing \(a^{-1}\) ray matches the incoming \(a\) ray at \(v_1\); and its outgoing \(b\) ray matches the incoming \(b^{-1}\) ray at \(v_4\). At a cone-wedge block the outgoing foot ray at its first primary corner is directly matched to the incoming foot ray at its last primary corner, by the preceding exact direction check. Thus process the handle and wedge blocks in their actual word order, traversing any shared block-end primary corner path just once before entering the next block. The result is a piecewise spherical path in the unit tangent sphere at \(x\), visiting every primary corner's entire triangle-angle path exactly once, starting with the incoming direction at \(x_0\) from the closing edge and ending with the outgoing direction at \(x_n\) along that same closing edge. This gives an explicit verification of the standard single boundary-link interval of the oriented cut polygon, without using an assumed local metric embedding or a no-fold theorem for a surface map.

The direction at \(x_0=x\) toward the other end \(x_n=\tau x\) of the closing edge is the positive unit axial vector. The direction at \(x_n\) toward \(x_0\), transported back by \(\tau^{-1}=g_n^{-1}\), is the vector toward \(\tau^{-1}x\), the opposite unit axial vector. The piecewise spherical path just constructed therefore connects antipodal points of the unit sphere. Its length is at least \(\pi\). By construction this length is precisely the sum of the triangle angles at all primary corner occurrences, since all transport and matching steps are isometric or identical and add zero lengths. This proves the asserted lower bound on that sum. No angle contribution from a cone foot was needed for this part.

Finally each of the \(w\) actual added wedge feet supplies a true angle of at least \(2\pi/m_j\), as in (5), also in the collinear-angle-\(\pi\) convention. There are exactly \(n-1+w=4g+2w-1\) triangles, and their full corner angle sum consists of the primary angle sum and these foot angles. Their angle-defect equalities now imply
\[
     \operatorname{Area}_{\rm sum}(Z)
      \le \pi(4g+2w-1)-\pi-\sum_{j=1}^w 2\pi/m_j
      =2\pi\left(2g+\sum_{j=1}^w(1-1/m_j)-1\right).
\]
This proves (7) in the remaining case and completes the exact geometric angle argument. In particular no assumption that a map of the polygon is a local isometry at its common boundary vertex is required; only the actual invariant direction path and its two endpoint directions were used.

## 4. Genuine tube-supported Stokes pressure

Use the actual supplied metric tube of radius \(r\) around the embedded geodesic \(R\). In its real universally lifted Fermi coordinates \(u,z,\theta\) (distance to the line, oriented axial arclength coordinate, normal angle), the hyperbolic metric is
\[
                   du^2+\cosh^2u\,dz^2+\sinh^2u\,d\theta^2 .
\]
For example this follows by direct differentiation of the hyperboloid parameterization \((\cosh u\cosh z,\cosh u\sinh z,\sinh u\cos\theta,\sinh u\sin\theta)\) in Lorentzian signature \((-+++)\). Its actual transverse rotation quotient if singular changes only the normal angular period; genuine axial holonomy acts by \(z\mapsto z+L,\ \theta\mapsto\theta+\varphi\) for a real angle \(\varphi\). The covector \(dz\) descends and is a smooth orbifold form, including at the actual singular axis when present: the universal chart has the smooth \(z\)-coordinate obtained by orthogonal projection to the line, invariant under its axial rotations. Its actual integral around the oriented \(R\) is \(L\), measured along one actual longitudinal traversal, not divided by transverse inertia order.

Take smooth real \(h\) supported in \((0,r)\), \(0\le h\le1\), tending to one on compact exhausting subintervals so that \(I_h=\int_0^r h(t)\cosh t\,dt\to\sinh r\). Set \(f_h(u)=I_h^{-1}\int_u^r h(t)\cosh t\,dt\) and \(\eta_h=f_h(u)\,dz\) on the actual tube. Extend by zero elsewhere. It is a genuine smooth orbifold form: \(f_h=1\) near the axis, and it vanishes in a collar near the outer frontier of the embedded tube. Its support avoids all other actual singular components. Its genuine invariant lift has differential of comass at most \(1/I_h\): on the tube the exact value is \(|f_h'|/\cosh u=h(u)/I_h\), by the displayed hyperbolic metric, and off support it is zero. In particular the form satisfies \(\int_R\eta_h=L\).

Apply (6) to this smooth actual form and use the comass bound on every finite universal triangle. It gives
\[
                       L I_h\le\operatorname{Area}_{\rm sum}(Z).
\]
The true finite chain \(Z\) is independent of these cutoff forms. Passing to \(I_h\to\sinh r\) and using the proved exact area bound (7) gives (1). Taking a supremum of allowed actual tube radii in this fixed metric uses the same chain and does not require any embeddedness claim at the supremal frontier.

## 5. Genuine marked disk specializations

For a genuine simple-threefold ramified-marked presentation with actual \(R\) spanning disk and actual compact hyperbolic lower knot orbifold \((S^3,K;q)\), the lower polygon proof above can be used directly on its true projected punctured-disk relation, even though the original interior disk need not project embeddedly. Indeed the actual peripheral rim projects to \(\mu^{2s}\lambda\) and its true contacts to conjugates of \(\mu^{\pm1}\), as independently proved in the [all-order marked tube note](poincare-r03-every-actual-ramified-spanning-disk-over-a-compact-hyperbolic-lower-knot-cone-orbifold-has-an-all-order-marked-geodesic-tube-width-pressure.md), @21:53:54.978915Z. In the actual cone lattice the rim has the one genuine axial translation of the singular \(K\), and all cone orders of the word are \(q\). §§2–4 require exactly these true group/axis data, not embeddedness of the lower projected disk. Thus the sharper bound is
\[
                            L\sinh r\le2\pi\,[w(1-1/q)-1].
\tag{10}
\]
The true \(w\) remains even by the exact original framed relation in the ordinary lower knot group. For even \(q\), the same earlier actual upper-cover subgroup argument transfers this exact polygon and cutoff computation to any real inherited upper \(R\)-tube disjoint from \(J\), or one can apply the theorem directly to that actual geometric \((Q,R;q/2,J;q)\) with its supplied embedded disk. In particular at \(q=2\) a supplied genuine physical spanning disk has \(w\ge4\) from (10) and \(L\sinh r>0\), with no separate involution-axis reversal argument needed for that consequence. This refinement of the earlier area estimates remains conditional on the actual compact hyperbolic metric and genuine tube, not on a conjectured uniform bound as the branched projection or cone order varies. \(\square\)
