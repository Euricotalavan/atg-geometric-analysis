# R78: The two short-seam distances vary independently

[R77](R77-relative-normal-probe.md) fixes 19 of the 21 distances in a seven-mark hyperbolic test. Can CAT(0) geometry alone force the last two once the entire old configuration and the flat reflected kite have been fixed? No: their possible pairs fill an explicit rectangle. This is an exact **metric** result, not a rectangle of attainable spectral prices. Two short probes give a quantitative sufficient condition for a spectral construction to reach the desired corner, if the probes can be realized together.

## The rectangle

Use the R75 configuration and the R77 short kite, with notation \(z\) for the negative seam radius and \(y=y_{\rm cap}\) for the positive seam radius. The old geodesic \(X_s\), \(-1\le s\le2\), is parametrized by arclength and passes through \(O=X_0\). Write \(Z\) for the new apex before the point tail of length \(1-t\) is attached. In the unfolded kite its coordinates are \((-kt,-t\sqrt{1-k^2})\). Its planar distance to the axis coordinate \((s,0)\) is
\[
 D(s)=\sqrt{s^2+t^2+2kts}.
\]
Thus \(d(Z,X_s)=D(s)\) on the short seam \([-z,y]\). Keep the old configuration and the whole kite isometrically, with this identification, and append the \(Y_-\) tail last at \(Z\). In this class of CAT(0) extensions, the exact range of \((d(Y_-,X_{-1}),d(Y_-,X_2))\) is
\[
 \boxed{[1-t+D(-1),L]\ \times\ [1-t+D(2),J].}
\]
The remaining 19 marked distances are unchanged in every such extension. For the two positive \(Y\) marks this uses the opposite initial directions at \(O\) in the kite and CAT(0) local-to-global; \(X_1\) is inside the seam and needs only the planar formula.

**Bounds.** The squared-distance comparison along the old axis says that \(s\mapsto d(Z,X_s)^2-s^2\) is convex. It equals the affine function \(t^2+2kts\) on \([-z,y]\), so it lies above the affine continuation on all of \([-1,2]\). This gives the two lower bounds after adding \(1-t\). The upper bounds come from the routes through \(X_{-z}\) and \(X_y\), respectively, and are precisely the defining equations for \(L,J\) in [R76](R76-seven-mark-positive-length-seam.md).

**Attainment.** Independently choose \(a\in[z,1]\) and \(b\in[y,2]\). Glue the old CAT(0) space to the Euclidean triangle with base \([-a,b]\) and the same apex \(Z\), identifying the base with the old axial geodesic segment. Reshetnyak's convex gluing theorem gives a CAT(0) space and isometric inclusions of the pieces. The old upper triangle and the original short lower triangle still form the same flat kite: for every upper-triangle point \(P\), its old distance to a seam point \(X_s\) is at least the planar distance to \((s,0)\). It agrees up to the old gates \(-t,x_{\rm cap}\) by unfolding the old two pages. Beyond a gate, the old distance is the distance to the gate plus the old axial tail length traversed, so the same inequality follows from the Euclidean triangle inequality. For a point of the short lower triangle, the straight planar segment to \(P\) crosses the original short seam. That crossing attains the Euclidean lower bound on every cross-piece path. This argument also covers choices of \(a,b\) inside the old tails; it does not assume those tails already lie in the old planar chart.

For the exterior axial marks the cross-piece distances have a direct formula:
\[
 \begin{aligned}
 d(Y_-,X_{-1})&=1-t+1-a+D(-a),\\
 d(Y_-,X_2)&=1-t+2-b+D(b).
 \end{aligned}
\]
Indeed \(D\) is 1-Lipschitz on the base, so the route from each exterior point through its nearer base endpoint minimizes the seam distance. Both right-hand sides decrease strictly and continuously in their respective parameters, since the apex has positive height and \(|D'|<1\). Their endpoint values give the displayed rectangle. In particular, either desired equality can hold while the other fails, even with the entire old space and short kite retained. This does not assert that gluing preserves or combines any tensor prices.

## One cross distance never certifies both ends

The same gluing family gives an obstruction even if the proposed test may use auxiliary points. In the short-seam union let \(P\) be any point of the old space and \(Q\) any point in the new short triangle. On the extended axis let
\[
 g(s)=d_{\mathrm{old}}(P,X_s)+|Q-(s,0)|.
\]
Both summands are convex in \(s\). The distance between \(P\) and \(Q\) in a glued model is the minimum of \(g\) on its base. The short-seam minimum cannot strictly drop under **both** a left-only and a right-only extension: two values below it, one on each side, would give a smaller value inside the original base by convexity. Thus at least one of the one-end extensions preserves any prescribed single cross distance exactly, while breaking its corresponding long clamp. This also applies to points on the new pendant tail, since their extra distance to the apex is constant in \(s\). It rules out a single cross-distance equality as a certificate in this metric class. It does not rule out a more informative tensor test or the sum of two probe distances.

## A quantitative two-probe test

At either endpoint \(E\) of the original seam, take the arms from \(E\) to the relevant old exterior mark \(A\) and the new apex \(Z\), of lengths \(r,s>0\). For \(0<\epsilon\le\min(r,s)\), let \(p,q\) lie at distance \(\epsilon\) down these arms. If \(d(p,q)\ge 2\epsilon-\eta\) with \(0\le\eta\le 2\epsilon\), set \(\delta=\eta/\epsilon\). CAT(0) triangle comparison, applied to the points at these exact radii in the comparison triangle, gives
\[
 d(p,q)^2 \le
 \epsilon^2\left(2-\frac{r^2+s^2-d(A,Z)^2}{rs}\right).
\]
Consequently
\[
 r+s\ \ge\ d(A,Z)\
 \ge\sqrt{(r+s)^2-rs(4\delta-\delta^2)}
 \ \ge\ (1-\delta/2)(r+s).
\]
Exact probe separation forces the long clamp. Conversely an exact long clamp makes the concatenation through \(E\) geodesic and gives exact separation at every permissible probe radius. These comparisons do not require continuity of the Alexandrov angle, nor does near-saturation at one radius imply a lower bound on that angle.

Take the probes at the same small \(\epsilon\) at both seam ends. For \(\epsilon<\min(t-z,x_{\rm cap}-y,D(-z),D(y))\), the old probes lie inside the uncapped core and the new probes on the two fixed edges of the kite. If the **sum** of the two observed probe separations is at least \(4\epsilon-\eta\), then their nonnegative separation deficits have sum at most \(\eta\). A sharper bound comes from writing \(S=r+s\) and comparing the radicand with \((S-2rs\delta/S)^2\): the difference is \(rs(1-4rs/S^2)\delta^2\ge0\). The subtracted expression is nonnegative for \(0\le\delta\le2\). Thus the sum of the two final clamp deficits is at most \(\max_i(2r_i s_i/(r_i+s_i))\,\eta/\epsilon\). The point tail adds the same length to target and realization and leaves the deficits unchanged. In particular, \(\eta=o(\epsilon)\) suffices for convergence to the target pair even when the probe radius shrinks. Two unrelated realizations, one at each endpoint, do not suffice.

What is missing is a **single** spectral extension retaining the old prices and the kite while satisfying both probes, or a sequence of such extensions with vanishing relative deficit. Neither the metric gluing family nor the CAT(0) comparison supplies it. No Lean verification of this note is claimed.
