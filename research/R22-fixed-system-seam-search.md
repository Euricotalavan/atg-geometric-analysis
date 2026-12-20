# R22 — Finding a four-crossing seam from a cellular cut diagram

A finite search for the additional geometric premise in [R21](R21-verified-seam-criterion.md). It is complete **for the given disk system and the given embedded curves** under the stated disk-face condition. It neither recognizes every \(S^3\) diagram nor asserts that a seam exists for a simply connected input.

## Input and output

Let \(\alpha_1,\alpha_2\) be the boundaries of a given complete disk system in the \(A\) handlebody. Cut the genus-two surface along those curves to obtain the four-holed sphere \(P\) with labeled hole pairs \(\alpha_1^\pm,\alpha_2^\pm\). The transverse \(B\)-disk boundaries \(\beta_1,\beta_2\) become disjoint properly embedded arc segments in \(P\). Assume these segments cut \(P\) into disks. Retain incidences, the cyclic boundary order in each cut-open disk, the two distinct banks of each segment, and the hole labels. If a \(\beta\) circle is wholly inside \(P\), it is outside this input model. A seam is required to avoid the specified \(\alpha\)'s, cross each \(\beta\) twice with alternating colors, and separate the two hole pairs in \(P\).

## Finite exhaustive search

Let \(m_i\) count segments of \(\beta_i\) in \(P\). For each of four ordered seam crossings, in color order \(1,2,1,2\), choose a segment of the corresponding color. Enumerate both relative orders when two crossings of that color lie on the same segment. This gives \(m_i(m_i+1)\) records for that color. Choose which bank the seam exits at each crossing, a factor of at most \(2^4\). Thus there are at most
\[
16m_1(m_1+1)m_2(m_2+1)
\]
raw records. A missing color immediately rejects.

For each record:

1. Choose distinct interior points on each indicated segment in the prescribed order; replace each by its two cut-open boundary copies. These are different copies even when both banks belong to one face. Pair the outgoing bank of each crossing with the incoming bank at the next crossing in the cyclic seam order.
2. Reject if a pair's two pins are on different faces or if two prescribed arcs in one disk have alternating endpoints on its boundary. Otherwise draw disjoint chords in that disk (choose an orientation-respecting disk chart to a convex polygon). On gluing banks, the four arcs form a single embedded loop with four transverse crossings. Work in the interior of \(P\), not through any hole or boundary corner.
3. Cut \(P\) along the loop and retain it only if the two components group the holes as \(\{\alpha_1^-,\alpha_1^+\}\) and \(\{\alpha_2^-,\alpha_2^+\}\), in either order. This can be checked by cutting the face polygons along the witness chords and gluing their segment fragments with the original markings. It is not determined by crossing totals alone.

**Soundness.** Embedded chords with matching banks give the promised loop. Cap all four hole circles on the boundary of the \(A\)-cut ball to view that loop on its boundary sphere, and push one bounding disk slightly into the ball. Upon regluing the two spot pairs, each lies wholly on its own side. The pushed disk is a separating disk of \(A\), with each side a solid torus. Each \(\beta\) then restricts to one proper arc on each torus. The two arcs' four endpoints alternate, so capping and joining the respective endpoint pairs gives capped loops intersecting exactly once. Hence each pair of capped classes is an integral basis, as required in R21.

**Completeness on the stated input.** Any candidate seam prescribes the ordered segments, local pin orders, and exit banks. Sliding marked points monotonically to the chosen representatives produces the same disk chord pairings. Disjoint arcs in a disk with prescribed boundary endpoints are unique as an arc system up to a boundary-fixing homeomorphism: cut off outermost arcs successively and extend the boundary maps over the resulting disks. The face maps glue (using the same ordered pin placements on the two banks) and preserve the four labeled holes. The candidate and reconstructed loop therefore give the same hole partition. In particular the candidate's record passes all three checks.

## A real obstruction for the fixed-system restriction

