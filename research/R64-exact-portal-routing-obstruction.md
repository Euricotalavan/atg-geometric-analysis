# R64: Protected-core five-site routing needs three compatible portals

Use the five sites \(A,B,C_1,C_2,C_3\) of [R58](R58-five-site-test-for-three-page-book.md). Their compact three-page book has hinge \(AB=[-1,1]\); page \(i\) has coordinates \((x,r)\) with \(r\ge0\) and \(|x|+r\le1\), and \(C_i=(0,1)\) in that page. The distance between sites in different pages is \(\sqrt{(x-y)^2+(r+s)^2}\). We discuss ordinary wire routing through specified portal sites, not gluing all tensor prices.

## Two ports fit the five distances if auxiliary distances are ignored

Take a weighted graph with auxiliary sites \(P,Q\), edge \(PQ\) of length \(4-2\sqrt2\), and pendant edges \(AP,BQ\) of length \(\sqrt2-1\). Join each \(C_i\) to both \(P,Q\) by edges of length \(1\). The shortest distances are \(AB=2\), \(AC_i=BC_i=\sqrt2\), and \(C_iC_j=2\) for \(i\ne j\): the direct \(PQ\) edge is shorter than the route of length \(2\) through any tip. But \(P,Q\) are two distinct midpoints of each \(C_iC_j\) in the retained graph metric. This cannot occur in a CAT(0) realization retaining the graph's auxiliary distances, because its geodesics are unique. Thus fitting the five terminal distances in a graph is not enough to construct compatible portals.

## Three portals are necessary and sufficient when the two anchors are protected

For this statement an *exact portal set* \(P_*\) is one fixed set of points in a common CAT(0) realization, with the following requirement: for each pair \(A,C_i\), \(B,C_i\), and \(C_i,C_j\) with \(i\ne j\), at least one \(p\in P_*\) satisfies
\[
 d(u,v)=d(u,p)+d(p,v).
\]
Here \(A,B\) are protected core terminals: even their connections to individual tips must go through a port. Endpoints are permitted as portals. If the two anchors are instead free to belong to all three pages and only tip-to-tip paths must route through a port, the same five sites require just \(O\). This requirement holds in any exact architectural routing where these marked connections must visit one of the common ports; in a CAT(0) space equality puts that port on the unique connecting segment. The ports are not assumed in advance to lie on the hinge.

By the forced hull of R58, the three segments \(AC_i\) intersect pairwise only at \(A\), and the analogous three from \(B\) only at \(B\). If at most two fixed ports cover the three segments from \(A\), one port belongs to two segments and is therefore \(A\). The same reasoning forces \(B\). These two cannot cover a segment \(C_iC_j\), whose only hinge intersection is the common midpoint \(O=(0,0)\). So at least three ports are necessary. Conversely \(\{A,B,O\}\) covers the marked segments in the metric book. Equivalently the finite shortest-path graph can retain the direct distances within each page on \(\{A,B,O,C_i\}\); it gives the book's distances on all six sites, because these edges are true distances and each cross-page route \(C_iOC_j\) has length \(2\).

## Best two-port stretch on the five protected marks

In fact, for the nine designated connections of the protected-core model, the best worst-case ratio of routed length to true length with two ports is exactly \(\sqrt{1+m^2}\approx1.13224\), where \(m\in(0,1)\) is the unique solution of
\[
 1-m=(\sqrt2-1)\sqrt{1+m^2}.
\]
This holds even if the portals may be placed anywhere in the ambient CAT(0) space. To reduce to spine ports, first use nearest-point projection to the closed convex marked hull. This is nonexpansive and fixes the marks. Next project each port \((x,r)\) to \((x,0)\). At least one page contains neither portal away from the spine. For either anchor, routes to this page's tip dominate the routes to the other tips before projection, since each port's tip distance is greatest in a page other than its own. Those two route lengths weakly decrease on projection and all projected tips are equidistant from each given port. For a tip pair and a portal on one of their pages, the relevant sum before projection is
\[
 \sqrt{x^2+(1-r)^2}+\sqrt{x^2+(1+r)^2}\ \ge\ 2\sqrt{x^2+1}
\]
by convexity. If the portal lies on the third page, both summands already have vertical term \(1+r\). Thus removing the radii does not increase the worst stretch.

For spine ports both on one side of \(0\), the anchor on the other side has stretch at least \(2/\sqrt2=\sqrt2\). Otherwise write the port coordinates as \(p\le0\le q\), and let \(t=\min(-p,q)\). The worst anchor-to-tip ratio is \((1-t+\sqrt{1+t^2})/\sqrt2\): the left anchor uses the leftmost port and the right anchor the rightmost one, since \(1\pm x+\sqrt{1+x^2}\) is monotone in the corresponding direction. The tip-to-tip ratio is \(\sqrt{1+t^2}\), using the portal closest to zero. The first bound decreases in \(t\) on \([0,1]\), the second increases, and their intersection gives the claimed equation. The symmetric ports \(-m,m\) attain the bound.

## Exact distortion with two hinge ports on a row

For a fixed \(0<h<1\), choose the pair \((x,h)\) at the same horizontal coordinate in two different pages, with \(|x|\le1-h\). Their true distance is \(2h\). With two fixed ports at coordinates \(p_1,p_2\) on the hinge, routing via at least one port costs \(2\min_j\sqrt{h^2+(x-p_j)^2}\) in length. More port visits cannot improve this, by the triangle inequality, and either single-port route lies in the two pages.

Set \(a=1-h\). Covering \([-a,a]\) by two radius-\(\rho\) intervals requires \(4\rho\ge2a\); ports at \(-a/2,a/2\) attain \(\rho=a/2\). Since the excess is an increasing function of the distance to the nearest port, the least possible worst-case additive excess on the row is
\[
 2\bigl(\sqrt{h^2+(1-h)^2/4}-h\bigr)>0.
\]
For exact routing of all equal-height pairs on this row, the unique crossing of the hinge for the pair at \(x\) is \((x,0)\); an exact set must contain the whole interval of these crossing points, even if some ports are allowed off the hinge.

These necessary conditions are architectural. The upper bounds realize only the stated geodesic or graph routing facts, and no argument above implies that the full prices of the three Euclidean charts extend to a single spectrum. Conversely, an extension not constrained to route every cross-page wire through a fixed finite set of ports is not ruled out. No Lean verification is claimed.
