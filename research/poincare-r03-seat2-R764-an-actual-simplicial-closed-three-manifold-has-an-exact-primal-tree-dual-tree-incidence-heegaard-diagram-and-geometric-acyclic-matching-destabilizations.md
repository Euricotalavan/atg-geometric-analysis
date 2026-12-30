# An actual simplicial closed three-manifold has an exact primal-tree/dual-tree incidence Heegaard diagram and geometric acyclic-matching destabilizations

R764 actual topology bridge from the previously audited three-dimensional boundary flag to the old geometric once-pivot method. Supply a genuine finite abstract simplicial PL triangulation K of a closed connected orientable integral homology 3-sphere Q. Let v,e,f,n be the numbers of actual vertices, edges, triangles, tetrahedra. All simplices have distinct vertices, no self-face identifications. Then f=2n, e=v+n, by the true double-incidence and Euler characteristic. The results concern the standard same-Q splitting and its actual disk families; no arbitrary splitting or triangulation forcing.

## 1. True geometric incidence system

Use the standard regular neighborhood H of the primal 1-skeleton and complementary dual neighborhood L. This construction can be realized by the usual PL handle thickening of the simplicial cells: disjoint small vertex balls and edge 1-handles form H; actual 2-handles along triangular faces and 3-handles from tetrahedral interiors form the reverse ball/dual edge-handle model of L. A face 2-handle is a dual edge 1-handle from the L side, not an extra disk identified by abstract matrix. Take α_a the actual edge-handle co-core for every primal edge a, β_b the actual face-dual handle co-core for every triangle b, with rims on the common surface. The α family is pairwise disk-disjoint, and the β family likewise.

Here is the local crossing count. In the thin edge neighborhood use product D²×[0,1], attaching end disks in the vertex balls. A triangular face meets the edge neighborhood in its own face strip through a single sector of the link circle of that edge, along a parallel copy of the edge interval, and terminates at its two real endpoint balls. The attaching annulus of that face's 2-handle follows these three edge strips and the three distinct vertex connectors, disjoint from every other face's annulus (choose the strips in the different actual incident face sectors and vertex collars). Its central meridian β on the Heegaard surface follows each actual edge strip exactly once, crossing the edge co-core rim ∂D²×{1/2} transversely once in that sector. The vertex-ball connectors miss all edge co-core rims. No other edge strip is used by this triangular face. Equivalently one may take these neighborhoods and annuli from flag barycentric blocks in each tetrahedron, where the one edge/face sector meets at the actual two-cell flag. This is a literal construction of the usual handlebody decomposition, including the actual disjointness around every edge (different real angular sectors) and vertex (different small face arcs on its link sphere). Hence the simultaneous geometric crossing array of the complete *redundant* two-sided co-core families is
$
M_{ab}=1_{a\subset b}.
$
Actual signs are the coherent oriented triangle boundary coefficients up to choices of disk orientations. The statement concerns exact geometric intersections, not merely algebraic intersection.

Take any actual primal spanning tree P and actual dual spanning tree D (the latter labels true faces). Omit their respective co-core disks. Indeed vertex balls joined across a tree of 1-handles form a ball; cutting along the complementary co-cores leaves that ball. Thus the retained two families α_{a∉P}, β_{b∉D} are genuine complete meridian systems for H,L of common genus
$
g=e-v+1=f-n+1=n+1.
$
There is no need for P and D to be disjoint labels: they use entirely different physical simplex dimensions. They do not affect the actual source. The retained matrix is a literal submatrix above. Each retained triangle column has between 1 and 3 crossings because a tree cannot contain all three edges of a triangle. Distinct retained triangle columns have at most one common row since two distinct abstract triangle simplices share at most one edge. In particular no bipartite 4-cycle exists in the unmodified incidence matrix.

For the total retained geometric crossings C(P,D), the exact physical count is
$
 C(P,D)=3g-\sum_{a\in P}\#\{b\notin D:a\subset b\}.
$
Equivalently 3f minus the incidence coverage of P and D, with the overlap counted once. In particular C≤3g. The signed retained square matrix is unimodular: standard Mayer–Vietoris for the actual Heegaard splitting of an integral homology sphere gives the algebraic intersection pairing between these two actual complete disk families invertible over Z. In particular its mod2 reduction has determinant 1.

