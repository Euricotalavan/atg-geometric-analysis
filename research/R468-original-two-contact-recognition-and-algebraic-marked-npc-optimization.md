# R468 — Original two-contact recognition and algebraic marked NPC optimization

**Status:** independently reviewed analytic arguments, with exact finite computations where specified. Scope is always the actual marked chart or surface in the cited proof. No new general Poincaré proof or complete Lean formalization is asserted.

## Principal results

- **Actual genus-three reciprocal topology:** the original marked null disk forces a genuine two- or three-contact meridian on a real bank, giving a genuine genus-one auxiliary cap there. In the same chart, **every actual two-contact disk** leads to a correctly marked reciprocal involution and recognizes the original simply connected filling as standard S³. A three-contact disk with all contacts coherent on one panel gives a genuine two-contact disk as well. The original result is not inferred merely from the homology of an auxiliary cap. The both-noncyclic cap exclusions and their finite word replay are retained as alternative conditional arguments, not additional necessary assumptions for the direct short-disk proof.
- **Remaining three-contact geometry:** an actual standard cap has no disk meeting the centers at most twice; opposite repeated contacts on two panels force an even finite auxiliary cap order at least four. Coherent repeated contacts on two panels yield a genuine torus basis after the disk cut. A completely marked local standard-cap example has minimum three and no bank swap, so local auxiliary cap data alone cannot force recognition of the original filling. The one-panel mixed-sign type has a true two-wave description and produces a genuine two-panel coherent repeated disk on the same bank. Thus any still unrecognized chart in this scoped genus-three family has an actual two-panel three-contact disk. For coherent repeats, the actual width-two criterion recognizes the original filling, and correctly marked swaps on that bank exist exactly for the four indicated signed (1,2)/(2,1) winding pairs. Other genuine three-contact patterns remain. In the genuine longitudinal case, the nonstandard cap bank cannot have a disk face of at most four corners; the standard bank has at least 2v/5+4 triangles and must have a mixed triangle. If a pure triangle occurs, the repeated-label constraint gives v≥40. 
- **Marked NPC optimization:** the original common-kernel ratio infimum at disk-set distance at least three is attained by a Euclidean cone metric with a bounded number of negative cones. There are algebraic edge lengths and an algebraic attained optimum. For fixed genus and rational ratio bound, a terminating rational semialgebraic procedure returns a finite algebraic **superset** of all such optimized values, not a decision of actual occurrence or a bound on the unknown optimum. Explicit smooth-metric contact phase estimates yield optimized lower bounds 135/52 (all genera at least two) and 126/41 (genus at least four) under the same distance hypothesis. An exact fixed-metric computation evaluates both systoles and an eventual finite-witness search reaches the optimum without generally recognizing that it has stopped improving. These constrain but do not force a topological reduction.
- **Supplied genus-two twelve-hit charts:** two genuinely marked four-cusp retained exteriors (two-strip and theta) have exact complete holonomies. The theta chart is the specified Eisenstein congruence exterior with ten exact ideal tetrahedra and explicitly marked peripheral paths; the two-strip chart has a cubic holonomy. The theta short norm roster is exactly 1,3,7 under its stated short-slope hypothesis. Norm-one restoration in the marked theta chart yields the actual crossed graph model and genuine original relative descent; norm-three and norm-seven partial fills have exact complete eight- and nine-tetrahedron hyperbolic structures, not yet full-filling recognition. The unbounded equal two-strip family admits exact coordinate-restoration recognition when the given original meridian is one of its two coordinate directions. All conclusions are about these specified physical configurations, not every genus-two splitting.

## Proof and reproducibility index

### Actual reciprocal topology and cap structure