Starting from the standard genus-two diagram of \(S^3\), keep the displayed \(\alpha\) system fixed and change the B curves by the boundary restriction of an orientation-preserving A-handlebody homeomorphism so that in the original free basis the two conjugacy classes become \(ab\) and \((ab)^2a\). This is a free basis, obtained by Nielsen moves (replace \(b\) by \(ab\), replace \(a\) by the square of the new \(b\) times \(a\), swap). The realizability in the handlebody follows from the surjection to \(\operatorname{Out}(F_2)\); see [Kim–Seo, §2](https://arxiv.org/pdf/2308.03710#page=5). Since the map extends on the A side, applying it to the gluing leaves the ambient manifold homeomorphic to \(S^3\).

For any seam disjoint from the fixed A system and grouping the two hole pairs, a transition between an \(a\)-labeled and a \(b\)-labeled crossing of a \(\beta\) curve forces that intervening arc to cross the seam. Free and cyclic reduction do not increase the number of such transitions: deleting an adjacent inverse pair deletes a same-color block in the cyclic color word, and the resulting direct adjacency cannot introduce more transitions than the two adjacencies it replaces. The cyclically reduced word \(ababa\) has four transitions, including the wraparound with no additional transition. Hence this \(\beta\) must meet any such seam at least four times. There is no eligible seam for this fixed A system, even if isotopy of the \(\beta\) curves is allowed. Changing the A system is not ruled out.

## Limits

When faces are not disks, noninterleaving of pins alone is insufficient to determine embeddings and the hole partition. Even the standard diagram of two corresponding dual pairs cuts the four-holed sphere to an annulus after the two bridging arcs are removed. An arc joining two points on the same annular boundary may run near either boundary interval; those choices place the other boundary on different sides. One could add complement-component data in the search, but that extension is not needed for the proposition above.

This is a combinatorial existence-and-search argument with an embedded rejection control, not a reported software implementation or a Lean verification. It distinguishes finding the extra geometric premise on one class of fixed diagrams from deriving it from simple connectivity.

## Worked input check

For the R20 input ((p,q)=(2,3)), use the two A meridians (x=1/2) in the flat capped tori. When cut open along the two basis β arcs, the two copies of the torus fundamental parallelogram have neck-corner (x)-coordinates (0,2,3,5) and (0,-3,-4,-7), respectively; the vertical lifts (x=k+1/2) cut the truncated parallelograms into strips. The small neck truncations lie in four distinct strips on each side, so gluing the four neck intervals joins disk strips pairwise. There are (6+8-4=10) disk regions, and the two β colors have 5 and 7 segments. The raw bound is 26,880; the follow-up below now enumerates it in full. The original seam supplies an accepting record. In the pin order (1^+,2^+,1^-,2^-), use exit banks right, right, left, left; reversing only the first exit puts the next paired pins in distinct faces, an exact rejection control. Two reviewers reproduced those face and endpoint checks. The follow-up is an implementation for this specific set of rational chart data, not an importer of arbitrary Heegaard diagrams.

### Exact finite replay

Run `node experiments/check_cellular_seam.mjs`. The [fixture script](../experiments/check_cellular_seam.mjs) builds the rotation system by exact rational ordering of intersections with the lifting curves, traverses the 10 cut faces, and tests all 26,880 raw records. It rejects 26,876 records for joining different disk faces. Four records pass; they are the two type-1 starting pins and two traversal directions of the same marked seam, modulo isotopy of disk arcs fixing the pins after moving to representative crossing locations. The explicit one-bank flip rejects. No record reached the interleaving or pair-separation rejection on this fixture; the interleaving predicate has a separate synthetic crossed-chord control. The finite replay was independently run in V8. It does not validate arbitrary geometric inputs or constitute a Lean proof.

[Lean CI](https://github.com/Euricotalavan/atg-geometric-analysis/actions/runs/50635177946) now independently verifies the accepted fixture's four-spot parity assignments and a deliberately inconsistent parity input, with neither declaration using axioms. This does not check chord realizability, the full 26,880 records in Lean, or the 3D disk construction.
