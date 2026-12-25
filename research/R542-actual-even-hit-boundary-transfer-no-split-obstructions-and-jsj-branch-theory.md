# R542 — Actual even-hit boundary transfer, no-split obstructions, and JSJ branch theory

Continuation of [R541](R541-actual-annular-core-two-hit-recognition-and-jsj-cycle-block-obstructions.md). The results concern supplied actual configurations with stated marked geometric hypotheses. None asserts that every hypothetical counterexample to the classical Poincaré theorem enters such a configuration.

## Main advances

- **General actual even-hit comparison.** A genuine separating torus with $2m$ transverse inverse-core hits now produces an actual genus-($m+1$) comparison with a known sphere and an injective free boundary marking. The independent lifts of the (m) interface annulus maps to a free covering tree give the required connector register. The chosen map has whole free image exactly when the sum of the reduced closed-level letter counts is one (Nielsen and Fox derivative criterion); geometric once-crossing suffices. For genus three, an actual domain-side compression already suffices under the weaker injective mark. This does not resolve every four-hit case or the complementary incompressible domain branch.
- **Actual no-split chart.** The two real nonseparating tori have joint geometric hit minimum four in the hypothesized nonstandard simply connected original: simultaneous once-each hits give an actual genus-two recognition argument. The actual known-sphere annular core has trivial integral Alexander module, so in the nonstandard branch it is a nontrivial, nonfibred genus-one knot. Unknotted and untwisted Whitehead-double cores, parallel tori, an actual Seifert opposite cut, and all-Seifert genuine torus-piece gluings are excluded by pre-Poincaré recognized sphere constructions. After actual simultaneous canonical placement the opposite cut must retain a non-Seifert JSJ piece. A weaker supplied physical final comparison also implies that the opposite filling has trivial fundamental group, using a genuine unit-exponent relative quotient, prime retractions and Klyachko's theorem; this is not a geometric standard-sphere recognition and adds no simple-connectivity progress in the original already-simply-connected null-extension chart.
- **True native compressions and contacts.** In the specified split and no-split annular cuts the genuine known-domain piece has a compression. Zero or one hit yields a known recognition branch; the remaining compression must have at least two hits. Exact signed face intersections forbid a split one-and-one pattern. In the no-split situation a genuine opposite-sign two-hit joining-face disk forces an essential annulus between the marked peripheral slopes and a toroidal domain piece. No arbitrary low-hit disk or isotopy reducing the original four-hit configuration is claimed.
- **Planar auxiliary lens theory.** Exact reciprocal track blocks give the two once-dual successor residues, marked nonprimitive planar cuts with genuine lens fillings $L(j,r)$, actual pointed diagrams of the lens dual, the exact dual knot-instanton rank (j), and shared twisted zero rank $2j$. A nonwrapping sector has a real two-cone Seifert cut and regular lens dual. The conditional original embedding screen and the cyclic normal-form crossing obstruction concern the real old restoring-core path; zero normal-form length gives a free homotopy only, never an isotopy.
- **Actual branch and filling obstructions.** Genuine crossed four-contact vertices are distinct, with parity/divisibility restrictions. Full signed JSJ edge homology gives prime-field fibre-line graph constraints. Actual outward branches yield complementary cap/longitude-power quotients, finite-image embeddings, and combined cone/outward filling-charge index bounds. The genuine compact-transfer quotient factors through the common trace of every real restoring slope; an irreducible SU(2) lift is guaranteed for odd positive absolute numerator, not for all slopes.
- **Multitorus generalization.** A supplied marked two-bank comparison of an algebraically split link's zero surgery has a unimodular simultaneous-meridian word system, so the opposite group has no nontrivial compact connected Lie image. Its actual graph kernel is perfect by explicit integral noncommutative Mayer–Vietoris elimination. Neither perfectness nor compact silence asserts triviality of a general graph kernel or recognition of an unknown homotopy sphere.

The general forcing step is still open in this research program: arbitrary hypothetical nonstandard simply connected originals must be shown to admit one of the actual recognized comparisons, or the remaining physical compressions must be shown to yield a genuine descent. In this release the actual low-contact obstructions substantially narrow those particular cases without imposing a general theorem on arbitrary Heegaard splittings.

## Evidence and scope

42 mathematical notes are independently reviewed with two or more literal checks and editorial review. Three elementary arithmetic checks were compiled with Lean 4.19.0; they do not formalize the topology, word-group, gauge, or JSJ premises. The three checked theorems are `two_face_not_one_each`, `two_face_zero_other` (standard axioms propext, Quot.sound) and `alpha_minor` (propext). No `sorry` or additional unreviewed axiom is used in those checks. The integer minor check is not a formalization of the full Laurent/group-ring matrix theorem.

