# R778 — Four-excess geometric obstruction and perfect-cap polynomial tests

This update contains 24 independently reviewed argument notes, plus two independent exact enumeration programs, seven literal output parts and a reproducibility manifest. It follows [R777](R777-perfect-upper-minimum-dichotomy-and-actual-cap-gates.md), [R776](R776-hyperbolic-lower-exterior-minima-and-marked-cap-recognition.md), and [R775](R775-conway-free-positive-norm-minima-and-actual-raw-bridge-descent.md). Classical 3-dimensional Poincaré was proved by Perelman; the independent route here remains incomplete.

## I. The actual minimum raw-chart three-unit excess residual is excluded

For the supplied genuine single-knot simple-threefold bridge chart of a hypothetical nonstandard simply connected minimum-ordinary-genus source, with b≥5, write X for the sum of (ordinary physical crossing count minus one) over actual opposite nonbridge pairs. The reviewed theorem strengthens X≥3 to

**X≥4, and the ordinary nonbridge-pair crossing total is at least (b−1)²+4.**

The proof is geometric, not merely a finite enumeration. In the true one-rare-in-each-bank case with some inactive common roots in both banks, real inactive shadow neighborhoods produce a unique transitive defect disk D. Outside D, the physical common meridians are actual double lifts; the true inverse of D glued to the singleton disk is the defect surface A. Cutting the actual handlebody along its inactive common disks gives a connected smaller handlebody of genus p−1 for p actual unequal-active roots in that bank. In a genuine minimum a complementary disk would yield an actual weak pair, and the remaining topology forces the defect small if p≤3.

The independent d=3,4,5,6 and 7 arguments close the physical defect cases in the old X=3 slice. The six-tip case requires a genuine involution comparison: the relative boundary discrepancy consists of opposite twists, and the actual invariant annulus in one corrected bank supplies a literally anti-commuting annulus twist (including odd exponents), a known-ball quotient and an actual collar conjugacy. This produces a genuine classical double branched cover or actual weak reduction, rather than treating an abstract homology involution as a geometric map. Its one-bank-only refinement shows that if both banks have inactive common roots, both active counts must be at least four. Thus the whole supplied three-unit excess slice is excluded without relying on a numerical roster. If either bank has no rare bridge, the separate actual slit transition bound gives X≥b−1 directly.

The general source forcing is still missing: an arbitrary hypothetical counterexample is not known to admit a minimal chart with X≤3, or a bounded number of active roots. The result is a necessary lower bound on genuine chart complexity, not a proof that all minimal charts are impossible.

