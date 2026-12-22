# R182. Euclidean-base tree warps from genuine separated Euclidean banks

**Theorem (conditional on the R181 dimension-general relative Euclidean attachment).** Fix an admitted finite prime field once, and let \(m\ge1\). Let \(T\) be a countable simplicial tree whose edges have specified positive finite lengths. Over each closed oriented edge \(e=[0,L_e]\) take the intrinsic length metric
\[
 \mathcal L_e(x,t)=\int\sqrt{|\dot x|^2+G_e(x,t)^2|\dot t|^2},
 \qquad x\in\mathbb R^m,
\]
where \(G_e:\mathbb R^m\times[0,L_e]\to(0,\infty)\) is continuous and \(x\mapsto G_e(x,t)\) is convex for each \(t\). At an abstract tree vertex identify the incident endpoint fibres by the common \(x\)-coordinate, with their Euclidean distances. Equip the resulting space with the length distance obtained by infimizing lengths of finite concatenations of the edge paths. This length metric and its completion admit a compatible spectral realization over the one fixed field. This is a fresh jointly priced realization, not an amalgamation of independently prescribed old full tensor prices. It has only one tree-direction variable; no general product theorem, nonsimplicial CAT(0) theorem, or \(\mathbb H^3\) conclusion is implied.

## 1. True finite-subtree reduction of the target metric

In every edge piece every path costs at least the variation of \(x\), and the horizontal fibre at fixed \(t\) has exactly its Euclidean metric. The identified vertex fibre therefore retains exactly that metric in the full target: no finite excursion can shortcut a direct horizontal segment. On any single edge, a curve with given endpoint \(t\)-values can be made monotone in \(t\) without increasing length by keeping \(x\) and clipping the running maximum of \(t\), as in the scalar continuous warped-plane theorem (reverse the edge direction if necessary). It remains inside the interval of its original endpoint levels. This retraction works for vector-valued absolutely continuous \(x\) because the horizontal velocity norm is unchanged.

For two points, keep the unique simple tree route between their \(t\)-labels, including their possible first and last partial edges. In any finite competitor, an excursion into a branch off that route must leave and return through the **same** identified vertex fibre; replace its entire path by the Euclidean horizontal chord in that fibre. A return inside one edge to a previously occupied level can also be omitted/straightened by monotone clipping at that edge. Thus the target distance is exactly the infimum of the edge path lengths along the simple route, allowing arbitrary common \(x\) at each vertex crossing. This reduces all rows of a finite marked menu to one finite subtree; it is not merely equality of the path-edge distances. When both labels lie at the same \(t\)-point the target distance is exactly Euclidean in that fibre. An isolated whole tree vertex is just that flat.

On the finite subtree choose a compact convex initial \(x\)-set containing the finitely many \(x\)-labels. A target competitor can move horizontally at one endpoint and then through the tree at fixed \(x\), giving a common finite upper bound from this initial compact set and the finitely many edge maxima. Therefore every sufficiently good competitor stays within a larger common compact convex \(x\)-set \(I\): use its bounded total horizontal variation. We can enlarge \(I\) slightly to have positive diameter. This confines true near-minimizing curves on all finitely many relevant edges without putting any artificial restriction on the intrinsic target distance. Positive continuity gives \(0<m_0\le G_e\le M\) on these compact strips, after minimizing/maximizing over all relevant edges. A common modulus \(\omega\) may likewise be chosen.

## 2. Literal incident controllers inside actual convex-capable flats

Divide each retained edge \(e\) into \(N_e\) equal cells of width \(\delta_e=L_e/N_e\), with rail nodes \(t_{e,j}=j\delta_e\) and half-cell interface levels \(s_{e,i}=(i-\tfrac12)\delta_e\). There is an actual Euclidean \((m+2)\)-flat page at each node of the resulting subdivided tree, including a single page \(P_v\) for each original vertex shared by all its incident subdivided edges. Every page uses the identical registered coordinates \((x,y)\in\mathbb R^m\times\mathbb R^2\) and the identical full Euclidean price \(J\) furnished by the dimension-general attachment input. Its marked rail is \(y=0\).

For each original edge \(e\), choose a unit vector \(n_e\) in the auxiliary \(\mathbb R^2\) so the finitely many directions are pairwise **nonparallel**, including non-antipodal. Between its successive pages use the actual shared compact set
\[
 K_{e,i}=\left\{(x,u n_e):x\in I,\quad
 \frac{\delta_e}{2}G_e(x,s_{e,i})\le(-1)^i u\le H_e\right\},
 \qquad H_e>\delta_e M/2.
\]
It is the affine isometric image of an epigraph restricted to a compact box in the signed \((x,u)\) plane/slice. Intrinsic Euclidean convexity follows directly from \(x\)-convexity of \(G_e\), the upper height bound and convexity of \(I\). It has positive diameter because the upper height bound is strictly above every lower height. All its points, not just its lower lip, have auxiliary coordinate on one specified open ray and at positive distance from \(y=0\). At an internal subdivision node of one edge, its two incident sets occupy opposite open rays. At an original tree vertex, incident sets from different edges occupy distinct signed open rays by the nonparallel choice, so the convex sets are disjoint (not just geometrically disjoint lips). Rotating a seam set changes its actual locus, not the registered pure price; no invariance of \(J\) under independent page coordinate changes is used.

