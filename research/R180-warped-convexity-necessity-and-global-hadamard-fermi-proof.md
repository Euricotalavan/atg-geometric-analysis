# R180. Convex-slice necessity and the Hadamard-surface Fermi reduction

Assume the fixed admitted-field Euclidean plane and the actual repeated relative planar attachment/completion hypotheses of R145b and R143b. This note independently proves the necessity of convex transverse profiles for **any** CAT(0) realization and the global Fermi reduction of smooth Hadamard surfaces. The alternating-seam sufficient criterion is given with an independent quantitative proof in the locally Lipschitz case. For the continuous variant, the modulus argument below removes the Lipschitz assumption. No higher-dimensional price theorem or topological conclusion is claimed.

## 1. Exact intrinsic obstruction for a positive continuous warp

Let \(G:\mathbb R^2\to(0,\infty)\) be continuous and define \(d_G\) by taking the infimum of lengths
\[
 \mathcal L_G(x,t)=\int\sqrt{|\dot x|^2+G(x,t)^2|\dot t|^2}
\]
of locally absolutely continuous paths between the endpoints. On every compact rectangle the metric integrand is comparable with the Euclidean speed; locally positive paths exiting such a rectangle have positive cost, so \(d_G\) is a metric inducing the ordinary local topology. For each fixed \(t\), the horizontal \(x\)-rail is an actual isometric complete line: every competitor costs at least the total \(x\)-variation, and the straight rail segment attains the difference.

