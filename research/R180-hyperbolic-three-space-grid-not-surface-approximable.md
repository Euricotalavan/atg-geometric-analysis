# A robust H³ obstruction to smooth Hadamard-surface approximation

**Scoped obstruction.** There is an explicit finite set of 18 marks in curvature-\(-1\) hyperbolic three-space whose distance table cannot be approximated to maximum additive error \(1/100\) in any smooth complete simply connected Hadamard surface. This rules out using only such surfaces as the approximating metrics in the two-dimensional pricing workflow. It does not exclude arbitrary positive-width branching banks, compatible prices on the finite table, or a spectral realization of \(\mathbb H^3\).

## Euclidean combinatorial margin

Let \(V=\{0,1,2\}^2\times\{0,1\}\subset\mathbb R^3\). Its unit-neighbor graph is bipartite (coordinate-sum parity), with \(v=18\) and \(e=2(12)+9=33>2v-4=32\); hence it is nonplanar by the planar bipartite edge bound.

For two disjoint unit edges \(uv,wx\), the four distances in the two alternate endpoint pairings are all at least 1. They cannot all be 1, because then \(u,v,w\) would form a unit-neighbor triangle. Thus at least one alternate pairing has distance sum at least \(1+\sqrt2\), since squared grid distances are positive integers. In any metric table with maximum error \(b\le1/10\) from the Euclidean table, that sum is at least \(1+\sqrt2-2b>2+2b\), whereas the sum of the two designated edge lengths is at most \(2+2b\).

If the two designated edges are represented by geodesic segments which meet, the triangle inequality through their meeting point bounds **both** alternate pairing sums above by the sum of the two designated edge lengths. Thus disjoint abstract edges cannot intersect in such an approximating metric. In a smooth Hadamard surface, adjacent edge geodesics sharing a start cannot meet again unless they share an initial segment by geodesic uniqueness; smooth geodesic initial-value uniqueness would place their two other endpoints on the same ray. Their mutual distance would then be the absolute difference of the edge lengths, at most \(2b\), contrary to their lower bound \(1-b\). An unrelated vertex also cannot lie on an edge: every grid vertex has degree at least 3, so choose one of its incident edges avoiding both endpoints of the other edge to contradict the disjoint-edge test. The vertex images and geodesic edge arcs would therefore embed this nonplanar graph in the Hadamard surface, which is diffeomorphic to the plane by Cartan–Hadamard. This is impossible.

## A named hyperbolic instance

Center the grid at \(c=(1,1,\tfrac12)\), choose \(o\in\mathbb H^3\), identify an orthonormal tangent frame with \(\mathbb R^3\), and use the 18 marks
\[
 p_v=\exp_o\big((v-c)/5\big),\qquad v\in V.
\]
The tangent radii are at most \(3/10\). In hyperbolic normal polar coordinates the angular coefficient is \(\sinh r\), replacing \(r\) in Euclidean space. Thus for all these marks, comparing straight normal-coordinate segments for the upper bound (inside their common radius ball), and all curves for the lower bound,
\[
 |v-w|\le 5d_{\mathbb H^3}(p_v,p_w)
 \le \frac{\sinh(3/10)}{3/10}|v-w|
 \le \frac{200}{197}|v-w|.
\]
The last estimate follows from the series for \(\sinh t/t\) and \((2n+1)!\ge6^n\), giving \(\sinh t/t\le(1-t^2/6)^{-1}\) here. The scaled table error from the Euclidean grid is therefore at most \(9/197\), because its Euclidean diameter is 3.

If this hyperbolic table had a smooth Hadamard-surface witness within absolute error \(1/100\), rescale that witness by 5. Its scaled error from the Euclidean grid would be at most \(9/197+1/20<1/10\), already excluded above. This proves the uniform finite obstruction. The planarity argument uses the actual surface topology and the uniqueness of smooth geodesic continuation, so no limit-dimension theorem or assertion about singular branching surfaces is needed.


## A separate limitation of putting one whole totally geodesic leaf on a pure flat page

