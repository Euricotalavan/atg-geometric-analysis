# R760 — Same-source closed hyperbolic regular completion and marked recognition

## Status

This release incorporates the independently cross-reviewed R760 work and the early R761 global topology integration: 42 mathematical notes and 59 reproducibility files. Every statement has the actual hypotheses in its individual note. The classical three-dimensional Poincaré conjecture was already proved by Perelman. Nothing here claims a new proof.

## 1. Global same-source reduction to a closed hyperbolic regular completion

**Main reduction.** Given an actual nonstandard closed orientable irreducible simply connected source with a genuine connected simple threefold presentation over a classical knot, there exists another such presentation of the SAME source whose regular S3 completion is closed hyperbolic with the finite group action geometrically conjugate to isometries. The proof uses actual branch-preserving or source-preserving torus replacements, irreducibility of the actual regular completion, graph-manifold quotient recognition, and strict simplicial-volume descent on the genuinely toroidal presentations. The geometric conclusion uses the pre-Poincaré cyclic-stabilizer orbifold decomposition theorem of Boileau–Porti, not ordinary closed atoroidal geometrization.

The exact modern inputs for small cyclic slopes and Property P are explicitly identified and their noncircular dependency routes reviewed; this is not a solely pre-2002 proof. The lower knot, axes and old marked disk can change. It neither bounds the resulting hyperbolic volume nor excludes the hyperbolic quotient case. It does not force an initial presentation with extra disk/contact marks.

[Atoroidal same-source reduction](atg_r761_every_actual_nonstandard_simply_connected_simple_threefold_source_admits_an_atoroidal_regular_completion_by_strict_simplicial_volume_descent.md) and [closed hyperbolic derivative](atg_r761_actual_atoroidal_same_source_regular_completion_is_closed_hyperbolic_by_the_pre_pc_cyclic_orbifold_geometric_decomposition.md).

An additional API-inspired, independently reconstructed result proves that every actual simple-threefold IHS singleton-disk presentation is the marked trefoil model, and a genuine finite-index-image map from its ordinary exterior to an original exterior imposes the explicit trefoil obstruction. This is a terminal rigidity result, not a construction of such a disk or a general map of exteriors.