- [The actual reciprocal triangles cannot share an edge and force a meridian-hole bound](poincare-r03-global-actual-reciprocal-triangles-are-edge-disjoint-and-force-a-meridian-hole-bound.md)
- [Two noncyclic reciprocal caps have exactly one finite side](poincare-r03-global-two-noncyclic-reciprocal-caps-have-exactly-one-finite-side.md)
- [The infinite reciprocal cap forces freely trivial quadrilaterals in the actual old null disk](poincare-r03-global-the-infinite-reciprocal-cap-forces-freely-trivial-quadrilaterals.md)
- [Exact finite free-word replay (JavaScript)](poincare-r03-global-the-infinite-reciprocal-cap-forces-freely-trivial-quadrilaterals-check.js)
- [The actual four-rim reciprocal filling has a cyclic cap group](poincare-r03-global-the-actual-four-rim-reciprocal-filling-has-a-cyclic-cap-group.md)
- [The finite cyclic auxiliary cap is a lens space by its genuine branch symmetry](poincare-r03-global-the-actual-finite-cyclic-cap-is-a-lens-space-by-its-branched-orbifold.md)
- [The actual reciprocal null disk has no monogon and forces a two- or three-contact meridian](poincare-r03-global-the-actual-reciprocal-null-disk-has-no-monogon-and-forces-a-two-or-three-contact-meridian.md)
- [An actual order-three cap span restricts the finite cap group](poincare-r03-global-an-actual-order-three-cap-span-restricts-the-finite-cap-group.md)
- [The infinite reciprocal cap is projectively cyclic and all its cyclic covers are rational homology spheres](poincare-r03-global-the-infinite-reciprocal-cap-is-projectively-cyclic-with-rational-homology-cyclic-covers.md)
- [An actual cyclic cap gives an exact opposite trace obstruction](poincare-r03-global-an-actual-cyclic-cap-gives-an-exact-opposite-trace-obstruction.md)
- [A short reciprocal-bank meridian gives an actual genus-one cap](poincare-r03-global-a-short-reciprocal-bank-meridian-gives-an-actual-genus-one-cap.md)
- [One-panel short reciprocal meridians fix the actual cap order and mixed signs](poincare-r03-global-one-panel-short-reciprocal-meridians-fix-the-actual-cap-order-and-mixed-signs.md)
- [An actual standard reciprocal cap forbids two-contact bank meridians](poincare-r03-global-an-actual-standard-reciprocal-cap-forbids-two-contact-bank-meridians.md)
- [A two-contact disk on distinct panels gives the actual reciprocal swap](poincare-r03-global-a-two-contact-disk-on-distinct-panels-gives-the-actual-reciprocal-swap.md)
- [A two-contact disk on one panel is incoherent and yields a distinct-panel disk](poincare-r03-global-a-two-contact-disk-on-one-panel-is-incoherent-and-yields-a-distinct-panel-disk.md)
- [A one-panel longitudinal short disk gives a marked two-wave return](poincare-r03-global-a-one-panel-longitudinal-short-disk-gives-a-marked-two-wave-return.md)
- [Opposite repeated short contacts force an even actual cap order](poincare-r03-global-opposite-repeated-short-contacts-force-an-even-actual-cap-order.md)
- [Coherent repeated three-contact arcs have a marked torus basis and a local standard-cap example](poincare-r03-global-coherent-repeated-three-contact-arcs-have-a-marked-torus-basis-and-local-model.md)
- [Three coherent contacts on one panel produce an actual two-contact disk](poincare-r03-global-three-coherent-contacts-on-one-panel-produce-an-actual-two-contact-disk.md)
- [Opposite repeated short contacts cannot give an order-two cap](poincare-r03-global-opposite-repeated-short-contacts-cannot-give-an-order-two-cap.md)
- [A width-two marked theta meridian recognizes the actual four-rim filling](poincare-r03-global-a-width-two-marked-theta-meridian-recognizes-the-actual-four-rim-filling.md)
- [Weighted triangle transfers localize the actual surviving three-contact patterns](poincare-r03-global-weighted-triangle-transfers-localize-the-actual-surviving-three-contact-patterns.md)
- [A mixed one-panel three-contact meridian gives a coherent two-panel meridian](poincare-r03-global-a-mixed-one-panel-three-contact-meridian-gives-a-coherent-two-panel-meridian.md)
- [A coherent short bank has a correctly marked swap exactly at width two](poincare-r03-global-a-coherent-short-bank-has-a-correctly-marked-swap-exactly-at-width-two.md)
- [The actual longitudinal diagram forces a mixed triangle on the standard-cap bank](poincare-r03-global-the-actual-longitudinal-diagram-forces-a-mixed-triangle-on-the-standard-cap-bank.md)

### Marked metric and systolic optimization

