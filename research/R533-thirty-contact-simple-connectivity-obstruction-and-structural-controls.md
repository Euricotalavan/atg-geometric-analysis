# Thirty-contact simple-connectivity obstruction and structural controls (R533)

## Main scoped theorem

Every supplied genuine strongly irreducible genus-three Heegaard splitting of a closed oriented integral homology sphere with an actual complete meridian diagram of at most 30 opposite contacts has nontrivial original fundamental group. Equivalently, if such a genus-three splitting is supplied in a simply connected manifold, every complete diagram of it has at least 31 physical contacts. At exactly 30 with no size-two entry, the original group is infinite; the two-entry branch is not asserted to exclude every nontrivial finite group.

The final coherent 9/10 comparison in R532 has now been exhausted using the full fixed-pair 166-row coherent sector, not a pruned selection: 626,000 label candidates, 66,270 necessary signed phases, 484 actual marked settings. Of these, 248 have an actual B-side disjoint-meridian witness; the remaining 236 have 116 retained A-side witnesses and 120 actual chronology-face witnesses. All 484 therefore admit genuine weak pairs. Several independently measured exact replays reproduced the whole phase and final face counts; the full paired source preserves the original actual attaching and word addresses. No general contact upper bound is established.

## Independent general structural results

- Genuine bigon-free genus-g diagrams have two synchronized finite rectangle-strip templates, at most 6g-6 reduced edges per side; their unbounded strip lengths and actual simultaneous gap itineraries are retained.
- The actual square-dual line-orientation double cover branches at faces of length 2 mod 4; if the original is an integral homology sphere, mixed signs force at least two such faces. The cover extends over both actual handlebodies by trivial tangles. For exactly two branched faces its H1 is presented by the original unsigned contact matrix, and for general even branch count by an unsigned-and-bridge block matrix; deck action is negation. These are genuine cover calculations, not genus-lowering or recognition.
- A supplied planar four-contact pair of genuine nonseparating opposite disks with connected complement gives an actual genus-three local handlebody and four injected pants in the old exterior. A compression of that actual exterior produces a genuine opposite pair of geometric intersection two. Killing the same connected seam gives the marked two-identification and alternating four-word quotient, with conditional torsion-free infinitude only. Existence of the pair or compression is not forced.
- Negative control: for any fixed genus g >= 3, actual integral homology-sphere distance-two splittings can have arbitrarily large minimum opposite geometric intersection; these can be minimal genus. This is a strong limitation on universal bounded-contact strategies using homology, strong irreducibility, distance two and minimality alone. No finite-fundamental-group example is asserted.
- At 31 contacts without a size-two entry, eight ordered unsigned shapes survive (six up to true bank exchange), two arithmetic shapes permit coherent size-three entries. Also a supplied actual mixed 9/9 pair cannot have disconnected complement over a finite original at that count. This does not exclude all 31-contact diagrams.

## Review and reproducibility

The proof notes below were checked independently by at least two reviewers and the coordinating researcher. Source computations use exact finite combinatorial checks, not numerical existence claims. The selectable signed type arithmetic (166 fixed-pair rows, 111 mixed, 55 coherent, 11 transpose-fixed, 61 selected mixed, 116 selectable total) was also checked by an actual Lean 4.19.0 kernel run. The two independent statement-fidelity reviews of the exact Lean source have now been completed; the historical compiler note records their status at the earlier compile time. It does not formalize the Heegaard topology, physical chart recognition, or Poincaré conjecture. The high-contact negative controls use the explicitly cited primary literature; no priority claim is made.

From the repository root, with Node.js:

```sh
node research/poincare-r03-thirty-contact-nine-ten-full-coherent-phase-replay.js
node research/poincare-r03-thirty-contact-nine-ten-full-coherent-chronology-face-replay.js
node research/replays/poincare-r03-n30-coherent-k-selectable-nine-ten-signed-types-replay.js
node research/replays/poincare-r03-thirty-one-no-two-unsigned-selector-replay.js
node -e 'console.log(Function(require("fs").readFileSync("research/replays/poincare-r03-n31-disconnected-mixed-nine-nine-signed-annulus-replay.js","utf8"))())'
lean lean/R533SelectableNineTen.lean
```

The full phase and chronology replays may take several minutes and use the earlier exact atlas and face modules already in R532. The Lean source uses kernel `decide` and no extra axioms; see its separate audit.

## Mathematical notes

