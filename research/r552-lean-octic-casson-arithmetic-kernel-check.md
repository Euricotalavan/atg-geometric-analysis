# R552 Lean octic torsion and Casson arithmetic kernel check

The bounded sign and parity calculations in the [actual determinant-one marked lens-torsion obstruction](poincare-r03-the-actual-determinant-one-shared-two-return-exception-forces-odd-casson-by-marked-lens-torsion.md) are checked in [R552OcticCasson.lean](R552OcticCasson.lean). The source uses only `Std.Tactic`.

- `octicRegister` takes the signed character values and the rational and square-root coefficient equations as input, and forces the full integral residue register \((-1,1,0,-1,1)\).
- `octicSquareResidue` checks that the square modulo sixteen is unchanged within a signed residue class modulo eight. Given the finite weighted-sum regrouping, `octicHalfDerivativeResidue` gives the exact half-derivative congruence eight modulo sixteen.
- `noOppositeOrientationDifference` checks the denominator obstruction after multiplication by sixteen. `oddCassonFromOcticResidue` then checks the Casson parity at either signed coefficient \(r=\pm8\).

These are arithmetic checks only. The actual marked lens homeomorphism, the character and Reidemeister torsion calculation, its regrouping of the Laurent polynomial, the signed Casson–Walker surgery formula, and the topological comparison are proved in the separate geometric note and are not inputs established by Lean.

Exact final source SHA-256: `690e38eae0aabb8f5feac9ec1553e462b80af474fb7aea5b14348f7b3fd4073d`. The exact same text compiled twice on stdin with Lean 4.19.0, x86_64 Linux, commit `6caaee842e94`, both exits zero.

```
'R552OcticCasson.octicRegister' depends on axioms: [propext, Classical.choice, Quot.sound]
'R552OcticCasson.octicSquareResidue' depends on axioms: [propext, Quot.sound]
'R552OcticCasson.octicHalfDerivativeResidue' depends on axioms: [propext, Quot.sound]
'R552OcticCasson.noOppositeOrientationDifference' depends on axioms: [propext, Classical.choice, Quot.sound]
'R552OcticCasson.oddCassonFromOcticResidue' depends on axioms: [propext, Quot.sound]
```

All these are standard Lean axioms. No checked theorem uses `sorryAx` or any extra mathematical axiom.