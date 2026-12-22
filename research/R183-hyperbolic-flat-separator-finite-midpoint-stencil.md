# A finite midpoint-and-three-detour stencil for the hyperbolic separator obstruction

This gives a finite construction of a witness behind the H^d, d≥3, Euclidean tree-separator obstruction. The constants below are compact-geometric thresholds, not evaluated numerical radii. Scope is the same actual convex flat separators and centroid branch inequality; no nonspectrality claim.

## A. Near-flat true targets are nearly collinear

Fix a compact hyperbolic ball B with diameter D≥1. For p,q,w∈B and the true midpoint m of p,q, set
```
Def(p,q;w) = [d(p,w)²+d(q,w)²]/2 − d(p,q)²/4 − d(m,w)² .
```
This is continuous, nonnegative, and positive for any p≠q with w off their whole hyperbolic line, by the strict squared-distance derivative proved in the H^d separator note. Suppose an approximating common host has maximum additive error ε≤1 on p,q,w and the actual midpoint label m. Write P,Q,W,M for representatives. If ̄M is the ambient midpoint of P,Q, squared CAT(0) convexity gives
```
d(M,̄M)² ≤ 2(D+1) ε,
```
using d(M,P),d(M,Q)≤d(p,q)/2+ε and d(P,Q)≥max(0,d(p,q)−ε). If P,Q,W each lie within r≤1 of the closed convex actual Euclidean separator F, project them onto F. The true flat midpoint of their first two projections differs from ̄M by at most r, by synchronized convexity. Thus each of the three pair distances among the projected vertices differs from target by ≤2r+ε, and the fourth midpoint-to-vertex distance differs by ≤2r+ε+√[2(D+1)ε]. In each term every length is at most D+4, using that the projected midpoint is no farther than the maximum of the projected vertex distances. Comparing with the flat Euclidean midpoint identity,
```
Def(p,q;w) ≤ 2(D+4) [ (9/4)(2r+ε)+√(2(D+1)ε) ] = E_D(r,ε).
```

For any κ>0 the subclass of triples in B with d(p,q)≥κ and d(w,line(p,q))≥κ is compact; on it Def has a positive minimum when nonempty. The geodesic line depends continuously on its two separated endpoints, and distance to it is continuous, for instance by the Klein or hyperboloid description. Thus for sufficiently small r,ε, every finite set of sensor labels within ambient distance r of F has all its target points within κ of one hyperbolic line. If its target diameter is less than κ, take any line through one sensor. Otherwise take two sensors p,q at distance at least κ; the explicit bound with that pair and every third sensor forces the assertion. This comparison requires the true midpoint of every sensor pair among the old labels.

## B. Three fixed detours avoid every possible line

Take any five hyperbolic anchor marks with no three collinear. Choose r₀>0 and then a provisional ε₀>0 small enough, using the finitely many strict anchor midpoint defects and the bound in A, to guarantee at most two anchor representatives lie within r₀ of any actual Euclidean separator. For each of the ten unordered pairs of anchors a,b, work in Klein coordinates. Let c_1,c_2,c_3 be equally spaced on a sufficiently small circle in a two-dimensional transverse linear plane through their Euclidean midpoint, perpendicular to b−a, entirely in the Klein ball. For each k take the broken two-segment path a→c_k→b. Choose a small fixed trimming fraction from both ends such that the discarded end pieces stay within hyperbolic r₀/8 of their corresponding anchor.

The three retained middle paths lie on three distinct generators of the boundary of the solid **double cone** with tips a,b and the transverse disk as midsection, all in an affine 3-space. No hyperbolic line meets all three retained paths. In Klein coordinates a line is affine. If the line meets two non-apex boundary points on distinct angular generators, their interior midpoint lies in the interior of the double cone: the norm of the transverse midpoint is strictly less than the average of their two radial norms (distinct directions), and the cone radius as a function of axial position is concave. The line would thus enter the convex solid interior and meet the boundary at at most two points. A line not contained in its affine 3-space meets it in at most one point. This proves the nonincidence claim, without requiring a common radial station for the three crossing candidates.

Put all ten triples of paths in the interior of one compact hyperbolic ball B. The space of hyperbolic lines meeting B is compact, parametrized by a point of B and a unit tangent vector, modulo redundancies. For each pair the maximum, over its three fixed retained paths, of the minimum distance from the path to that line is positive and continuous on this compact space. Hence some common τ>0 uniformly works for all ten pairs and all lines meeting B. Lines missing B also uniformly stay away from the retained paths, by the positive minimum distance of those paths to the boundary of B; decrease τ if needed. We can therefore choose κ<τ/2.

## C. The actual one-time finite menu

Choose r>0 and ε>0 strictly small enough to meet A for this κ, the anchor gate (ε≤ε₀), and r<r₀/4, ε<r/4. On all the broken paths put finite points with consecutive target distance <r/4, including their tips, bends and trimming endpoints. The witness menu is these finitely many sensors and all their true pairwise midpoints. This construction chooses r and ε before the sensor mesh, because the triple minimum in A is uniform over the entire compact ball, not just sampled triples.

Suppose a host approximates the menu with error at most ε. Take the weighted centroid level for the five anchors, so each branch has at most two; at least three anchors are farther than r₀ from its flat. Choose two of those on distinct branches, and use one of the branches as the positive signed distance side. The signed distances at those endpoints have opposite signs. By A all sensors within ambient distance r of the separator lie in the κ-tube of one hyperbolic line (or there are no such sensors). For the chosen pair one of its three retained paths avoids even the τ-tube of that line. Its middle sensors are therefore farther than r from the separator. Its two end pieces also have all sensors farther than r, since those sensors are within r₀/8 of the relevant anchor in the target and their ambient distances differ by at most ε. Along this entire finite chain of sensors the absolute signed distances are >r, while the ambient distance between consecutive sensors is <r/4+ε<r/2. The 1-Lipschitz signed distance cannot change sign along it, contradiction.

Thus this finite menu has error floor at least ε. No limiting metric ultrafilter is needed in this finite variant. To obtain explicit decimal or rational numeric data one would still have to lower-bound the compact-triple defect, detour clearances and anchor margins for particular anchors and bends; no such computation is asserted here.
