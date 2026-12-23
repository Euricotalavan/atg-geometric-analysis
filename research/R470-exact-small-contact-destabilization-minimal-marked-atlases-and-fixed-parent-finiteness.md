# R470 — Exact small-contact destabilization, minimal marked atlases, and fixed-parent finiteness

This update continues the topology research in [R469](R469-primitive-pair-reciprocal-forcing-exact-marked-optimization-and-all-winding-recognition.md). Forty new research files (including reproducible rational-verifier companions) passed two independent literal reviews and final integration review. The scope is always the specified actual marked configurations, not arbitrary closed simply connected 3-manifolds. The computational certificates were independently replayed; no new general Lean-verified Poincaré theorem is claimed.

## Highlights

- For the fixed genus-two five-crossing pentagon or six-crossing no-monogon/no-digon null-homologous filling trace, the actual marked rank-two handlebody solutions form exactly five kernels. Every integral homology sphere among their original ordered gluings is stabilized by two genuine meridians meeting once; the resulting genus-one gluing is standard. The five-contact chart has 20 ordered standard-sphere gluings and five identity doubles. The six-contact chart has 18 standard-sphere gluings, two order-three lens gluings, and five identity doubles. No arbitrary splitting is shown to admit either curve.
- Given a finite marked surface loop packet, the minimal actual compressionbodies killing it form a finite computably constructible antichain. A finite list gives a marked maximal-rank equation/inequation decision, and a separate effective finite restoration superlist covers fixed-packet finite-group splittings of distance at least three. The latter is a superlist, not a terminal recognition or simultaneous disk-set orbit algorithm.
- For the genuine coherent reciprocal two-cusp parent, exact linking and the determinant force any integral homology-sphere filling on the two specified lines to use the original old meridian; the simply connected pair is unique. In the genuine doubly coherent case every such three-line integral homology-sphere filling similarly uses the old meridian. The actual old-first exterior, JSJ, marked annulus exclusion and partial long-filling criterion yield at most 24 genuine residual pairs per fixed double-coherent parent, even without hyperbolicity of the old-first exterior. This is not finiteness over all marked parents.
- The 33 named second-slope cases of the actual twelve-hit nonunit theta–theta roster all have certified complete finite-volume hyperbolic two-cusp interiors. Exact rational contraction, signed logarithmic branches, and actual boundary markings were checked; six require genuine Pachner moves. No claim about subsequent restorations.
- A genuine singular geodesic contact-component count retains the genus packing bound; the opposite two-strip widths and orientation-sensitive reciprocal phase are exact marked calculations.

## Finite marked topology and algebra

- [A fixed finite packet of surface loops has a finite actual compressionbody atlas](poincare-r03-a-finite-packet-of-surface-loops-has-a-finite-actual-compressionbody-atlas.md)
- [The finite marked compressionbody atlas is effectively constructible](poincare-r03-the-finite-marked-compressionbody-atlas-is-effectively-constructible.md)
- [Geometric handlebody discrimination gives a finite minimal atlas for all marked compressionbodies](poincare-r03-marked-handlebody-discrimination-gives-the-finite-minimal-compressionbody-atlas.md)
- [Finite equation and inequation packets have an exact marked handlebody test](poincare-r03-maximal-rank-marked-free-quotients-have-an-exact-finite-equation-inequation-test.md)
- [Finite fundamental group gives only finitely many whole marked pairs killing a fixed loop packet](poincare-r03-fixed-loop-packets-give-finitely-many-actual-finite-group-high-distance-heegaard-pairs.md)
- [An effective finite marked restoration superlist for a fixed loop packet](poincare-r03-fixed-loop-packets-give-an-effective-finite-marked-restoration-superlist.md)

## Direct singular contact packing and small-contact destabilization

- [Actual singular self-contact components retain the genus packing bound](poincare-r03-singular-self-contact-components-retain-the-genus-packing-bound.md)
- [The actual five-crossing pentagon trace has five one-intersection rims and three marked products](poincare-r03-five-crossing-pentagon-trace-has-five-actual-one-intersection-rims-and-three-marked-products.md)
- [Three cyclic pentagon words force a named generator to die in the rank-two free target](poincare-r03-five-cyclic-word-relations-force-a-zero-generator-in-the-actual-rank-two-free-target.md)
- [An actual five-crossing pentagon trace has five marked handlebodies and forces original destabilization](poincare-r03-an-actual-five-crossing-pentagon-trace-has-five-marked-handlebodies-and-forces-original-destabilization.md)
- [Three marked six-arc relations force two arc labels to agree in the rank-two free target](poincare-r03-six-long-arc-marked-relations-force-two-actual-arc-labels-to-agree-in-rank-two.md)
- [The actual six-crossing trace has a six-strip word chart and two-contact rims](poincare-r03-six-crossing-traces-have-actual-six-strip-word-chart-and-two-contact-rims.md)
- [An actual six-crossing chart gives five marked handlebodies and true genus-one destabilizations](poincare-r03-an-actual-six-crossing-chart-has-five-marked-handlebodies-and-forces-original-destabilization.md)

## Actual reciprocal bank structure and marked linking

