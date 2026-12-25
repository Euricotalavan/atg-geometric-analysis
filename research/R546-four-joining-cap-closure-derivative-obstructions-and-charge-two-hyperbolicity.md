# R546: Four-joining cap reductions, derivative obstructions, and charge-two hyperbolicity

This is a scoped continuation of the actual annular and cuff comparisons. Classical three-dimensional Poincaré is already known. The work does not prove that an arbitrary hypothetical counterexample supplies one of these genuine charts.

## Main results

- In the **given four-joining, zero-return chart**, both planar footprints and a punctured-torus footprint at the three-hit port are now recognized by the actual cap-disk graph. In the remaining case (punctured once-hit port), the leaf disk is the marked intrinsic inessential cap and must contain at least one return endpoint. The supplied spotted recuts produce genuine three/three or three/five sphere hits; the actual two-zero surgery has the prescribed sphere splitting with opposite cap `R(δ)`. This does **not** close the spotted case.
- A genuine known-sphere knot exterior inside a supplied simply connected original can be replaced by its longitude solid torus without changing the original homeomorphism type. The cyclic-infinite variant also preserves the entire ambient; the torsion-free/no-torus-group variant preserves the designated simply connected summand. This gives actual common terminal-compression genus bounds. In the marked Whitehead opposite compressible case, the resulting genus-two splitting recognizes the original via the genuine Birman–Hilden double branched cover and Culler–Shalen generalized Smith theorem. It leaves the compressible domain branch, not a proof that every chart closes.
- The **normalized derivative comparisons** have a true specified zero-surgery derivative. The genuine Whitehead native caps are identified relative to the entire upper marking, with an exact signed two-component level surgery test. In the supplied nonstandard derivative case the new inverse core has minimum two hits on its upper interface, and at least two on each of the two disjoint nested interfaces (four in total). This concerns the derivative core, not the old native core. The old knot becomes a genuine local unknot only after the actual derivative zero surgery. There is no general core-placement claim.
- A primitive integral core character, vanishing on an actual cut, fixes the full integral opposite homology kernel before restoration. For a disjoint family of actual cuts, their symmetric mutual peripheral matrix gives a genuine **vertex-cover lower bound** on restoring-core crossings: any untouched subset must be independent if the restored group is finite. A marked simultaneous disk decomposition gives the solid-torus-sum and one-relator common-trace test. Actual linking controls show the mutual constraint is strictly additional to individual known-sphere cap tests.
- In the supplied **higher-genus charge-two pants branch**, the real exterior has complete finite-volume hyperbolic interior. The proof combines the simple reciprocal fibre spectrum, an exact integral cyclic-cover calculation, generic actual genus-two JSJ persistence, the two-torus obstruction, the genuine cofinite lens-parent solid-torus theorem, and an integral sign-local-system computation on the hypothetical remaining link exterior. The result excludes all toroidal cases of this actual branch; it does not force an arbitrary cuff to have this branch or settle the finite recipient problem. The supporting finite-filling group registers and true marked weighted cable model retain their own precise hypotheses.

## Review and reproducibility

All 40 mathematical source notes below were read in full and independently reviewed by at least two researchers at their exact published versions, with the linked local dependencies checked. [Lean arithmetic checks](R546-marked-crossing-and-spectral-arithmetic.lean) were compiled with Lean 4.19.0. They verify three elementary statements used in the marked crossing, consecutive-divisor and mutual-row arguments; their proofs use standard Lean axioms (propext, Quot.sound and, for the spotted counts, Classical.choice). None formalizes a three-manifold theorem.

