# R535 contact-descent arithmetic kernel check

The attached source [R535ContactDescentArithmetic.lean](../lean/R535ContactDescentArithmetic.lean) checks four precise natural-number statements used in the contact and index bounds: the shorter path in an odd cycle yields twice its length strictly below the total, an even original genus precludes a one-cuff index-one seam by rank parity, the individual Schreier/Euler rank inequality implies index one or two, and index two attains the boundary rank equality.

Actual compiler run: Lean 4.19.0, x86_64-unknown-linux-gnu, commit 6caaee842e94, Release. Exit 0. Source SHA-256: `84c52da45e9aea3eb38f84d93e19158145d58b02e06a3edde158594ea561ef8d`. All four `#print axioms` statements report only `[propext, Quot.sound]`. No sorry or custom axioms.

Reproduce with `lean lean/R535ContactDescentArithmetic.lean` under that Lean release. The supplied geometry, graph construction, actual disk and bundle descent, Schreier theorem and Poincaré assertion are not formally verified by this check; those are mathematical inputs and require independent analytic proofs.
