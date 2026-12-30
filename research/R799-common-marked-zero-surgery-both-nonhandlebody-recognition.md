# R799 — Common marked zero surgery closes the both-nonhandlebody genus-two square

**Status (2026-12-30 UTC):** 26 independently cross-reviewed analytic research notes and 18 finite-register files (15 required main A/B or four-intersection artifacts, three optional pruned corroboration files). These are scoped mathematical arguments and exact finite checks, not a complete formalization or a new proof of the classical three-dimensional Poincaré conjecture. The latter was proved by Perelman.

## Main structural recognition

[Every actual both-nonhandlebody bicompressible genus-two classical bank square with simply connected source is standard by one common marked zero surgery](poincare-r03-seat2-R801-every-actual-both-nonhandlebody-bicompressible-genus-two-classical-bank-square-with-simply-connected-source-is-standard-by-one-common-marked-zero-surgery.md)

Let the four marked banks meet on a genuine closed genus-two interface, and suppose the lower and both individual mixed gluings are genuinely known standard spheres:

\[
W_A\cup_\Sigma W_B\cong S^3,\qquad
P_A\cup_\Sigma W_B\cong S^3,\qquad
W_A\cup_\Sigma P_B\cong S^3.
\]
The fourth source \(Q=P_A\cup_\Sigma P_B\) is actually simply connected. If the lower interface is genuinely bicompressible (both banks admit essential compressions) and neither bank is a handlebody, then \(Q\cong S^3\). The literal marked boundary parametrizations are required. No perfect cyclic kernel, contact bound, or upper bank compressibility is needed.

The known-sphere common separating compression yields crossed solid-torus/nontrivial classical-exterior pieces. Transferring the same actual lower nonseparating disk product in two known corners gives solid tori with identical full meridian marks. Consequently one real surface-framed surgery of the unknown source and the corresponding real surgery in a known sphere have the same target. In that known sphere the selected curve is an actual meridian of the complementary solid torus and has zero framing. The common target is the known sphere product. The [previous audited zero-surgery recognition theorem](poincare-r03-an-actual-zero-surgery-to-known-sphere-product-recognizes-a-simply-connected-source-by-noncircular-instanton-cabling-and-closes-a-geometric-unknot-hyperbolic-pair.md) recognizes the source from the actual zero surgery, using the noncircular Lidman–Pinzón-Caicedo–Zentner instanton argument, not arbitrary homotopy-sphere recognition.

[An actual genus-two classical square with a lower separating compressor cutting two nontrivial exteriors recognizes the source by a common sphere-product surgery](atg_r801_an_actual_genus_two_classical_square_with_a_lower_separating_compressor_cutting_two_nontrivial_exteriors_recognizes_the_source_by_a_common_sphere_product_surgery.md) is the complementary supplied one-bank separating-compression result: when the actual lower separating disk cuts two nontrivial classical exteriors, the same source surgery is recognized even without an opposite or irregular compression assumption.

Earlier sphere-product, zero-row, satellite, scar/twist and related conditional intermediate results in this batch remain documented. They no longer constitute an unresolved nonstandard branch under the now-closed both-lower-nonhandlebody bicompressible genus-two guard. No arbitrary genus-two or higher-genus forcing follows.

The [portable nonseparating-cut recognition](atg_r801_an_actual_genus_two_square_with_a_lower_nonsep_compressor_cutting_a_classical_exterior_has_a_common_marked_filling_and_recognizes_the_source_if_its_opposite_classical_knot_is_an_unknot.md) further gives a common fully marked surgery target for a lower nonseparating compressor whose cut is a genuine nontrivial classical exterior. If the corresponding opposite known-sphere knot is an unknot, any integer surface framing recognizes the original source. This is a meaningful mixed-lower criterion; neither primitivity nor arbitrary existence of the unknot is inferred.

