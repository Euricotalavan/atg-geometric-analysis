# R531: Finite short diagrams, actual caps, and finite arithmetic kernel checks

## Status and scope

The following independently reviewed results retain the supplied actual strongly irreducible genus-three level and complete meridian diagrams where required. They do not establish a new proof of the three-dimensional Poincaré conjecture, force an arbitrary hypothetical level into these charts, or assert that the finite nontrivial branch occurs. R530's simple-connectivity obstruction through 29 contacts remains the previous bounded theorem.

- **[Bounded finite original](poincare-r03-a-finite-original-in-a-supplied-strong-genus-three-diagram-of-at-most-twenty-nine-contacts-has-only-nonzero-rank-three-comparisons.md)** (analytic synthesis): if an actual supplied complete strongly irreducible genus-three diagram of an integral homology sphere has at most 29 contacts and finite original group, it has exactly 29 contacts and one or two opposite pairs of size two. Each is genuinely connected, of opposite signs, and has nonzero alternate coefficient and two actual instanton L-space caps. The original has framed instanton rank 3, abstract group $2I$, and absolute Casson invariant 1. This is not recognition of its topology or a proof of existence.
- **[Simply connected nonzero comparison](poincare-r03-an-actual-simply-connected-nonzero-two-contact-chart-has-exactly-one-finite-cyclic-cap.md)** (analytic): for a supplied genuine connected opposite-sign two-contact chart of a simply connected original, with nonzero alternate, exactly one actual cap has finite cyclic group (known sphere or lens space from its supplied cap geometry); the other is irreducible, infinite torsion-free and not an instanton L-space. This is a separate theorem about the actual chart, without a total-contact bound.
- **[Portable preferred-zero obstruction](poincare-r03-preferred-zero-surgery-cannot-split-an-instanton-l-space-off-a-sphere-times-circle-over-ordinary-rank-at-most-two.md)** (analytic): ordinary instanton rank at most two and the stated actual irreducible boundary-incompressible knot exterior exclude an actual zero filling $X\#(S^1\times S^2)$ with framed rank-one integral homology-sphere summand $X$. This does not assume finite original group.
- **[Thirty-contact no-two unsigned shape](poincare-r03-an-actual-strong-genus-three-thirty-contact-diagram-without-a-two-contact-entry-has-a-single-unsigned-shape.md)** (analytic finite parity): in the supplied actual strong genus-three 30-contact diagram with every entry at least three, parity forces a single unsigned L-shaped contact matrix up to genuine row and column names. This does not assert existence, signed realizability, connected seams, or a global obstruction at 30 contacts.

## Lean 4.19.0 kernel checks

The following small, standalone, exact arithmetic sources were compiled with Lean 4.19.0 (compiler commit `6caaee842e94`). Each accompanying audit records its observed compilation and axiom check. The finite closed `decide` theorems have no additional axioms. The symbolic integer identity and general list membership equivalence use the standard Lean axioms recorded in their individual audits, without `sorry`, `admit`, `native_decide`, or custom axioms. An independent literal review checked correspondence between the source statements, analytic arithmetic and reported checks; it is not an independently rerun compiler receipt.

| Source | Actual scope | Audit |
|---|---|---|
| [R527SignedMatrix.lean](../lean/R527SignedMatrix.lean) | 400 ordered domain tuples, determinant identity and finite signed counts | [Kernel check](r527-lean-signed-matrix-independent-kernel-check.md) |
| [R530ShortPair.lean](../lean/R530ShortPair.lean) | Finite normalized short-pair containing profiles and orbit inclusion | [Kernel check](r530-lean-short-pair-arithmetic-independent-kernel-check.md) |
| [R531ThirtyShape.lean](../lean/R531ThirtyShape.lean) | 165 ordered inputs; parity selects 36, contained in a single unsigned L-shape orbit | [Kernel check](n30-lean-unsigned-l-shape-arithmetic-independent-kernel-check.md) |
| [R531Compositions.lean](../lean/R531Compositions.lean) | Enumeration membership iff specified length and sum for arbitrary natural parameters; not a formal NoDup lemma | [Kernel check](lean-nonnegative-composition-generator-exhaustiveness.md) |

Run each from the repository root using the pinned `lean-toolchain` and `lean lean/<source>.lean`. These formal checks do not formalize the topology, geometric diagram identification, Floer theory, or a Poincaré proof.

## Included mathematical notes

