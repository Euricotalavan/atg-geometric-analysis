
# Lean exact exhaustiveness of nonnegative composition generator

Pinned Lean 4.19.0 official compiler, actual successful final compile exit zero. Source SHA256 368b9a7d345f79e4ae03ad72314c4128676876fa693ec1fd994bfb2ebb59e3a3. Actual `#print axioms`:
~~~text
'ATG.FiniteComposition.membership_iff' depends on axioms: [propext, Classical.choice, Quot.sound]
~~~
These are Lean's standard foundational axioms; no custom axioms, sorry or native_decide. This inductive theorem proves `xs ∈ increments k n ↔ xs.length = k ∧ xs.sum = n` for arbitrary natural lengths/sums; the recursive generator has the same definition used in the two separately kernel-checked arithmetic files R530ShortPair.lean and R531ThirtyShape.lean. It justifies the abstract ordered nonnegative allocation enumeration, not geometric label normalization, determinant realizability or any marked diagram. First attempted empty-list base needed symmetry of equality and was corrected; only successful source is included.
