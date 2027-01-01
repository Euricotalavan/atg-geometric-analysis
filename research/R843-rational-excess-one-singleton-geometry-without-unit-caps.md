# R843: Rational excess-one singleton geometry without unit caps

**Status.** Independently reviewed analytic and geometric proofs, with no new Lean verification. Classical three-dimensional Poincaré has already been proved; this is a scoped obstruction in a candidate independent Heegaard reduction.

The earlier ordinary excess-one classification required unit meridian times, and the initial rational generalizations required one or two actual retained unit caps. These records progressively remove that premise using the general [R842 all-slope page-double genus theorem](R842-all-slope-page-double-genus-and-prescribed-boundary-splittings.md).

Let $Q$ be the stipulated actual nonstandard irreducible simply connected closed oriented source of Heegaard genus $G\ge2$, and suppose a genuine pure planar chart has $b=G+2$ cuffs, all true meridian-time weights nonzero, and a local binding $C$. Choose a genuine global positive-weight contact-minimal containing ball for $C$. Write $k_j$ for the number of actual inside retained strand intervals at label $j$, $m_j$ for its absolute meridian time, $k=\sum k_j$ and $w_j=(m_j-1)k_j$. The actual page cap of $C$ returns the same $Q$ with a minimal $G+1$-cuff chart by R842 and genus additivity.

## 1. Whole-cap balance

If the actual retained cap labels admit a partition into two groups with $|\sum_{P}w_j-\sum_{N}w_j|<k$, the minimum sphere has precisely two hits on one actual unit retained strand. Its inverse is a genuine meridian of that strand, and the reciprocal local unit-numerator disk twist preserves the entire surviving marked link. Hence this is a genuine one-page same-source deletion.

The proof constructs real minimum page doubles using two whole-cap groups. The near-end Euler characteristics are positive by the supplied balance, and actual separating-sphere disk leaves cannot switch sides through a single saddle in a strongly irreducible minimum splitting. The only possible singleton persists around the genuine time circle; nonunit physical sheet permutations would contradict uniqueness.

## 2. Forest and repeated heavy contact restriction

The separately reviewed [one-meridian-disk lemma (Persistent PR17)](https://github.com/Euricotalavan/atg-geometric-analysis/blob/f2a4ea0e8dec4f0766afe1466a6fbf835b0cd1fa/research/a-single-meridian-disk-in-a-minimal-heegaard-splitting.md) excludes a real local knot meeting a genuine proper disk in one bank of a minimum splitting once. It rules out repeated sheets of the same physical nonunit strand in an inside disk. For all labels with one actual inside strand, the literal full planar cuff-star drawing yields a forest; the proof selects an empty-face cycle and constructs the real one-hit cap disk, not an algebraic primitive word.

If every label with more than one actual inside strand has $m_j\le2$, the forest bound and genuine sheet count force the strict balance above. The final proof removes the retained-unit restriction; in the all-cuffs-touched cycle case a proper-label cycle would already be forbidden, while the sole full cycle has all meridian times two and contradicts the actual local unit-numerator linking relation.

Thus every bad local rational excess-one minimum must have a physically repeated label of weight at least three. This is not a claim that an arbitrary source has a local binding, that a contact minimum is always light, or that arbitrary repeated strands can be drawn as separate planar vertices.

## Proof records (in development order)

- [Balanced allocation, initially with two retained units](poincare-r03-seat4-R846-an-actual-rational-excess-one-minimum-sphere-with-balanced-nonunit-cap-allocation-has-a-single-unit-strand-and-all-weight-two-mixed-saturations-are-excluded.md)
- [Actual one-disk veto removes the second unit](poincare-r03-seat3-R846-the-actual-one-meridian-disk-veto-makes-every-genuine-minimal-rational-page-with-one-unit-cap-nonlocal-and-extends-the-balanced-excess-one-closure-to-a-sole-retained-unit.md)
- [Single-physical-strand incidence forest](atg_r846_the_actual_one_strand_per_touched_label_rational_saturated_sphere_row_has_a_planar_disk_incidence_forest_by_the_new_single_meridian_disk_theorem_and_forces_a_unit_singleton.md)
- [Mixed repeated-label forest and heavy necessary condition](poincare-r03-seat4-R846-an-actual-rational-excess-one-minimum-can-have-no-unbalanced-heavy-contact-unless-a-weight-at-least-three-label-has-multiple-physical-strands.md)
- [Final no-retained-unit balance and heavy singleton theorem](atg_r848_the_actual_rational_excess_one_balanced_and_single_strand_heavy_contact_closure_needs_no_retained_unit_after_the_two_nonempty_cap_allocation.md)

All five were independently reviewed; the earlier assumptions in the first four notes are retained for their actual scopes, not treated as restrictions on the final theorem. The remaining repeated-heavy case is not closed.
