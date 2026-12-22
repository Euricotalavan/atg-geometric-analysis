# R179 independent global Fermi and alternating-bank audit

**Scope.** A smooth complete simply connected two-dimensional Riemannian surface of nonpositive Gaussian curvature, not necessarily rotational. Fix one admitted field and one full Euclidean plane price for the R145b finite separated-chain theorem. This audit establishes the geometric inputs and the finite-menu approximation needed by the fixed-field limit. It does not assert an arbitrary CAT(0) space admits a smooth Fermi chart, nor any higher-dimensional copy theorem.

## A global one-line Fermi chart

Choose any complete unit-speed geodesic line \(\gamma(t)\), with a parallel unit normal \(n(t)\). Such a line exists by completeness and Cartan–Hadamard; all its finite arcs minimize. Define \(E(x,t)=\exp_{\gamma(t)}(x n(t))\) for signed \(x\in\mathbb R\). Every point has a unique nearest point on the closed convex line: either use the CAT(0) projection theorem or minimize the proper distance in \(t\) (it is at least \(|t-t_0|-d(z,\gamma(t_0))\)) and use strict CAT(0) convexity to get uniqueness. If the point is off the line, first variation of squared distance gives orthogonality at the normal foot. Conversely for the point reached along a chosen normal, the same first variation derivative at the starting line coordinate is zero, and the distance squared is convex along the line, so it is the unique nearest point. This proves surjectivity and injectivity with signed x (unique geodesics and the two normal rays at each foot).

The image of \(\partial_x\) has unit length. The image of \(\partial_t\) is an orthogonal Jacobi field along each normal geodesic, with initial value \(\dot\gamma\) and initial covariant derivative zero by parallelism of n. In dimension two write its scalar coefficient relative to a parallel transverse unit vector as \(G(x,t)\); it solves
\[
 G_{xx}(x,t)=-K(E(x,t))G(x,t),\quad
 G(0,t)=1,\quad G_x(0,t)=0.
\]
On either side of 0, a supposed first zero would contradict \(G_{xx}\ge0\) before the zero, applied outward in that side. Therefore \(G\ge1\) globally, \(G\) is convex in x, and \(G_x\) has the sign of x (weakly). The normal map is a bijective local diffeomorphism, hence a global smooth chart with metric
\[
 ds^2=dx^2+G(x,t)^2dt^2.
\]
The t-fibers are complete geodesic lines, and \(|x|=d(E(x,t),\gamma)\).

## Geodesic monotonicity and compact caps

For a true geodesic segment with endpoints of distinct t, \(t\) is strictly monotone and its derivative never vanishes: the t equation is
\[
 t''=-\left(2G_x x'/G+(G_t/G)t'\right)t'.
\]
An initial condition \(t'=0\) has the complete t-constant geodesic solution, unique by smooth geodesic ODE. (Equivalently, a repeated t value would make the subsegment between them the unique geodesic along that fiber.) Thus it admits a smooth x(t) description up to both endpoints. On any fixed finite pair, the nonzero t derivative is bounded away from zero on the compact path, which is all the uniformity needed. The distance to the closed convex line \(\gamma\) is geodesically convex in a CAT(0) space, so the geodesic stays in \(|x|\le\max(|x_{\rm left}|,|x_{\rm right}|)\). Alternatively \(x''=G G_x(t')^2\) rules out a positive local maximum or a negative local minimum by convexity of x on its positive components and concavity on its negative ones. Its t range is the compact endpoint interval. If endpoints have equal t they lie on the same complete fiber and their distance is exactly the absolute x difference.

## Positive separated alternating epigraphs

