# R178. A single planar convex controller cannot realize a fixed positive hyperbolic cross window

**New analytic result, submitted for independent audit.** Let \(X(a)=x_0+aU,\ Y(t)=y_0+tV\) be two registered affine Euclidean unit-speed terminal paths in the two plane copies (\(|U|=|V|=1\)). For any nonempty closed convex controller \(K\subset\mathbb R^2\), use the actual selected two-plane detour metric
\[
 d_K(a,t)=\min_{p\in K}\{|X(a)-p|+|Y(t)-p|\}.
\]
Then \(d_K\) cannot equal \(h(a,t)=\operatorname{arcosh}(\cosh a\cosh t)\) on any nonempty open rectangle in \(a,t>0\). No seam regularity, common endpoint coincidence in the registered plane, or smoothness of the initial minimizer is assumed. The conclusion also prohibits a sequence of dense, vanishing-error mixed grids on any **fixed** compact positive rectangle in this specified one-controller straight-terminal architecture, even with completely reselected endpoints and arbitrarily complicated convex controllers. It does not prohibit the known shrinking exact two-by-two grids, multiple-controller charts, extensions altering these physical distance paths, or general compatible prices.

## 1. A genuine regular cap is forced by exact equality

Assume equality on an open rectangle. The squared folded chord \(|X(a)-Y(t)|^2\) has pure \(a\)-second derivative 2, whereas \(h(a,t)^2\) has strictly larger pure second derivative for positive \(a,t\). Thus show there is an open patch where the actual \(h\) is strictly above the folded chord (the detour never falls below that chord). On it neither endpoint belongs to \(K\), since choosing that endpoint would give the chord. Minima exist by coercivity, and both arms there are positive.

Write \(u=h_a,v=h_t\). For any minimizing point \(p\) at a parameter, holding \(p\) fixed gives a smooth two-arm competitor touching the smooth target from above. Hence, for the two unit vectors \(e_X=(X-p)/|X-p|,\ e_Y=(Y-p)/|Y-p|\), one has
\[
 U\cdot e_X=u,\qquad V\cdot e_Y=v.
\]
These identities do not presuppose differentiability of the optimal contact. At every positive cap \(0<u,v<1\), and the determinant of the Hessian of \(h\) is
\[
 (1-u^2)(1-v^2)>0;
\]
indeed \(h_{aa}=(1-u^2)\coth h,\ h_{tt}=(1-v^2)\coth h,\ h_{at}=-\sqrt{(1-u^2)(1-v^2)}\operatorname{csch} h\). Thus \((u,v)\) maps any open patch locally onto an open set. If \(e_X,e_Y\) are parallel or antiparallel, writing \(c=U\cdot V\), the common unit vector yields one of the two Gram equations
\[
 u^2+v^2\mp2cuv=1-c^2.
\]
For \(c=\pm1\) use the equivalent parallel-axis condition \(u=\pm v\). These sets have empty interior. Therefore some cap in the patch, and a smaller neighborhood there, avoids both, so the two arms are nonparallel.

The norm-sum has a strictly positive definite \(p\)-Hessian at a minimizer with positive nonparallel arms (sum of two orthogonal-projection quadratic forms). Convexity thus gives uniqueness globally. All minimizers vary continuously on this patch by coercivity and uniqueness of subsequential limits. For each of the two derivative projections onto the fixed axes, the sign of the perpendicular component is locally constant since \(u,v\in(0,1)\). Their unique signed unit vectors are thus analytic functions of \(u,v\), and their nonparallel lines from \(X,Y\) intersect at the actual \(p(a,t)\). In particular the minimizing contact is analytic, not an additional independent hypothesis.

The exact identity for \(u\) differentiated in \(t\) shows that \(\partial_t p\ne0\) at the cap, because \(h_{at}<0\). The cap cost gradient \(n=-e_X-e_Y\) is nonzero and into the supporting halfplane. The analytic curve \(p(A,t)\) lies in \(K\); at its cap point its velocity is tangent to the supporting line, since the curve lies on one side for both directions of parameter variation. In tangent/normal coordinates \(x,y\) directed with \(n\) upwards, the inverse function theorem writes that arc as a graph \(y=f(x)\) on an open horizontal interval. At each arc point its actual cost gradient is supporting with strictly positive vertical component by continuity, so that point is the **lowest** point of \(K\) at its own abscissa. The same applies to every nearby \(p(a,t)\); its \(x\) is on the just-parametrized interval and its \(y\) must therefore equal \(f(x)\). Thus the physical contact is on one actual regular analytic boundary arc, \(f''\ge0\) by convexity. This remains true for a line-segment controller, where the arc lies in its relative interior and is flat. A point controller would give a separated sum, impossible since \(h_{at}<0\).

