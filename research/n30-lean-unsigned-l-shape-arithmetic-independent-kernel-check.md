
# N30 no-two unsigned L-shape: finite arithmetic kernel check

Direct reference: actual strong genus-three thirty-contact diagram without a two-contact entry has a single unsigned shape, research note @07:14:43.030297Z. The finite input is all 9 entries initially 3 plus a total of3 nonnegative increments. This is the arithmetic consequence of the analytic at-least-2 contact bound, no size-two hypothesis and total30. Odd determinant modulo2 is necessary because of the actual signed unimodular matrix. Our generator evaluates 165 ordered unsigned matrices; parity admits36, all within the row/column orbit of [[4,4,3],[4,3,3],[3,3,3]]. This is finite arithmetic only, no geometry, signed realizability, pair connectedness or arbitrary contact bound. Analytic normalization and completeness of the geometric hypotheses remain separate.

Actual pinned Lean 4.19.0, compiler commit6caaee842e94. Successful final compile exit0, SHA256 c85e568d118b58e4fed229a44368a9d279d1ebd294e845ce4754297e1bca757f. All four closed kernel `decide` theorems have no axioms:
~~~text
'ATG.R531ThirtyShape.input_size' does not depend on any axioms
'ATG.R531ThirtyShape.l_shape_only' does not depend on any axioms
'ATG.R531ThirtyShape.valid_unsigned_inputs' does not depend on any axioms
'ATG.R531ThirtyShape.containing_count' does not depend on any axioms
~~~
No sorry/admit/native_decide/custom axiom. Reproduce with `lean R531ThirtyShape.lean`. This source is separate from the proof manuscript and not yet public; integrate with later N30 containing shape note and expert statement review.