- [The first eight actual connected nine/ten rows have an exact ordered-target thirty-contact phase pilot](poincare-r03-the-first-eight-actual-connected-nine-ten-rows-have-an-exact-ordered-target-thirty-contact-phase-pilot.md)
- [The first eight actual connected nine/ten thirty-contact rows all have genuine weak pairs](poincare-r03-the-first-eight-actual-connected-nine-ten-thirty-contact-rows-all-have-genuine-weak-pairs.md)
- [The full actual coherent-nine/nine connected nine/ten thirty-contact phase register has 484 settings](poincare-r03-the-full-actual-coherent-nine-nine-connected-nine-ten-thirty-contact-phase-register-has-484-settings.md)
- [Every actual coherent-nine/nine connected nine/ten thirty-contact setting has a genuine weak pair](poincare-r03-every-actual-coherent-nine-nine-connected-nine-ten-thirty-contact-setting-has-a-genuine-weak-pair.md)
- [Every actual strong genus-three integral homology sphere diagram up to thirty contacts has nontrivial original group](poincare-r03-every-actual-strong-genus-three-integral-homology-sphere-diagram-up-to-thirty-contacts-has-nontrivial-original-group.md)
- [Coherent-k nine/ten exact selectable signed type counts: Lean kernel check](r533-lean-selectable-nine-ten-signed-types-kernel-check.md)
- [A finite N30 coherent-k nine/ten selection has only 116 ordered signed types](poincare-r03-a-finite-n30-coherent-k-nine-ten-selection-has-only-116-ordered-signed-types.md)
- [An actual no-two thirty-one-contact diagram has eight ordered unsigned shapes](poincare-r03-an-actual-no-two-thirty-one-contact-diagram-has-eight-ordered-unsigned-shapes.md)
- [An actual mixed width-nine singleton bigon at thirty-one contacts has infinite original group](poincare-r03-an-actual-mixed-width-nine-singleton-bigon-at-thirty-one-contacts-has-infinite-original-group.md)
- [A genuine short mixed theta cannot have a singleton octagon over a finite original](poincare-r03-a-genuine-short-mixed-theta-cannot-have-a-singleton-octagon-over-a-finite-original.md)
- [An actual bigon-free genus-\(g\) diagram has two synchronized bounded rectangle-strip templates](poincare-r03-an-actual-bigon-free-genus-g-diagram-has-two-synchronized-bounded-rectangle-strip-templates.md)
- [The actual square-dual orientation cover detects mixed signs and extends over both banks](poincare-r03-the-actual-square-dual-orientation-cover-detects-mixed-signs-and-extends-over-both-banks.md)
- [Two actual odd faces make the unsigned contact matrix present the branch-cover homology](poincare-r03-two-actual-odd-faces-make-the-unsigned-contact-matrix-present-the-branch-cover-homology.md)
- [Actual integral homology-sphere splittings of distance two can have arbitrarily large minimum opposite contact](poincare-r03-actual-integral-homology-sphere-splittings-of-distance-two-can-have-arbitrarily-large-minimum-opposite-contact.md)
- [The actual distance-two arbitrarily large-contact controls are minimal genus](poincare-r03-the-actual-distance-two-arbitrarily-large-contact-controls-are-minimal-genus.md)
- [An actual planar four-contact pair cuts off a genus-three handlebody with four injected pants](poincare-r03-an-actual-planar-four-contact-pair-cuts-off-a-genus-three-handlebody-with-four-injected-pants.md)
- [A compression of the actual planar four-contact exterior gives a genuine two-contact opposite meridian](poincare-r03-a-compression-of-the-actual-planar-four-contact-exterior-gives-a-genuine-two-contact-opposite-meridian.md)
- [The actual square-dual branch cover has an unsigned-and-bridge homology matrix](poincare-r03-the-actual-square-dual-branch-cover-has-an-unsigned-and-bridge-homology-matrix.md)
- [Killing the actual planar four-contact seam gives two marked identifications and one alternating relation](poincare-r03-killing-the-actual-planar-four-contact-seam-gives-two-marked-identifications-and-one-alternating-relation.md)

## Exact replay / formal sources

- [poincare-r03-thirty-contact-nine-ten-ordered-target-phase-pilot-replay.js](poincare-r03-thirty-contact-nine-ten-ordered-target-phase-pilot-replay.js)
- [poincare-r03-thirty-contact-nine-ten-signed-target-inverse.js](replays/poincare-r03-thirty-contact-nine-ten-signed-target-inverse.js)
- [poincare-r03-thirty-contact-nine-ten-ordered-target-phase-aface-pilot-replay.js](poincare-r03-thirty-contact-nine-ten-ordered-target-phase-aface-pilot-replay.js)
- [poincare-r03-thirty-contact-nine-ten-full-coherent-phase-replay.js](poincare-r03-thirty-contact-nine-ten-full-coherent-phase-replay.js)
- [poincare-r03-thirty-contact-nine-ten-full-coherent-chronology-face-replay.js](poincare-r03-thirty-contact-nine-ten-full-coherent-chronology-face-replay.js)
- [R533SelectableNineTen.lean](../lean/R533SelectableNineTen.lean)
- [poincare-r03-n30-coherent-k-selectable-nine-ten-signed-types-replay.js](replays/poincare-r03-n30-coherent-k-selectable-nine-ten-signed-types-replay.js)
- [poincare-r03-thirty-one-no-two-unsigned-selector-replay.js](replays/poincare-r03-thirty-one-no-two-unsigned-selector-replay.js)
- [poincare-r03-n31-disconnected-mixed-nine-nine-signed-annulus-replay.js](replays/poincare-r03-n31-disconnected-mixed-nine-nine-signed-annulus-replay.js)

## Remaining problem

The central open problem is an actual structural forcing step for an arbitrary hypothetical simply connected minimum-genus splitting: a genuine weak reduction, lower-genus splitting, or forced entry into a solved chart class. The finite theorem and controls do not bridge this gap, and classical Poincaré already has Perelman's proof. This research does not claim a new general proof.