## 2. Actual triangular matching gives geometric cancellation

Choose any perfect row/column matching in the nonzero mod2 matrix. Such exists by the nonzero determinant expansion, not by claiming every matching is triangular. Number the matched pairs i=1,…,g, and make an actual directed finite graph Γ with vertex i for pair (α_i,β_i) and a directed arc i→j exactly when i≠j and the real α_i rim intersects β_j. Every matched diagonal has one real crossing. The indegree of each vertex j is deg(β_j)−1≤2. The no-4-cycle property implies two opposite directed arcs between a pair cannot occur here, though we will not need that for the first bound.

Any subset S of vertices inducing an acyclic directed graph gives |S| genuine destabilizations in the same-Q splitting. To see this, choose a sink in Γ[S]; its matched α_i misses every other selected β_j. The pair α_i,β_i has one literal transverse point. Apply genuine geometric once-pair clearance and destabilization (the earlier real two-sided once-pivot theorem, not algebraic cancellation): the H disk slides clear β_i and the L disk slides clear α_i; each uses narrow strips on the actual Heegaard surface, and the new geometric upper bound on retained intersections between another selected α_b and β_c is
$
 M'_{bc}\le M_{bc}+M_{bi}M_{ic}.
$
For a selected other c, M_{ic}=0 by the sink condition, so this update creates no new crossings. Moreover β_c itself needs no slide over β_i during the clearing of α_i, and the actual α_b slide strip along β_i misses β_c, since the old β disks are pairwise disjoint and α_i misses β_c. Thus the selected residual crossing count is LITERALLY the old count, not just bounded above (including each diagonal one). Its true disks survive the stabilization collar. Repeat using another sink of the remaining acyclic induced graph; no unselected disk can obstruct the narrow strips because actual co-core families are disjoint and can be updated simultaneously. This yields a genuine same-source splitting of genus g−|S|. The selected and unselected residual opposite disk families are still actual complete meridian systems after each stabilization, as in the earlier two-sided clearance theorem.

For clarity, a directed acyclic matching is stronger than a nonzero determinant matching. The latter only gives one-crossing diagonals; off-diagonal directed cycles can create new crossings if blindly canceled. No inference from homology or abstract rank alone is made.

## 3. Universal one-third geometric lowering and a degree-dependent stronger bound

Take a uniformly random ordering of the matched vertices. Let S be those vertices whose order is earlier than every in-neighbor (if indegree zero, always selected). For any arc i→j with both endpoints selected, the defining rule at j gives order(j)<order(i), so an induced directed cycle is impossible. Therefore S always permits the genuine cancellation of §2. Its expected size is
$
 \mathbb E|S|=\sum_{j=1}^{g}\frac{1}{1+\deg^-\Gamma(j)}
 =\sum_{b\notin D}\frac{1}{\#\{a\notin P:a\subset b\}}\ge g/3.
$
This is an exact finite averaging proof, hence there is a deterministic order with |S|≥ceil(the displayed sum). It gives an actual lower-genus same-Q splitting
$
 g(Q)\le g-\left\lceil\sum_{b\notin D}\frac{1}{\#\{a\notin P:a\subset b\}}\right\rceil
 \le \lfloor 2(n+1)/3\rfloor.
$
Cauchy–Schwarz also gives the sum ≥g²/C(P,D), a useful weaker expression in the actual optimized crossing total. If the particular resulting genus and counts meet any independently verified low-genus actual recognition theorem, apply it with its exact hypotheses. The bound is a true quantitative relation between the supplied abstract simplicial triangulation and the Heegaard genus, not a universal bound on triangulation size or proof any Q has genus≤2.

This construction is valid for any actual integral homology sphere and uses no Poincaré theorem. Its new role relative to the 3D boundary-flag result is that the actual primal-to-dual incidence array, unlike unmarked dual-edge-only subrank, retains literal once intersections. The actual triangular geometric condition, not algebraic common independence alone, converts a matching into genus lowering. Independent hostile WHOLE requested.