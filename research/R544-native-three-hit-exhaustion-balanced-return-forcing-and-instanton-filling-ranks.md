# R544 — Native three-hit exhaustion, balanced-return forcing, and instanton filling ranks

Continuation of [R543](R543-native-no-split-three-hit-threshold-seifert-branch-arithmetic-and-instanton-ranks.md). All local geometric results concern their stated actual marked hypotheses. Classical three-dimensional Poincaré is already proved; this program tests a separate proof route.

## Main advances

- **Complete native three-hit classification.** In the supplied strong nonstandard simply connected three-unit no-split annular chart, genuine native compression disks exist but have at least four total face hits. The only three-hit possibilities, two joining and one returning or zero joining and three returning, are now closed by actual coupled core-interval transfer, the coherent theta-footprint obstruction, and the marked mixed return product/trefoil comparison. No assertion is made that an arbitrary hypothetical counterexample has such a chart or that a four-hit disk occurs.
- **General signed return-only obstruction.** For any geometric count, a real compression disk missing the joining face has signed return magnitude at most one. This follows from the two genuine peripheral indices, the actual old punctured-torus face and an integral Mayer–Vietoris obstruction, with no assumption of simple connectivity in this signed bound. When the signed magnitude is one, a true spanning annulus and genuine genus-two double filling give the old marked meridian solid torus, by pre-Poincaré Heegaard genus additivity. The new actual once-each comparison recognizes the original under simple connectivity. Consequently in the specified nonstandard simply connected residue every return-only disk is balanced, of even geometric count. This does not bound the number of balanced hits or control disks with joining-face hits.
- **Higher-contact marked structure.** The actual two-plus-two four-hit footprint has two exact forms; the coherent case has both essential rim slopes, exactly one old meridian and another at distance two modulo four. The opposite case has an actual old-slope constraint and a genuine common pants collar in the specified one-null branch. The coherent-return rotation permutation and its actual cuff words are determined by the two genuine spot rotations. The mixed three-like, one-opposite four-return case is independently excluded by a physical ribbon and Seifert calculation. No general four-hit closure is asserted.
- **Actual rank-one finite cuff comparisons.** The named capped cuff torus in the supplied finite-recipient branch is isotopic to the actual canonical cycle torus, carrying the true restoring core. The old two layers satisfy an exclusive product dichotomy (capped one-hit or shared index one). In the supplied pants branch the actual charge-two outward exterior admits a genuine genus-two splitting, every actual filling has genus at most two, and the closed degree-two comparator is irreducible. The exact finite integral-homology-sphere cap roster in that branch consists only of the two actual degree-one neighbors of the degree-two slope when the genuine fibre genus is one. No old core avoidance or original filling recognition is inferred from this roster.
- **Marked instanton rank laws.** For an actual irreducible, boundary-injected homology solid torus with genuine degree-two meridian $f$ and knot-instanton rank two at that filling, every primitive slope $\xi$ of positive distance has framed rank $\max\{|[\xi]|,(2g-1)\Delta(f,\xi)\}$ in every bundle class. A true odd-distance annulus-sum cyclic-cover computation and ungraded Künneth equality remove the irreducibility restriction on the closed comparator; decorated Farey triangles prove both bundle ranks at positive even distance. The second bundle at the comparator itself has only the stated bounds. For a genuine primitive Floer-simple core of general degree $p\ge2$, the supplied rank-$p$ Euler equality and true taut cut yield a fibre and one line per residue, and an exact cyclic-gap rank formula at positive distances coprime to $p$. This does not assert all general noncoprime or second-bundle ranks.
- **Even-step four-track planar family.** The actual supplied marks $j=3q-1$, $k=4$, $r=3$ with $q\ge4$ even give an exact root amalgam and genuine fibre, a nonperipheral torus map and an actual toroidal piece. The actual peripheral centralizer saturation and a matched relative-boundary model identify the genuine order-two cable and inner disk-$(2,q-1)$ Seifert piece, including the marked interface fibre distance one. The newly exact marked finite-filling roster has seven slopes for $q=4$, four for $q=6$, two for $q\ge8$; none gives an integral homology sphere. The explicit factorized Alexander determinant and pointed-lens grade support follow from the genuine deck graph and independent meridional rank. None of these results places the old restoring core relative to the inner piece.

The general forcing problem remains open: produce a legitimate descent or show that every arbitrary hypothetical nonstandard simply connected original is forced into a recognized actual comparison. The new signed theorem eliminates entire classes of native disks even at arbitrary geometric count, but leaves balanced and joining-face cases.

## Evidence and scope

26 exact mathematical notes have at least two independent literal reviews and root editorial review. Four elementary arithmetic lemmas were compiled using Lean 4.19.0: `even_total_balanced`, `odd_total_signed_unit`, `even_not_four_divisible`, and `rank_one_degree_one`. The first three use standard axioms `propext`, `Quot.sound`; the last also uses `Classical.choice`. None uses `sorry` or an added axiom. These are purely arithmetic checks of nominated consequences, not formalization of the topology, Floer formulae, or Poincaré proof.

- [Lean arithmetic source](R544-signed-return-and-rank-one-arithmetic.lean) — run `lean research/R544-signed-return-and-rank-one-arithmetic.lean`; SHA-256 `2491aa9a11c570d096f44b23a1d536ae3637de19d9d7cbfe4acf2860ce3fa6e5`.

## Complete native three-hit exhaustion and general signed-return recognition

