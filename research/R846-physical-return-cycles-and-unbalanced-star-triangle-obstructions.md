# R846: Physical return cycles, star/triangle obstructions, and zero-time local extensions

**Status.** Independently reviewed analytic and geometric proofs. No new Lean verification. The classical three-dimensional Poincaré conjecture is already proved by Perelman; the present results are scoped steps in a proposed independent Heegaard reduction.

## 1. Arc-band geometry and incidence

Begin with a supplied genuine pure rational planar excess-one chart, $b=G+2$, a local binding $C$, nonzero retained meridian times, at least one retained unit cap, and a hyperbolic old bundle $X$. The actual cap returns the original source after reducing to a true minimal page-double splitting. The results below retain those assumptions unless otherwise stated.

* The literal saddle movie gives an embedded weighted bipartite quadrangulation on the sphere, with $2(r-2)$ physical bands for $r$ punctures. Each band's lifetime is bounded by the number of simultaneously disjoint distinct consecutive arc iterates under the pseudo-Anosov monodromy; the elementary upper bound is $3b-6$.
* At every regular page without a singleton, the actual nonunit endpoint-label sets intersect pairwise. Their only patterns are a common-label star or the three edges of a triangle. The latter has all three heavy labels, at least two physically repeated, and no actual unit contact. In the star case a fixed central label is physically repeated with weight at least three.
* The physical return multigraph of a star contains an actual cycle, whose local closure obeys the marked dual-tree and parallel-strip constraints. Two-edge cycles are excluded by an explicit embedded short-cross-pair Möbius band. Three physical central strands are excluded by the fully extended meridian-strip disk. Thus at least four central strands are necessary; when there are exactly four strands and exactly four graph edges, the configuration is excluded by the complete fan or exterior one-sided curve. Four-strand configurations with more edges are not excluded here.
* In the triangle case every pair-restricted physical strand graph has a cycle. The mixed two-edge parallel cycle with consecutive occurrences of either same physical strand is excluded. A general meridian routing criterion works whenever the true meridian starts can be joined to accessible cuffs by disjoint paths with exactly one selected-path crossing.

The actual one-hit disk argument uses the independently supplied [fixed-revision meridian-disk lemma](https://github.com/Euricotalavan/atg-geometric-analysis/blob/f2a4ea0e8dec4f0766afe1466a6fbf835b0cd1fa/research/a-single-meridian-disk-in-a-minimal-heegaard-splitting.md). See [R843](R843-rational-excess-one-singleton-geometry-without-unit-caps.md) for earlier balance and forest results.

## 2. Portable nonorientable obstruction and zero weights

In a closed oriented mod-two homology sphere an actual embedded nonorientable surface with one boundary inside a genuine ball cannot have a one-sided curve entirely outside that ball. Surface-slope surgery caps the surface, but the outside curve remains null in mod-two homology and has odd intersection with the capped surface, a contradiction. This replaces heavier special Klein-bottle filling arguments.

The all-local extension obstruction in [R845](R845-local-extension-obstructions-and-cyclic-branch-rigidity.md) also holds for zero-time cap labels: the genuine old meridian is the page rim, so those labels can be literally filled back into the same source. The remaining marking is unchanged, and the strict local-cardinality budget or genuine irreducibility excludes every residual case.

## Proof records in logical order

- [Physical arc-band quadrangulation and lifetime bound](poincare-r03-seat2-R846_the_actual_rational_arc_only_minimum_sphere_has_a_physical_weighted_quadrangulation_whose_band_lifetimes_are_bounded_by_the_pseudo_anosov_arc_orbit.md)
- [Nonunit endpoint star or three-label triangle](poincare-r03-seat3-R846-the-actual-unbalanced-rational-excess-one-sphere-has-a-common-nonunit-endpoint-star-or-three-label-triangle-in-every-no-singleton-page.md)
- [Fixed repeated heavy central label or two repeated triangle labels](poincare-r03-seat3-R846-every-actual-unbalanced-excess-one-endpoint-star-has-one-fixed-repeated-heavy-central-label-and-every-triangle-has-three-heavy-and-two-repeated-labels.md)
- [Actual physical return-cycle construction](poincare-r03-seat2-R847_every_actual_unbalanced_high_star_page_has_a_literal_local_cycle_in_the_physical_central_strand_graph_with_a_marked_dual_tree_and_parallel_reflection_veto.md)
- [Two-edge star cycles excluded by an embedded Möbius band](poincare-r03-seat2-R847_no_actual_physical_two_edge_star_cycle_survives_the_true_short_cross_pair_moebius_band_and_the_nonzero_winding_locality_veto.md)
- [Three-strand star excluded by a true one-hit meridian](poincare-r03-seat2-R847_the_actual_three_central_strand_star_is_excluded_by_a_true_hexagonal_region_and_a_complete_meridian_strip_extension_with_one_hit.md)
- [Triangle pair-restricted cycles and mixed-cycle obstruction](poincare-r03-seat3-R847-every-actual-heavy-triangle-page-has-three-pair-restricted-physical-cycles-and-a-consecutive-sheet-mixed-parallel-cycle-is-forbidden.md)
- [General full-cap meridian fan criterion](poincare-r03-seat3-R847-a-genuine-full-cap-meridian-with-a-single-obstructed-start-admits-a-real-one-hit-disk-by-disjoint-page-fan-extension.md)
- [Four-strand exact four-edge star exclusion](poincare-r03-seat2-R847_the_actual_four_strand_star_with_the_exact_four_edge_valence_two_graph_is_excluded_by_the_complete_fan_or_a_local_boundary_klein_bottle_cut.md)
- [Portable exterior one-sided curve obstruction](poincare-r03-seat2-R847_a_local_boundary_nonorientable_surface_cannot_have_a_true_one_sided_curve_outside_its_ball_in_a_simply_connected_source_and_simplifies_both_star_caps.md)
- [All-local extension obstruction with zero-time caps](poincare-r03-seat2-R847_the_actual_all_local_extension_exclusion_needs_no_nonzero_time_weight_assumption_because_true_zero_time_caps_are_literal_old_meridional_deletions.md)

**Remaining gap.** These classifications and geometric exclusions do not force a supplied excess-one chart, actual local binding, or global contact bound in an arbitrary hypothetical source. No claim of uniform star/triangle closure is made.