For later use, when \(t_0\le t_1\), replace any absolutely continuous coordinate path \(t(s)\) by
\[
 \widehat t(s)=\min\{t_1,\max(t_0,\sup_{r\le s}t(r))\}.
\]
It has the same endpoint values; the running maximum is absolutely continuous because its variation on \([a,b]\) is bounded by \(\int_a^b|\dot t|\). Wherever \(\widehat t\ne t\), its derivative is zero almost everywhere: away from a clipping boundary a strict gap to the running maximum gives a locally constant maximum, and clipped plateaus have zero derivative almost everywhere. On the equality set the two derivatives agree almost everywhere by absolute continuity. Keep \(x(s)\) unchanged. The integrand is unchanged wherever \(\widehat t'>0\), and its transverse term vanishes elsewhere. Thus retraction to monotone \(t\) never increases length, even when \(G\) varies arbitrarily with \(t\).

For each fixed \((x,t)\) the transverse metric derivative is exactly
\[
 \lim_{h\to0}\frac{d_G((x,t),(x,t+h))}{|h|}=G(x,t).
\]
The coordinate \(t\)-segment supplies the upper bound. A near-minimizing path of cost \(O(|h|)\) has total \(x\)-variation \(O(|h|)\), and after the preceding retraction its \(t\)-values lie between the two endpoints. Continuity gives \(\inf G=G(x,t)-o(1)\) in this shrinking rectangle. Since the total transverse variation is at least \(|h|\), this gives the lower bound. Interchange endpoints for \(h<0\).

If \(d_G\) embeds isometrically in any CAT(0) space, each rail remains a geodesic. For fixed \(h\ne0\), Busemann convexity applied to the equal-speed \(x\)-segments on the two rails gives convexity of
\[
 x\longmapsto \frac{d_G((x,t),(x,t+h))}{|h|}.
\]
This comparison also follows immediately by inserting the hybrid segment joining the start of one rail to the end of the other: CAT(0) comparison for two segments sharing an endpoint gives the two linear bounds, and then use the triangle inequality. Taking the displayed pointwise limit proves that **each \(x\)-slice \(G(\cdot,t)\) is convex**. No differentiability, smooth curvature theorem, price theory or assumption about the embedding sending anything other than the true rails to geodesics is used.

## 2. Converse by a separated actual priced chain

Presume all \(x\)-slices of \(G\) are convex. Given a finite marked menu, enclose and round its \(t\)-coordinates in a common mesh \(a+j\delta\) on a bounded interval of width \(T\). Choose a compact \(x\)-interval \(I\) containing every requested \(x\), plus a margin greater than a simple common upper bound \(L_0\) on the lengths of a horizontal-then-vertical competitor between any two menu points and rounded placements. Such \(L_0\) can be computed on the original marked rectangle before enlarging it. Every path with cost \(\le L_0+1\) and endpoints in that rectangle stays inside this wider \(x\)-range (increase margin by one if needed), and can be made to have monotone \(t\) by §1. Thus near-minimizers can be chosen in \(I\times[a,a+T]\). Write \(m=\min G>0,M=\max G\) there.

Use \(N+1\) copies of the same actual admitted Euclidean-plane price, with identical registered \((x,y)\) coordinates and the marked \(x\)-rail at \(y=0\) in each actual plane. At the interface between consecutive planes take
\[
 K_i=\{(x,y):x\in I,\quad \tfrac{\delta}{2}G(x,a+(i-\tfrac12)\delta)\le(-1)^iy\le H\},\qquad H>\delta M/2.
\]
These are compact convex controllers of positive diameter; consecutive ones have opposite vertical signs and separation at least \(\delta m\). R145b yields the actual simultaneous fixed-field price on this finite separated chain. In particular the mixed rail distance is the true Euclidean product minimum in the contiguous subchain. Equivalently, at a minimizer each pair of consecutive legs is the actual adjacent two-leg minimum; consecutive pure legs are all strictly positive, so the chain locally and hence globally geodesic in the complete CAT(0) host. Lowering each gate ordinate to its signed lower graph only shortens the objective. No horizontal layers or vertically translated markings are geometrically identified in the target.

Assign the half-mesh \(t_i=a+(i-\tfrac12)\delta\) to the gate stations. A leg of \(t\)-span \(\Delta_i\), horizontal difference \(u_i\), and sampled speed \(B_i\) then costs \(\sqrt{u_i^2+\Delta_i^2 B_i^2}\). For interior legs \(B_i\) is the arithmetic average of the two end warp values; at the two half-legs it is the gate-end value alone. If \(G\) has compact modulus \(\omega\) in \(|\Delta x|+|\Delta t|\), compare on an arbitrary product route with the piecewise-linear \(x(t)\) through the same stations. On each cell the speed function differs from \(B_i\) by at most \(\omega(|u_i|+\Delta_i)\), so the target path cell length differs from its route term by at most \(\Delta_i\omega(|u_i|+\Delta_i)\). Apply this to the minimizing product route; its total horizontal variation satisfies \(\sum |u_i|\le\) route cost \(\le |x_{\rm right}-x_{\rm left}|+MT\), by taking an \(x\)-monotone trial path. This gives the required lower estimate.

For the upper estimate take a near-minimizing absolutely continuous target path in the same strip, monotone in \(t\). Pick its actual successive points at all prescribed gate levels, in order (any intervening time plateau can be assigned to adjacent pieces consistently). If \(V_i\) is the total \(x\)-variation on one cell and \(J_i=\int_{\rm cell}G(x,t)\dot t\), the routed leg with its sampled speed differs in the second Euclidean component from \(J_i\) by at most \(\Delta_i\omega(V_i+\Delta_i)\). Minkowski bounds \(\sqrt{u_i^2+J_i^2}\) by the target path's cell length. The total \(\sum V_i\) is bounded by that path length. Thus in both estimates there is a common \(V\) bounding the pertinent summed variations.

If \(G\) is \(L\)-Lipschitz on the strip, the total discrepancy in either direction is at most \(L\delta(V+T)\). For a general continuous \(G\) take a modulus bounded by \(2M\); split the cells according as their variation is at most \(\sqrt\delta\) or exceeds it. There are at most \(V/\sqrt\delta\) of the latter. The sum of discrepancies is at most
\[
   T\,\omega(\sqrt\delta+\delta)+2MV\sqrt\delta \longrightarrow 0 .
\]
This proof does not require a uniform bound on the derivative of a reparametrized minimizing target graph. On a single rail the pure distance is exactly correct. Rounding the endpoints in \(t\) costs at most \(M\delta/2\) per point in the target. The whole finite list is realized **in one chain and one price**, not by per-pair models. R143b over the one fixed field then supplies an isometric compatible realization (and the metric completion if the given warp was incomplete). All finite physical prefixes can be reselected; no arbitrary old price is imported.

In particular the convex-slice condition gives an exact metric characterization here: positive continuous warped-plane metrics admitting isometric CAT(0) realizations are exactly those with convex transverse \(x\)-profiles; under the admitted same-field planar input, precisely those also admit the compatible price through this chain and limit. The result concerns the ordinary length distance—not a claim for arbitrary weights on nonwarped surfaces or a degenerate zero coefficient unless treated separately.

## 3. Every smooth Hadamard surface has the relevant global warp

Let \(M\) be a smooth, complete, simply connected Riemannian surface without boundary and \(K\le0\). Choose a complete unit-speed geodesic \(\gamma:\mathbb R\to M\) and a parallel unit normal \(n(t)\) along it. Define
\[
 \Phi(x,t)=\exp_{\gamma(t)}(x\,n(t)).
\]
By the classical Cartan–Hadamard theorem \(M\) is CAT(0). Every point has a unique nearest foot on the closed complete line \(\gamma\): a minimizing sequence has bounded parameter by the triangle inequality \(d(p,\gamma(t))\ge |t|-d(p,\gamma(0))\), and uniqueness follows from the strict CAT(0) squared-distance midpoint inequality. The joining geodesic to the foot is perpendicular by first variation. Conversely, a complete normal geodesic projects to its own foot: the derivative of the squared distance to that point along \(\gamma\) at this foot is zero, and the squared-distance function is convex. Thus \(\Phi\) is a bijection, with the sign of \(x\) selecting one of the two normal directions. The zero-locus \(x=0\) is the original line.

Along a fixed \(t\)-normal geodesic, the variational field \(J=\partial_t\Phi\) is Jacobi with initial data \(J(0)=\dot\gamma(t)\) and \(D_xJ(0)=D_tn=0\). Its component along the unit normal velocity vanishes (that component is affine in \(x\) with both initial data zero). If \(E\) is the parallel translate of \(\dot\gamma(t)\), write \(J=G(x,t)E\); the scalar Jacobi equation is
\[
 G_{xx}(x,t)=-K(\Phi(x,t))G(x,t),\qquad
 G(0,t)=1,\qquad G_x(0,t)=0 .
\]
As long as \(G>0\), it is convex along a normal fibre because \(K\le0\). On each side of zero these initial data imply \(G\ge1\), so no first zero is possible. This gives a globally positive smooth \(G\), convex in \(x\) for each \(t\). The nondegenerate coordinate columns make the bijection a global diffeomorphism and the metric is \(dx^2+G(x,t)^2dt^2\). The underlying classical Fermi/Jacobi description is also set out in [Zelditch, Eigenfunctions of the Laplacian, §2](https://sites.math.northwestern.edu/~zelditch/Eigenfunction.pdf#page=44); the global bijection and no-zero argument above are the additional Hadamard points.

The special case \(K\equiv-1\) solves the initial-value equation \(G(x,t)=\cosh x\). This Fermi derivation approximates the whole hyperbolic plane without a moving polar center, half-sector inscription, a degenerate zero seam, or sign-copying.

There is also a direct monotonicity check in this smooth geometry: \(t\)-fibres are the complete normal geodesics. A geodesic of distinct endpoint \(t\)-values cannot intersect the same normal fibre twice by unique geodesics and smooth uniqueness, and a tangent at one intersection would force coincidence with that fibre. Hence its \(t\) strictly advances. Moreover \(|x|=d(\Phi(x,t),\gamma)\) is convex along the true geodesic, so it belongs to the smaller fixed strip \(|x|\le\max |x_{\rm endpoints}|\); the general monotone clipping proof was not needed for this particular case.

Therefore every smooth Hadamard surface is covered by §2 under precisely the fixed admitted-field same-plane hypotheses. Positive curvature smooth warps in this global class are excluded by §1 as well: computation of the curvature for \(dx^2+G^2dt^2\) gives \(K=-G_{xx}/G\), regardless of additional \(t\)-dependence. Nothing here proves a general result in dimension three, about non-simply-connected surfaces, or about arbitrary isometric gluing of preassigned full prices.


## 4. Completeness and bounded coordinate domains

Completeness of the intrinsic metric was not used or assumed. For instance \(G(x,t)=e^{-t}\) is positive with convex slices, but \(u=e^{-t}\) identifies its metric with the open Euclidean half-plane \(\mathbb R\times(0,\infty)\), whose completion includes \(u=0\). If \(G\ge1\) on all of \(\mathbb R^2\), completeness follows from \(d_G\ge d_{\rm Euclidean}\) and the Euclidean local topology. More generally local positivity alone controls finite rectangles but does not stop a finite-length escape in \(t\).

The fixed-field metric limit gives an isometric image whose closure is the metric completion. That closure is convex in the ambient complete CAT(0) space. Indeed for two image points \(A,B\) with \(D=d(A,B)\), take a target curve of length \(\ell_n\downarrow D\) and a point \(Z_n\) at arclength fraction \(\alpha\). If \(M_\alpha\) is the ambient geodesic point, the CAT(0) squared-distance inequality yields
\[
 d(Z_n,M_\alpha)^2
 \le (1-\alpha)(\alpha\ell_n)^2+
       \alpha((1-\alpha)\ell_n)^2-\alpha(1-\alpha)D^2
 =\alpha(1-\alpha)(\ell_n^2-D^2)\longrightarrow0 .
\]
For endpoints only in the closure, approximate them by target endpoints and use continuity of ambient geodesic interpolation. Therefore the completion itself is a CAT(0) space, and inherits the compatible price by restriction. Without completion, only isometric length-space realization and the displayed criterion are asserted.

The same equivalence applies on a Cartesian product of two real intervals with nonempty interiors, even if bounded or open, always with its own intrinsic product-domain length metric and a positive continuous \(G\) on that domain. For the sufficient proof and a fixed finite menu, choose finitely many \(\varepsilon\)-near-minimizing coordinate paths **before** choosing the compact rectangle; their compact ranges and the necessary small rounding rails fit in an allowed compact product subrectangle. Monotone clipping in \(t\) stays within the same product. Within this rectangle choose the mesh so small that the error estimates are \(<\varepsilon\). The lower estimate is a legitimate full-domain comparison because every piecewise-linear product route is itself in the domain, even if a shorter route might leave the chosen compact subrectangle. At an included finite boundary choose one-sided roundings; necessity uses transverse derivatives in the interior and continuity for the included endpoints (or one-sided derivatives). Different finite menu/error levels may choose different compact rectangles. This makes no assertion for a nonproduct coordinate region, a collapsing \(G=0\) without separate metric treatment, or general CAT(0) spaces.
