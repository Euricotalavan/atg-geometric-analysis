# Lean check for the actual native Gaussian residual arithmetic

The exact source [R556NativeGaussian.lean](R556NativeGaussian.lean), timestamp 2026-12-25T19:52:32.785289Z, has SHA-256 330fc76c20e4f16abe20c53efb9d54869bcb1f6d8887a4f6c89b582d572be98a.

Lean 4.19.0 (commit 6caaee842e94), the installed x86_64 Linux binary, compiled the exact stdin bytes successfully with exit code 0 before staging and again from the stored source after staging. The second hash agreed exactly. The printed axioms were:

- R556NativeGaussian.norm_one_bounds: propext, Quot.sound.
- R556NativeGaussian.skew_unit_residue: propext, Classical.choice, Quot.sound.

There is no sorryAx. Both declarations are ordinary unbounded integer statements; no finite enumeration of coefficients replaces the proof. The first bounds both coordinates of a sum of two squares equal to one. The second proves the specific arithmetic implication (1−4a₂)²+4(a₁−a₃)²=1 ⇒ a₂=0 and a₁=a₃. It applies to the displayed evaluation of the actual normalized native skew Laurent quotient in the [low-degree theorem](poincare-r03-the-actual-native-low-degree-half-alexander-norm-forces-irreducible-reciprocal-and-nonzero-fillings-except-two-marked-residues.md). No knot, topology, Laurent-factorization, cyclic-cover, representation, or Floer statement is formalized by this arithmetic check.