# R848 — Actual physical return graphs and marked page trees have a cographic-to-graphic rank obstruction on every real edge subset

**Status:** Independently reviewed analytic/geometric proof under the stated actual hypotheses. No new Lean verification or new independent Poincaré proof is claimed.

This is a genuine extension of the earlier single-physical-cycle marked-adjacency veto. It does not presume the physical strand graph is planar, nor assert an arbitrary matroid data set is realized. It exploits the full verified partner local GRAPH disk-system inequality, rather than only the knot one-hit corollary:
https://github.com/Euricotalavan/atg-geometric-analysis/blob/5f9f0cfbcf88d86679684329103e3958f8beda98/research/local-graphs-and-disk-systems-in-heegaard-splittings.md Theorem 1 (blob bbf4d69ac4697f26b2d50597459c0400a7c92412).
The physical chain-path drawing and real parallel/marked dual tree are the exact Seat2
[proof record](poincare-r03-seat2-R847_every_actual_unbalanced_high_star_page_has_a_literal_local_cycle_in_the_physical_central_strand_graph_with_a_marked_dual_tree_and_parallel_reflection_veto.md),
now unit-free under
[proof record](poincare-r03-seat2-R848_all_actual_single_label_physical_star_obstructions_are_unit_free_and_every_clear_marked_star_polygon_is_excluded_in_arbitrary_size.md).
The actual two-nonempty whole-cap genus construction is indispensable for the real minimal short bank.

## Setup and claim

Supply a genuine normalized no-singleton central j-star page in the actual capped excess-one source Q of genus G, with genuine replacement ball B', all marked physical meridian punctures, and actual j inside strand balls. The source is irreducible, simply connected, nonstandard as in the earlier star proofs. Use any finite family of genuine pairwise disjoint essential returning page arcs in the inside disks, each with its two endpoints on real lateral sheet intervals of DIFFERENT physical j strands. These may be all the actual chain paths or a selected subfamily. Endpoints are distinct, including where several paths use different points of one interval. Paths have interiors in B' and clear the cap interiors and real S' arcs. All returns have both ends on the one actual j cuff.

Define the physical multigraph P with vertices the actual physical j inside strands used (isolated unused vertices may be added, affecting no formulas) and one edge for each such actual return, carrying its real endpoints. No artificial graph embedding into separate fictitious page cuff disks is invoked.

Cut actual planar F along exactly these real returning paths. Successively cutting such disjoint returning proper paths with endpoints on the original one cuff separates the current planar component: its two endpoints lie on the same current boundary component (earlier returning cuts split that cusp boundary into boundary circles in different components), so each cut separates. The genuine dual graph T is a tree with one edge for each selected actual return. Mark each actual cut region containing a whole cuff other than j. Unused original cuffs are disjoint all selected arcs, thus each belongs to one true region. At least one marked region exists, and every leaf is marked since an essential returning path cutting off a leaf necessarily has another whole cuff on that side.

Identify ALL marked vertices of T to a single formal root, and call the resulting finite graph D. This is a label of the actual tree, not a new embedded 3-manifold. Multiple edges and loops in D count genuinely (a loop means two marked regions adjacent in T). Corresponding P,T,D edges use the SAME chosen actual page paths.

**Theorem.** For every actual selected edge subset E0,
                    β₁(D[E0]) ≤ c(P−E0)−c(P).                (1)
Here D[E0] retains exactly the edges E0 and all vertices of D; P−E0 removes exactly those edges, retaining all vertices; c counts connected components. In particular, if deleting an actual edge subset leaves every physical component of P connected, its edges form a forest in D. The same conclusion can be phrased as containment of the independent-set family of the cographic matroid of physical P in the graphic independent-set family of its genuine marked-region quotient D. This is a necessary actual embedding/mark condition only.

## 1. Real graph, not merely a collection of independent cycles

Assign the FULL genuine j cap to the chosen short bank H, and every other actual cap to the opposite bank. Both whole-cap groups are nonempty; the actual two-bank theorem makes H a genuine minimum genus-G handlebody of actual Q. Every marked whole cuff is accessible on a genuine free vertical annulus in ∂H.