### Mathematical arguments
- [An actual weakly reducible raw bridge diagram gives real genus descent, and minimum nonbridge shadow pairs all cross ordinarily](poincare-r03-seat4-R778-an-actual-weakly-reducible-raw-bridge-diagram-gives-real-genus-descent-and-minimal-nonbridge-shadow-pairs-all-cross-ordinarily.md) (11:17:35.055987 UTC proof version)
- [An actual full retained shadow diagram with no unequal-moving-pair crossing recognizes a simply-connected source](poincare-r03-seat4-R777-an-actual-full-retained-shadow-diagram-with-no-unequal-moving-pair-crossing-recognizes-a-simply-connected-source.md) (11:05:45.330493 UTC proof version)
- [An actual minimum raw threefold chart has at least three extra nonbridge-pair ordinary crossings](poincare-r03-seat4-R778-an-actual-minimum-raw-threefold-chart-has-positive-repetition-excess-and-at-least-three-extra-nonbridge-pair-crossings.md) (11:31:11.782910 UTC proof version)
- [The actual inactive common shadow core has one transitive defect face and a bounded-genus actual double-surface complement](poincare-r03-seat4-R778-the-actual-inactive-common-shadow-core-has-one-transitive-defect-face-and-a-bounded-genus-actual-double-surface-complement.md) (11:40:58.189552 UTC proof version)
- [An actual three-tip transitive defect disk has equivariant common-rim endpoint pairings and recognizes the simply connected source](poincare-r03-seat4-R778-an-actual-three-tip-transitive-defect-disk-has-equivariant-common-rim-endpoint-pairings-and-recognizes-the-simply-connected-source.md) (11:43:12.921459 UTC proof version)
- [The actual four-tip transitive defect annulus is equivariant or gives a genuine weak disk pair](poincare-r03-seat4-R779-the-actual-four-tip-transitive-defect-annulus-is-equivariant-or-gives-a-genuine-weak-disk-pair.md) (11:47:47.694094 UTC proof version)
- [Every actual five-tip transitive defect is hyperelliptic by its real three-tip arc triangulations](poincare-r03-seat4-R779-every-actual-five-tip-transitive-defect-is-hyperelliptic-by-its-real-three-tip-arc-triangulations.md) (11:53:55.276160 UTC proof version)
- [Actual inactive meridian cuts exclude the seven-tip defect and force real annuli for a six-tip minimum](poincare-r03-seat4-R779-actual-inactive-meridian-cuts-exclude-the-seven-tip-defect-and-force-real-annuli-for-a-six-tip-minimum.md) (12:04:08.265959 UTC proof version)
- [An actual six-tip defect in the three-active-root slice is recognized by a boundary-twist-corrected real involution](poincare-r03-seat4-R779-an-actual-six-tip-defect-in-the-three-active-root-slice-is-recognized-by-a-boundary-twist-corrected-real-involution.md) (12:06:55.764790 UTC proof version)
- [An actual minimal rare chart with inactive common roots in both banks needs at least four unequal-active roots on each side](poincare-r03-seat4-R779-an-actual-minimal-rare-chart-with-inactive-common-roots-in-both-banks-needs-four-unequal-active-roots-on-each-side.md) (12:09:01.744912 UTC proof version)

The optional one-slit completion-independent guard invoked in §3 of the weak/once note is retained as conditional when applying that optional optimization, not used to obtain the four-excess theorem. The earlier genuine raw spanning-tree and actual small-tip majority-double facts are published in [R775](R775-conway-free-positive-norm-minima-and-actual-raw-bridge-descent.md) and [R776](R776-hyperbolic-lower-exterior-minima-and-marked-cap-recognition.md), which index the requisite literal covering and disk systems.

### Exact finite calibration, independent of the final geometric obstruction
- [An actual three-unit nonbridge repetition excess minimum has only four or five common unequal turns by a complete endpoint parity register](poincare-r03-seat4-R778-an-actual-three-unit-nonbridge-repetition-excess-minimum-has-only-four-or-five-common-unequal-turns-by-a-complete-endpoint-parity-register.md) (11:36:36.106870 UTC proof version)

Two independent programs enumerate 2, 28, 28 and 2652 necessary records (2710 total), with exact full literal equality to the 294515-byte archive. The independently reviewed compact geometric theorem does not rely on this enumeration. The records are necessary endpoint parity configurations, not realizable charts.

- [Program A](poincare-r03-r778-seat4-X3-one-rare-physical-endpoint-parity-register-A.js)
- [Program B](poincare-r03-r778-seat4-X3-one-rare-physical-endpoint-parity-register-B.js)
- [Support manifest](poincare-r03-r778-seat4-X3-one-rare-physical-endpoint-parity-register-manifest.json)

To reproduce from the repository root with Node (no other packages):
```js
const fs = require('fs'), p = 'research/poincare-r03-r778-seat4-X3-one-rare-physical-endpoint-parity-register-';
const raw = Array.from({length:7},(_,i)=>fs.readFileSync(p+'raw-part'+String(i+1).padStart(2,'0')+'.txt','utf8')).join('');
for (const key of ['A','B']) {
  const result = Function(fs.readFileSync(p+key+'.js','utf8'))()();
  if (JSON.stringify(result) !== raw) throw Error(key+' mismatch');
  console.log(key+' exact literal match');
}
```

