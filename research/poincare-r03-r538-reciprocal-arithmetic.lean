import Std

/-! R538: arithmetic consequences of the stated geometric and gauge-theoretic
rank inequalities.  This file proves no gauge-theoretic or topological premise. -/

namespace R538Arithmetic

/-- The genus-at-least-two exact small-slope rank bound contradicts rank ≤ 3. -/
theorem no_large_genus_reciprocal
    (v a S rank : Nat) (hv : 1 ≤ v) (ha : 3 ≤ a) (hS : a ≤ S)
    (hr : rank = v * S + (v * a - 1)) (hfinite : rank ≤ 3) : False := by
  have h1 : a ≤ v * a := by
    calc
      a = 1 * a := by simp
      _ ≤ v * a := Nat.mul_le_mul_right a hv
  have h2 : v * a ≤ v * S := Nat.mul_le_mul_left v hS
  omega

/-- The same denominator-defect estimate vetoes all |n| ≥ 2 in genus one. -/
theorem nonfibred_large_denominator (q rank : Nat)
    (hq : 2 ≤ q) (h : 1 + 2 * q ≤ rank) (hf : rank ≤ 3) : False := by
  omega

/-- At genus ≥ 2, two distinct opposite bent slots of size 2k±1
give the claimed combined excess. -/
theorem opposite_slot_excess (k b1 b2 a S : Nat) (hk : 1 ≤ k)
    (h1 : b1 = 2*k-1 ∨ b1 = 2*k+1)
    (h2 : b2 = 2*k-1 ∨ b2 = 2*k+1)
    (hcount : 2 ≤ a) (hrest : a-2+b1+b2 ≤ S) :
    4*(k-1) ≤ S-a := by
  rcases h1 with h1|h1 <;> rcases h2 with h2|h2 <;> omega

#print axioms no_large_genus_reciprocal
#print axioms nonfibred_large_denominator
#print axioms opposite_slot_excess
end R538Arithmetic
