# A fixed full hyperbolic base plane and short normal tracks with independent Hilbert tags

**Theorem.** Let \(B\simeq\mathbb H^2\) be the whole base plane in curvature-\(-1\) \(\mathbb H^3\). Fix finitely many monotone positively oriented Fermi geodesic tracks starting at phase \(t=0\), with specified projected initial feet \(b_i(0)\) and finite projected arclength speeds in the \(t\)-parameter. Initial feet may coincide. There is \(A_*>0\), depending on this finite collection, such that for every \(0<A\le A_*\) there is a single compatible fixed-field price retaining **the exact original full price of an actual wide \(B\times\mathcal H\)** and prescribing every selected distance from \((b_i(0),0)\) to its distinct fresh terminal \(P_i\) at the exact target track length from 0 to \(A\). Coordinates of the old plane remain unscaled. The fresh terminals have their explicit registered pure distance array in §3, not the general \(\mathbb H^3\) terminal-slice array. In particular two tracks starting from one actual old label are allowed; a shared fresh endpoint is not asserted.

The inputs are the [R190 separated-track relay](R190-rescaled-signed-fermi-separated-track-relays.md), its exact exposed-cone capacity, and actual-old-port relative multigraph selection, used below with a changed, explicitly computed aperture. No arbitrary product theorem is invoked: the wide \(B\times\mathcal H\) with isotropic Hilbert reserve is already genuinely admitted over the fixed field.

## 1. Exact track lengths inside the actual product

Write \(C=\cosh t,\ S=\sinh t,\ H=\tanh t\). In target metric \(dt^2+C^2 g_B\), track \(i\) projects to a real \(B\)-geodesic with signed arclength speed \(p_i(t)\), and its \(t\)-parametrized speed is \(w_i=(1+C^2p_i^2)^{1/2}\). The first integral \(C^2p_i/w_i\) is constant. Thus \(p_i\equiv0\) or \(p_i\) never vanishes on the short chart, and
\[
 p_i'/p_i-w_i'/w_i=-2H,\qquad
 p_i'/p_i=-H(2+C^2p_i^2)
\tag{1}
\]
where a nonzero \(p_i\) is used.

Choose mutually orthogonal two-dimensional planes in the common real Hilbert factor for the tags, plus one orthogonal scalar \(Z\)-axis. Fix \(R_0\in(0,1/4)\), let \(R(t)=R_0+Kt\), \(q(t)=S R(t)\), and, after choosing \(K\), restrict to a sufficiently short positive interval that \(q'<1/2\). In tag plane \(i\) let \(u_i(t)\) be a unit circle vector with signed angular speed \(p_i(t)/R(t)\); write \(Ju_i\) for its oriented unit tangent. Set
\[
 Y_i=q\,u_i,\qquad Z(0)=0,\qquad Z'=\sqrt{1-(q')^2},\qquad X_i(t)=(b_i(t),Y_i(t),Z(t)).
\tag{2}
\]
These are all actual placements in the **same** paid product, not a parameter-indexed mixture of prices. Since \(Y_i'=q'u_i+S p_i Ju_i\), the actual product squared speed along this track is
\[
 p_i^2+\|Y_i'\|^2+(Z')^2=p_i^2+S^2p_i^2+1=w_i^2 .
\]
Thus the curve length (not an arbitrary product chord) is exactly its H³ track length. At \(t=0\), every \(Y_i=0\) and \(Z=0\), so the graph starts at the genuine old points \((b_i(0),0)\). Distinct tags give distinct actual gates for every \(t>0\) even when their base positions coincide. This construction only needs the finitely many curves, not a global differentiable Hilbert immersion of every base point for every \(t\).

## 2. Strict first-order apertures with no horizontal rescaling

Fix \(t_0>0\) and take a fine phase partition of \([t_0,A]\) with equal step \(h\). Between adjacent physical pages reflect the scalar coordinate about its common station value \(Z(t)\), leaving the tag coordinates alone; this is an actual global Hilbert isometry preserving the registered full product price. In the common folded chart at a gate, both pure outgoing scalar differences are then positive for small \(h\). The two neighboring base positions on a track lie on its actual old complete base geodesic, so the two pure unit direction vectors \(v_+,v_-\) lie in a genuine product flat. Put \(N=(v_++v_-)/2,\ W=(v_+-v_-)/2\), perpendicular. For \(p=p_i(t)\ne0\), define \(c=N_B/W_B\) as the ratio of their signed components on the same oriented base line, and put \(E=N-cW\), exactly in the Hilbert factor, and \(e=E/\|E\|\).