- [no actual alternate cap of a supplied finite twenty nine contact pair is irreducible infinite with finite first homology](poincare-r03-no-actual-alternate-cap-of-a-supplied-finite-twenty-nine-contact-pair-is-irreducible-infinite-with-finite-first-homology.md)
- [every nonzero actual two contact comparison of a finite short diagram has rank three original and unit cap exteriors are hyperbolic](poincare-r03-every-nonzero-actual-two-contact-comparison-of-a-finite-short-diagram-has-rank-three-original-and-unit-cap-exteriors-are-hyperbolic.md)
- [the actual preferred zero cap of a finite short two contact diagram is the standard sphere times circle](poincare-r03-the-actual-preferred-zero-cap-of-a-finite-short-two-contact-diagram-is-the-standard-sphere-times-circle.md)
- [a genuine nonseparating sphere in preferred zero surgery over ordinary rank at most two forces framed rank three on every reciprocal](poincare-r03-a-genuine-nonseparating-sphere-in-preferred-zero-surgery-over-ordinary-rank-at-most-two-forces-framed-rank-three-on-every-reciprocal.md)
- [a genuine preferred zero two contact comparison in a finite short diagram forces a rohlin contradiction](poincare-r03-a-genuine-preferred-zero-two-contact-comparison-in-a-finite-short-diagram-forces-a-rohlin-contradiction.md)
- [a finite original in a supplied strong genus three diagram of at most twenty nine contacts has only nonzero rank three comparisons](poincare-r03-a-finite-original-in-a-supplied-strong-genus-three-diagram-of-at-most-twenty-nine-contacts-has-only-nonzero-rank-three-comparisons.md)
- [preferred zero surgery cannot split an instanton l space off a sphere times circle over ordinary rank at most two](poincare-r03-preferred-zero-surgery-cannot-split-an-instanton-l-space-off-a-sphere-times-circle-over-ordinary-rank-at-most-two.md)
- [an actual simply connected nonzero two contact chart has exactly one finite cyclic cap](poincare-r03-an-actual-simply-connected-nonzero-two-contact-chart-has-exactly-one-finite-cyclic-cap.md)
- [an actual connected unit cap chart has a hyperbolic exterior or one genuine cable on a hyperbolic core](poincare-r03-an-actual-connected-unit-cap-chart-has-a-hyperbolic-exterior-or-one-genuine-cable-on-a-hyperbolic-core.md)
- [a powered unit cap chart over a finite original has an infinite unit cap and a single lens opposite](poincare-r03-a-powered-unit-cap-chart-over-a-finite-original-has-an-infinite-unit-cap-and-a-single-lens-opposite.md)
- [an arbitrary higher rank instanton source has a defect adjusted rational l space slope barrier](poincare-r03-an-arbitrary-higher-rank-instanton-source-has-a-defect-adjusted-rational-l-space-slope-barrier.md)
- [a reducible actual connected two contact cap forces a three cyclic trace and a two three five finite residual](poincare-r03-a-reducible-actual-connected-two-contact-cap-forces-a-three-cyclic-trace-and-a-two-three-five-finite-residual.md)
- [a supplied connected two contact chart of a simply connected original cannot have a noncyclic finite cap](poincare-r03-a-supplied-connected-two-contact-chart-of-a-simply-connected-original-cannot-have-a-noncyclic-finite-cap.md)
- [every actual connected preferred zero two contact chart has hyperbolic restoring exterior](poincare-r03-every-actual-connected-preferred-zero-two-contact-chart-has-hyperbolic-restoring-exterior.md)
- [a noncyclic finite actual cap and an infinite projective opposite force infinite original group](poincare-r03-a-noncyclic-finite-actual-cap-and-an-infinite-projective-opposite-force-infinite-original-group.md)
- [critical genus equality in an actual connected mixed two chart forces a geometric product bank](poincare-r03-critical-genus-equality-in-an-actual-connected-mixed-two-chart-forces-a-geometric-product-bank.md)
- [the actual connected preferred zero chart with an irreducible cap has no essential longitude annulus](poincare-r03-the-actual-connected-preferred-zero-chart-with-an-irreducible-cap-has-no-essential-longitude-annulus.md)
- [the homology sphere cap of an actual finite connected zero chart is the standard sphere](poincare-r03-the-homology-sphere-cap-of-an-actual-finite-connected-zero-chart-is-the-standard-sphere.md)
- [a nonseparating sphere in an actual connected zero cap forces infinite original group](poincare-r03-a-nonseparating-sphere-in-an-actual-connected-zero-cap-forces-infinite-original-group.md)
- [an actual strong genus three thirty contact diagram without a two contact entry has a single unsigned shape](poincare-r03-an-actual-strong-genus-three-thirty-contact-diagram-without-a-two-contact-entry-has-a-single-unsigned-shape.md)

No existing paper source is modified. The eventual unrestricted forcing / weak reduction step remains open in this research program.