- [A smooth NPC ratio optimizer requires an actual open flat region](poincare-r03-a-smooth-npc-ratio-optimizer-requires-an-open-flat-region-and-a-marked-arclength-potential.md)
- [A smooth NPC ratio optimizer has a wholly flat marked complementary face](poincare-r03-a-smooth-npc-ratio-optimizer-has-a-wholly-flat-marked-complementary-face.md)
- [Full smooth NPC stationarity gives a marked arclength stress potential](poincare-r03-a-smooth-npc-ratio-optimizer-has-an-actual-marked-arclength-stress-potential.md)
- [Bounded cone replacement with the same original marked kernel systole](poincare-r03-comparison-triangles-give-a-bounded-cone-competitor-with-the-same-marked-kernel-systole.md)
- [A locally CAT(0) surface has smooth negative and Euclidean cone approximations in its actual conformal marking](poincare-r03-npc-limit-has-marked-smooth-and-euclidean-cone-approximations-in-one-conformal-class.md)
- [The marked NPC systolic infimum is attained by an actual bounded-cone metric](poincare-r03-the-marked-npc-systolic-infimum-is-attained-by-an-actual-bounded-cone-metric.md)
- [Only finitely many bounded optimized marked systolic ratios in a fixed genus](poincare-r03-fixed-genus-and-ratio-bound-give-only-finitely-many-optimized-marked-systolic-values.md)
- [Algebraic value and actual algebraic cone data at the marked NPC optimum](poincare-r03-the-exact-marked-npc-optimum-has-algebraic-value-and-algebraic-cone-edge-lengths.md)
- [An inverse rhombus slit shortens an uninterleaved kernel turn at a systole-free cone](poincare-r03-inverse-rhombus-slitting-shortens-uninterleaved-kernel-turns-at-systole-free-cones.md)
- [An actual bounded-cone ratio optimizer has a finite marked triangle-edge stress](poincare-r03-bounded-cone-ratio-optimizer-has-a-finite-marked-triangle-edge-stress.md)
- [An actual seam-phase budget gives an explicit uniform marked systolic ratio gap](poincare-r03-a-seam-phase-budget-gives-an-explicit-uniform-gap-for-the-marked-systolic-ratio.md)
- [An effective finite algebraic candidate list below a rational ratio bound](poincare-r03-a-rational-bound-gives-an-effective-finite-algebraic-list-of-marked-optimum-candidates.md)
- [Every actual flat cylinder in a marked ratio optimizer has an ordinary systolic transversal](poincare-r03-every-actual-flat-cylinder-in-a-marked-ratio-optimizer-has-an-ordinary-systolic-transversal.md)
- [A fixed marked algebraic cone metric has an exact systolic evaluation and an eventual optimum search](poincare-r03-a-fixed-marked-algebraic-cone-metric-has-an-exact-systolic-evaluation-and-an-eventual-optimum-search.md)

### Actual twelve-hit and two-strip charts

- [Two actual four-cusp charts for genus-two twelve-hit separating filling pairs](poincare-r03-genus-two-twelve-hit-separating-filling-pairs-have-two-actual-four-cusp-charts.md)
- [The actual twelve-hit theta chart is an Eisenstein congruence exterior](poincare-r03-twelve-hit-theta-chart-is-an-actual-eisenstein-congruence-exterior-with-three-short-filling-norms.md)
- [The actual twelve-hit two-strip chart has a marked cubic complete holonomy](poincare-r03-twelve-hit-two-strip-chart-has-a-marked-cubic-complete-holonomy.md)
- [Ten genuine ideal tetrahedra for the twelve-hit theta exterior, with actual cusp paths](poincare-r03-twelve-hit-theta-exterior-has-ten-exact-ideal-tetrahedra-with-marked-peripheral-paths.md)
- [Three true short restoration normal forms on the actual twelve-hit theta exterior](poincare-r03-twelve-hit-theta-exterior-has-three-true-short-restoration-normal-forms.md)
- [The two short noncoordinate theta restorations are actually hyperbolic](poincare-r03-twelve-hit-theta-short-noncoordinate-restorations-have-exact-hyperbolic-triangulations.md)
- [An actual norm-one twelve-hit theta restoration has the crossed two-block model](poincare-r03-twelve-hit-theta-norm-one-restoration-is-a-marked-crossed-model-and-forces-relative-descent.md)
- [A genuine unbounded two-strip chart family has exact coordinate-restoration recognition](poincare-r03-equal-two-strip-genus-two-charts-have-marked-all-winding-coordinate-recognition.md)

The new reduction is conditional on entering the named reciprocal chart. It neither forces such a chart in an arbitrary simply connected closed 3-manifold nor supplies a general ATG/Poincaré proof. The independent original-topology and optimization lanes remain open.