## II. Actual perfect integral cap constraints become reciprocal polynomial tests

For an actual separating genus-two interface in a perfect integral cyclic-kernel model, the genuine connected cut-cover graph and integral boundary maps give free rank-one reduced bank modules after killing the actual character-rim torsion. The actual hyperelliptic deck action makes the normalized two-entry row reciprocal over Z[x], where x=s+s⁻¹. A fixed physical rank-one seam cap is perfect precisely when a primitive integer linear combination of the two reciprocal polynomials is ±1, rather than merely zero in rational homology. Nonconstant high coefficients impose genuine restrictions; existence of an integer unit combination is not automatic.

Actual lower Ψ-preserving twists realize every elementary matrix over the boundary reciprocal-polynomial ring, with the simultaneously realized finite marking evaluations x=−2 (one-color) and x=−1 (irregular). The actual retained-bank variable must be distinguished from the boundary variable, which is its genuine power subring when the boundary character divisor is greater than the retained divisor. The actual full two-row matrix is unimodular; if one leaf row is elementary reducible, explicitly interpolate a real same-source perfect rational cap that restores both lower unknots. It may move the original physical splitter; it does not automatically lower norm.

For a supplied rank-one physical norm-seam system, a nonconstant bank row forces actual positive-genus cut-cycle components, giving negative Euler cost at least the boundary character divisor d in that bank. If total norm is less than d, both rows are constant and the actual marked constant-matrix gate supplies strict perfect norm descent. These are conditional geometric tests, not a proof that any suitable six-tip separator exists. Actual nonfull six-tip opposite-bank compression also extracts a genuine mixed four-tip connected subbank and norm gate.

- [Actual compression on the connected ordinary side of a nonfull six-tip sphere exposes a four-tip connected subbank and a norm gate](atg_r778_actual_compression_on_the_connected_ordinary_side_of_a_nonfull_six_tip_sphere_exposes_a_four_tip_connected_subbank_and_a_norm_gate.md) (11:29:31.258070 UTC proof version)
- [An actual anti-dihedral handlebody cap preserves a perfect cyclic kernel exactly when its lifted physical meridian rims generate the retained infinite-cover homology](atg_r778_an_actual_anti_dihedral_handlebody_cap_preserves_a_perfect_cyclic_kernel_exactly_when_its_lifted_physical_meridian_rims_generate_the_retained_infinite_cover_homology.md) (11:42:03.860942 UTC proof version)
- [An actual nonzero-character genus-two separator in a perfect model has free rank-one reduced bank modules and an exact diagonal cap unit test](atg_r779_an_actual_nonzero_character_genus_two_separator_in_a_perfect_model_has_free_rank_one_reduced_bank_modules_and_an_exact_diagonal_cap_unit_test.md) (11:49:13.735210 UTC proof version)
- [The actual hyperelliptic bank involution forces the perfect diagonal cap unit test to be an integer constant combination of two reciprocal polynomials](atg_r779_the_actual_hyperelliptic_bank_involution_forces_the_perfect_diagonal_cap_unit_test_to_be_an_integer_constant_combination_of_two_reciprocal_polynomials.md) (11:51:56.030915 UTC proof version)
- [Actual Ψ-preserving six-tip boundary twists realize every elementary reciprocal Laurent matrix and its two marked evaluations](atg_r779_actual_psi_preserving_six_tip_boundary_twists_realize_every_elementary_reciprocal_laurent_matrix_and_its_two_marked_evaluations.md) (11:54:42.695056 UTC proof version)
- [The actual reciprocal bank polynomial matrix decodes the one-color and irregular torus kernel slopes and gives a constant-matrix norm descent](atg_r779_the_actual_reciprocal_bank_polynomial_matrix_decodes_the_one_color_and_irregular_torus_kernel_slopes_and_gives_a_constant_matrix_norm_descent.md) (11:56:04.107520 UTC proof version)
- [An actual full-image six-tip separator has a same-source two-unknot perfect cap if its one leaf polynomial row is elementary reducible](atg_r779_an_actual_full_image_six_tip_separator_has_a_same_source_two_unknot_perfect_cap_if_its_one_leaf_polynomial_row_is_elementary_reducible.md) (11:58:13.549146 UTC proof version)
- [A nonconstant perfect genus-two bank row forces a real positive-genus cut cycle and negative Euler cost at least the boundary character divisor](atg_r779_a_nonconstant_perfect_genus_two_bank_row_forces_a_real_positive_genus_cut_cycle_and_negative_euler_cost_at_least_the_boundary_character_divisor.md) (12:05:30.059965 UTC proof version)

