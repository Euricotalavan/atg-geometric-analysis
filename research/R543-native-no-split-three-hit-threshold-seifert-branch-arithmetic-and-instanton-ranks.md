# R543 — Native no-split three-hit threshold, Seifert branch arithmetic, and instanton ranks

Continuation of [R542](R542-actual-even-hit-boundary-transfer-no-split-obstructions-and-jsj-branch-theory.md). These results concern the supplied marked geometric comparisons and do not establish that an arbitrary hypothetical counterexample admits one. Classical three-dimensional Poincaré is already proved; the goal here is an independent route.

## Main advances

- **Complete native two-hit exhaustion in the supplied three-unit no-split chart.** If the original is simply connected and nonstandard, the actual known-domain annulus cut admits a compression, but every compression has at least three total geometric hits on the two actual face cores. Every three-hit disk and its rim are nonseparating; consequently separating disks require at least four. The proof excludes zero and one hits by the earlier physical reductions and all two-hit patterns by the actual joining-only recognition, coherent-return cable obstruction, and opposite-return rim geometry. The essential opposite-return case has separate nonzero/zero off-side meridian proofs, with two independent geometric recognition routes in the zero case. These use physical marked surgery and classical prime cancellation, not generalized Property R or an assumed homotopy-sphere recognition. No existence of a three-hit disk, arbitrary chart, or general descent is claimed.
- **Actual common Seifert domain.** A genuine essential spanning annulus places both true marked tori on one Seifert JSJ piece. This is a cone-free planar circle product with exactly one preferred-longitude outgoing branch, whose old genus-one Seifert surface is genuinely transferred. Supplied noncanonical marks determine actual outward fibre-filled branches; core-disjoint branches survive the true reverse fill as marked winding-zero known-sphere knot exteriors. The actual second core is a genus-one derivative in the constructed two-core link, and the link is nonsplit boundary, not an unlink.
- **Cycle-block group and homological tests.** Actual torsion-free or faithfully represented hyperlinear coefficient images survive the common trace for every real filling. A zero-index branch cap has finite group whenever the original does, while disjoint nontrivial finite perfect targets obstruct finite original groups. In genuine Seifert cycle blocks the true face index equals the product of cone orders and positive outgoing charges; the zero-charge case has its own exact rank-one face normal form. The true near-side homology-sphere link reads the branch indices as linking-number gcds and the complementary marking differs from its longitude by a square-divisible framing.
- **Genuine marked gauge factorization.** An actual Seifert cycle block has exact factor equal to the product of the cone orders and the genuine outward knot-instanton ranks (using marked successive excisions). Each boundary-injected zero-charge comparator has knot-instanton dimension at least four, each unit-charge comparator at least three. In the supplied rank-one genus-three finite-recipient Seifert cycle, the sole possibilities are an order-two cable space or a pants product with one charge-two, rank-two outgoing comparator. The latter actual exterior fibres with alternating Alexander polynomial; the actual Seifert branch is a trefoil, as is a branch with an actual rank-one degree-one comparison. Every distance-one filling of the supplied charge-two rank-two comparator has rank $\max\{n,2g-1\}$ for its odd absolute homology degree $n$. This is not a statement about arbitrary slopes of larger distance, nor a classification of every original.
- **Planar trace and first double-wrapped sector.** Genuine cap-guide incidence gives a conditional four-syllable common trace, with exact signed parity and winding residues, not a core isotopy. The actual first double-wrapped $j=11$ cut has a trefoil-root group and a genuine punctured genus-two fibration. Its actual reducing orbit produces a cable-to-two-cone JSJ torus with fibre distance one, and its exact finite-filling list has seven slopes, all with nonunit first-homology order. The resulting obstruction to its embedding in an actual finite-group integral homology sphere does not establish the necessary original core positioning.

The remaining general step is to force an arbitrary hypothetical nonstandard simply connected source into a recognized configuration or show that every remaining actual compression yields a legitimate genus descent. The new bound is a complete local two-hit classification in a specifically supplied native chart, not a general new Poincaré proof.

## Evidence and scope

46 mathematical notes received literal root review and at least two independent exact reviews. Three elementary arithmetic theorems were compiled with Lean 4.19.0: `marked_trefoil_two_slope`, `rank_two_cannot_have_two_nonunit_factors`, and `even_return_not_odd_residue`. All have only standard axioms `propext` and `Quot.sound`; no `sorry` or extra assumptions are inserted. The source checks the indicated arithmetic only, not the topology, group theory, gauge theory, existence of charts, or original recognition.

- [Lean arithmetic source](R543-marked-trefoil-rank-two-and-return-parity-arithmetic.lean) — run `lean research/R543-marked-trefoil-rank-two-and-return-parity-arithmetic.lean`; SHA-256 `0ffdf3293f05747ce50ceda5f1b3a217f29060b9b9fb1a69f2378257360a4f20`.

## Native two-hit exhaustion and exact physical recognition

