# R19 — The triangle star and global face counts do not determine 2→3 legality

**Claim.** Even for labeled triangulations of the same PL \(S^3\), with the same vertices and the same \(f\)-vector, the closed star of a given triangle need not determine whether a simplicial \(2\to3\) move is legal. The control concerns abstract simplicial complexes, not face-paired generalized triangulations. For background on ordinary Pachner moves, see [Mijatović, §1](https://arxiv.org/pdf/math/0008107#page=2).

Let \(F=012\). The two tetrahedra in its closed star have vertex sets \(0123\) and \(0124\). Their union is a ball, and the alternative triangulation of this ball relative to its boundary consists of \(0134,0234,1234\) and has interior edge \(34\). The move is simplicially admissible exactly when \(34\) is not already an edge of the ambient complex: when it is absent, no simplex of the replacement containing \(34\) can already occur outside the old ball. Without that absence, the new interior edge would identify with an existing exterior edge (or already-occupied replacement simplices). Thus the star exhibits the local ball but not the complementary-edge membership query.

## Small and matched controls

Start with \(A=\partial\Delta^4\) on vertices \(0,\ldots,4\). The edge \(34\) exists but is not part of the closed star of \(F\). Stellar subdivide it with vertex \(5\) to form \(B\). Neither tetrahedron of the star changes, and the new triangulation lacks \(34\). The move is forbidden in \(A\) and allowed in \(B\).

A stronger pair holds global counts fixed:

1. Starting from the same \(A\), stellar subdivide tetrahedron \(0134\) at vertex \(5\), then tetrahedron \(0135\) at vertex \(6\). Neither step meets the interiors of the two tetrahedra at \(F\). In the resulting seed, the two edges \(34\) and \(35\) each have degree four. For example \(34\) has incident facets \(0234,0345,1234,1345\), and \(35\) has \(0345,0356,1345,1356\).
2. Form \(C\) by stellar subdividing \(35\) with the label \(7\). This leaves \(34\) present. Form \(D\) by instead subdividing \(34\) with that same label. This eliminates \(34\). The vertex sets are identical, the star of \(F\) remains identical as a labeled subcomplex, and the two \(f\)-vectors are both \((8,23,30,15)\).
3. All these stellar subdivisions are explicit subdivisions of simplices, so they preserve the PL sphere. The edge test forbids the move in \(C\) and permits it in \(D\).

Consequently a rule seeing only these inputs cannot simultaneously be sound and complete for this local move legality, even with the promise \(\pi_1=1\). This does **not** rule out a sound incomplete rule, data including a global edge index, a larger local neighborhood, other moves, or the larger Poincaré program. It says precisely what additional combinatorial datum this move must query; it does not construct a move from simple connectivity.

The [replay script](../experiments/check_pachner_closed_star.mjs) computes the facet lists, both decisions, the new edge link in the small positive case, and the matching \(f\)-vectors. Executed in V8; the PL-topological argument above is mathematical and was not formalized in Lean.

Lean status: [CI run 50633848301](https://github.com/Euricotalavan/atg-geometric-analysis/actions/runs/50633848301) checked three Boolean finite certificates without axioms: the matching vertex lists, face counts and closed stars, the opposite-edge contrast, and the replacement/output data. The mathematical PL justification of these checks is not a Lean theorem.
