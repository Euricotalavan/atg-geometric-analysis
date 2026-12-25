import Lean

namespace ATG.R534SeamIndexArithmetic

/- Only the integer rank arithmetic of the actual connected nondisk seam
   theorem.  The actual surface injections, Schreier rank formula, and
   geometric contradictions are mathematical inputs, not formalized here. -/

theorem finite_index_at_three_or_more
    (g n d : Nat) (hg : 3 ≤ g) (hn : 3 ≤ n) (hd : 1 ≤ d)
    (hrank : 1 + d * (g - 2) = 2*g - n - 1) :
    n = g ∧ d = 1 := by
  have hdlt : ¬ 2 ≤ d := by
    intro htwo
    have hmul : 2*(g-2) ≤ d*(g-2) := Nat.mul_le_mul_right (g-2) htwo
    omega
  have hdone : d = 1 := by omega
  subst d
  simp at hrank
  constructor
  · omega
  · rfl

theorem two_contact_finite_index
    (g d : Nat) (hg : 3 ≤ g) (hd : 1 ≤ d)
    (hrank : 1 + d*(g-2) = 2*g - 3) :
    d = 2 := by
  have hmax : ¬ 3 ≤ d := by
    intro hh
    have hmul : 3*(g-2) ≤ d*(g-2) := Nat.mul_le_mul_right (g-2) hh
    omega
  have hmin : d ≠ 1 := by
    intro heq
    subst d
    simp at hrank
    omega
  omega

#print axioms finite_index_at_three_or_more
#print axioms two_contact_finite_index

end ATG.R534SeamIndexArithmetic
