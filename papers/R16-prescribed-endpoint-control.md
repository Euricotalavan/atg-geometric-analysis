# R16 · Prescribed-terminal calibration on the cross-polytope sphere

[R15](R15-exact-pachner-peak.md) gives an exact weighted barrier if the terminal labels are free. Here the destination is specified before the search. For the unit cross-polytope boundary with eight fixed labels and no vertex insertion, every five-label destination is reached with exact minimal tetrahedron peak 17 and exact minimal Euclidean edge-cost increase 2. Counting each edge with unit weight instead gives exact increase 1. The exact shortest route has length seven or nine, depending on the terminal labels.

## Two cases and shortest paths

A five-label set contains either one or two full opposite pairs. Permuting pairs and swapping their endpoints makes each class a single orbit, of size 32 or 24. For one full pair the certificate from R01/R15 finishes at \(\{0,1,2,3,7\}\), runs seven moves, and has tetrahedron counts \(16,17,16,15,12,11,8,5\).

For two full pairs, use the following nine moves, writing \(S:U\) for replacing the closed star of \(S\) by the inverse star with core \(U\):
\[
 023:15;\quad 23:145;\quad 03:156;\quad 3:1456;\quad
 127:04;\quad 27:045;\quad 06:157;\quad 6:1457;\quad 7:0145.
\]
The terminal complex is the boundary on \(\{0,1,2,4,5\}\) and the tetrahedron counts are \(16,17,16,15,12,13,12,11,8,5\). To see optimality in length, write \(p,q\) for the numbers of \(2\to3\) and \(3\to2\) moves. Only \(4\to1\) deletes vertices, so exactly three such moves occur. The change of tetrahedron count is \(p-q-9=-11\); hence \(q=p+2\) and the length is \(2p+5\). Every terminal full opposite pair needs an edge that is absent initially, and only \(2\to3\) adds an edge. Thus \(p\) is at least the number of full pairs, proving both length lower bounds.

## Peak controls and limits

All first moves are \(2\to3\) by R15, forcing a peak of at least 17 tetrahedra and adding an opposite edge of Euclidean length 2 (or unit edge-count cost 1). All later steps of the seven-step representative only delete edges. In the nine-step representative the two insertions are \(15\) and \(04\); six existing cross-pair edges are deleted between them, each of length \(\sqrt2\). The second insertion therefore does not exceed the first peak for either weighting. Symmetry preserves both Euclidean and unit edge weights, proving the peak results for every endpoint. Arbitrary asymmetric edge weights with prescribed terminal labels are not covered.

The [finite JavaScript checker](../experiments/check_pachner_fixed_endpoints.mjs) replayed the two representative certificates under all 384 label symmetries each, checking 6,144 transitions and the 56 distinct endpoints. This is a calibration fixture for future topology experiments, not an improvement on general 3-sphere recognition or a Lean check of the nine-step path. [Burton](https://arxiv.org/abs/1011.4169) previously studied simplification path length and excess tetrahedron count in a more general triangulation model.