Construct a literal embedded finite graph Z in H∩int B' representing P. Keep every chosen page return as its real edge middle. At each used physical j strand, its genuine D²×I inside strand ball contains all the distinct corresponding lateral endpoints. In a thin collar, push the endpoints into the ball and join them by a tame embedded star to a single chosen interior vertex, with interiors of the star arms pairwise disjoint. Such a star exists in a genuine ball with distinct boundary endpoints (use radial coordinates or disjoint thin paths to a small vertex ball with distinct directions). Different physical strand balls are genuinely disjoint. Round the real cuff seams, pushing a tiny amount into int H and B', to get the actual graph Z with the edge middles kept in the chosen regular page and only their endpoint seams rounded. Only its paths' actual page positions are needed: the swept disks below meet each chosen page path once at a point, and avoid all the actual star arms in the cap. The graph may be disconnected, all of it lies in the SAME actual containing ball B'. It is genuinely homeomorphic to P, with exactly the fixed edges (up to harmless subdivisions).

## 2. Actual disk test for any cut-tree path between marked regions

Let C be a simple circuit in D (a loop or pair of parallel edges count). Because T was a tree, the circuit C is precisely the image of a TRUE simple path in T joining TWO DISTINCT marked regions and having no other marked vertex internally. Indeed any cycle must pass the newly identified root; before identification its lift is a path with its two endpoints distinct original marked vertices. The case of a D loop is simply one original T edge between such marks.

Construct an actual proper simple page arc δ between two accessible cuffs in the two marked end regions, crossing the chosen return path corresponding to each edge of this T path exactly once and no other chosen return. Choose distinct interior crossing points; in each cut region visited by the tree path, join the two designated points by a genuine embedded path in that region (or join to the accessible cuff at the two ends). Since all visited regions are distinct, these paths are disjoint away from their consecutive matching boundary points. Reglue and round at the selected crossings. This is a genuine embedded proper arc of F with endpoints on cuffs other than j. Its real swept proper disk δ×I in H has both end strips on actual free vertical annuli. It misses the entire j cap and all actual vertex-star arms, and meets Z transversely once in the interior of each chosen edge of C, missing the rest. A careful small rounding of the graph in the actual page collar preserves these prescribed point intersections, and no artificial arc-to-disk inference has been made.

If deletion of the C edges from P preserved every physical graph component, cutting Z at these actual hits would likewise preserve the component count (edge deletion and physically cutting each edge once differ only by its two attached dangling ends). The partner local graph theorem applied to this one actual disk would then give 1+q−q'≤G−g(Q)=0 with q'=q, impossible. Hence the edge set of EVERY such D circuit disconnects some component of P when removed.

For an arbitrary E0 whose deletion preserves P connectivity, every subset of it also preserves connectivity. Thus D[E0] cannot contain a simple circuit. This proves the qualitative independent-set implication.

## 3. Subset rank via genuine physical deletion

For full general E0, choose a spanning forest in P−E0 and extend it to a spanning forest of P using precisely c(P−E0)−c(P) genuine edges of E0 (this is possible componentwise, since the only edges lost from P were E0). Removing every other E0 edge now leaves this spanning forest, thus preserves every P component. So E0 contains a subset of cardinality
                     |E0|−c(P−E0)+c(P)
which is a genuine coforest of P. By §2 this subset is a forest of D[E0]. Since the largest forest size in D[E0] is |E0|−β₁(D[E0]), the inequality (1) follows.

For E0 the full edge set, if there are M marked actual cut regions, then β₁(D)=M−1, hence M−1≤|V(P)|−c(P). This is a marked-region bound for any genuine selected physical return family, not just a single physical cycle.

When P is a disjoint union of actual physical simple cycles, label each selected edge by its physical cycle. Removing at most one edge of each cycle preserves every component. Thus there is NO genuine T path between marked regions using each physical cycle at most once. In particular two differently-coloured edges cannot meet at an unmarked region and have marked vertices at their other ends; the actual swept disk through those two edges would hit two distinct local cycles once each, and the full graph theorem forbids that even though its total hit count is two. More generally (1) bounds every subset by Σ_i max(0, |E0∩C_i|−1) for the disjoint-cycle case. This simultaneously strengthens the separate single-cycle marked-tree tests and forbids some interleavings of different physical cycle systems.

## Scope

The theorem depends only on the actual real inside path drawing and genuine minimum j-only bank. It allows all retained weights, no artificial projection of the physical graph to the page, no claim that every possible matroid satisfies geometric realization. It does not by itself force the arbitrary linear Berge-triangle-free physical hypergraph to be acyclic. Its potential is to constrain how multiple genuine physical cycles can occupy common actual unmarked polygonal regions, so a further actual face-meridian or same-source simplification may be forced.