## III. Actual auxiliary longitude residual

In the explicit perfect C residual from R777, the pure longitude closure is auxiliary, and determinant-one constituent knots are not known unknots. For a genuine invariant genus-one norm orbit the exact meridian transfer forces its Möbius companion unknotted. For a genuine disjoint genus-one orbit with knotted lower torus, a symmetric actual double cap recognizes the supplied source. The remaining unknotted-torus asymmetric model has a fixed unknot surgery axis and wrapping at least four; every symmetric twist has determinant one, not necessarily the same source. Even-winding interior companions are ruled out under the genuine placement hypotheses, and odd-winding interior companion replacement strictly lowers classical genus in a broader asymmetric same-source model. The latter does not assert preservation of the original perfect C presentation.

- [An actual invariant genus-one pure-longitude orbit forces its Möbius companion unknotted by perfect meridian transfer](poincare-r03-seat3-R779-an-actual-invariant-genus-one-pure-longitude-orbit-forces-its-mobius-companion-unknotted-by-perfect-meridian-transfer.md) (11:48:42.500482 UTC proof version)
- [An actual disjoint genus-one pure-longitude orbit with knotted lower torus recognizes the simply connected source by a symmetric double cap](poincare-r03-seat3-R779-an-actual-disjoint-genus-one-pure-longitude-orbit-with-knotted-lower-torus-recognizes-the-simply-connected-source-by-a-symmetric-double-cap.md) (11:51:49.327661 UTC proof version)
- [The actual remaining determinant-one constituent in either genus-one longitude orbit has wrapping at least four, and all companion twists have determinant one](poincare-r03-seat3-R779-the-actual-remaining-determinant-one-constituent-in-either-genus-one-longitude-orbit-has-wrapping-at-least-four-and-all-companion-twists-have-determinant-one.md) (11:55:07.995800 UTC proof version)
- [An actual even-winding interior companion of the remaining longitude-orbit constituent recognizes the simply connected source](poincare-r03-seat3-R779-an-actual-even-winding-interior-companion-of-the-remaining-longitude-orbit-constituent-recognizes-the-simply-connected-source.md) (11:59:07.521230 UTC proof version)
- [An actual odd-winding interior companion in the asymmetric longitude residual can be replaced by its core with the same source and smaller classical genus](poincare-r03-seat3-R779-an-actual-odd-winding-interior-companion-in-the-asymmetric-longitude-residual-can-be-replaced-by-its-core-with-the-same-source-and-smaller-classical-genus.md) (12:02:39.952623 UTC proof version)

The relevant prior transfer theorems are [R774 invariant and disjoint norm-zero recognition, perfect connected cut transfer](R774-paired-graph-torsion-normalization-rokhlin-classification-and-zero-norm-recognition.md) and [R775 physical nilpotent meridian lattices and marked two-bank cyclic transfer](R775-conway-free-positive-norm-minima-and-actual-raw-bridge-descent.md).

All results retain actual chart, minimization, source-preservation and auxiliary model hypotheses in the individual notes. No new Lean verification is asserted; exact enumeration and analytic/geometric proof are separately labeled. No general Poincaré proof is claimed.