### Four-joining cap and derivative analysis
- [A punctured-torus footprint at the three-hit port forces the favorable four-joining cap annulus](poincare-r03-a-punctured-torus-footprint-at-the-three-hit-port-forces-the-favorable-four-joining-cap-annulus.md)
- [Both planar four-joining footprints recognize the original by the actual cap-disk graph](poincare-r03-both-planar-four-joining-footprints-recognize-the-original-by-the-actual-cap-disk-graph.md)
- [The actual four-joining twice-hit residue has an incompressible common opposite or recognizes the original](poincare-r03-the-actual-four-joining-twice-hit-residue-has-an-incompressible-common-opposite-or-recognizes-the-original.md)
- [The remaining four-joining punctured footprint has an exact return-cap spot obstruction](poincare-r03-the-remaining-four-joining-punctured-footprint-has-an-exact-return-cap-spot-obstruction.md)
- [The actual four-joining twice-hit domain normalizes to a handlebody and has a nullhomologous derivative](poincare-r03-the-actual-four-joining-twice-hit-domain-normalizes-to-a-handlebody-and-has-a-nullhomologous-derivative.md)
- [The actual four-joining cap annulus has a three-port product and forces a non-Seifert side](poincare-r03-the-actual-four-joining-cap-annulus-has-a-three-port-product-and-forces-a-nonseifert-side.md)
- [The actual spotted four-joining recut has exact three-three or three-five sphere hits and a marked side cap](poincare-r03-the-actual-spotted-four-joining-recut-has-exact-three-three-or-three-five-sphere-hits-and-a-marked-side-cap.md)
- [The actual four-joining derivative torus requires two hits of its new restoring core](poincare-r03-the-actual-four-joining-derivative-torus-requires-two-hits-of-its-new-restoring-core.md)

### Whitehead derivative geometry
- [A compressible actual Whitehead opposite region lowers the simply connected original to genus two without atoroidality](poincare-r03-a-compressible-actual-whitehead-opposite-region-lowers-the-simply-connected-original-to-genus-two-without-atoroidality.md)
- [The actual genus-two lowering of the Whitehead opposite compression recognizes the original by generalized Smith](poincare-r03-the-actual-genus-two-lowering-of-the-whitehead-opposite-compression-recognizes-the-original-by-generalized-smith.md)
- [A compressible actual Whitehead-return domain region can be normalized to a handlebody by known-sphere exterior replacements](poincare-r03-a-compressible-actual-whitehead-return-domain-region-can-be-normalized-to-a-handlebody-by-known-sphere-exterior-replacements.md)
- [The actual Whitehead outside handlebody gives a marked derivative zero-surgery test](poincare-r03-the-actual-whitehead-outside-handlebody-gives-a-marked-derivative-zero-surgery-test.md)
- [The actual Whitehead derivative torus requires exactly two restoring-core hits in a nonstandard original](poincare-r03-the-actual-whitehead-derivative-torus-requires-exactly-two-restoring-core-hits-in-a-nonstandard-original.md)
- [The two actual Whitehead level meridians have a signed surgery matrix and a true sphere splitting](poincare-r03-the-two-actual-whitehead-level-meridians-have-a-signed-surgery-matrix-and-a-true-sphere-splitting.md)
- [The actual Whitehead derivative pieces are the native alpha-j caps with the upper port retained](poincare-r03-the-actual-whitehead-derivative-pieces-are-the-native-alpha-j-caps-with-the-upper-port-retained.md)
- [The actual Whitehead derivative handle addition is not Seifert, and a Seifert opposite recognizes the original](poincare-r03-the-actual-whitehead-derivative-handle-addition-is-not-seifert-and-a-seifert-opposite-recognizes-the-original.md)
- [The actual Whitehead derivative forces crossings of two native interface tori](poincare-r03-the-actual-whitehead-derivative-forces-crossings-of-two-native-interface-tori.md)
- [The native knot is a local unknot after the actual Whitehead derivative zero surgery](poincare-r03-the-native-knot-is-a-local-unknot-after-the-actual-whitehead-derivative-zero-surgery.md)

### Actual common-piece replacements and genus bounds
- [An actual known-sphere knot exterior embedded in a simply connected original can be replaced with its longitude solid torus](poincare-r03-an-actual-known-sphere-knot-exterior-embedded-in-a-simply-connected-original-can-be-replaced-with-its-longitude-solid-torus.md)
- [A genuine common compression to spheres and tori lowers the original to the comparison genus](poincare-r03-a-genuine-common-compression-to-spheres-and-tori-lowers-the-original-to-the-comparison-genus.md)
- [The actual known-sphere longitude replacement also preserves a cyclic-infinite second ambient](poincare-r03-the-actual-known-sphere-longitude-replacement-also-preserves-a-cyclic-infinite-second-ambient.md)
- [Actual longitude replacements preserve a supplied simply connected summand under torsion-free homology and no torus group](poincare-r03-actual-longitude-replacements-preserve-a-supplied-simply-connected-summand-under-torsion-free-homology-and-no-torus-group.md)