The [primitive opposite-cap lens register](poincare-r03-seat2-R801-an-actual-mixed-lower-genus-two-square-has-a-common-integer-surgery-target-and-a-primitive-opposite-cap-lens-recognition-register.md) gives explicit marked slope and determinant constraints in a supplied mixed lower genus-two square, if an actual opposite handlebody meridian has geometric intersection one. In the surviving perfect row the A seam matrix is zero. This is an additional necessary condition, not a proof of geometric primitivity or arbitrary source recognition.

## Fixed-presentation obstruction to universal small-contact matching

[Actual perfect known-sphere two-unknot genus-two models can have a genuinely positive norm-minimizing disjoint separator and no matching two-contact pair by full-word annular exchange](atg_r801_actual_perfect_known_sphere_two_unknot_genus_two_models_can_have_a_genuine_positive_norm_minimizing_disjoint_separator_and_no_matching_two_contact_pair_by_full_word_anninlar_exchange.md)

A real, modified known-sphere two-unknot construction has all the following simultaneously: actual primitive disjoint genus-two separator lifts, perfect integral cyclic kernel, injective bank boundaries, irreducible ordinary completion, and exactly positive Thurston norm two. Nevertheless every matching lower compression pair has at least four A contacts and at least two B contacts. This uses actual full free-group words (Cashen–Manning's relative splitting obstruction), real graph-bouquet marks, and an oriented annulus exchange proving no norm-zero dual torus; it is not just a formal matrix example.

This is a counterexample to a universal matching (2,2) rule for fixed positive-norm presentations, not to a global same-source descent. The actual source of the example is already the known sphere and admits other presentations. No assertion of lower-link or ordinary hyperbolicity is made. The preceding, separately reviewed actual rank and boundary-injection construction is included as its dependency.

## Weighted-chart exclusion and reproducibility

The supplied minimum raw chart with b=6, X=W=6, h=1, d=6, both inactive families, is excluded. Both unpruned implementations trace genuine physical tethers and actual sheet transitions through endpoint turns. They agree on all 20 necessary signed group records; eight have determinant 2, eight determinant 7, four determinant −1, and each of the last four has an explicit nontrivial alternating-group A5 representation. The scope is that precise given chart, not arbitrary six-bridge forcing.

Run in Node.js from this `research` directory (these are function-body sources, not standalone scripts):

```js
const fs = require("node:fs");
const read = p => fs.readFileSync(p, "utf8");
const stem = "poincare-r03-r800-seat4-odd-short-";
const f = s => read(stem + s);
const A = Function("OUTER","LOWER","GROUP",f("unpruned-driver-A.js"))(
  f("outer-A.js"), f("lower-A.js"), f("group-A.js"));
if(JSON.stringify(A)!==f("unpruned-raw.json").trim()) throw Error("A");
const B = Function("OUTER","LOWER",f("unpruned-driver-B.js"))(
  f("outer-B.js"), f("lower-B.js"));
if(JSON.stringify(B)!==f("unpruned-geometry-B-raw.json").trim()) throw Error("B");
const C = Function("A","B","GROUP",f("unpruned-comparison-B.js"))(
  A,B,f("group-B.js"));
if(JSON.stringify(C)!==f("unpruned-group-B-raw.json").trim()) throw Error("comparison");
const s = "poincare-r03-r801-seat2-four-intersection-scar-register-";
const raw=read(s+"raw.json").trim();
for(const k of ["A","B"]) if(JSON.stringify(Function(read(s+k+".js"))())!==raw)
  throw Error("four-intersection "+k);
console.log("All exact literal main registers agree.");
```

The two full short-chart implementations and final comparison were independently replayed by the reviewers and again at integration; all literal outputs matched. The four-intersection A and B registers likewise match their exact shared result (8 necessary planar records). The three pruned files are optional corroboration, not used by the main proof.

## Reviewed individual research notes

- [A two-contact nonseparating disk on the nonhandlebody side recognizes its simply connected source when its actual one-color core is an unknot, regardless of seam framing](atg_r800_a_two_contact_nonseparating_disk_on_the_nonhandlebody_side_recognizes_its_simply_connected_source_when_its_actual_one_color_core_is_an_unknot_regardless_of_seam_framing.md)
- [The actual single-local two-contact return has a marked Schur seam register and an exact irregular surface framing, with a rank-one same-source norm gate](atg_r800_the_actual_single_local_two_contact_return_has_a_marked_schur_seam_register_and_an_exact_irregular_surface_framing_with_a_rank_one_same_source_norm_gate.md)
- [The remaining both-nonhandlebody lower genus-two row has an exact classical zero-surgery gluing to a knot exterior in the known sphere-product](poincare-r03-seat2-R800-the-remaining-both-nonhandlebody-lower-genus-two-row-has-an-exact-classical-zero-surgery-gluing-to-a-knot-exterior-in-the-known-sphere-product.md)
- [A handlebody irregular bank in the actual both-nonhandlebody lower row forces its entire designated nonseparating seam row to vanish](poincare-r03-seat2-R800-a-handlebody-irregular-bank-in-the-actual-both-nonhandlebody-lower-row-forces-its-entire-designated-nonseparating-seam-row-to-vanish.md)
- [The actual nonstandard both-nonhandlebody genus-two residual forces a nonfibered classical zero-surgery knot with a nullhomologous incompressible marked torus](poincare-r03-seat2-R800-the-actual-nonstandard-both-nonhandlebody-genus-two-residual-forces-a-nonfibered-classical-zero-surgery-knot-with-a-nullhomologous-incompressible-marked-torus.md)
- [Every actual exterior-side compression in the nonzero-rank-one matching residual has a real solid torus bank even at unit mismatch by a classical marked torsion, genus and reducing-slope veto](poincare-r03-every-actual-exterior-side-compression-in-the-nonzero-rank-one-matching-residual-has-a-real-solid-torus-bank-even-at-unit-mismatch-by-a-classical-marked-torsion-genus-and-reducing-slope-veto.md)
- [An actual simply connected source with a known lens surgery is standard at the rational dual bridge bound, and the matching unit/four-unit residual has an exact torus-or-cable genus register](poincare-r03-an-actual-simply-connected-source-with-a-known-lens-surgery-is-standard-at-the-rational-dual-bridge-bound-and-the-matching-unit-four-unit-residual-has-an-exact-torus-or-cable-genus-register.md)
- [A genuine classical cyclic branched cover with finite cyclic group is a known lens space (pre-PC)](poincare-r03-an-actual-classical-cyclic-branched-cover-with-finite-cyclic-fundamental-group-is-a-known-lens-space-without-poincare.md)
- [An actual classical integral surgery with a simply connected summand and an unknot-lens summand recognizes that summand, and closes the unknotted cut-solid-torus genus-two square row](atg_r800_an_actual_classical_integral_surgery_with_a_simply_connected_summand_and_an_unknot_lens_summand_recognizes_that_summand_and_closes_the_unlinked_cut_solid_torus_square_row.md)
- [No actual six-bridge odd-unit six-weight high-parity six-tip residual survives the full two-inactive shadow and marked cut-group register](poincare-r03-seat4-R800-no-actual-six-bridge-odd-unit-six-weight-high-parity-six-tip-residual-survives-the-full-two-inactive-shadow-and-marked-cut-group-register.md)
- [An actual tightened pair of rare banks needs five net repetition weights and has sharp five-weight small-defect residuals](poincare-r03-seat4-R798-an-actual-tightened-pair-of-rare-banks-needs-five-net-repetition-weights-and-has-sharp-five-weight-small-defect-residuals.md)
- [The actual nonlocal sphere-product zero-surgery residual has an Alexander-trivial classical knot and a degree-one marked homology replacement](atg_r801_the_actual_nonlocal_sphere_product_zero_surgery_residual_has_a_classical_alexander_trivial_knot_and_a_degree_one_homology_product_replacement.md)
- [The actual both-nonhandlebody genus-two residual has an essential two-longitude punctured torus in its classical zero-surgery knot exterior](poincare-r03-seat2-R800-the-actual-both-nonhandlebody-genus-two-residual-has-an-essential-two-longitude-punctured-torus-in-its-classical-zero-surgery-knot-exterior.md)
- [Actual perfect genus-two two-unknot models of the known sphere can have injective disjoint degree-one separator lifts and no matching lower compression pair with at most two contacts in one specified color](atg_r801_actual_perfect_genus_two_two_unknot_models_of_the_known_sphere_can_have_injective_disjoint_degree_one_separator_lifts_and_no_matching_lower_compression_pair_with_at_most_two_contacts_in_one_color.md)
- [The actual nonstandard genus-two zero row forces a zero-winding satellite classical surgery knot and persistent marked companion tori](atg_r801_the_actual_nonstandard_genus_two_zero_row_forces_a_zero_winding_satellite_classical_surgery_knot_and_persistent_marked_companion_tori.md)
- [The actual zero-row handlebody residual has at least four meridian-rim intersections in the two-scar punctured torus](poincare-r03-seat2-R801-the-actual-zero-row-handlebody-residual-has-at-least-four-meridian-rim-intersections-in-the-two-scar-punctured-torus.md)
- [Every actual both-nonhandlebody bicompressible genus-two classical bank square with simply connected source is standard by one common marked zero surgery](poincare-r03-seat2-R801-every-actual-both-nonhandlebody-bicompressible-genus-two-classical-bank-square-with-simply-connected-source-is-standard-by-one-common-marked-zero-surgery.md)
- [Actual classical companion replacements give a strict same-source marked genus-two bank descent to a real co-core diskbusting torus residual](atg_r801_actual_classical_companion_replacements_give_a_strict_same_source_marked_genus_two_bank_descent_to_a_real_co_core_diskbusting_torus_residual.md)
- [In the actual both-nonhandlebody genus-two lower square, any compressible nonhandlebody irregular bank recognizes the source by its zero surface framing](poincare-r03-seat2-R800-in-the-actual-both-nonhandlebody-genus-two-lower-square-any-compressible-nonhandlebody-irregular-bank-recognizes-the-source-by-its-zero-surface-framing.md)
- [The actual matching exterior-side compression with nonunit squared mismatch has the same four-square bound by the known lens Heegaard core marking](poincare-r03-the-actual-matching-exterior-side-compression-with-nonunit-squared-mismatch-has-the-same-four-square-bound-by-the-known-lens-heegaard-core-marking.md)
- [One actual surface twist taking a handlebody compression rim to the lower nonhandlebody meridian recognizes the simply connected genus-two source](poincare-r03-seat2-R801-one-actual-surface-twist-taking-a-handlebody-compression-rim-to-the-lower-nonhandlebody-meridian-recognizes-the-simply-connected-genus-two-source.md)
- [No actual four-intersection zero-row meridian pair survives the true four-holed sphere and single separating twist recognition](poincare-r03-seat2-R801-no-actual-four-intersection-zero-row-meridian-pair-survives-the-true-four-holed-sphere-and-single-separating-twist-recognition.md)
- [An actual genus-two classical square with a lower separating compressor cutting two nontrivial exteriors recognizes the source by a common sphere-product surgery](atg_r801_an_actual_genus_two_classical_square_with_a_lower_separating_compressor_cutting_two_nontrivial_exteriors_recognizes_the_source_by_a_common_sphere_product_surgery.md)
- [Actual perfect known-sphere two-unknot genus-two models can have a genuinely positive norm-minimizing disjoint separator and no matching two-contact pair by full-word annular exchange](atg_r801_actual_perfect_known_sphere_two_unknot_genus_two_models_can_have_a_genuine_positive_norm_minimizing_disjoint_separator_and_no_matching_two_contact_pair_by_full_word_anninlar_exchange.md)

- [An actual genus-two square with a lower nonseparating compressor cutting a classical exterior has a common marked filling, and recognizes the source if its opposite classical knot is an unknot](atg_r801_an_actual_genus_two_square_with_a_lower_nonsep_compressor_cutting_a_classical_exterior_has_a_common_marked_filling_and_recognizes_the_source_if_its_opposite_classical_knot_is_an_unknot.md)

- [An actual mixed lower genus-two square has a common integer-surgery target and a primitive opposite-cap lens recognition register](poincare-r03-seat2-R801-an-actual-mixed-lower-genus-two-square-has-a-common-integer-surgery-target-and-a-primitive-opposite-cap-lens-recognition-register.md)

## Exact register files

- [poincare-r03-r800-seat4-odd-short-outer-A.js](poincare-r03-r800-seat4-odd-short-outer-A.js)
- [poincare-r03-r800-seat4-odd-short-lower-A.js](poincare-r03-r800-seat4-odd-short-lower-A.js)
- [poincare-r03-r800-seat4-odd-short-group-A.js](poincare-r03-r800-seat4-odd-short-group-A.js)
- [poincare-r03-r800-seat4-odd-short-unpruned-driver-A.js](poincare-r03-r800-seat4-odd-short-unpruned-driver-A.js)
- [poincare-r03-r800-seat4-odd-short-outer-B.js](poincare-r03-r800-seat4-odd-short-outer-B.js)
- [poincare-r03-r800-seat4-odd-short-lower-B.js](poincare-r03-r800-seat4-odd-short-lower-B.js)
- [poincare-r03-r800-seat4-odd-short-unpruned-driver-B.js](poincare-r03-r800-seat4-odd-short-unpruned-driver-B.js)
- [poincare-r03-r800-seat4-odd-short-group-B.js](poincare-r03-r800-seat4-odd-short-group-B.js)
- [poincare-r03-r800-seat4-odd-short-unpruned-comparison-B.js](poincare-r03-r800-seat4-odd-short-unpruned-comparison-B.js)
- [poincare-r03-r800-seat4-odd-short-unpruned-raw.json](poincare-r03-r800-seat4-odd-short-unpruned-raw.json)
- [poincare-r03-r800-seat4-odd-short-unpruned-geometry-B-raw.json](poincare-r03-r800-seat4-odd-short-unpruned-geometry-B-raw.json)
- [poincare-r03-r800-seat4-odd-short-unpruned-group-B-raw.json](poincare-r03-r800-seat4-odd-short-unpruned-group-B-raw.json)
- [poincare-r03-r800-seat4-odd-short-rim-A.js](poincare-r03-r800-seat4-odd-short-rim-A.js) (optional pruned corroboration)
- [poincare-r03-r800-seat4-odd-short-geometry-raw.json](poincare-r03-r800-seat4-odd-short-geometry-raw.json) (optional pruned corroboration)
- [poincare-r03-r800-seat4-odd-short-group-raw.json](poincare-r03-r800-seat4-odd-short-group-raw.json) (optional pruned corroboration)
- [poincare-r03-r801-seat2-four-intersection-scar-register-A.js](poincare-r03-r801-seat2-four-intersection-scar-register-A.js)
- [poincare-r03-r801-seat2-four-intersection-scar-register-B.js](poincare-r03-r801-seat2-four-intersection-scar-register-B.js)
- [poincare-r03-r801-seat2-four-intersection-scar-register-raw.json](poincare-r03-r801-seat2-four-intersection-scar-register-raw.json)

## Remaining research question

Recognition of the supplied bicompressible both-nonhandlebody genus-two square is complete within its literal geometric assumptions. The other actual lower handlebody/mixed square types, arbitrary genus and any universal forcing of a hypothetical counterexample into a recognized configuration remain open in this alternative-proof program. Do not infer general recognition or global strict perfect norm descent from the fixed-presentation example or from historical conditional constructions.
