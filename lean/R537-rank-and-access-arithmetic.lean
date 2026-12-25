import Lean

/-! R537 arithmetic-only consequences: signed surgery rank defect is a
supplied numerical inequality, not a formalized instanton theorem.
The second statement is the combinatorial strict relative-class
bound, not a proof of marked circle access. -/

namespace ATGR537

theorem finiteRankDefectForcesUnit (p q r : Nat)
    (hp : 0 < p) (hq : 0 < q)
    (lower : p + 2*q ≤ r) (upper : r ≤ 3) :
    p = 1 ∧ q = 1 ∧ r = 3 := by
  omega

theorem twoClassesRequireRankFour (m b pi : Nat)
    (hm : 2 ≤ m) (hpi : 2 ≤ pi) (bound : m + pi ≤ b) :
    4 ≤ b := by
  omega

theorem nontrivialWhiteheadTorsion (n : Nat) (hn : 0 < n) :
    1 < 1 + 4*n := by
  omega

#print axioms finiteRankDefectForcesUnit
#print axioms twoClassesRequireRankFour
#print axioms nontrivialWhiteheadTorsion

end ATGR537
