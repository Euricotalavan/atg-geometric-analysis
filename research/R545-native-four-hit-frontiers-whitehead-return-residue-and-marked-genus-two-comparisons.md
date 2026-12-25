# R545: Native four-hit frontiers, the marked Whitehead return residue, and genus-two comparisons

This update concerns the **supplied, actual no-split annular-domain comparison** in the topology strand. It does not prove that an arbitrary simply connected closed 3-manifold admits this chart or a disk with four native contacts. The classical Poincaré conjecture is known; a distinct proof is the long-term goal, not a theorem of this update.

## Principal conclusions

- **Four joining hits, no returns.** The genuine joining-only disk gives a second marked embedding of its collar-and-disk piece in `Y # (S² × S¹)`. The frontier separates in the native zero-filled manifold. The sphere/genus-two frontier is recognized by an actual framed bridge (including a potentially knotted returning interval), followed by the genuine reverse surgery and cancellation of the known sphere-times-circle summand. The remaining torus residue has an essential twice-hit frontier, trivial Alexander module of the supplied source knot, and peripheral normal generation on the outside piece. A real cap-meridian annulus recuts this residue into two marked tori with an exact free boundary map; a **favorable one-native-hit placement** is recognized by the second zero-surgery argument. Its placement is not automatic.
- **Four balanced returning hits, no joining hits.** The actual capped-level inessential return reductions and alternating all-essential order are treated, as is the adjacent-sign planar same-gap residue via an actual offside replacement in a known sphere. The distinct-gap all-essential residue is identified with the **peripherally marked Whitehead link exterior**, not merely a group isomorphism. Its genuine upper meridian cap gives the old marked solid torus and an auxiliary framed bridge. Its natural once-each comparison has an exact rank-two free-quotient test on a supplied filled outside piece. The obstruction when the integral parameter is nonzero does not rule out all other comparisons. The opposite-region handlebody gives a real genus-two Heegaard splitting of the original; the domain handlebody gives a Hopf obstruction to that natural rank-two mark. The region dichotomy requires atoroidality as stated.
- **Marked genus-two tests.** With an actual known-sphere comparison, exact injective free boundary marking, and an actual supplied connected-sum decomposition, the cyclic and the more general torsion-free-homology tests recognize the simply connected summand without using classical Poincaré as a black box.

All results are limited by their explicit geometric hypotheses. The remaining bottleneck is a general forcing/genus-lowering theorem. Neither all four-hit charts nor even the entire residual distinct-gap branch are asserted closed.

## Review and replay

The following 31 mathematical notes were read in full, with independent exact-version reviews by at least two researchers. All their linked local dependencies were located in this update or the preceding repository state. The [Lean source](R545-four-contact-finite-arithmetic.lean) was compiled with Lean 4.19.0: it checks the finite angular-order list and elementary integer constraints (five declarations). It is not a formalization of any 3-manifold theorem. The two finite list computations require no axioms; the elementary integer declarations use only standard Lean axioms `propext` and/or `Quot.sound`.

### Four joining hits
- [The actual four-joining sphere frontier forces the other footprint to have the old meridian](poincare-r03-the-actual-four-joining-sphere-frontier-forces-the-other-footprint-to-have-the-old-meridian.md)
- [The actual four-joining sphere and genus-two frontier recognizes the original by a framed bridge](poincare-r03-the-actual-four-joining-sphere-and-genus-two-frontier-recognizes-the-original-by-a-framed-bridge.md)
- [Every actual joining-only disk gives a marked handlebody comparison and a separating primitive frontier](poincare-r03-every-actual-joining-only-disk-gives-a-marked-handlebody-comparison-and-a-separating-primitive-frontier.md)
- [The actual four-joining torus residue reduces to one essential twice-hit frontier with a cyclic mark obstruction](poincare-r03-the-actual-four-joining-torus-residue-reduces-to-one-essential-twice-hit-frontier-with-a-cyclic-mark-obstruction.md)
- [An actual four-joining zero-return disk has two marked alternating torus footprints](poincare-r03-an-actual-four-joining-zero-return-disk-has-two-marked-alternating-torus-footprints.md)
- [One actual four-joining footprint has a physical product splitting and real cap attachments](poincare-r03-one-actual-four-joining-footprint-has-a-physical-product-splitting-and-real-cap-attachments.md)
- [An actual four-joining disk cannot have an empty one-band cap in the nonstandard residue](poincare-r03-an-actual-four-joining-disk-cannot-have-an-empty-one-band-cap-in-the-nonstandard-residue.md)
- [The actual four-joining neighbourhood has an exact two-sided frontier and native core register](poincare-r03-the-actual-four-joining-neighbourhood-has-an-exact-two-sided-frontier-and-native-core-register.md)
- [The actual four-joining core piece has a second marked embedding with handlebody complement](poincare-r03-the-actual-four-joining-core-piece-has-a-second-marked-embedding-with-handlebody-complement.md)
- [The actual four-joining frontier reads the exact free marks of its second embedding](poincare-r03-the-actual-four-joining-frontier-reads-the-exact-free-marks-of-its-second-embedding.md)
- [The actual four-joining torus residue has trivial knot Alexander module and peripheral normal generation](poincare-r03-the-actual-four-joining-torus-residue-has-trivial-knot-alexander-module-and-peripheral-normal-generation.md)
- [The actual four-joining torus residue punctures to an essential two-boundary longitude surface](poincare-r03-the-actual-four-joining-torus-residue-punctures-to-an-essential-two-boundary-longitude-surface.md)
- [The actual four-joining torus residue has a nonseparating annulus on the genuine cap meridian](poincare-r03-the-actual-four-joining-torus-residue-has-a-nonseparating-annulus-on-the-genuine-cap-meridian.md)
- [The actual cap annulus recuts the torus residue into two marked tori with an exact free boundary map](poincare-r03-the-actual-cap-annulus-recuts-the-torus-residue-into-two-marked-tori-with-an-exact-free-boundary-map.md)
- [A favorable actual cap-annulus recut recognizes the original by a second zero surgery](poincare-r03-a-favorable-actual-cap-annulus-recut-recognizes-the-original-by-a-second-zero-surgery.md)

