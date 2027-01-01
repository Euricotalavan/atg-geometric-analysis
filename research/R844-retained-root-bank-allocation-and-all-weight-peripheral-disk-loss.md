# R844: Retained-root bank allocation and all-weight peripheral disk loss

**Status.** Independently reviewed analytical and geometric proofs. No new Lean verification is claimed. Classical three-dimensional Poincaré has already been proved; this release gives sufficient conditions and necessary constraints for a candidate independent Heegaard reduction.

The main advance is a physical surgery comparison that does not require every old core to bound a disk, or every retained time weight to be a unit.

## Results

1. In a supplied marked pure planar chart with nonzero old cap weights, a roster of genuinely disjoint local operation balls retaining a root set of size $r$ yields actual closed surgery factors $C_j$. Their sum of Heegaard genera is at most $r-1$ for $r\ge2$, by [R842](R842-all-slope-page-double-genus-and-prescribed-boundary-splittings.md). The sphere factors give true same-source page deletions with a controlled number of disk losses, not homology-only substitutions. With one root and at least two nonempty disjoint banks, every factor is a genuine sphere.
2. For a marked partial return, if every alternative filling slope outside a specified subset dies in the full capped knot exterior, the induced quotient preserves the actual retained peripheral subgroup. Consequently an entire inverse-meridian assignment fibre cannot be removed while retaining an old spanning disk. In the supplied normalized all-disk, unit-outside saturation, each assignment fibre contains a nonuniversal label, giving the stronger necessary count $|B_{\mathrm{bad}}|\ge2G+2$ (no sufficiency is claimed).
3. In the separate minimum of $(b+n,b)$, where $n$ counts nondisk cores, a supplied saturated bank with $e=b-G-1$ selected labels and $r_{\mathrm{good}}$ genuinely disk-bound retained labels satisfies $e+n_S<r_{\mathrm{good}}$, and each contact-minimal bank satisfies the exact analogous loss inequality. Unit-outside saturation is impossible in this objective. By [R843](R843-rational-excess-one-singleton-geometry-without-unit-caps.md), the heavy-strand necessary gate applies without any retained unit hypothesis. None of these statements identifies this minimum with a minimum on all-disk charts.
4. A single physical interior section of the generic filled surface-bundle splitting is a literal one-scar solid-torus core. Drilling it leaves a compression body of the same positive genus. This proves a strict local subset budget even with arbitrary cap slopes and gives the one-root all-spherical result without a cut-vertex assumption.

## Proof records

- [Actual disjoint surgery banks and retained-root tradeoff](poincare-r03-seat2-R841_actual_disjoint_local_surgery_banks_with_a_small_retained_root_set_have_a_true_same_source_page_deletion_budget_even_when_some_roots_have_no_spanning_disks.md)
- [Partial-return boundary injection and normalized nucleus](atg_r846_the_actual_full_inverse_meridian_assignment_preserves_boundary_injectivity_in_every_partial_return_containing_its_fibre_and_forces_every_normalized_fibre_to_contain_a_bad_label.md)
- [Unit-outside and heavy-contact penalty minima](atg_r847_the_actual_hole_plus_nondisk_minimum_has_no_saturated_unit_outside_bank_and_every_other_one_unit_saturation_forces_heavy_inverse_support_and_exact_bankwise_disk_loss.md)
- [All-weight bankwise exact disk loss](atg_r847_actual_saturated_local_bank_penalty_minima_have_an_all_weight_exact_sphere_passive_disk_loss_and_a_single_bank_projective_reciprocal_bound.md)
- [Actual single section and compact drilling without extra genus](poincare-r03-seat4-R847-every-actual-single-inverse-section-in-the-generic-bundle-splitting-is-the-core-of-a-real-one-scar-solid-torus-and-all-saturated-one-port-banks-are-solid-tori.md)
- [Refined retained-root allocation and one-root multiple-bank theorem](atg_r848_the_actual_retained_root_bank_genus_allocation_and_lex_deletion_budget_gain_one_unit_without_a_unit_weight_and_single_root_multiple_banks_are_all_spherical.md)

The original records were written before the all-slope bound was available. Where they use a weaker genus estimate, the later improvement is linked explicitly; the intermediate projective-passive alternative cannot survive the multi-cusp saturated comparison. The key input from the independent Persistent research is the marked torus-cut locality and primitive-weight forest construction, cited at fixed revisions in the first proof.

**Remaining gap.** No result forces such a saturated bank, disjoint root-controlled roster, or necessary geometric contact guard in every hypothetical nonstandard source. These are local and structural constraints, not a new proof of Poincaré.
