import Std.Tactic

/-! Elementary arithmetic checks accompanying R544. No statements here
formalize the actual collar, surface surgery, group, Floer or PC hypotheses. -/

/-- A signed count bounded by 1 is zero at even total contact. -/
theorem even_total_balanced (plus minus total signed : Int)
    (ht : total = plus + minus) (hs : signed = plus - minus)
    (he : total % 2 = 0) (lo : -1 ≤ signed) (hi : signed ≤ 1) :
    signed = 0 := by omega

/-- At odd total contact the same signed bound gives a signed unit. -/
theorem odd_total_signed_unit (plus minus total signed : Int)
    (ht : total = plus + minus) (hs : signed = plus - minus)
    (ho : total % 2 = 1) (lo : -1 ≤ signed) (hi : signed ≤ 1) :
    signed = 1 ∨ signed = -1 := by omega

/-- The even but not-four-divisible remaining marked slope exponent. -/
theorem even_not_four_divisible (n : Int)
    (he : n % 2 = 0) (h4 : n % 4 ≠ 0) : n % 4 = 2 := by omega

/-- The rank-one degree-one numerical consequence of the proved rank law. -/
theorem rank_one_degree_one (g v : Nat) (hg : 1 ≤ g) (hv : 1 ≤ v)
    (hr : (2 * g - 1) * v = 1) : g = 1 ∧ v = 1 := by
  have h1 : 1 ≤ 2 * g - 1 := by omega
  have hg' : (2 * g - 1) * 1 ≤ (2 * g - 1) * v :=
    Nat.mul_le_mul_left (2 * g - 1) hv
  have hv' : 1 * v ≤ (2 * g - 1) * v :=
    Nat.mul_le_mul_right v h1
  simp only [Nat.mul_one, Nat.one_mul] at hg' hv'
  omega

#print axioms even_total_balanced
#print axioms odd_total_signed_unit
#print axioms even_not_four_divisible
#print axioms rank_one_degree_one
