# A single priced Fermi relay with both initial and terminal incidence

**Theorem.** In curvature −1 H³ use positive Fermi phase \(t\) about a totally geodesic H² plane \(B\). Fix a compact set of possible base projections and a finite bound P on the speed \(|p|=|d\ell/dt|\) in base arclength along each track. For every sufficiently small common positive phase A (with a threshold depending on these bounds), take any finite list of actual monotone target geodesics from phase 0 to phase A obeying the bounds. Distinct tracks may share either or both types of endpoint; duplicate tracks are omitted. In the one fixed-field price constructed below, every selected track endpoint pair has its **exact H³ target distance**, with all repeated initial labels and all repeated terminal labels literally merged. The endpoint-page arrays within each phase are the actual tagged native product arrays described below; they are not generally the target phase-slice arrays. No unselected mixed H³ distance is asserted. If every start–terminal pair is selected, all mixed distances are exact and all different target endpoints remain different. For a partial graph only the within-phase labels and selected endpoint comparisons are asserted distinct.

This is a genuine bipartite incidence result: it improves the previous independent-tag schedules in which fresh terminal labels necessarily differed even when the target terminal was shared. It does not require actual base projections of distinct tracks to remain separated inside the band.

## 1. Actual source, curve lengths, endpoint tag choices

Use the genuine full fixed-field old priced \(B\times_2\mathcal H\) with unscaled curvature −1 B and orthogonally invariant Hilbert reserve. Write \(C=\cosh t,\ S=\sinh t,\ H=\tanh t\). For a monotone target geodesic its projection is an actual B-geodesic, with unit-speed parameter \(\ell\) and signed speed p, and
\[
 w=\sqrt{1+C^2p^2},\qquad C^2p/w\text{ constant}.
 \tag{1}
\]
The first expression is actual target speed relative to t. A nonzero p satisfies \(\dot p/p=-H(2+C^2p^2)\) and \(p/w\) has logarithmic derivative \(-2H\); otherwise p vanishes identically. These follow directly by differentiating (1).

Choose a smooth spherical Hilbert feature \(\Phi\) of norm \(1/8\) with differential metric \(g_B\) as in the audited signed-Fermi relay (e.g. its positive radial disk kernel). In a separate orthogonal Hilbert summand choose orthonormal vectors \(e_a\) for all distinct start vertices and \(e_b\) for all distinct terminal vertices, with the two sets mutually orthogonal. Use a further scalar Z coordinate. Put \(s=t/A\), \(\eta=1/8\), \(r=\eta A\), and choose
\[
 f(s)=(1-s)(1-s/2),\qquad g(s)=s(1/2+s/2).
\]
These satisfy \(f(0)=g(1)=1,\ f(1)=g(0)=0,\ f_{ss}=g_{ss}=1,\ |f_s|,|g_s|\le3/2,\ f\ge(1-s)/2,\ g\ge s/2,\ f+g\ge3/4\) on the interval. A track e from vertex a to vertex b with base position \(b_e(t)\) is placed in the native product at
\[
 X_e(t)=(b_e(t),Y_e(t),Z(t)),\quad
 Y_e(t)=S(t)\Phi(b_e(t))+r[f(s)e_a+g(s)e_b],\quad
 Z'=\sqrt{1-C^2/64-\eta^2(f_s^2+g_s^2)},\quad Z(0)=0.
 \tag{2}
\]
For \(A\le1\) one has \(C\le2\) and \(Z'>1/2\). The two tag planes are orthogonal to the spherical feature, and \(\Phi\perp \Phi_\ell\). Thus
\[
 p^2+\|Y'_e\|^2+(Z')^2
   = p^2+S^2p^2+1=w^2.
\]
The actual product **curve** length is its exact target H³ length. The graph chords, including within-phase endpoint arrays, need not themselves have all true hyperbolic lengths. At phase 0 the native mark of vertex a is \((b_a(0),r e_a,0)\); at A the native mark of b is \((b_b(A),S(A)\Phi(b_b(A))+r e_b,Z(A))\). These expressions depend only on the vertex, not its incident track. Thus the initial squared array on distinct vertices is \(d_B^2+2r^2\); the terminal one is \(d_B^2+S(A)^2\|\Phi_i-\Phi_j\|^2+2r^2\). These actual endpoint arrays will stay fixed as the relay mesh changes.

