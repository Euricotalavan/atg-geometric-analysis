# R824 — Portable group-geometric surgery tools

**Parent:** [R823](R823-weighted-two-core-minima-and-fusion-connector-geometry.md), commit 6c8ec5dfd44d0ada76b65f7718d104510778af2e.

**Status:** Five independently cross-reviewed analytic notes. This release isolates the reusable proofs from their chart-specific applications; some note filenames preserve their original research labels. The finite distance-eight arithmetic slices were replayed, but not the full published interval computation. No new Lean theorem or independent Poincaré proof is asserted.

## 1. Dense representations of genuine rational fillings

For an oriented SU(2)-cyclic integral homology sphere and a genuine knot with irreducible boundary-incompressible exterior, the actual reduced nonzero rational filling of slope p/q, q>0, has at least max(0, q − floor(|p|/2) − 1 − B(p,q)) pairwise distinct peripheral-conjugacy classes of dense SU(2) representations. Here B is the finite subgroup boundary-pair count in the note, with B≤9. The proof uses the primary essential pillowcase curve theorem, then excludes boundary values admitting proper closed-subgroup images. The result concerns the rationally filled manifolds, not nontrivial representations of the original SU(2)-cyclic source.

## 2. Peripheral lattice and exceptional distances

For a known finite-volume orientable one-cusped hyperbolic interior with maximal cusp group P, if every nonzero vector of a subgroup K<P has length at least six, P/K injects into the actual group quotient by the normal closure of K. The proof uses a minimal singular planar relation and Agol's genuine singular cusp-length theorem; K need not be a primitive slope or a covering lattice.

A separate proof-inspection of the published Lackenby–Meyerhoff geometry isolates the group-exceptional distance bound eight: for two actual slopes whose closed filling groups are finite or contain a copy of Z². It invokes the independent infinite word-hyperbolic group conclusion and checks the finite arithmetic slices. This is not a rerun of the full interval computation and does not use closed hyperbolization to recognize an unknown simply connected manifold.

Under the more specific assumptions b₁(M)=1, actual irreducible simply connected α-fill, actual irreducible toroidal β-fill in which all incompressible tori are isotopic to one separating torus, and a non-Seifert complementary bank, the real characteristic-subsurface and fat-vertex disk graph yields Δ(α,β)≤5. Without those hypotheses only the separately established applicable bound may be used.

## 3. Strict decrease of relative simplicial volume

Any ordinary nonempty partial or multiple Dehn filling of a known finite-volume orientable hyperbolic interior strictly decreases relative simplicial volume. The argument takes genuine high-cone surgery, a finite manifold cover of the resulting hyperbolic orbifold, and the actual branched degree map to the specified ordinary filling. It uses the elementary degree inequality and strict geometric volume decrease without classifying the unknown ordinary filling. This is a standalone proof of an existing mathematical fact, not a priority claim.

## Notes

- [Dense SU(2) characters on actual rational fillings](poincare-r03-seat3-R824-an-actual-essential-pillowcase-loop-forces-at-least-denominator-minus-half-numerator-minus-ten-distinct-dense-su2-characters-on-genuine-rational-surgeries.md)
- [Distance at most five for the specified separating surgery torus](atg_r825_an_actual_minimal_separating_surgery_torus_with_a_nonseifert_side_has_distance_at_most_five_from_a_simply_connected_filling_by_the_true_tight_subsurface_disk_graph.md)
- [Peripheral-lattice injection via the singular six theorem](atg_r825_a_genuine_finite_peripheral_lattice_killed_in_a_hyperbolic_bank_has_a_short_actual_vector_by_the_singular_six_theorem_and_the_coprime_annular_row_has_only_one_short_direction.md)
- [Group-exceptional distance eight, extracted from the actual geometric proof](atg_r823_the_actual_group_exceptional_distance_eight_bound_in_the_lackenby_meyerhoff_proof_needs_no_poincare_conjecture_and_excludes_the_large_winding_annular_row.md)
- [Strict relative simplicial volume decrease under nonempty hyperbolic bank filling](poincare-r03-seat2-R824_every_actual_nonempty_dehn_filling_of_a_known_finite_volume_hyperbolic_bank_strictly_decreases_relative_simplicial_volume_by_a_genuine_high_cone_finite_cover.md)

## Scope

These self-contained statements are prerequisites or tools for subsequent actual marked applications, not a classification of every hypothetical simply connected source. No particular marked application whose separately required dependencies are unpublished is included in this release.