The [R190 central difference calculation](R190-rescaled-signed-fermi-separated-track-relays.md), §2, applies directly to (2), using only smooth track coordinates and (1), not the earlier special feature family. Here the base is not rescaled. For clarity the signed base increments are \(\pm hp+\frac12h^2p'+O(h^3)\), and the actual outgoing chord lengths are \(h w\pm\frac12 h^2 w'+O(h^3)\). Hence \(c=-h H+O(h^2)\). In the dual components,
\[
 E_Z=Z'/w+O(h^2),\qquad
 E_Y=\frac{h}{2w}\big(Y_i''-(p_i'/p_i)Y_i'\big)+O(h^2).
\tag{3}
\]
The odd terms of the reflected scalar differences cancel in the first expression. For the second, \(N_Y=(h/(2w))(Y_i''-(w_i'/w_i)Y_i')+O(h^2)\), \(W_Y=Y_i'/w+O(h^2)\), and (1) gives (3). The exact required geometric cone slope is \(\alpha=|c|\,\|W\|/\|N\|\); using the product speed from §1 gives
\[
 \lim_{h\downarrow0}\alpha/h=\frac{|H|\sqrt{C^2p_i^2+(q')^2}}{Z'}.
\tag{4}
\]
Indeed \(N\to (Z'/w)e_Z\), \(\|W\|\to \sqrt{C^2p_i^2+(q')^2}/w\).

For another station gate \(k\), its limiting transverse distance from gate \(i\) relative to \(e\) is \(L_{ik}=\sqrt{d_B(b_i,b_k)^2+2q^2}>0\). Orthogonal tag planes give the exact identity
\[
 \big\langle Y_i''-(p_i'/p_i)Y_i',Y_i-Y_k\big\rangle
 = q\,\big(q''-q(p_i/R)^2-(p_i'/p_i)q'\big).
\tag{5}
\]
In particular the tangential circle acceleration does not create any uncontrolled off-track contribution. The expression in the parentheses tends to \(2K\) at zero and is continuous by (1). Therefore the ratio of exposed gap to \(h L_{ik}\) tends to the left side of (5) divided by \(2Z' L_{ik}\), by (3) and \(e=E/\|E\|\).

For uniform strictness choose any \(D>1+\max_{ik}d_B(b_i(0),b_k(0))\) and \(P>1+\max_i|p_i(0)|\). Choose \(K\) so that \(K R_0/(2D)>\sqrt{4P^2+1}\). Then shrink \(A_*\) to get \(L_{ik}\le D\), \(|p_i|\le P\), \(C\le2\), \(0<q'<1/2\), and the bracket in (5) at least \(K\) for all tracks. With \(q\ge R_0t\) and \(|H|\le t\), the limiting exposed aperture from (5) is at least \(t K R_0/(2D Z')\), strictly above (4). At \(p_i\equiv0\), use \(E=N\) itself as pure factor direction, with required slope zero; (3) then has \(E_Y=hq''u_i/2+O(h^2)\), and its exposure is strictly positive because \(q''\ge K\) upon the same shrinking. These bounds are uniform on \([t_0,A]\) for each fixed \(t_0>0\), since distinct tags make every \(L_{ik}\) bounded away from zero there. No uniform Taylor estimate is asserted down to \(t=0\). This is why we take the finite mesh limit first at \(t_0>0\), or choose meshes successively finer as \(t_0\downarrow0\).

## 3. True local relays, endpoint arrays, and the anchored limit

At each station use the same real tangent addition as in R190 §3: when \(W\ne0\), include an actual short tangent segment parallel to the sign of \(W\) with nonpositive scalar \(e\)-component, in the two-sided folded pure plane of that gate. Its own aperture ratio is exactly \(\alpha\) if \(\alpha>0\), by perpendicularity of \(W,N\) and \(E\in\operatorname{span}(N,W)\). At zero slope use the pure factor-support case with weak exposure. All other gates already obey the strict aperture guard in §2; all added tangential lengths can be chosen small so their comparisons at other gates remain strict. These finite sets are genuine shared controllers, and the copied and retained sets include real tangent segments (by convexity of their endpoints in the same pure product), not merely projected tangents.

The R190 exposure capacity and R185 actual relative selection fit all short normal probes on both sides at each station together, preserving the entire old host and the registered pure new source. Normal-to-normal rays are thereby genuinely opposite at every gate. The actual products give two pure Euclidean half-plane germs sharing the chosen tangent. As in R190 §3 their tangent-link angles are exact, and the opposing normals make the two oblique path germs \(N+W\) and \(N-W\) opposite in the whole CAT(0) space. If \(W=0\) this is already the normal pair. Thus the true successive pure track chords concatenate to a global geodesic by CAT(0) local-to-global, not just a path giving a one-sided metric estimate.

Take meshes tending to zero at fixed \(t_0>0\) and sum the actual pure chord lengths: these converge to the target track lengths from \(t_0\) to \(A\) by §1. The terminal site \(P_i\) is in the final genuine pure page at the exact registered coordinates \(X_i(A)\). In particular the pure terminal squared distance for \(i\ne k\) is
\[
 d_B(b_i(A),b_k(A))^2+2q(A)^2,
\]
even if their base positions agree. Its full pure price is inherited from the same product independently of the mesh. A chosen start point and one tested track bound all terminal distances to a common fixed old origin. No unselected cross wire is asserted.

Finally take \(t_0\downarrow0\) over meshes chosen to make the finitely many chord errors tend to zero, and keep all old source placements on their finite submenus exactly at every stage. The initial track sites \(X_i(t_0)\) are actual points of the old product, converging to \((b_i(0),0)\) in its pure metric, so both tensor prices and measured distances merge by the old transport inequality, including repeated initial feet. Fixed-field pointed price compactness and completion give the entire old full \(B\times\mathcal H\) in the limit with these selected exact terminal wires, all at one physical scale. This retains the old price because the relative selectors kept it on every finite support throughout; it is not an inference from old wire equality. At phase zero the entire old base plane is therefore exactly the original unscaled \(B\).

This proves short-band **selected paths** and their uniform true start-phase placement, not a hyperbolic terminal phase, a prescribed independently priced base, arbitrary unselected mixed wires, or a shared fresh endpoint. The shared-start case is literal merging inside the unchanged old base, which must be distinguished from terminal coalescence.
