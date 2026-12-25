import Std.Tactic

/-! Elementary arithmetic checks for R542. These do not formalize the
geometric surface constructions, free-group homomorphisms, or surgery proofs. -/

theorem two_face_not_one_each
    (k t a b : Int)
    (ha : a = k * t) (hb : b = (k + 1) * t)
    (h1 : a = 1 ∨ a = -1) (h2 : b = 1 ∨ b = -1) : False := by
  rw [Int.add_mul, Int.one_mul] at hb
  rcases h1 with h1 | h1 <;> rcases h2 with h2 | h2
  all_goals
    have ht : t = 0 ∨ t = 2 ∨ t = -2 := by omega
    rcases ht with h | h | h <;> subst t <;> (try simp at ha hb) <;> omega

theorem two_face_zero_other
    (k t : Int) (ht : t ≠ 0) (h : k * t = 0 ∨ (k + 1) * t = 0) :
    k = 0 ∨ k = -1 := by
  rcases h with h | h
  · exact Or.inl ((Int.mul_eq_zero.mp h).resolve_right ht)
  · have h0 : k + 1 = 0 := (Int.mul_eq_zero.mp h).resolve_right ht
    exact Or.inr (by omega)

/- The indicated cycle-cover matrix has its E-rows selecting the beta
columns; the remaining alpha minor is a unit monomial. This is only
the arithmetic of the minor evaluated in the integer ring. -/
theorem alpha_minor (t : Int) : (-1) * (-t) - 0 * 0 = t := by
  simp

#print axioms two_face_not_one_each
#print axioms two_face_zero_other
#print axioms alpha_minor