- [Lean arithmetic source](R542-actual-two-face-and-alpha-minor-arithmetic.lean) — run `lean research/R542-actual-two-face-and-alpha-minor-arithmetic.lean` with Lean 4.19.0.

### Actual connector marks and general genus-reduction rules

- [An actual even-hit separating torus has an injective free connector boundary mark at every hit count](poincare-r03-an-actual-even-hit-separating-torus-has-an-injective-free-connector-boundary-mark-at-every-hit-count.md)
- [An actual once-crossed capped level upgrades the even-hit connector mark to a whole free-bank map](poincare-r03-an-actual-once-crossed-capped-level-upgrades-the-even-hit-connector-mark-to-a-whole-free-bank-map.md)
- [The chosen actual even-hit connector mark is full exactly at one reduced closed-level letter](poincare-r03-the-chosen-actual-even-hit-connector-mark-is-full-exactly-at-one-reduced-closed-level-letter.md)
- [An injective free boundary mark suffices for the actual genus-three domain compression rule](poincare-r03-an-injective-free-boundary-mark-suffices-for-the-actual-genus-three-domain-compression-rule.md)
- [The actual three-unit annular chart has a split separating four-hit residue or two nonseparating tori](poincare-r03-the-actual-three-unit-annular-chart-has-a-split-separating-four-hit-residue-or-two-nonseparating-tori.md)
- [The actual annulus cut forces a domain compression and marks exactly the one-hit four-to-two bridge](poincare-r03-the-actual-annulus-cut-forces-a-domain-compression-and-marks-exactly-the-one-hit-four-to-two-bridge.md)
- [The actual annulus-cut meridian cannot have one hit on each face](poincare-r03-the-actual-annulus-cut-meridian-cannot-have-one-hit-on-each-face.md)
- [The actual no-split annular domain cut is compressible with a separating joining face](poincare-r03-the-actual-no-split-annular-domain-cut-is-compressible-with-a-separating-joining-face.md)
- [An actual opposite-sign two-hit joining-face meridian forces a marked spanning annulus](poincare-r03-an-actual-opposite-sign-two-hit-joining-face-meridian-forces-a-marked-spanning-annulus.md)
- [Simultaneous once-hits of the two actual no-split tori recognize the original sphere](poincare-r03-simultaneous-once-hits-of-the-two-actual-no-split-tori-recognize-the-original-sphere.md)

### The no-split core and actual opposite-filling recognition

- [An unknotted core in the actual no-split three-unit annular chart recognizes the original sphere](poincare-r03-an-unknotted-core-in-the-genuine-no-split-three-unit-annular-chart-recognizes-the-original-sphere.md)
- [The actual no-split three-unit annular chart has trivial integral Alexander module](poincare-r03-the-actual-no-split-three-unit-annular-chart-has-trivial-integral-alexander-module.md)
- [The actual no-split annular chart cannot have a torus-bundle zero surgery](poincare-r03-the-actual-no-split-annular-chart-cannot-have-a-torus-bundle-zero-surgery.md)
- [The actual no-split annular domain piece is not Seifert fibred](poincare-r03-the-actual-no-split-annular-domain-piece-is-not-seifert-fibred.md)
- [Two actual marked no-split torus banks force the opposite filling to have no nontrivial compact images](poincare-r03-two-actual-marked-no-split-torus-banks-force-the-opposite-filling-to-have-no-nontrivial-compact-images.md)
- [The actual no-split torus-bank comparison already forces the opposite filling simply connected](poincare-r03-the-actual-no-split-torus-bank-comparison-already-forces-the-opposite-filling-simply-connected.md)
- [A Seifert-fibred opposite cut in the actual no-split annular chart recognizes the original sphere](poincare-r03-a-seifert-fibred-opposite-cut-in-the-actual-no-split-annular-chart-recognizes-the-original-sphere.md)
- [An untwisted Whitehead core cannot survive the actual no-split three-unit annular chart](poincare-r03-an-untwisted-whitehead-core-cannot-survive-the-actual-no-split-three-unit-annular-chart.md)
- [An actual Seifert-piece torus gluing with simply connected closed filling is the standard sphere](poincare-r03-an-actual-seifert-piece-torus-gluing-with-simply-connected-closed-filling-is-the-standard-sphere.md)
- [The actual no-split annular zero surgery must have a non-Seifert JSJ piece in a nonstandard residue](poincare-r03-the-actual-no-split-annular-zero-surgery-must-have-a-non-seifert-jsj-piece-in-a-nonstandard-residue.md)

### Exact planar lens geometry, rank, and old core obstruction