### Core characters and multi-cut obstructions
- [Vanishing of the actual core character gives a canonical off-core compression slope](poincare-r03-vanishing-of-the-actual-core-character-gives-a-canonical-off-core-compression-slope.md)
- [Actual mutual peripheral coupling forces a restoring-core vertex cover](poincare-r03-actual-mutual-peripheral-coupling-forces-a-restoring-core-vertex-cover.md)
- [Untouched character-zero cuts give a marked solid-torus sum and a one-relator common trace](poincare-r03-untouched-character-zero-cuts-give-a-marked-solid-torus-sum-and-a-one-relator-common-trace.md)
- [Actual mutual coupling is linking, and every support graph has a marked control](poincare-r03-actual-mutual-coupling-is-linking-and-every-support-graph-has-a-marked-control.md)

### Charge-two branch and supporting geometry
- [Simple reciprocal fibre spectrum forces odd separating tori in the actual charge-two pants branch](poincare-r03-the-actual-charge-two-pants-branch-has-only-odd-separating-tori-and-is-hyperbolic-at-prime-fibre-index.md)
- [The actual higher-genus charge-two pants exterior and its double cover are not Seifert](poincare-r03-the-actual-higher-genus-charge-two-pants-exterior-and-its-double-cover-are-not-seifert.md)
- [Generic actual degree-one fills preserve the pants-branch JSJ and bound its size by two](poincare-r03-generic-degree-one-fills-preserve-the-actual-pants-branch-jsj-and-bound-it-by-two-tori.md)
- [The actual charge-two pants branch has at most one canonical torus](poincare-r03-the-actual-charge-two-pants-branch-has-at-most-one-canonical-torus.md)
- [An actual one-torus higher-genus pants branch has the hyperbolic piece at its outer port](poincare-r03-an-actual-one-torus-higher-genus-pants-branch-has-the-hyperbolic-piece-at-its-outer-port.md)
- [A genuine torus-boundary parent with cofinite known lens fillings is a solid torus](poincare-r03-a-genuine-torus-boundary-parent-with-cofinite-known-lens-fillings-is-a-solid-torus.md)
- [Every actual higher-genus charge-two pants branch is hyperbolic](poincare-r03-every-actual-higher-genus-charge-two-pants-branch-is-hyperbolic.md)
- [Finite even-degree pants-branch fillings in genus at least two are marked prism fills](poincare-r03-a-finite-even-degree-pants-branch-filling-in-higher-genus-is-a-marked-prism-fill.md)
- [Exact integral cyclic-cover homology on the actual charge-two pants branch](poincare-r03-the-actual-charge-two-pants-branch-has-an-exact-integral-cyclic-filling-cover-homology-law.md)
- [The actual double-wrapped four-track layer is a marked order-two cable on a weighted two-cone piece](poincare-r03-the-actual-double-wrapped-four-track-layer-is-a-marked-order-two-cable-on-a-weighted-two-cone-piece.md)
- [Actual finite odd-degree pants-branch fillings have a three-row group register](poincare-r03-an-actual-finite-odd-degree-pants-branch-filling-has-a-three-row-spherical-group-register.md)
- [Every actual double-wrapped four-track planar layer has a marked square-root amalgam and a torus](poincare-r03-every-actual-double-wrapped-four-track-planar-layer-has-a-marked-square-root-amalgam-and-a-torus.md)
- [An actual finite group at Heegaard genus at most two forces minimal framed instanton rank](poincare-r03-an-actual-finite-group-at-heegaard-genus-at-most-two-forces-minimal-framed-instanton-rank.md)
- [Finiteness of the actual charge-two pants comparator detects fibre genus one](poincare-r03-the-actual-charge-two-pants-comparator-is-finite-exactly-in-fibre-genus-one.md)