- [An actual opposite-sign joining disk produces a second disjoint annulus and a marked two-core sphere gluing](poincare-r03-an-actual-opposite-sign-joining-disk-produces-a-second-disjoint-annulus-and-a-marked-two-core-sphere-gluing.md)
- [The actual opposite-sign two-hit joining-face disk recognizes the original by a once-hit sphere](poincare-r03-the-actual-opposite-sign-two-hit-joining-face-disk-recognizes-the-original-by-a-once-hit-sphere.md)
- [Two coherent actual return-face hits force a marked Möbius band and an order-two cable piece](poincare-r03-two-coherent-actual-return-face-hits-force-a-marked-mobius-band-and-an-order-two-cable-piece.md)
- [The actual coherent-return cable fibre cannot be the old rim or coexist with a spanning annulus](poincare-r03-the-actual-coherent-return-cable-fibre-cannot-be-the-old-rim-or-coexist-with-a-spanning-annulus.md)
- [The actual coherent two-hit return face is excluded by a genus-one horizontal piece](poincare-r03-the-actual-coherent-two-hit-return-face-is-excluded-by-a-genus-one-horizontal-piece.md)
- [An actual opposite-sign two-hit return face with essential rims forces a separating essential annulus](poincare-r03-an-actual-opposite-sign-two-hit-return-face-with-essential-rims-forces-a-separating-essential-annulus.md)
- [Every actual essential return annulus in the no-split domain has the old meridian slope](poincare-r03-every-actual-essential-return-annulus-in-the-no-split-domain-has-the-old-meridian-slope.md)
- [Nested inessential rims of an actual opposite-sign return disk give a marked once-each torus isotopy](poincare-r03-nested-inessential-rims-of-an-actual-opposite-sign-return-disk-give-a-marked-once-each-torus-isotopy.md)
- [An actual essential return annulus with primitive off-side meridian recognizes the original sphere](poincare-r03-an-actual-essential-return-annulus-with-primitive-off-side-meridian-recognizes-the-original-sphere.md)
- [An actual essential return annulus with zero off-side meridian recognizes the original sphere](poincare-r03-an-actual-essential-return-annulus-with-zero-off-side-meridian-recognizes-the-original-sphere.md)
- [The zero off-side return is closed by a nonseparating sphere in a new known-knot surgery](poincare-r03-the-zero-off-side-return-is-closed-by-a-nonseparating-sphere-in-a-new-known-knot-surgery.md)
- [Disjoint inessential rims of an actual opposite-sign return disk make its old rim inessential](poincare-r03-disjoint-inessential-rims-of-an-actual-opposite-sign-return-disk-make-its-old-rim-inessential.md)
- [Every actual compression of the nonstandard no-split annular domain cut has at least three face hits](poincare-r03-every-actual-compression-of-the-nonstandard-no-split-annular-domain-cut-has-at-least-three-face-hits.md)

## Common Seifert domain and actual branch geometry

- [An actual common Seifert domain piece marks fibre fills and splits the opposite side into true branches](poincare-r03-an-actual-common-seifert-domain-piece-marks-fibre-fills-and-splits-the-opposite-side-into-true-branches.md)
- [An actual spanning annulus in the no-split domain locates both marks on one Seifert JSJ piece](poincare-r03-an-actual-spanning-annulus-in-the-no-split-domain-locates-both-marks-on-one-seifert-jsj-piece.md)
- [The actual common Seifert domain piece has no cones and one preferred-longitude branch](poincare-r03-the-actual-common-seifert-domain-piece-has-no-cones-and-one-preferred-longitude-branch.md)
- [Two actual noncanonical no-split marks with a spanning annulus force two fibre-filled outward branches](poincare-r03-two-actual-noncanonical-no-split-marks-with-a-spanning-annulus-force-two-fibre-filled-outward-branches.md)
- [The unique actual preferred-longitude domain branch has a genus-one Seifert surface](poincare-r03-the-unique-actual-preferred-longitude-domain-branch-has-a-genus-one-seifert-surface.md)
- [The actual spanning domain annulus can be made vertical with its real core a regular fibre](poincare-r03-the-actual-spanning-domain-annulus-can-be-made-vertical-with-its-real-core-a-regular-fibre.md)
- [Actual core-disjoint outward branches survive the reverse fill as marked winding-zero knot exteriors](poincare-r03-actual-core-disjoint-outward-branches-survive-the-reverse-fill-as-marked-winding-zero-knot-exteriors.md)
- [The actual second annular core is a genus-one derivative and the two-core link is nonsplit boundary](poincare-r03-the-actual-second-annular-core-is-a-genus-one-derivative-and-the-two-core-link-is-nonsplit-boundary.md)

## Cycle-block group transfer, linking, and charge constraints