Foundations and actual orbit cases:
- [poincare-r03-every-actual-finite-fundamental-group-regular-branched-cover-of-a-classical-link-is-spherical-by-the-star-orbit-and-true-slit-ball-reassembly.md](poincare-r03-every-actual-finite-fundamental-group-regular-branched-cover-of-a-classical-link-is-spherical-by-the-star-orbit-and-true-slit-ball-reassembly.md)
- [atg_r760_every_actual_simple_threefold_classical_link_presentation_of_a_simply_connected_source_has_an_irreducible_regular_completion.md](atg_r760_every_actual_simple_threefold_classical_link_presentation_of_a_simply_connected_source_has_an_irreducible_regular_completion.md)
- [atg_r760_actual_three_leaf_conway_torus_orbit_admits_a_same_source_equivariant_rational_tangle_replacement_preserving_the_classical_knot.md](atg_r760_actual_three_leaf_conway_torus_orbit_admits_a_same_source_equivariant_rational_tangle_replacement_preserving_the_classical_knot.md)
- [poincare-r03-an-actual-irregular-simply-connected-classical-link-cover-with-a-finite-or-known-nonhyperbolic-geometric-regular-completion-is-standard-by-orbifold-quotient-recognition.md](poincare-r03-an-actual-irregular-simply-connected-classical-link-cover-with-a-finite-or-known-nonhyperbolic-geometric-regular-completion-is-standard-by-orbifold-quotient-recognition.md)
- [poincare-r03-every-actual-simple-threefold-ihs-singleton-disk-presentation-is-the-marked-trefoil-model-and-only-trefoil-exteriors-admit-finite-index-domination-from-it.md](poincare-r03-every-actual-simple-threefold-ihs-singleton-disk-presentation-is-the-marked-trefoil-model-and-only-trefoil-exteriors-admit-finite-index-domination-from-it.md)
- [atg_r761_actual_two_leaf_free_cyclic_torus_orbit_has_a_same_source_longitudinal_replacement_or_exact_small_surgery_residual.md](atg_r761_actual_two_leaf_free_cyclic_torus_orbit_has_a_same_source_longitudinal_replacement_or_exact_small_surgery_residual.md)
- [atg_r761_no_actual_free_cyclic_threefold_leaf_torus_orbit_survives_the_generalized_smith_veto_and_non_circular_small_cyclic_surgery_dependency.md](atg_r761_no_actual_free_cyclic_threefold_leaf_torus_orbit_survives_the_generalized_smith_veto_and_non_circular_small_cyclic_surgery_dependency.md)
- [atg_r761_an_actual_single_invariant_side_exchanging_torus_is_excluded_by_the_genuine_mobius_collar_and_generalized_smith.md](atg_r761_an_actual_single_invariant_side_exchanging_torus_is_excluded_by_the_genuine_mobius_collar_and_generalized_smith.md)
- [atg_r761_an_actual_single_invariant_side_preserving_torus_admits_unbounded_long_same_source_equivariant_rational_tangle_replacement.md](atg_r761_an_actual_single_invariant_side_preserving_torus_admits_unbounded_long_same_source_equivariant_rational_tangle_replacement.md)
- [poincare-r03-an-actual-simply-connected-closed-manifold-assembled-from-ordinary-seifert-pieces-is-standard-by-a-genuine-torus-tree-and-fiber-meridian-cut.md](poincare-r03-an-actual-simply-connected-closed-manifold-assembled-from-ordinary-seifert-pieces-is-standard-by-a-genuine-torus-tree-and-fiber-meridian-cut.md)
- [poincare-r03-an-actual-irreducible-graph-manifold-double-branched-cover-of-a-simply-connected-source-recognizes-the-source-by-equivariant-tori-and-real-seifert-quotient-plugs.md](poincare-r03-an-actual-irreducible-graph-manifold-double-branched-cover-of-a-simply-connected-source-recognizes-the-source-by-equivariant-tori-and-real-seifert-quotient-plugs.md)
- [atg_r761_actual_three_leaf_free_boundary_involution_with_branch_in_its_leaf_forces_a_same_source_core_knot_replacement.md](atg_r761_actual_three_leaf_free_boundary_involution_with_branch_in_its_leaf_forces_a_same_source_core_knot_replacement.md)
- [atg_r761_no_actual_three_leaf_free_boundary_involution_with_branch_in_the_center_survives_the_regular_double_slope_veto.md](atg_r761_no_actual_three_leaf_free_boundary_involution_with_branch_in_the_center_survives_the_regular_double_slope_veto.md)
- [atg_r761_actual_six_leaf_trivial_stabilizer_torus_orbit_has_unbounded_same_source_ordinary_solid_torus_replacement.md](atg_r761_actual_six_leaf_trivial_stabilizer_torus_orbit_has_unbounded_same_source_ordinary_solid_torus_replacement.md)
- [atg_r761_every_actual_nonstandard_simply_connected_simple_threefold_source_admits_an_atoroidal_regular_completion_by_strict_simplicial_volume_descent.md](atg_r761_every_actual_nonstandard_simply_connected_simple_threefold_source_admits_an_atoroidal_regular_completion_by_strict_simplicial_volume_descent.md)
- [atg_r761_actual_atoroidal_same_source_regular_completion_is_closed_hyperbolic_by_the_pre_pc_cyclic_orbifold_geometric_decomposition.md](atg_r761_actual_atoroidal_same_source_regular_completion_is_closed_hyperbolic_by_the_pre_pc_cyclic_orbifold_geometric_decomposition.md)

## 2. Fibered residual obstruction

The actual negative-one norm-five unit row is eliminated by a marked skew Alexander specialization and unbounded integer identity. For the surviving negative-three unit row, zero diagonal derivative and constant quotient are forced; the actual all-even interior-prong configuration is ruled out using oriented return tests. Odd interior prongs remain a genuine possible branch under the stated hypotheses.