### Balanced return disks
- [The actual separating planar four-return cable residue is recognized by a marked offside replacement](poincare-r03-the-actual-separating-planar-four-return-cable-residue-is-recognized-by-a-marked-offside-replacement.md)
- [An actual balanced return-only disk whose inner rim reduces to two opposite hits recognizes the original](poincare-r03-an-actual-balanced-return-only-disk-whose-inner-rim-reduces-to-two-opposite-hits-recognizes-the-original.md)
- [An actual balanced four-return disk with an inessential spot-closed return recognizes the original](poincare-r03-an-actual-balanced-four-return-disk-with-an-inessential-spot-closed-return-recognizes-the-original.md)
- [An actual alternating balanced four-return ribbon with all essential returns is impossible](poincare-r03-an-actual-alternating-balanced-four-return-ribbon-with-all-essential-returns-is-impossible.md)
- [A balanced actual return-only disk with nonseparating inner rim attaches on the primitive old meridian in homology](poincare-r03-a-balanced-actual-return-only-disk-with-nonseparating-inner-rim-attaches-on-the-primitive-old-meridian-in-homology.md)
- [A balanced actual return-only disk with separating inner rim has a marked off-side branch in the known sphere](poincare-r03-a-balanced-actual-return-only-disk-with-separating-inner-rim-has-a-marked-off-side-branch-in-the-known-sphere.md)
- [An actual balanced adjacent-sign planar four-return ribbon has one forbidden rotor and one marked separating cable residue](poincare-r03-an-actual-balanced-adjacent-sign-planar-four-return-ribbon-has-one-forbidden-rotor-and-one-marked-separating-cable-residue.md)
- [The actual separating balanced four-return rotor with solid-torus offside has a marked cyclic comparison](poincare-r03-the-actual-separating-balanced-four-return-rotor-with-solid-torus-offside-has-a-marked-cyclic-comparison.md)

### Distinct-gap return and Whitehead exterior
- [A balanced actual nonseparating return has a rose-silent upper port and an exact integral cyclic-cover module](poincare-r03-a-balanced-actual-nonseparating-return-has-a-rose-silent-upper-port-and-an-exact-integral-cyclic-cover-module.md)
- [The actual distinct-gap balanced four-return ribbon has exactly marked two-torus words and a cyclic module](poincare-r03-the-actual-distinct-gap-balanced-four-return-ribbon-has-exactly-marked-two-torus-words-and-a-cyclic-module.md)
- [The actual distinct-gap four-return piece is a peripherally marked Whitehead link exterior](poincare-r03-the-actual-distinct-gap-four-return-piece-is-a-peripherally-marked-whitehead-link-exterior.md)
- [The natural marked genus-two transfer of the actual Whitehead return piece has an exact free-quotient test](poincare-r03-the-natural-marked-genus-two-transfer-of-the-actual-whitehead-return-piece-has-an-exact-free-quotient-test.md)
- [The actual Whitehead return interval has a marked bridge in its genuine upper meridian cap](poincare-r03-the-actual-whitehead-return-interval-has-a-marked-bridge-in-its-genuine-upper-meridian-cap.md)
- [The actual balanced nonseparating Whitehead residue has a genus-two opposite region and a free-mark obstruction](poincare-r03-the-actual-balanced-nonseparating-whitehead-residue-has-a-genus-two-opposite-region-and-a-free-mark-obstruction.md)

### Marked low-genus comparisons
- [An actual genus-two free boundary comparison with torsion-free homology recognizes its supplied simply connected summand](poincare-r03-an-actual-genus-two-free-boundary-comparison-with-torsion-free-homology-recognizes-its-supplied-simply-connected-summand.md)
- [An actual cyclic genus-two comparison with an explicit sphere-times-circle summand recognizes its homology-sphere summand](poincare-r03-an-actual-cyclic-genus-two-comparison-with-an-explicit-sphere-times-circle-summand-recognizes-its-homology-sphere-summand.md)

