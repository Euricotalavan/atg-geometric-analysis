import Std.Tactic

/-! Elementary exact arithmetic from R543. These lemmas do not formalize
the marked surgery comparisons, sutured instanton theory, or the
surface-bundle recognition. -/

/-- The signed distance-four equation in the actual trefoil comparator. -/
theorem marked_trefoil_two_slope (B eta : Int)
    (he : eta = 1 ∨ eta = -1)
    (hd : 6 * B - 2 * eta = 4 ∨ 6 * B - 2 * eta = -4) :
    B = eta := by
  rcases he with h | h <;> rcases hd with h' | h' <;> omega

/-- Two nonunit factors cannot occur in the actual product of rank two. -/
theorem rank_two_cannot_have_two_nonunit_factors (a b : Nat)
    (ha : 2 ≤ a) (hb : 2 ≤ b) : a * b ≠ 2 := by
  have hh : 2 * 2 ≤ a * b := Nat.mul_le_mul ha hb
  omega

/-- The signed return-sweep congruence cannot equate an even integer
with an odd residue modulo an even modulus. Explicit witnesses encode
only the arithmetic of the congruence; geometric occurrence is separate. -/
theorem even_return_not_odd_residue (E j r p t k q : Int)
    (he : E = 2 * t) (hj : j = 2 * p) (hr : r = 2 * k + 1)
    (hc : E - r = j * q ∨ E + r = j * q) : False := by
  rw [hj, Int.mul_assoc] at hc
  rcases hc with h | h <;> omega

#print axioms marked_trefoil_two_slope
#print axioms rank_two_cannot_have_two_nonunit_factors
#print axioms even_return_not_odd_residue