## 2. The regular one-contact Hessian is incompatible

At the chosen cap let the two positive arm lengths be \(R,R'\), with \(J=R+R'=h(A,B)\), and put \(\alpha=\sqrt{1-u^2},\beta=\sqrt{1-v^2}\). The actual two arm directions are specular at the regular supporting tangent because their vector difference equals the inward length gradient. Let \(c_*>0\) be the true incoming unit dot product with the unit inward normal, and \(k\ge0\) the physical curvature of the supporting arc. Taking second variation of the stationary path gives, in the signed transverse endpoints \(z_X,z_Y\) of magnitudes \(\alpha\,da,\beta\,dt\), the minimized form
\[
 \min_z\left\{\frac{(z-z_X)^2}R+\frac{(z_Y-z)^2}{R'}+\frac{2k}{c_*}z^2\right\}.
\]
Indeed the tangent displacement has transverse projection of magnitude \(c_*\), flips its transverse sign between the two legs, and its inward acceleration contributes \(2 c_* k\) times the tangent-parameter speed squared. Positive lengths and \(k\ge0\) give an invertible stationary Hessian in this actual one-dimensional variable. This is the same mathematical Schur calculation as in the regular two-by-two construction, now forced at a cap of any convex seam.

Let \(\omega=(1/R+1/R')/(1/R+1/R'+2k/c_*)\in(0,1]\). The sign of the exact target mixed derivative is negative, so the transported endpoint transverse signs must agree to make the mixed coefficient negative. Its normalized magnitude is \(\omega/J\), hence matching requires \(\omega=J/\sinh J\). The normalized pure diagonal entries are \((1-\omega)/R+\omega/J\) and \((1-\omega)/R'+\omega/J\). Matching both to \(\coth J\) gives
\[
 R=R'=\frac{\sinh J-J}{\cosh J-1}.
\]
Their sum \(J\) would imply \(J=2\tanh(J/2)\), false for all \(J>0\). This contradicts exact equality on the rectangle.

## 3. Robust fixed-width grid consequence by real-chart compactness

Take fixed positive closed intervals of nonzero lengths for the two radii. Suppose charts and controllers are reselected for dense Cartesian grids on those intervals with mixed distance error tending to zero. First suppose affine unit paths are exact. Translate and rotate each registered planar chart to anchor one X endpoint; the other affine path's reference point is bounded because its folded chord to that X endpoint is bounded by a mixed detour witness plus the negligible mesh. Axis directions and translations therefore admit a convergent subsequence. Controller minimizers for all pairs on the fixed window lie in one common finite Euclidean ball: a minimizing contact for one bounded observed pair has bounded coordinate and gives a bounded route for any other pair in the window, and any minimizing contact for such a bounded route lies within that length of both terminal endpoints. Truncate each convex controller to a large closed ball containing all these real minimizing contacts. This keeps it nonempty compact convex and leaves all relevant distances unchanged.

By compactness of nonempty closed subsets of a compact metric ball, take a subsequential Hausdorff limit \(K\), still nonempty compact convex (points and segments are allowed). The two-arm detour minima converge uniformly on the fixed rectangle: an endpoint perturbation changes the objective at most the sum of endpoint displacements, and controller Hausdorff distance \(d_H\) changes its minimum at most \(2d_H\). The limit therefore equals \(h\) on the rectangle by dense grids and equicontinuity, contradicting §§1–2. In particular some positive lower tolerance on combined mesh and mixed fitting error exists for each such fixed rectangle; no numerical floor is asserted here.

Small noisy pure-axis endpoint rows may also be allowed if all X representatives stay in their one pure page and all Y representatives stay in theirs. Euclidean/CAT(0) squared segment comparison to the two extreme anchors makes each indexed mark \(O(\sqrt{\varepsilon})\) from its nominal fraction of the actual extreme-anchor segment. The extremal length errors make these straight segment speeds tend to one, and transference of mixed distances via the two relocation triangle inequalities still gives vanishing error. The same compactness proof then applies. This is a limitation of one actual planar detour architecture, not of arbitrary uniformly curved two-dimensional prices.