Enclose a desired finite menu in fixed caps \(|x|<R\), \(t_{\min}<t<t_{\max}\). Use uniform rails \(t_j\), mesh step \(\delta\), and a midpoint \(\tau_i=(t_{i-1}+t_i)/2\) for each seam. In true common registered Euclidean coordinates of \(P_{i-1},P_i\), put
\[
 K_i=\left\{(X,Y): |X|\le R,\quad
        \frac{\delta}{2}G(X,\tau_i)\le(-1)^iY\le H\right\}.
\]
Here \(H\) is a fixed upper cap large enough for all large N (a fixed cap may instead be chosen as \(1+\max G\)). Convexity of \(G(\cdot,\tau_i)\) makes this a genuine closed convex controller of positive diameter. Its strict floor \(G\ge1\) means consecutive seams lie on opposite sides of the actual \(Y=0\) in their common intermediate plane and are disjoint, not merely separated in a virtual diagram. The full old prices and exact intrinsic length of this finite separated chain therefore follow from R145b. No positive lower bound independent of mesh is used. Put each mark at its given x on the true \(Y=0\) rail of the plane nearest its t. Distinct t values stay in distinct planes for all large N; equal t rails have exact axial distances. Orientation choices of \((-1)^iY\) are actual bank coordinates—not a requirement that the full price be reflection-invariant.

For a mixed pair, the intrinsic length is the product minimum over compact seams. Its pure-arm lengths decrease if any \(|Y|\) is lowered at fixed X, because consecutive seams have opposite signs and terminal rails have Y=0. Thus all contacts may be chosen on their lower floor. The transverse component for an interior leg from \((x_i,\tau_i)\) to \((x_{i+1},\tau_{i+1})\) is
\((\delta/2)[G(x_i,\tau_i)+G(x_{i+1},\tau_{i+1})]\). The first and last legs have the adjacent single contribution and their t interval is \(\delta/2\).

For a lower estimate, linearly interpolate each pair in x as a function of t along the respective cell. With cell width \(\alpha=\delta\) or \(\delta/2\), the true metric path length on the cell is at most \(\sqrt{(\Delta x)^2+\alpha^2(\sup G)^2}\), where the supremum is over the cell's \((x,t)\) rectangle. The difference from the pure bank arm is bounded above by \(C\alpha(|\Delta x|+\alpha)\) using the Lipschitz bound on \(G\) over the fixed rectangle (whose extrema in each cell have these differences). Every minimizing optical path has \(\sum|\Delta x|\) uniformly bounded by its total length and a crude competitor (e.g. stay at the first x in all contacts, then change to the target x in the last arm). Summing the estimates gives a true metric path between rounded endpoints costing at most optical \(+O(\delta)\).

For an upper estimate, take the smooth true geodesic between the original target endpoints, written as x(t). Affinely reparameterize its t variable to the interval of the rounded endpoint rails. The t shift and speed multiplier change its length by \(O(\delta)\) for this fixed pair; smoothness and the fixed positive separation of its two endpoint t values give uniform derivative bounds after reparameterization. Sample this x-profile at the intermediate midpoint gates. Each optical leg is the corresponding polar-free two-component speed norm times its cell width plus \(O(\alpha^2)\) by Taylor/Lipschitz bounds, also for both half cells. The Riemann sum then gives optical at most true target distance \(+O(\delta)\). Rounding endpoints themselves changes the true metric distance by \(O(\delta)\) because their fixed-x arcs have speed G bounded on the cap. Taking maxima over finitely many target pairs proves simultaneous approximation in one fixed-field price. R143b then gives one complete compatible spectral metric on the surface. No whole old character is prescribed independently.

## Where the dimensional argument stops

The input primary Euclidean price theorem provides compatible full prices on real Hilbert spaces over every field, but this is not a convex-gluing/relative-detour theorem in higher dimension. Chessa v4's actual joint convex-controller formula is formulated for two planes with planar controlled-vector and reflected-diagonal hypotheses. Moreover a higher-dimensional Euclidean selector alone would not make this exact Fermi construction extend to Hⁿ: the fibers at fixed longitudinal t around a line in Hⁿ are totally geodesic copies of H^{n−1}, not Euclidean banks when \(n>2\). They carry genuine internal curvature, and choosing different nearby t rails does not remove that intrinsic metric. A separate relative attachment theorem for appropriately priced curved banks or a new approximation architecture would be required. The 2D proof yields neither that theorem nor realization of arbitrary CAT(0) spaces.