- [Three coherent actual return-face hits are excluded by the true theta footprint](poincare-r03-three-coherent-actual-return-face-hits-are-excluded-by-the-true-theta-footprint.md)
- [An actual two-joining one-return compression recognizes the original by a marked genus-two comparison](poincare-r03-an-actual-two-joining-one-return-compression-recognizes-the-original-by-a-marked-genus-two-comparison.md)
- [An actual mixed three-return-face compression gives a product recognition or a marked trefoil residue](poincare-r03-an-actual-mixed-three-return-face-compression-gives-a-product-recognition-or-a-marked-trefoil-residue.md)
- [The actual essential mixed three-return residue recognizes the original by a new marked once-each comparison](poincare-r03-the-actual-essential-mixed-three-return-residue-recognizes-the-original-by-a-new-marked-once-each-comparison.md)
- [Every actual native compression in the nonstandard no-split annular chart has at least four face hits](poincare-r03-every-actual-native-compression-in-the-nonstandard-no-split-annular-chart-has-at-least-four-face-hits.md)
- [Every actual return-only compression in the no-split annular cut has signed magnitude at most one](poincare-r03-every-actual-return-only-compression-in-the-no-split-annular-cut-has-signed-magnitude-at-most-one.md)
- [Every actual unbalanced return-only compression recognizes the simply connected original by a marked solid-torus replacement](poincare-r03-every-actual-unbalanced-return-only-compression-recognizes-the-simply-connected-original-by-a-marked-solid-torus-replacement.md)

## True higher-contact ribbon structure and the two-plus-two constraints

- [Every actual coherent returning ribbon has an exact marked permutation and at most two rotation defects](poincare-r03-every-actual-coherent-returning-ribbon-has-an-exact-marked-permutation-and-at-most-two-rotation-defects.md)
- [The actual two-joining two-return four-hit disk has two explicit marked ribbon types](poincare-r03-the-actual-two-joining-two-return-four-hit-disk-has-two-explicit-marked-ribbon-types.md)
- [Both actual coherent two-plus-two footprint annuli have essential rims](poincare-r03-both-actual-coherent-two-plus-two-footprint-annuli-have-essential-rims.md)
- [The actual coherent two-plus-two footprints have one old meridian and one distance two modulo four](poincare-r03-the-actual-coherent-two-plus-two-footprints-have-one-old-meridian-and-one-distance-two-mod-four.md)
- [An actual opposite two-plus-two disk marks the old slopes and a genuine common pants collar](poincare-r03-an-actual-opposite-two-plus-two-disk-marks-the-old-slopes-and-a-genuine-common-pants-collar.md)
- [An actual three-like one-opposite four-return compression is excluded by its marked ribbon](poincare-r03-an-actual-three-like-one-opposite-four-return-compression-is-excluded-by-its-marked-ribbon.md)

## Actual finite-recipient cuff geometry and classified outward degree-one caps

- [The named capped cuff torus is actually the canonical cycle torus in the finite-recipient branch](poincare-r03-the-named-capped-cuff-torus-is-actually-the-canonical-cycle-torus-in-the-finite-recipient-branch.md)
- [An actual genus-three finite cuff recipient forces exactly one of capped one-hit and shared index one](poincare-r03-an-actual-genus-three-finite-cuff-recipient-forces-exactly-one-of-capped-one-hit-and-shared-index-one.md)
- [The actual charge-two outward branch in the finite cuff pants case has a marked genus-two splitting](poincare-r03-the-actual-charge-two-outward-branch-in-the-finite-cuff-pants-case-has-a-marked-genus-two-splitting.md)
- [The actual charge-two outward branch in the finite cuff pants case has an exact finite integral-homology-sphere filling roster](poincare-r03-the-actual-charge-two-outward-branch-in-the-finite-cuff-pants-case-has-an-exact-finite-integral-homology-sphere-filling-roster.md)

## Exact marked instanton filling ranks and the primitive cyclic-gap recipe

- [A genuine charge-two minimal core with irreducible comparator has exact odd-distance filling ranks](poincare-r03-a-genuine-charge-two-minimal-core-with-irreducible-comparator-has-exact-odd-distance-filling-ranks.md)
- [The genuine charge-two minimal core odd-distance law forces both bundle ranks at all positive distances](poincare-r03-the-genuine-charge-two-minimal-core-odd-distance-law-forces-both-bundle-ranks-at-all-positive-distances.md)
- [The actual charge-two minimal core filling rank law needs no closed-comparator irreducibility](poincare-r03-the-actual-charge-two-minimal-core-filling-rank-law-needs-no-closed-comparator-irreducibility.md)
- [A genuine primitive instanton-Floer-simple core has an exact cyclic-gap rank recipe at coprime distances](poincare-r03-a-genuine-primitive-instanton-floer-simple-core-has-an-exact-cyclic-gap-rank-recipe-at-coprime-distances.md)

## Actual even-step four-track layers: fibre, torus splitting and finite fillings

- [An infinite actual double-wrapped planar slope family has marked free kernels and is not Seifert](poincare-r03-an-infinite-actual-double-wrapped-planar-slope-family-has-marked-free-kernels-and-is-not-seifert.md)
- [Every actual even-step four-track double-wrapped planar layer has a root amalgam and is toroidal](poincare-r03-every-actual-even-step-four-track-double-wrapped-planar-layer-has-a-root-amalgam-and-is-toroidal.md)
- [Every actual even-step four-track layer has a marked order-two cable and an inner two-cone JSJ piece](poincare-r03-every-actual-even-step-four-track-layer-has-a-marked-order-two-cable-and-an-inner-two-cone-jsj-piece.md)
- [The actual marked even-step four-track cable layer has an exact finite-filling list](poincare-r03-the-actual-marked-even-step-four-track-cable-layer-has-an-exact-finite-filling-list.md)
- [The actual even-step four-track layer has a factorized Alexander determinant and an exact pointed-lens grade register](poincare-r03-the-actual-even-step-four-track-layer-has-a-factorized-alexander-determinant-and-an-exact-pointed-lens-grade-register.md)
