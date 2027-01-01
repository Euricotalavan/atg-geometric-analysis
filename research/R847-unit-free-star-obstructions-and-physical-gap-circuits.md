# R847: Unit-free star obstructions and physical gap circuits

**Status.** Independently reviewed analytic and geometric proofs. No new Lean verification. Classical three-dimensional Poincaré has already been proved; these results concern a proposed independent Heegaard reduction, not a completed alternative proof.

This release strengthens the supplied star branch of the [R846 rational excess-one local-chart analysis](R846-physical-return-cycles-and-unbalanced-star-triangle-obstructions.md).

## 1. Physical incidence and signed circuits

In a supplied minimum capped page with no singleton and a central nonunit star, distinct actual inside disks cannot contain the same pair of central physical strands. Thus the actual disk hypergraph is linear, and its pair count is at most the number of available unordered pairs. A triple in one disk together with three other disks connecting the triple to one fourth strand is impossible. All four-central-strand rows are thereby excluded, so at least five central strands (ten actual contacts) are necessary under these hypotheses.

The exterior-of-ball part of a page in an orientable mod-two homology sphere gives an independent signed integral circuit theorem. A mod-two dependence in its nonnegative physical gap incidence matrix has a signed integer relation with every selected coefficient ±1. The ranks over rational numbers and over the two-element field agree on every column subset. In a minimal dependence, selected occurrences strictly alternate in their true cyclic order. This is proved by pairing actual cap intervals and orienting the resulting proper surface, not by assuming a geometric realization of an abstract graph.

## 2. Unit-free polygon obstructions

Using the [all-slope page-double theorem](R842-all-slope-page-double-genus-and-prescribed-boundary-splittings.md), the single-label star arguments need no retained unit cap: the actual central cap alone is assigned to one bank and all others to the opposite bank. In the supplied unbalanced central-star case, any clear marked-star polygon is excluded, independently of length.

More generally a three-strand triangle formed by three distinct actual inside disks is excluded for **every** central strand number, by separate odd and even polygon calculations; this is a Berge-triangle-free condition, not the assertion that a disk cannot contain three central strands.

For a fixed family of genuine physical return paths, choose a simple physical cycle minimizing the actual unmarked-page complexity. Its subgraph of selected edges and added paths in unmarked regions has cycle rank exactly one. If there is exactly one unmarked region (a marked dual star), the cycle is impossible without a clear-center guard. If instead the unmarked regions are pairwise nonadjacent, either the actual meridian fan already rules out the cycle or a genuine oriented exterior surface with one essential sphere rim has positive genus. In the latter case, with $u$ unmarked regions and $s$ true inside leaf runs, the exact identity is
`s/2 − u = 2g(A) − 1 ≥ 1`.
Thus all unmarked degrees at most two is impossible.

## Proof records

- [Linear incidence hypergraph and all four-strand rows](poincare-r03-seat2-R848_every_actual_central_star_has_a_linear_physical_disk_hypergraph_with_no_three_leaf_fourth_strand_configuration_and_the_four_strand_row_is_excluded.md)
- [Signed integral circuit and alternating occurrence theorem](poincare-r03-seat2-R848_actual_outside_page_regions_in_a_ball_containing_sphere_have_a_signed_integral_circuit_register_from_genuine_cap_rectangles_in_the_punctured_homology_sphere.md)
- [Unit-free single-label proof and clear marked-star polygon](poincare-r03-seat2-R848_all_actual_single_label_physical_star_obstructions_are_unit_free_and_every_clear_marked_star_polygon_is_excluded_in_arbitrary_size.md)
- [Odd central strand numbers: no three-disk triangle](poincare-r03-seat2-R848_no_actual_physical_central_strand_triangle_of_three_distinct_disks_survives_in_an_odd_number_of_strands_by_a_length_independent_parallel_polygon_fan.md)
- [Even central strand numbers: no three-disk triangle](poincare-r03-seat2-R848_no_actual_three_distinct_disk_central_strand_triangle_survives_at_even_strand_number_either_by_the_two_antipodal_inner_polygon_rows.md)
- [Minimum physical cycle cannot have a single unmarked center](poincare-r03-seat2-R848_every_actual_minimum_unmarked_physical_return_cycle_with_a_marked_dual_star_is_impossible_without_any_clear_center_guard.md)
- [Separated unmarked components give a positive-genus exterior surface](poincare-r03-seat2-R848_an_actual_minimizing_return_cycle_with_separated_unmarked_regions_forces_a_positive_genus_exterior_surface_with_one_essential_sphere_rim.md)

**Scope.** Longer cycles, adjacent unmarked regions, and compressing the positive-genus exterior surface in the drilled exterior remain separate questions. No result forces an arbitrary hypothetical nonstandard source into the supplied local excess-one chart or the resolved cycle cases.