- [poincare-r03-no-actual-negative-one-norm-five-unit-support-survives-the-marked-skew-alexander-specialization-square-and-unbounded-integer-identity.md](poincare-r03-no-actual-negative-one-norm-five-unit-support-survives-the-marked-skew-alexander-specialization-square-and-unbounded-integer-identity.md)
- [poincare-r03-the-actual-surviving-negative-three-unit-norm-five-row-has-zero-diagonal-transverse-derivative-and-no-nonconstant-alexander-quotient.md](poincare-r03-the-actual-surviving-negative-three-unit-norm-five-row-has-zero-diagonal-transverse-derivative-and-no-nonconstant-alexander-quotient.md)
- [poincare-r03-no-actual-surviving-negative-three-unit-row-with-odd-ramification-count-meridional-singleton-and-even-interior-prongs-survives-the-true-oriented-square-lefschetz-return.md](poincare-r03-no-actual-surviving-negative-three-unit-row-with-odd-ramification-count-meridional-singleton-and-even-interior-prongs-survives-the-true-oriented-square-lefschetz-return.md)
- [poincare-r03-every-actual-surviving-negative-three-unit-norm-five-row-has-an-odd-interior-singular-prong-orbit-by-the-two-oriented-cube-return-tests.md](poincare-r03-every-actual-surviving-negative-three-unit-norm-five-row-has-an-odd-interior-singular-prong-orbit-by-the-two-oriented-cube-return-tests.md)

## 3. Real empty-pants, disk and annular geometry

Actual U gutters, deck cuff and seam ranks, marked D-cable bases, genuine original cut obstruction and D-strip free separability narrow the remaining physical empty-center configurations. The real separated D core surgery gives a specified free product and a short-relator conditional veto. Actual disk existence, preservation of the old marks, and equivariant extension remain explicitly unproved. These results are not a universal handlebody or source-recognition theorem.

- [atg_r760_every_actual_empty_u_gutter_forces_colinear_returning_arc_slopes_and_two_u_gutters_stay_on_one_true_complementary_component.md](atg_r760_every_actual_empty_u_gutter_forces_colinear_returning_arc_slopes_and_two_u_gutters_stay_on_one_true_complementary_component.md)
- [atg_r760_actual_empty_two_u_gutter_with_split_cap_pair_forces_nonzero_face_character_and_a_marked_beta_boundary_relation.md](atg_r760_actual_empty_two_u_gutter_with_split_cap_pair_forces_nonzero_face_character_and_a_marked_beta_boundary_relation.md)
- [poincare-r03-seat3-R760-the-actual-opposite-product-cuff-deck-orbit-has-a-one-coefficient-integral-seam-difference-and-exact-isotropic-span-rank.md](poincare-r03-seat3-R760-the-actual-opposite-product-cuff-deck-orbit-has-a-one-coefficient-integral-seam-difference-and-exact-isotropic-span-rank.md)
- [atg_r760_actual_remaining_d_cable_space_has_a_full_integral_upper_strip_basis_and_exact_outer_fiber_winding_register.md](atg_r760_actual_remaining_d_cable_space_has_a_full_integral_upper_strip_basis_and_exact_outer_fiber_winding_register.md)
- [poincare-r03-seat3-R760-an-actual-complete-opposite-arc-pair-gives-an-exact-deck-abelian-quotient-and-a-real-seam-meridian-on-the-remaining-torus-bank.md](poincare-r03-seat3-R760-an-actual-complete-opposite-arc-pair-gives-an-exact-deck-abelian-quotient-and-a-real-seam-meridian-on-the-remaining-torus-bank.md)
- [atg_r760_no_actual_original_distinct_color_product_disk_cut_handlebody_accepts_its_new_cyclic_boundary_action_by_the_reflection_lagrangian_obstruction.md](atg_r760_no_actual_original_distinct_color_product_disk_cut_handlebody_accepts_its_new_cyclic_boundary_action_by_the_reflection_lagrangian_obstruction.md)
- [atg_r760_the_actual_triple_dual_disk_visit_order_is_exactly_the_comparison_of_two_lower_monodromy_values.md](atg_r760_the_actual_triple_dual_disk_visit_order_is_exactly_the_comparison_of_two_lower_monodromy_values.md)
- [atg_r761_the_actual_empty_d_strip_multiword_is_freely_separable_and_has_a_genuine_separating_disk_in_the_original_cut_handlebody.md](atg_r761_the_actual_empty_d_strip_multiword_is_freely_separable_and_has_a_genuine_separating_disk_in_the_original_cut_handlebody.md)
- [atg_r761_the_actual_original_d_strip_separation_distinguishes_the_marked_ramification_difference_pair_by_a_lower_free_kernel_index.md](atg_r761_the_actual_original_d_strip_separation_distinguishes_the_marked_ramification_difference_pair_by_a_lower_free_kernel_index.md)
- [atg_r761_actual_original_d_strip_separation_removes_the_triple_dual_visit_order_guard_and_gives_a_marked_core_surgery_free_product.md](atg_r761_actual_original_d_strip_separation_removes_the_triple_dual_visit_order_guard_and_gives_a_marked_core_surgery_free_product.md)
- [atg_r761_the_actual_d_core_surgery_has_a_three_divisible_classical_denominator_and_a_short_relator_torsionfree_veto.md](atg_r761_the_actual_d_core_surgery_has_a_three_divisible_classical_denominator_and_a_short_relator_torsionfree_veto.md)