Apply the dimension-general relative attachment along the finite tree of actual pages, one leaf at a time. The R145b separated-tree argument extends in exactly the same Euclidean dimension: at every step a route from an older page reaches the latest seam via a true preceding Euclidean final segment of positive length, because the two seams incident to that intermediate page are disjoint. This provides the actual last-arm relay and gives equality with its true intrinsic Euclidean minimization. Thus in a **single** compatible field and scale, all needed page-to-page distances have the exact Euclidean product-minimum formula along their unique subtree route. Equivalently, an optimized positive-leg route is locally geodesic by all adjacent minima and therefore globally geodesic in the CAT(0) priced enlargement. No arbitrary multidimensional gluing or cycles are invoked.

## 3. Finite metric comparison, including the branch-vertex chord

First take target labels at rail nodes. In an ordinary interior page of the same original edge, the two successive gate ordinates are opposite signed multiples of its single \(n_e\). Accordingly replacing them by their signed lower lips only decreases that leg length. Its length with those heights is
\[
 \sqrt{|x_i-x_{i+1}|^2+\delta_e^2\left(\frac{G_e(x_i,s_{e,i})+G_e(x_{i+1},s_{e,i+1})}{2}\right)^2},
\]
and an adjacent leg from the zero rail uses the one gate value with half-span \(\delta_e/2\). A straight leg in an original vertex page between two different incident edge gates need **not** remain minimizing after lowering both heights; do not use that monotonicity. Instead use the following uniform comparison in both directions.

* For the upper bound sample actual near-minimizing target paths, monotone along each edge, at all intervening half-cell levels, and put the contacts exactly on their lower lips. On each side of an original vertex \(v\), the limiting path uses the same \(x_v\) in its shared fibre. Replacing its two sampled endpoint legs through \((x_v,0)\) by the actual Euclidean chord between the two sampled gates can only decrease their sum. Thus the candidate constructed path is no longer than the sum of the sampled per-edge costs.
* For the lower bound take a minimizing **actual** Euclidean route in the controlling product. At an original vertex between \(p=(x,u n_e)\) and \(q=(x',u' n_f)\), the actual chord costs at least \(|x-x'|\). For comparison with the target, split this leg through the auxiliary zero-rail point \((x,0)\), using the lower lip magnitude \(b_p=\delta_e G_e(x,s_{e,i})/2\) on the first gate and \(b_q=\delta_f G_f(x',s_{f,j})/2\) on the second. The comparison cost satisfies
\[
 b_p+\sqrt{|x-x'|^2+b_q^2}\ \le\ |x-x'|+b_p+b_q
 \ \le\ |p-q|+M(\delta_e+\delta_f)/2.
\]
This split has exactly the same horizontal variation \(|x-x'|\) as the unsplit chord. On remaining same-edge interior legs and terminal half-legs simply lower heights, which does not increase those costs. This argument does not suppose that an actual route crosses a vertex zero rail or that its gate height minimizes each absolute ordinate individually.

The resulting scalar-phase leg comparisons on each edge are those already used in the continuous warped-strip theorem, now with \(\mathbb R^m\) horizontal components. For lower error, draw the piecewise-linear horizontal interpolation at the same sampled \(t\)-levels; this is legal in the convex \(I\). For upper error, on each cell use the integrated vector \((\int \dot x,\int G_e\dot t)\) and Minkowski, with \(\dot t\ge0\) after orienting the route. In either direction the second-component discrepancy is bounded by \(\Delta\omega(V_{\rm cell}+\Delta)\), where \(\Delta\) is the full or half-span and \(V_{\rm cell}\) the appropriate horizontal variation. The sum of these variations is uniformly bounded by a finite route-length upper bound: in the upper direction use a sufficiently short target path; in the lower use the actual product minimizer whose cost is bounded by a sampled horizontal-then-tree trial. Vertex splitting did not increase its summed horizontal variation. With \(L_*\) the total edge length in the finite subtree, \(V_*\) a common such bound, and \(\delta=\max_e\delta_e\),
\[
 \text{edge-cell comparison error}
 \ \le L_*\,\omega(\sqrt{\delta}+\delta)+2MV_*\sqrt{\delta}.
\]
Use \(\omega\le2M\), splitting at \(V_{\rm cell}=\sqrt\delta\). The original vertex costs add at most \(M\delta\) per actual visited vertex to the lower estimate and none to the upper. The number of such vertices is bounded by the fixed finite subtree size. This proves convergence of all desired distances simultaneously, including pairs spanning several branch vertices. If any label shares its exact rail node with another, use the correct pure Euclidean row.

Round arbitrary target side phases to the nearest rail node in their own edge (allow actual boundary vertices), leaving \(x\) unchanged. This changes a target point by at most \(M\delta/2\), and any pair by at most \(M\delta\). Thus for every finite target menu and every tolerance there is **one** genuinely jointly priced finite approximation assembled in the same admitted field, not a separate optimized field or metric host for each path. Any compact-aperture or control choices are made after choosing the whole finite menu.

Finally the target is separable: choose countably many dense coordinates inside each countably enumerated edge and vertex fibre, using local positive continuous length comparison. The fixed-field finite-approximation/completion criterion R143b gives one compatible realization for its exact distance and completion.

As a check, if \(G_e\equiv1\) on every edge, the target is precisely the usual \(\ell_2\) product \(\mathbb R^m\times T\) (with the completion as appropriate). The lower bound follows by Minkowski and total tree travel; the upper bound uses the straight horizontal segment and the unique tree route at the same normalized speed. This particular product is obtained by the above actual geometrically priced tree-of-flats, not by assuming that arbitrary products of two separately priced CAT(0) factors are priced.