## 2. Uniform leading aperture; endpoint collisions allowed

Work first on any trimmed compact band \([\epsilon,A-\epsilon]\). Fold adjacent true product pages by scalar Z reflections/registrations at each mesh station, leaving the spherical and tag coordinates unchanged. This is a real Hilbert isometry preserving the chosen full price. At a contact q on one track, both neighbor base marks lie in its true B-geodesic, so their outgoing pure unit directions \(v_+,v_-\) live in an actual two-dimensional Euclidean plane inside a pure product flat. Put \(N=(v_++v_-)/2,\ W=(v_+-v_-)/2\). For \(p\ne0\), the earlier signed Fermi calculation gives
\[
 c=N_B/W_B=-hH+O(h^2),\quad
 E=N-cW\ \text{pure factor},\quad
 E_Z=Z'/w+O(h^2),\quad
 E_Y=\tfrac{h}{2w}B_e+O(h^2),
\]
where \(B_e=Y_e''-(p'/p)Y_e'\). Signed base increments are \(\pm hp+\frac12 h^2 p'+O(h^3)\) and pure chord lengths \(h w\pm\frac12h^2w'+O(h^3)\), giving the ratio c and the reflected scalar expansion. Normalizing \(e=E/\|E\|\), the required full transverse slope for N is \(\alpha=|c|\|W\|/\|N\|\), with
\[
 \lim_{h\to0}\alpha/h
  =|H|\sqrt{p^2+\|Y_e'\|^2}/Z' \le 2 A M_W
\]
for a fixed finite \(M_W\) from P and (2). If p=0, N itself is pure factor and the slope is zero; use \(E=N\), whose Hilbert bracket is \(B_e=Y_e''\). Uniform Taylor convergence is needed only on a fixed trimmed band for the finite roster (each nonzero speed has positive minimum there), not in a simultaneous limit to collisions.

For two distinct edges \(e=(a,b)\), \(e'=(a',b')\), put \(M_{ee'}=f\,1_{a\ne a'}+g\,1_{b\ne b'}\). On the open band it is positive, including when their projected bases coincide. At least one endpoint label differs, since geodesic uniqueness removed duplicate edges. For nonzero p the two tag coefficients of \(B_e\) equal \(r(f_{tt}+H(2+C^2p^2)f_t)\) and analogously for g. On \(0\le t\le A\), both are at least \(r/(2A^2)\) after shrinking A, using \(|f_t|,|g_t|\le3/(2A)\), \(H\le A\) and \(C\le2, |p|\le P\). For zero p they are \(r/A^2\). Orthogonal tags then give
\[
 \langle B_e^{\rm tag},Y_e^{\rm tag}-Y_{e'}^{\rm tag}\rangle\ge (\eta^2/2) M_{ee'} .
 \tag{3}
\]

For the base-feature term \(S\Phi\), its bracket is
\[
 \big(S''+H(2+C^2p^2)S'\big)\Phi
       +2S'p\,\Phi_\ell+S p^2\Phi_{\ell\ell}
\]
if \(p\ne0\), and \(S''\Phi\) if \(p=0\). Its norm is bounded by a constant \(M_B\) on the prescribed compact set and speed bound for \(A\le1\), by smoothness of the actual immersion. Its paired feature difference has norm at most \(S\,d_B(b_e,b_{e'})\), since \(\Phi\) preserves curve lengths. There is one constant \(D_*\) depending only on the prescribed base compact set and P such that
\[
 d_B(b_e(t),b_{e'}(t))\le D_* M_{ee'} .
\]
If the start is shared, both projected curves lie within \(Pt\) of the same base foot, so the left side is at most \(2Pt\le4PA\,g\); if the terminal is shared it is at most \(2P(A-t)\le4PA\,f\). If neither is shared then \(M=f+g\ge3/4\) and use the fixed compact diameter. This accounts for the shrinking base separations without requiring a positive base separation for colliding tracks. Since \(S\le2A\), any adverse dot contribution of the base feature is at most \(2A D_* M_B M_{ee'}\). Shrinking A further gives the combined bracket dot at least \(\eta^2 M_{ee'}/4\).

The limiting transverse other-gate distance to the exposing e direction is \(L=\sqrt{d_B^2+\|Y_e-Y_{e'}\|^2}>0\) at every interior station: e tends to the pure Z direction, and the distinct tags separate all edges at fixed positive interior t. It satisfies \(L\le L_* M_{ee'}\) for a fixed constant \(L_*\), by the preceding d bound, the base feature bound, and \(\|Y_e^{\rm tag}-Y_{e'}^{\rm tag}\|\le\sqrt2 r M_{ee'}\). Therefore the limiting exposing gap divided by \(hL\) is at least \(\eta^2/(8 L_*)\), from the positive bracket and \(Z'\le1\). This is uniform before trimming and strictly larger than \(2A M_W\) once A is sufficiently small. For each fixed trimmed band, choosing h sufficiently fine makes the actual other-gate aperture strictly exceed the true required slope at every gate. In the p=0 branch the same strict exposure follows with its zero requested slope. No appeal is made to a generic CAT(0) gluing of these graphs.

## 3. One actual selector sequence, and both literal vertex mergers

At each finite station use the entire actual shared gate set. When W is nonzero add a real short one-sided tangent from each q along the sign of W whose e-component is nonpositive. In the true Euclidean \((N,W)\) plane, the tangent endpoint attains exactly its own aperture boundary \(\alpha\) by \(N\perp W\) and \(E\in\operatorname{span}(N,W)\); if \(\alpha=0\), use the pure factor-support observation at a possibly tied exposed level. Shrink these finitely many new segment endpoints so no other gate loses its already strict aperture. Then the audited exact exposed-normal cones and R185 relative multigraph selection register the appropriate same normals as genuine opposite normal rays, retaining every old full price, the whole original native start page and each fresh registered native pure price. A CAT(1) tangent-link argument in the actual two pure planes with a common short tangent gives the corresponding oblique directions \(N+W\) and \(N-W\) genuinely opposite; if W=0 they are already the normal pair. Hence the successive actual chord segments of each selected track on the trimmed band concatenate to a true CAT(0) geodesic, not just a detour upper bound.

In the actual old initial page include all \(X_a(0)\) and all initial trimmed labels \(X_e(\epsilon)\). In the actual final pure page include all \(X_b(A)\) and both labels at the end of each trimmed track; scalar registration is a genuine isometry of these native arrays. The short end intervals have pure chord distances \(\le\epsilon\sup w\) to their endpoint vertices, by (2). Thus triangle inequality bounds the actual selected old-to-fresh vertex distance above and below by the true trimmed relay length \(\pm2\epsilon\sup w\). First refine the mesh at a fixed \(\epsilon\) and then send \(\epsilon\downarrow0\), or choose a diagonal refinement. Chord sums converge by (2) to exactly the specified target H³ cross distances. All endpoint arrays in their own side are literally fixed native arrays, and any other cross distance is uniformly bounded by a route through one selected edge and these finite pure arrays. Fixed-field compatible-price compactness, with the original old product kept at every finite submenu by the actual relative selections, gives one limit retaining the stipulated old source. Each incident trimmed label merges with its common actual vertex at its side by the verified vanishing pure distance and transport, not by independent assignment of per-edge prices. Unselected mixed distances remain unprescribed.

The scope includes nontrivial complete bipartite choices. For example keep both base endpoint sets in a ball of diameter \(cA\), with c fixed. Genuine target geodesics from t=0 to t=A are monotone: the totally geodesic plane bounds a convex half-space; inside it the equation \(\ddot t=SC\,|\dot b|^2\ge0\) holds for affine arclength, and starting with zero derivative would remain in the plane. The decreasing base arclength speed gives \(p(A)\le c\) since its integral is the base endpoint distance. By (1), for small A the common momentum is uniformly bounded away from 1 in terms of c, hence so is the denominator in \(p(0)=m/\sqrt{1-m^2}\). Thus the required uniform finite speed bound can hold for all pairs. This does not convert the native within-phase arrays into target H³ arrays or give an exact finite hyperbolic metric on all of the marked endpoints.