## 4. Actual short genus-three diagrams and supplied known-bank charts

The genuine eight-nine meridian pair and every supplied complete genus-three meridian diagram with total marked crossings at most 26 and then 27 are recognized. The latter uses the complete three-key bounded third-meridian register, not a general nine-nine recognition. The independently replayed finite registers are necessary-model counts, not realizability claims. The specified entire (2,12,2) known-bank eight-contact chart and the unique four-vertex two-hexagon lowest-torus (4,8,4) chart also close, with explicit local one-hidden-root class conditions. Other (4,8,4) allocations are not asserted here.

- [poincare-r03-every-actual-connected-bipartite-known-ball-solid-torus-high-block-of-genus-at-most-three-and-six-certified-indicated-excess-is-one-hidden-standard.md](poincare-r03-every-actual-connected-bipartite-known-ball-solid-torus-high-block-of-genus-at-most-three-and-six-certified-indicated-excess-is-one-hidden-standard.md)
- [poincare-r03-every-actual-connected-bipartite-high-block-of-genus-at-most-three-with-at-most-three-connectors-and-six-certified-excess-is-one-hidden-standard.md](poincare-r03-every-actual-connected-bipartite-high-block-of-genus-at-most-three-with-at-most-three-connectors-and-six-certified-excess-is-one-hidden-standard.md)
- [poincare-r03-R760-every-actual-positive-intermediate-native-map-with-at-most-three-defect-units-and-one-hexagonal-cap-has-an-exact-oriented-local-roster.md](poincare-r03-R760-every-actual-positive-intermediate-native-map-with-at-most-three-defect-units-and-one-hexagonal-cap-has-an-exact-oriented-local-roster.md)
- [poincare-r03-every-supplied-actual-complete-eight-contact-two-twelve-two-known-bank-chart-is-standard-by-the-exact-local-high-block-allocation-and-genuine-one-hidden-componentwise-descent.md](poincare-r03-every-supplied-actual-complete-eight-contact-two-twelve-two-known-bank-chart-is-standard-by-the-exact-local-high-block-allocation-and-genuine-one-hidden-componentwise-descent.md)
- [poincare-r03-seat2-R759-an-actual-eight-nine-genus-three-meridian-pair-has-only-eighty-three-necessary-marked-orbits-after-the-genuine-seven-ten-cuts.md](poincare-r03-seat2-R759-an-actual-eight-nine-genus-three-meridian-pair-has-only-eighty-three-necessary-marked-orbits-after-the-genuine-seven-ten-cuts.md)
- [poincare-r03-seat2-R760-no-actual-final-eight-eight-nine-meridian-pair-orbits-survive-unbounded-finite-residue-coverage-and-the-virtually-free-reference-filling.md](poincare-r03-seat2-R760-no-actual-final-eight-eight-nine-meridian-pair-orbits-survive-unbounded-finite-residue-coverage-and-the-virtually-free-reference-filling.md)
- [poincare-r03-seat2-R760-an-actual-total-twenty-seven-genus-three-complete-meridian-diagram-has-three-necessary-count-keys-and-a-nine-rim-oriented-roster.md](poincare-r03-seat2-R760-an-actual-total-twenty-seven-genus-three-complete-meridian-diagram-has-three-necessary-count-keys-and-a-nine-rim-oriented-roster.md)
- [poincare-r03-seat2-R760-every-actual-complete-genus-three-meridian-diagram-of-at-most-twenty-seven-crossings-is-standard-by-the-three-count-key-bounded-third-register.md](poincare-r03-seat2-R760-every-actual-complete-genus-three-meridian-diagram-of-at-most-twenty-seven-crossings-is-standard-by-the-three-count-key-bounded-third-register.md)
- [poincare-r03-seat2-R759-every-actual-complete-genus-three-meridian-diagram-of-at-most-twenty-six-crossings-is-standard-by-the-genuine-third-meridian-walk-register.md](poincare-r03-seat2-R759-every-actual-complete-genus-three-meridian-diagram-of-at-most-twenty-six-crossings-is-standard-by-the-genuine-third-meridian-walk-register.md)
- [poincare-r03-R760-every-actual-positive-spherical-four-cap-native-map-with-two-hexagons-and-every-two-cap-torus-with-two-hexagons-has-an-exact-oriented-local-roster.md](poincare-r03-R760-every-actual-positive-spherical-four-cap-native-map-with-two-hexagons-and-every-two-cap-torus-with-two-hexagons-has-an-exact-oriented-local-roster.md)
- [poincare-r03-every-supplied-actual-four-eight-four-eight-contact-chart-with-unique-four-vertex-two-hexagon-lowest-torus-is-standard-by-two-real-omission-choices-and-the-literal-external-square-capacity.md](poincare-r03-every-supplied-actual-four-eight-four-eight-contact-chart-with-unique-four-vertex-two-hexagon-lowest-torus-is-standard-by-two-real-omission-choices-and-the-literal-external-square-capacity.md)

