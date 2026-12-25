# R527 finite signed determinant register: kernel-checked arithmetic only

Pin: public R527 commit 1d350efbab443f59b454eaf985236bd86a744bcf, the actual nine/nine signed matrix lemma §2. The finite arithmetic domain is a,d in {-4,-2,0,2,4}, b,c in {-3,-1,1,3}. Direct determinant for the displayed 3×3 is a(d−9)−b(c−9)+3(3c−3d), equivalently (9−a)(9−d)−(9−b)(9−c). Standalone Lean 4.19.0 official release (commit 6caaee842e94), pinned repository toolchain, no mathlib, no sorry/admit/axiom/native_decide. Actual source SHA256 e71edbdb02fbaffcde4917d5dc321c904769278c585cf3b2f0ab899eb65840f3. Build was run twice, first and second returned exit zero. Commands from an environment with pinned lean: `lean R527SignedMatrix.lean`, source has all four #print axioms.

Actual final compiler output:
~~~text
'ATG.R527SignedMatrix.domain_size' does not depend on any axioms
'ATG.R527SignedMatrix.direct_matches_factored_in_domain' does not depend on any axioms
'ATG.R527SignedMatrix.signed_determinant_counts' does not depend on any axioms
'ATG.R527SignedMatrix.determinant_identity' depends on axioms: [propext, Quot.sound]
e71edbdb02fbaffcde4917d5dc321c904769278c585cf3b2f0ab899eb65840f3  /tmp/atg-lean419/R527SignedMatrix.lean
~~~

The three finite statements (400 ordered tuples, direct/factored agreement on every tuple and exact filtered counts (8,8)) use kernel decide and have no axioms. Universal integer determinant identity uses omega and only Lean core propext and Quot.sound, explicitly reported. No custom axiom. This proves only arithmetic, not the topological input, the marked physical realizability, any original group, or the ribbon replay. The 16 signed types are not 16 actual manifolds. Source separate from user’s manuscript; public research repo can include source and audit next after exact peer statement check. Do not retroactively add to locked R530.