- [Every residual both-primitive bank is an actual once-punctured-torus product](poincare-r03-global-every-residual-both-primitive-bank-is-an-actual-once-punctured-torus-product.md)
- [A product primitive bank has the correctly marked swap exactly for square-one lens coefficient](poincare-r03-global-a-product-primitive-bank-has-the-correctly-marked-swap-exactly-for-square-one-lens-coefficient.md)
- [The actual product-bank seam is unique and controls every panel symmetry](poincare-r03-global-the-actual-product-bank-seam-is-unique-and-controls-every-panel-symmetry.md)
- [A residual product bank has a finite faithful image on the actual rim-setwise gluing surface](poincare-r03-global-a-residual-product-banks-actual-rim-setwise-gluing-image-is-finite-and-faithful.md)
- [The actual product lens linking gives a signed coefficient congruence](poincare-r03-global-the-actual-product-lens-linking-gives-a-signed-coefficient-congruence.md)
- [The actual drilled coherent theta outside is two-cusped hyperbolic](poincare-r03-global-the-actual-drilled-coherent-theta-outside-is-two-cusped-hyperbolic.md)
- [The \(c\)-first drilled parent is a marked solid-torus sum with the actual opposite cap](poincare-r03-global-the-c-first-drilled-parent-is-a-marked-solid-torus-sum-with-the-actual-opposite-cap.md)
- [Actual two-core linking restricts the standard opposite cap to orders seven and eleven](poincare-r03-global-the-actual-two-core-linking-restricts-the-standard-opposite-cap-to-orders-seven-and-eleven.md)
- [The actual cyclic opposite cap has an exact projective triangle criterion](poincare-r03-global-the-cyclic-opposite-cap-has-an-exact-projective-triangle-criterion.md)
- [One fixed two-cusp reciprocal parent has finitely many residual filling pairs](poincare-r03-global-one-fixed-two-cusp-reciprocal-parent-has-finitely-many-residual-filling-pairs.md)
- [The two-cusp reciprocal residual count is at most twenty-four per parent](poincare-r03-global-the-two-cusp-reciprocal-residual-count-is-uniformly-at-most-twenty-four-per-parent.md)
- [A fixed coherent two-cusp family has one actual simply connected filling](poincare-r03-global-a-fixed-coherent-two-cusp-family-has-one-actual-simply-connected-filling.md)
- [Two actual coherent primitive banks have a marked three-core linking matrix](poincare-r03-global-two-actual-coherent-primitive-banks-have-a-marked-three-core-linking-matrix.md)
- [The actual doubly drilled coherent reciprocal parent is three-cusped hyperbolic](poincare-r03-global-the-actual-doubly-drilled-coherent-reciprocal-parent-is-three-cusped-hyperbolic.md)
- [Two actual coherent banks have a sharply restricted signed cap-order roster](poincare-r03-global-double-coherent-banks-have-an-exact-signed-order-roster.md)
- [A fixed double-coherent parent has no old meridian shift](poincare-r03-global-a-fixed-double-coherent-parent-has-no-old-meridian-shift.md)
- [The actual double-drilled old-first manifold is irreducible and controls fixed-parent counts](poincare-r03-global-the-actual-double-drilled-old-first-manifold-is-irreducible-and-controls-fixed-parent-counts.md)
- [The actual double old-first exterior has no annulus between its two theta directions](poincare-r03-global-the-actual-double-old-first-exterior-has-no-annulus-between-its-two-theta-directions.md)
- [An infinite fixed double-coherent family forces the actual theta-direction annulus](poincare-r03-global-an-infinite-fixed-double-coherent-family-forces-the-actual-theta-direction-annulus.md)
- [The fixed double-coherent residual count is unconditionally at most twenty-four](poincare-r03-global-the-fixed-double-coherent-residual-count-is-unconditionally-at-most-twenty-four.md)

## Exact theta fillings and marked strip geometry

- [Exact unmarked census identifications of the two short hyperbolic theta partial fillings](poincare-r03-twelve-hit-theta-two-short-hyperbolic-partial-fills-have-exact-census-identifications.md)
- [The two actual opposite strip widths are modular first-return times](poincare-r03-two-strip-separating-pairs-have-exact-opposite-multiplicities-by-modular-first-return.md)
- [The two-strip rotation parameter inverts under the actual opposite cut](poincare-r03-two-strip-genus-two-phase-rotation-is-reciprocal-under-the-actual-opposite-cut.md)
- [Twenty-seven actual second theta restorations have certified complete hyperbolic interiors](poincare-r03-twelve-hit-theta-twenty-seven-actual-second-fillings-have-certified-hyperbolic-interiors.md)
- [Standalone rational verifier for the twenty-seven actual theta second fillings](poincare-r03-twelve-hit-theta-second-fill-positive-hyperbolicity-rational-verifier.md)
- [All six remaining named second theta restorations are hyperbolic after actual marked Pachner moves](poincare-r03-twelve-hit-theta-all-six-remaining-second-fillings-are-hyperbolic-on-marked-retriangulations.md)
- [Standalone exact verifier for six Pachner-rerouted second theta fillings](poincare-r03-twelve-hit-theta-six-pachner-rerouted-second-fills-rational-verifier.md)


## Remaining gap

The new classification eliminates the supplied small-contact genus-two charts, but does not force a low-contact common-kernel curve, an actual destabilization or a weak reduction in an arbitrary strongly irreducible splitting. The marked reciprocal results constrain fixed parents and do not bound arbitrary gluing choices; the theta calculations stop before the remaining true third and final restorations. Further work must retain these distinctions.