## 5. Reproducibility

- [poincare-r03-r760-regular-skew-square-high-coefficient-independent-replay.js](poincare-r03-r760-regular-skew-square-high-coefficient-independent-replay.js)
- [poincare-r03-r760-F2122-local-middle-map-A.js](poincare-r03-r760-F2122-local-middle-map-A.js)
- [poincare-r03-r760-F2122-local-middle-map-B.js](poincare-r03-r760-F2122-local-middle-map-B.js)
- [poincare-r03-r760-F2122-local-middle-map-raw.json](poincare-r03-r760-F2122-local-middle-map-raw.json)
- [poincare-r03-r760-F2122-high-block-allocation-A.js](poincare-r03-r760-F2122-high-block-allocation-A.js)
- [poincare-r03-r760-F2122-high-block-allocation-B.js](poincare-r03-r760-F2122-high-block-allocation-B.js)
- [poincare-r03-r760-F2122-high-block-allocation-raw.json](poincare-r03-r760-F2122-high-block-allocation-raw.json)
- [poincare-r03-r759-genus3-eight-nine-one-ST-manifest.json](poincare-r03-r759-genus3-eight-nine-one-ST-manifest.json)
- [poincare-r03-r759-genus3-eight-nine-one-ST-A.js](poincare-r03-r759-genus3-eight-nine-one-ST-A.js)
- [poincare-r03-r759-genus3-eight-nine-one-ST-B.js](poincare-r03-r759-genus3-eight-nine-one-ST-B.js)
- [poincare-r03-r759-genus3-eight-nine-one-ST-residual-raw.json](poincare-r03-r759-genus3-eight-nine-one-ST-residual-raw.json)
- [poincare-r03-r760-genus3-eight-nine-final-eight-raw.json](poincare-r03-r760-genus3-eight-nine-final-eight-raw.json)
- [poincare-r03-r760-genus3-eight-nine-final-eight-verify.js](poincare-r03-r760-genus3-eight-nine-final-eight-verify.js)
- [poincare-r03-r760-genus3-eight-nine-final-eight-output.json](poincare-r03-r760-genus3-eight-nine-final-eight-output.json)
- [poincare-r03-r760-genus3-T27-first-nine-rim-manifest.json](poincare-r03-r760-genus3-T27-first-nine-rim-manifest.json)
- [poincare-r03-r760-genus3-T27-second-rim-manifest.json](poincare-r03-r760-genus3-T27-second-rim-manifest.json)
- [poincare-r03-r760-genus3-T27-first-nine-rim-A.js](poincare-r03-r760-genus3-T27-first-nine-rim-A.js)
- [poincare-r03-r760-genus3-T27-first-nine-rim-B.js](poincare-r03-r760-genus3-T27-first-nine-rim-B.js)
- [poincare-r03-r760-genus3-T27-first-nine-rim-mode0-raw-01.txt](poincare-r03-r760-genus3-T27-first-nine-rim-mode0-raw-01.txt)
- [poincare-r03-r760-genus3-T27-first-nine-rim-mode0-raw-02.txt](poincare-r03-r760-genus3-T27-first-nine-rim-mode0-raw-02.txt)
- [poincare-r03-r760-genus3-T27-first-nine-rim-mode0-raw-03.txt](poincare-r03-r760-genus3-T27-first-nine-rim-mode0-raw-03.txt)
- [poincare-r03-r760-genus3-T27-first-nine-rim-mode1-raw-01.txt](poincare-r03-r760-genus3-T27-first-nine-rim-mode1-raw-01.txt)
- [poincare-r03-r760-genus3-T27-first-nine-rim-mode1-raw-02.txt](poincare-r03-r760-genus3-T27-first-nine-rim-mode1-raw-02.txt)
- [poincare-r03-r760-genus3-T27-first-nine-rim-mode1-raw-03.txt](poincare-r03-r760-genus3-T27-first-nine-rim-mode1-raw-03.txt)
- [poincare-r03-r760-genus3-T27-second-rim-A.js](poincare-r03-r760-genus3-T27-second-rim-A.js)
- [poincare-r03-r760-genus3-T27-second-rim-B.js](poincare-r03-r760-genus3-T27-second-rim-B.js)
- [poincare-r03-r760-genus3-T27-second-rim-mode0-raw-01.txt](poincare-r03-r760-genus3-T27-second-rim-mode0-raw-01.txt)
- [poincare-r03-r760-genus3-T27-second-rim-mode0-raw-02.txt](poincare-r03-r760-genus3-T27-second-rim-mode0-raw-02.txt)
- [poincare-r03-r760-genus3-T27-second-rim-mode1-raw-01.txt](poincare-r03-r760-genus3-T27-second-rim-mode1-raw-01.txt)
- [poincare-r03-r760-genus3-T27-second-rim-mode1-raw-02.txt](poincare-r03-r760-genus3-T27-second-rim-mode1-raw-02.txt)
- [poincare-r03-r760-genus3-T27-second-rim-mode1-raw-03.txt](poincare-r03-r760-genus3-T27-second-rim-mode1-raw-03.txt)
- [poincare-r03-r760-genus3-T27-second-rim-mode1-raw-04.txt](poincare-r03-r760-genus3-T27-second-rim-mode1-raw-04.txt)
- [poincare-r03-r760-genus3-T27-second-rim-mode1-raw-05.txt](poincare-r03-r760-genus3-T27-second-rim-mode1-raw-05.txt)
- [poincare-r03-r760-genus3-T27-second-rim-mode1-raw-06.txt](poincare-r03-r760-genus3-T27-second-rim-mode1-raw-06.txt)
- [poincare-r03-r760-genus3-T27-second-rim-mode2-raw-01.txt](poincare-r03-r760-genus3-T27-second-rim-mode2-raw-01.txt)
- [poincare-r03-r760-genus3-T27-second-rim-mode2-raw-02.txt](poincare-r03-r760-genus3-T27-second-rim-mode2-raw-02.txt)
- [poincare-r03-r760-genus3-T27-final-three-raw.json](poincare-r03-r760-genus3-T27-final-three-raw.json)
- [poincare-r03-r760-genus3-T27-final-three-verify.js](poincare-r03-r760-genus3-T27-final-three-verify.js)
- [poincare-r03-r760-genus3-T27-final-three-output.json](poincare-r03-r760-genus3-T27-final-three-output.json)
- [poincare-r03-r759-genus3-eight-nine-T26-final-manifest.json](poincare-r03-r759-genus3-eight-nine-T26-final-manifest.json)
- [poincare-r03-r759-genus3-eight-nine-T26-final-raw-01.txt](poincare-r03-r759-genus3-eight-nine-T26-final-raw-01.txt)
- [poincare-r03-r759-genus3-eight-nine-T26-final-raw-02.txt](poincare-r03-r759-genus3-eight-nine-T26-final-raw-02.txt)
- [poincare-r03-r759-genus3-eight-nine-T26-final-raw-03.txt](poincare-r03-r759-genus3-eight-nine-T26-final-raw-03.txt)
- [poincare-r03-r759-genus3-eight-nine-T26-final-raw-04.txt](poincare-r03-r759-genus3-eight-nine-T26-final-raw-04.txt)
- [poincare-r03-r759-genus3-eight-nine-T26-final-verify.js](poincare-r03-r759-genus3-eight-nine-T26-final-verify.js)
- [poincare-r03-r759-genus3-eight-nine-T26-final-output.json](poincare-r03-r759-genus3-eight-nine-T26-final-output.json)
- [poincare-r03-r760-F484-local-two-long-cap-map-A.js](poincare-r03-r760-F484-local-two-long-cap-map-A.js)
- [poincare-r03-r760-F484-local-two-long-cap-map-B.js](poincare-r03-r760-F484-local-two-long-cap-map-B.js)
- [poincare-r03-r760-F484-local-two-long-cap-map-raw.json](poincare-r03-r760-F484-local-two-long-cap-map-raw.json)
- [poincare-r03-r760-F484-HH-n4-high-block-two-selection-A.js](poincare-r03-r760-F484-HH-n4-high-block-two-selection-A.js)
- [poincare-r03-r760-F484-HH-n4-high-block-two-selection-B.js](poincare-r03-r760-F484-HH-n4-high-block-two-selection-B.js)
- [poincare-r03-r760-F484-HH-n4-high-block-two-selection-raw-01.txt](poincare-r03-r760-F484-HH-n4-high-block-two-selection-raw-01.txt)
- [poincare-r03-r760-F484-HH-n4-high-block-two-selection-raw-02.txt](poincare-r03-r760-F484-HH-n4-high-block-two-selection-raw-02.txt)
- [poincare-r03-r760-F484-HH-n4-high-block-two-selection-raw-03.txt](poincare-r03-r760-F484-HH-n4-high-block-two-selection-raw-03.txt)
- [poincare-r03-r760-F484-HH-n4-direct-and-square-capacity-A.js](poincare-r03-r760-F484-HH-n4-direct-and-square-capacity-A.js)
- [poincare-r03-r760-F484-HH-n4-direct-and-square-capacity-B.js](poincare-r03-r760-F484-HH-n4-direct-and-square-capacity-B.js)
- [poincare-r03-r760-F484-HH-n4-direct-and-square-capacity-raw-01.txt](poincare-r03-r760-F484-HH-n4-direct-and-square-capacity-raw-01.txt)
- [poincare-r03-r760-F484-HH-n4-direct-and-square-capacity-raw-02.txt](poincare-r03-r760-F484-HH-n4-direct-and-square-capacity-raw-02.txt)
- [poincare-r03-r760-F484-HH-n4-direct-and-square-capacity-raw-03.txt](poincare-r03-r760-F484-HH-n4-direct-and-square-capacity-raw-03.txt)

The actual geometric prerequisites are in the notes and previously published ancestors. The finite programs only reproduce the corresponding finite assertions; they do not establish the existence of arbitrary charts or serve as general formal verification.

## 6. Remaining core problem

Exclude a nonstandard simply connected source with an actual closed hyperbolic regular completion and simple threefold knot presentation. The preceding broad reduction makes this a substantially more targeted problem, but it does not prove that no such source exists. The research continues on actual hyperbolic fixed axes, marked surgery and genuine Heegaard/contact descent.