- [A nonsingleton planar coherent ribbon has a genuine once-dual disk exactly at two marked successor residues](poincare-r03-a-nonsingleton-planar-coherent-ribbon-has-a-genuine-once-dual-disk-exactly-at-two-marked-successor-residues.md)
- [The two actual planar ribbons of a coherent layer have reciprocal marked blocks](poincare-r03-the-two-actual-planar-ribbons-of-a-coherent-layer-have-reciprocal-marked-blocks.md)
- [A nonprimitive actual planar coherent layer has a marked annular cut with a genuine lens filling](poincare-r03-a-nonprimitive-actual-planar-coherent-layer-has-a-marked-annular-cut-with-a-genuine-lens-filling.md)
- [The actual planar lens dual is one bridge on each side, and the shared fibre mismatch is a unit](poincare-r03-the-actual-planar-lens-dual-is-one-bridge-on-each-side-and-the-shared-fibre-mismatch-is-a-unit.md)
- [The actual planar lens filling reads its second parameter from the retained successor](poincare-r03-the-actual-planar-lens-filling-reads-its-second-parameter-from-the-retained-successor.md)
- [An actual nonprimitive planar shared coherent cuff has exact twisted zero rank twice its spanning contact](poincare-r03-an-actual-nonprimitive-planar-shared-coherent-cuff-has-exact-twisted-zero-rank-twice-its-spanning-contact.md)
- [The actual planar lens dual has a marked two-gap diagram and an exact homology address](poincare-r03-the-actual-planar-lens-dual-has-a-marked-two-gap-diagram-and-an-exact-homology-address.md)
- [A nonwrapping planar track block gives an actual two-cone layer and a regular lens dual](poincare-r03-a-nonwrapping-planar-track-block-gives-an-actual-two-cone-layer-and-a-regular-lens-dual.md)
- [An actually embedded nonwrapping two-cone cut gives a conditional finite-original screen](poincare-r03-an-actually-embedded-nonwrapping-two-cone-cut-gives-a-conditional-finite-original-screen.md)
- [The actual planar restoring core has a cyclic normal-form crossing obstruction at the marked cut torus](poincare-r03-the-actual-planar-restoring-core-has-a-cyclic-normal-form-crossing-obstruction-at-the-marked-cut-torus.md)

### Actual cycle and outward JSJ branch restrictions

- [The actual crossed four-contact torus joins two distinct Seifert cycle vertices in preferred zero](poincare-r03-the-actual-crossed-four-contact-torus-joins-two-distinct-seifert-cycle-vertices-in-preferred-zero.md)
- [Actual Seifert cycle cone orders divide the nonzero Alexander ends and force marked rank parity](poincare-r03-actual-seifert-cycle-cone-orders-divide-the-nonzero-alexander-ends-and-force-marked-rank-parity.md)
- [A shared cone-order prime forces distinct actual fibre lines across every JSJ edge](poincare-r03-a-shared-cone-order-prime-forces-distinct-actual-fibre-lines-across-every-jsj-edge.md)
- [The actual matched fibre lines form a prime-field graph with a ramified-vertex and cycle obstruction](poincare-r03-the-actual-matched-fibre-lines-form-a-prime-field-graph-with-a-ramified-vertex-and-cycle-obstruction.md)
- [An actual separating two-cone to two-cone Seifert edge forces infinite original at fibre distance at least two](poincare-r03-an-actual-separating-two-cone-to-two-cone-seifert-edge-forces-infinite-original-at-fibre-distance-at-least-two.md)
- [A genuine separating JSJ branch gives a marked homology-sphere cap and a longitude-power quotient](poincare-r03-a-genuine-separating-jsj-branch-gives-a-marked-homology-sphere-cap-and-a-longitude-power-quotient.md)
- [An actual two-cone near side transfers finite quotients of its outward fibre-filled branch](poincare-r03-an-actual-two-cone-near-side-transfers-finite-quotients-of-its-outward-fibre-filled-branch.md)
- [Multiple actual fibre-filled branches of a Seifert vertex have a marked orbifold-amalgam screen](poincare-r03-multiple-actual-fibre-filled-branches-of-a-seifert-vertex-have-a-marked-orbifold-amalgam-screen.md)
- [Actual Seifert vertices have a combined cone and outward filling-charge register](poincare-r03-actual-seifert-vertices-have-a-combined-cone-and-outward-filling-charge-register.md)
- [The actual cycle-block transfer factors through a common trace of every restoring slope](poincare-r03-the-actual-cycle-block-transfer-factors-through-a-common-trace-of-every-restoring-slope.md)

### Multitorus marked comparison and noncommutative homology

- [An actual marked multitorus comparison over algebraically split zero surgery forces compact-image silence](poincare-r03-an-actual-marked-multitorus-comparison-over-algebraically-split-zero-surgery-forces-compact-image-silence.md)
- [The actual multitorus graph kernel is perfect by an integral noncommutative cover matrix](poincare-r03-the-actual-multitorus-graph-kernel-is-perfect-by-an-integral-noncommutative-cover-matrix.md)
