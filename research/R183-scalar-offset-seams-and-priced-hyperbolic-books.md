# Scalar offset seams remove an auxiliary dimension and price hyperbolic books

**Theorem.** In the fixed-field convex tree-warp construction R182, Euclidean base dimension \(m\) requires compatible relative attachment for actual pure Euclidean pages only of dimension \(m+1\), not \(m+2\). In particular \(m=1\) uses the original audited planar R145b construction, with no higher-dimensional attachment assumption. As one explicit consequence, for every finite \(k\), the metric gluing of \(k\) complete closed hyperbolic half-planes of curvature \(-1\) along one common boundary geodesic has a compatible price over each field admitting the original planar input. For \(k\ge3\) this is a genuinely nonplanar, curved branching metric. No cyclic gluing or preservation of an independently assigned price for each half-plane is claimed.

## Finite-offset correction to the separated construction

Use the target, finite marked subtree, compact convex horizontal aperture \(I\subset\mathbb R^m\), and bounded positive continuous \(G_e(x,t)\) as in the R182 finite-tree theorem. Let \(M\) be a common upper bound on these finitely many aperture-edge rectangles. Subdivide each original edge into \(N_e\ge2\) equal cells of size \(\delta_e\), putting \(\delta=\max_e\delta_e\). The original vertex nodes are shared by all incident subdivided edges exactly as in R182.

At every node take the actual pure Euclidean page with coordinates \((x,y)\in\mathbb R^m\times\mathbb R\), registered with the same admitted full price \(J\), and put its rail on \(y=0\). Let
\[
 B=(M+1)\delta .
\]
For each original vertex \(v\), assign distinct nonnegative integers \(k(v,e)\) to its incident edges on the fixed finite subtree. The first or last seam of \(e\) at \(v\) has offset \(a_{e,i}=k(v,e)B\). All seams not incident to an original vertex have offset zero. One seam cannot be incident to two distinct original vertices because \(N_e\ge2\), so these choices are unambiguous.

In the two adjacent registered pure pages use the common compact controller
\[
 K_{e,i}=\left\{(x,y): x\in I,\quad
 a_{e,i}+\frac{\delta_e}{2}G_e(x,s_{e,i})
 \le (-1)^i y \le a_{e,i}+B/2\right\},
 \qquad s_{e,i}=(i-\tfrac12)\delta_e.
\]
Every controller is a genuine capped convex epigraph in its signed chart and has positive diameter because \(B/2>\delta_e M/2\). At interior subdivision vertices its two incident sets have opposite signs, with strictly positive lower absolute ordinate. At an original vertex, opposite signs are still disjoint, and any equal-sign controllers have disjoint ordinate bands by their distinct offsets, separated by at least \(B/2\). Thus the *whole actual controllers* are pairwise disjoint in every incident common page, not just the selected lips. The exact separated-tree pricing extension applies in dimension \(m+1\). In particular for \(m=1\) it is precisely the established original planar theorem.

## Effect of offsets on the metric estimates

Inside an original edge, the successive pure-leg vertical differences are sums of the two absolute ordinates, since the signs alternate. Terminal legs to a rail have just one such magnitude. At the lower comparison of an actual minimizing chain, dropping these offsets and lowering the absolute ordinates to the ordinary R182 unshifted lips therefore cannot increase any ordinary leg. At an original branch vertex the two adjacent signs need not differ and lowering their offsets separately need not shorten their actual chord. Instead use the *unshifted* comparison split from R182: an actual chord \(pq\) with horizontal displacement \(x'-x\) costs at least \(|x'-x|\); the two artificial lower-lip terminal legs through the common zero rail at \(x\) have summed cost at most \(|x'-x|+M(\delta_e+\delta_f)/2\). This is a comparison to a target route, not a claim that the actual branch chord is minimized at the lower lips. This split does not increase the summed horizontal variation.

For the upper comparison, use the same true near-minimizing target path samples as in R182, first on the unshifted lips for the geometric error estimate. Move each gate in the actual trial to its offset lip; this is now an allowed physical controller point. The change in each pure leg's length is at most the sum of the shifts of its endpoints, by the Euclidean triangle inequality. Every gate is used by at most two legs, and only first/last seams at old vertices are shifted. Therefore the added error is at most \(2\sum a_{e,i}\) over the finitely many shifted seams of the route, hence \(O(\delta)\) uniformly over all routes in the fixed marked subtree (the finite edge and degree constants are allowed to depend on that menu's subtree). At a branch the chord upper bound through the sampled zero-rail crossing remains true before and after this estimate.

All remaining comparisons are precisely the R182 per-edge norm estimates, the finite vertex correction, and the rounding of endpoint phases. Thus the additive offset cost vanishes with the common maximum mesh. Every finite table is approximated in one genuine same-field separated price. R143b gives the exact target metric and its completion. This does not require the number of offset bands to be uniform over all menus; each menu uses one finite subtree.

## Hyperbolic books

Take \(E=\mathbb R\); let the transverse tree be the union of \(k\) rays from one vertex, using unit subdivisions if a simplicial model is desired; set \(G(x,z)=\cosh x\) on every branch. The metric on an individual branch is \(dx^2+\cosh^2 x\,dt^2\), \(t\ge0\), which is the closed hyperbolic half-plane in Fermi coordinates about a perpendicular complete geodesic. The rail \(t=0\) is the common complete geodesic, with arclength \(x\). The finite-route reduction identifies the target metric with the ordinary half-plane gluing; any two sheets together give a genuine full hyperbolic plane with no shortcut through the other sheets. The target is complete, since \(G\ge1\) makes its metric dominate the complete product metric and it has the same local topology. The just-proved planar-bank construction prices this complete curved book.

For \(k\ge3\) it does not embed topologically in the plane: the union of two sheets is a boundaryless topological plane, whose image would be open by invariance of domain. But points of a third sheet approach each point of the common geodesic outside that union, contradicting openness under a topological embedding. This is a nonplanar compatible space coming from strictly separated *finite* planar banks and a cofinal limit, not a cyclic finite gluing or a price amalgamation theorem for arbitrary curved pages.