- [A genuine two-cone outward branch has an exact triangle test from its cycle-port index](poincare-r03-a-genuine-two-cone-outward-branch-has-an-exact-triangle-test-from-its-cycle-port-index.md)
- [Disjoint actual separating branches give simultaneous cap-power quotients and a finite-original obstruction](poincare-r03-disjoint-actual-separating-branches-give-simultaneous-cap-power-quotients-and-a-finite-original-obstruction.md)
- [A zero-index actual separating-branch cap has finite group whenever the original does](poincare-r03-a-zero-index-actual-separating-branch-cap-has-finite-group-whenever-the-original-does.md)
- [Actual contracted JSJ fibre graphs detect both cone orders and outgoing filling charges](poincare-r03-actual-contracted-jsj-fibre-graphs-detect-both-cone-orders-and-outgoing-filling-charges.md)
- [An actual near-side link reads every outward cycle-port index and the cycle-face index](poincare-r03-an-actual-near-side-link-reads-every-outward-cycle-port-index-and-the-cycle-face-index.md)
- [A zero-charge actual Seifert cycle branch exposes the other full fibre-filled branch groups](poincare-r03-a-zero-charge-actual-seifert-cycle-branch-exposes-the-other-full-fibre-filled-branch-groups.md)
- [The actual complementary branch slope differs from the near-link longitude by a square-divisible framing](poincare-r03-the-actual-complementary-branch-slope-differs-from-the-near-link-longitude-by-a-square-divisible-framing.md)
- [A nontrivial torsion-free actual cycle-block quotient forces infinite group at every filling](poincare-r03-a-nontrivial-torsionfree-actual-cycle-block-quotient-forces-infinite-group-at-every-filling.md)
- [Genuine hyperlinear cycle-block images survive in a common trace of all filling slopes](poincare-r03-genuine-hyperlinear-cycle-block-images-survive-in-a-common-trace-of-all-filling-slopes.md)
- [The actual Seifert cycle vertex has an exact combined-charge face index and fibre normal form](poincare-r03-the-actual-seifert-cycle-vertex-has-an-exact-combined-charge-face-index-and-fibre-normal-form.md)

## Marked instanton factorization and charge-two comparators

- [An actual Seifert cycle block has an exact product of cone and outward knot-instanton ranks](poincare-r03-an-actual-seifert-cycle-block-has-an-exact-product-of-cone-and-outward-knot-instanton-ranks.md)
- [A genuine boundary-injected zero-charge comparator has knot-instanton rank at least four](poincare-r03-a-genuine-boundary-injected-zero-charge-comparator-has-knot-instanton-rank-at-least-four.md)
- [A finite recipient at an actual rank-one genus-three cuff leaves only two Seifert-cycle possibilities](poincare-r03-a-finite-recipient-at-an-actual-rank-one-genus-three-cuff-leaves-only-two-seifert-cycle-possibilities.md)
- [An actual charge-two knot-instanton-minimal outward branch is rationally fibred](poincare-r03-an-actual-charge-two-knot-instanton-minimal-outward-branch-is-rationally-fibred.md)
- [A genuine charge-two instanton-minimal Seifert branch is a trefoil exterior with a two-surgery comparison](poincare-r03-a-genuine-charge-two-instanton-minimal-seifert-branch-is-a-trefoil-exterior-with-a-two-surgery-comparison.md)
- [The actual charge-two comparator has a marked generalized dihedral quotient from its double cover](poincare-r03-the-actual-charge-two-comparator-has-a-marked-generalized-dihedral-quotient-from-its-double-cover.md)
- [An actual rank-one degree-one filling forces the charge-two minimal branch to be a marked trefoil](poincare-r03-an-actual-rank-one-degree-one-filling-forces-the-charge-two-minimal-branch-to-be-a-marked-trefoil.md)
- [A genuine charge-two minimal knot-instanton core has exact ranks at every distance-one filling](poincare-r03-a-genuine-charge-two-minimal-knot-instanton-core-has-exact-ranks-at-every-distance-one-filling.md)

## Actual planar core trace and first double-wrapped sector

- [Killing the actual planar cut fibre gives a marked cyclic one-relator common trace](poincare-r03-killing-the-actual-planar-cut-fibre-gives-a-marked-cyclic-one-relator-common-trace.md)
- [The actual planar cap correction cannot be a pure fibre passage](poincare-r03-the-actual-planar-cap-correction-cannot-be-a-pure-fibre-passage.md)
- [A genuine zero-crossing cap guide gives a four-syllable planar common trace](poincare-r03-a-genuine-zero-crossing-cap-guide-gives-a-four-syllable-planar-common-trace.md)
- [The actual signed return sweep tests the planar zero-guide congruence](poincare-r03-the-actual-signed-return-sweep-tests-the-planar-zero-guide-congruence.md)
- [The first actual double-wrapped planar layer has a trefoil root amalgam and a genus-two fibration](poincare-r03-the-first-actual-double-wrapped-planar-layer-has-a-trefoil-root-amalgam-and-a-genus-two-fibration.md)
- [The first double-wrapped actual genus-two fibre suspends a cable-to-two-cone JSJ torus](poincare-r03-the-first-double-wrapped-actual-genus-two-fibre-suspends-a-cable-to-two-cone-jsj-torus.md)
- [The first double-wrapped actual planar piece has fibre distance one and an exact finite-filling list](poincare-r03-the-first-double-wrapped-actual-planar-piece-has-fibre-distance-one-and-an-exact-finite-filling-list.md)