Even if a higher-dimensional flat-page extension theorem became available, the surface proof cannot be copied verbatim by putting an entire totally geodesic \(\mathbb H^2\) leaf of a Fermi decomposition of \(\mathbb H^3\) into a single Euclidean pure page. This already fails at four marks. In that leaf choose O and three marks at distance \(r>0\) making angles \(2\pi/3\) at O. Their common mixed distance is
\[
 D=2\operatorname{asinh}((\sqrt3/2)\sinh r)>\sqrt3\,r,
\]
the strict inequality following from strict convexity of \(\sinh\) on the positive axis. In a Hilbert page with position vectors \(v_i\) from the purported O, one always has
\[
 \sum_{i<j}\|v_i-v_j\|^2
 =3\sum_i\|v_i\|^2-\Big\|\sum_i v_i\Big\|^2
 \le3\sum_i\|v_i\|^2.
\]
Thus a same-page witness of maximum error \(e\) on these four labels needs
\(e\ge(D-\sqrt3r)/(1+\sqrt3)>0\) (if \(e\ge D\) the assertion is immediate; otherwise substitute the three target pair lower bounds \(D-e\) and radial upper bounds \(r+e\)). This is independent of the Hilbert dimension. It does not cover placing a leaf across multiple actual pages or gluing genuine curved leaves.


## Stronger: the same obstruction holds for all topologically planar uniquely geodesic hosts

Smooth continuation of adjacent edges is not necessary. Here is an elementary criterion covering even the branching planar CAT(0) hosts of R181. Let \(G\) be a finite simple triangle-free graph of minimum degree at least two, with distinct vertex labels in a topologically planar uniquely geodesic space. Represent its edges by their actual geodesic arcs. Suppose arcs of nonincident graph edges are disjoint. Then \(G\) is planar.

To see this, the union of the arcs is a finite topologically embedded graph after subdivision, because two CAT(0) or uniquely geodesic segments intersect in a segment, singleton, or nothing: their common endpoint subsegment is unique. Split all arcs at all actual labels and intersection endpoints on them. For each abstract vertex \(v\), define its branch set \(B_v\) to be its actual labelled point together with the intersections of each pair of distinct edge arcs incident at \(v\). Each such intersection is an initial segment starting at \(v\), by geodesic uniqueness; thus \(B_v\) is a finite connected subgraph. Every point of \(B_v\) lies on at least two incident arcs, including \(v\) because of the degree condition.

If \(B_v\) and \(B_w\) met for \(v\ne w\), their meeting point lies on at least two arcs incident at \(v\) and at least two incident at \(w\). When \(vw\) is an abstract edge, choose a different incident edge at each vertex. Their far endpoints cannot coincide, since \(G\) is triangle-free. When \(vw\) is not an edge, directly choose distinct far endpoints from the two lists of size at least two. Either way this produces two nonincident arcs with a common point, a contradiction. Thus the branch sets are disjoint. An edge \(ab\) not incident at \(v\) also cannot meet \(B_v\): of two incident candidates at \(v\), at most one has far endpoint \(a\) or \(b\), since otherwise \(vab\) would be a triangle. The other is disjoint from \(ab\) by hypothesis.

On an edge arc \(vw\), its intersection with \(B_v\) is an initial interval (each relevant intersecting segment starts at \(v\)), and similarly \(B_w\) is a terminal interval. The two compact intervals are disjoint, so a nonempty middle arc connects them. Other branch sets miss this edge. Distinct middle arc interiors do not meet: for independent edges this is the assumed property, and for incident edges any such meeting already belongs to their common branch set. Contract the disjoint connected \(B_v\)'s in the finite embedded geodesic graph and suppress subdivision vertices on middle arcs. This exhibits \(G\) as a minor of a finite plane graph, hence \(G\) is planar.

For the H³ grid, the independent-edge disjointness was proved purely by its length margin, and the grid graph is triangle-free of minimum degree three. Consequently the exact same named \(1/100\) additive gap holds for any topologically planar uniquely geodesic host, not only smooth surfaces or locally finite cone surfaces.

For another six-label control, take the three unit tips of each factor in a product of two tripods, other coordinate fixed at its base. The within-part distances are 2 and the crossed distances are \(\sqrt2\). Regard the crossed wires as a \(K_{3,3}\) graph. An intersection of independent crossed arcs would put the sum of the two corresponding within-part distances below the sum of those arcs' lengths. Under error \(e\le1/4\), the former is at least \(4-2e\), strictly greater than \(2\sqrt2+2e\), an upper bound on the latter. So the criterion also excludes this six-tip table, with maximum error \(1/4\), from every topologically planar uniquely geodesic host. Neither obstruction asserts that the respective target table is nonspectral; both only bar a planar host class even if its geometry is singular and branching.
