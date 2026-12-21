# R143h: four pages are necessary, and the scene is not extendible within four pages

Use the literal six hyperbolic sites and exact book realization of [the R143 construction](R143g-asymmetric-four-page-six-and-seventh-gate.md). In particular, four sites are at distinct ordered hyperbolic tower coordinates $t_1<t_2<s<t_3<t_4$ with $s=.4$. The two mirrors are $(0,\pm1)$ in Fermi coordinates. The four roots and all old-wire equalities are exact. The first result below concerns **any** Euclidean book realization of their marked metric. The second concerns four pages only.

## Four pages, and uniqueness of the marked placement

Four collinear hyperbolic tower marks must map into a single book geodesic: metric equality of the extreme endpoints with the sum of the prescribed subsegments and uniqueness of book geodesics place both inner labels on that geodesic. A book geodesic lies in at most two closed pages and can cross the spine at most once. This also follows directly by unfolding the two endpoint pages and using the actual straight segment in that plane, with the same-page case immediate. Three tower marks in any one closed page would unfold with a mirror mark in its own page into one Euclidean plane. Collinearity of the three tower marks would make squared distance to the mirror minus $t^2$ affine on their three stations. The true hyperbolic Fermi function is strictly convex there, which is impossible. Thus the tower splits $2+2$ across two pages, the crossing lies strictly between the two middle marks, and no tower mark is on the spine. A mirror in either tower page or on the spine would unfold with all four tower marks, the same contradiction. Both mirror points have strictly positive heights in other pages.

In any such representation translate the spine crossing of the tower to horizontal coordinate zero and write its station parameter as $s'$, its unfolded directional weights as $c',w'$ with $(c')^2+(w')^2=1,w'>0$. For a positive-height mirror $(X',H')$ in another page,
$$
 d_{\rm book}(t,P)^2-t^2
 =X'^2+H'^2+(s')^2+2c'X's'
   -2(s'+c'X')t+2w'H'|t-s'|.
$$
On each pair of tower stations the two affine branches are recovered uniquely from the distances. The exact constructed metric has slopes $-1/2,+1/2$ and their intersection at $s=.4$. Hence $s'=s$, $c'X'=-s$, $w'H'=1/4$. In particular $c'\ne0$. The two mirrors have precisely the same four tower distances, so both imply the same $X',H'$. Their labels are distinct and cannot be in the same page (identical coordinates would make their distance zero). With separate pages their mutual distance is $2H'$, which is exactly $2$, so $H'=1,w'=1/4,|c'|=\sqrt{15}/4$. This proves that at least four pages are necessary and that the placement is fixed up to a horizontal spine isometry and page relabeling, even if unused extra pages are allowed. The explicit construction gives equality in the page count.

## Excluding a seventh point in four pages

There can be no new point on a tower page or the spine. Unfolding the two tower pages would then put it in a Euclidean plane with all four tower sites, so strict hyperbolic Fermi convexity forces its true hyperbolic point to lie on the tower geodesic. Distances to two distinct tower points pin its unfolded book point to the corresponding station on the same Euclidean line (the two distances are collinear triangle-equality data). For it to match either mirror's distance, its station would then have to be another root of the same R143 squared-distance residual. That residual is strictly convex on each side of $s$; each side already has two distinct roots. No further root is possible on either side or at $s$ by strict convexity (after the second left root the function is strictly positive through $s$). Thus a new site in a four-page book would have to join one of the mirror pages. Exchange the two mirror labels and reflect Fermi altitude if necessary so that it joins $P_+$.

The strict-incidence derivation in the base proof yields two and only two branches. In the right branch $\lambda$ is in the open height band of the right tower, $d=\lambda(X+k\eta)/(\eta+\lambda)$, $b=(X-k\lambda)/(\eta+\lambda)$, $Y=d+bH$, $H=r\,d/(k-b)$ with $0<r<1$. In the left branch reflect $X,Y$ and use the left tower height band. These bands are known from the actual root intervals. These choices include all $H>0$ marks having the necessary strict incidences. If the branch equations were to succeed, the two mirror wires would fix $U_0$ as in the previous proof. The two left tower rows then require the quantities
$$
 U_{1i}=\frac{U_0\cosh t_i-\cosh D_i}{\sinh t_i}\quad (i=1,2)
$$
to be equal. These are the same Lorentz axial coordinate of a single true hyperbolic candidate, regardless of the sign of the candidate's axial displacement. No norm or other distance compatibility is assumed in this necessary condition.

The standalone runner [standalone directed replay](../experiments/r143-rigid-four-page-no-seventh-q54.mjs) proves $U_{12}-U_{11}<-.001$ uniformly, for both branches. It encloses the full closed $\lambda$ band with outward tower-root intervals and checks the entire closed $r\in[0,1]$. It takes the displayed positive square roots and invokes $\cosh$ directly on the two mirror and tower book distances, not on independently proposed hyperbolic sites. For each interval box the sign check uses directed fixed-scale arithmetic and discards a box only when the upper endpoint is already below the asserted margin. Bisections cover both halves; unresolved cells throw. The right branch has 364 rejecting leaves and the left 3934. At the end there are no boxes left. This is a finite decisive obstruction on the rigid six-site fixture, including any possible seven-site H² extension of that six metric in four pages.

This does not rule out extensions with a fifth page, different old six-site metrics, or the existence of a seven-site hyperbolic metric elsewhere in four pages.

The rigidity proof was independently checked, and the interval arithmetic was independently replayed against both displayed branch parametrizations. This is not Lean verification.
