# R01. Edge-wire costs, bistellar barriers, and the 3-sphere benchmark

**Research note, not a claimed alternative proof.** We test a literal specialization of the geometric wire cost in OpenAI's [Arithmetic Tensor Geometry preprint, §1.1](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf). The underlying 3-manifold theorem is already known by [Perelman's work](https://arxiv.org/abs/math/0307245). The statements below are elementary deductions and controls, not priority claims.

## 1. Fixed-boundary obstruction

Use a distinct auxiliary planar point for each vertex of a triangulation K. Attach one r-dimensional diagonal tensor to the endpoints of each edge and tensor the factors, grouping factors by vertex. For r≥2 the cited wire cost of this explicit factorization is

    W(K) = (log₂ r) Σ_{uv∈K¹} |x_u−x_v|.

This is the cost of the specified tensor product, not a statement about all optimized encodings. In a legal 2→3 bistellar move, the old edge set is retained and exactly the edge between the old apices is added. Hold all five marked positions fixed. Then the new cost exceeds the old by (log₂r)|x_3−x_4|>0. Both sides are triangulations of the same ball relative to its boundary. Consequently this direct cost is not a PL invariant, even in a fixed-boundary comparison. Planar placement is auxiliary; the original theorem is not a claim about 3-manifold invariance.

## 2. An elementary barrier and a positive certificate

Let K be the boundary of the 4-dimensional cross-polytope, the join of four 0-spheres. Its tetrahedra select one vertex from each opposite pair. There are 16. A vertex belongs to eight tetrahedra; an edge belongs to four. The link of any edge is a square, and the link of any vertex is the octahedral 2-sphere. Therefore neither a 3→2 nor a 4→1 Pachner move is possible at the initial triangulation, even though it is already a 3-sphere.

Name the four opposite pairs (a,A),(b,B),(c,C),(d,D). In [s|u], replace s*∂u by ∂s*u, checking the whole star of s and that u is not already a simplex. The following finite path reaches the boundary of the simplex on {a,b,c,d,D}:

    [ABC|Dd], [AB|Dcd], [AC|Dbd], [A|Dbcd],
    [BC|Dad], [B|Dacd], [C|Dabd].

Its tetrahedron counts are 16→17→16→15→12→11→8→5. The Python face-set checker verifies the finite star conditions and endpoint. The topology-preserving meaning of the operation uses [Pachner's established result](https://www.sciencedirect.com/science/article/pii/S0195669813800807); the numerical replay alone does not formalize that result.

## 3. A separate information-loss check

The untwisted flat-edge state sum with target finite group G, normalized by |G| to the power minus the number of vertices, evaluates to |Hom(π₁M,G)|/|G|: after fixing a rooted spanning tree each based homomorphism has |G|^(v−1) labellings. For finitely many preassigned groups, a prime p coprime to every group order gives the lens space L(p,1) the same outputs as S³, because any image of its order-p generator must be trivial. This only refutes that finite family of tests and does not refute a proof beginning with an independent hypothesis of simple connectivity. The finite-gauge-theory baseline is [Dijkgraaf–Witten](https://doi.org/10.1007/BF02096988).

## 4. What would actually move the project forward?

For geometry, determine when a length functional based on these finite wire costs is stable under controlled subdivision and changing the local directions of a mesh. Fix normalization before testing; compare rotated meshes and include an anisotropic negative control. For topology, require an explicitly checkable operation on the marked gluing data, not merely a scalar similarity to S³. A certificate for the example above, an invariant, and a theorem guaranteeing the existence of a certificate on every simply connected input are three different things. Nothing here establishes the last.

## Verification

Run `python3 experiments/check_pachner.py` from the repository root. The finite certificate passed, including local star equality, absent new simplex, and terminal facets. `lean lean/PachnerToy.lean` is the corresponding Lean check for finite data (not for the geometric interpretation). **Lean verified:** [run 50572978961](https://github.com/Euricotalavan/atg-geometric-analysis/actions/runs/50572978961) used Lean 4.19.0 on source commit `6d62a11c4acf877b87a9fbf5b0794eb5d41d9fca`. `#print axioms` reported no axioms for each of `facet_count`, `vertex_incidence`, `edge_incidence`, and `checked_chain`. These are finite combinatorial theorems about the encoded data, not a formalization of ambient PL topology or the analytic claims in R02.
