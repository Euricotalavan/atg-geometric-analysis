import Std.Tactic

namespace R552NativeSlope

-- Magnitudes of primitive, nonmeridional reflected slope coordinates.
theorem reflectedFiniteSlopeMagnitudes
    (a b : Nat) (ha : 0 < a) (hb : 0 < b)
    (hd : 2 * (a * b) ≤ 3) : a = 1 ∧ b = 1 := by
  have h1a : 1 ≤ a := by omega
  have h1b : 1 ≤ b := by omega
  have hab : a ≤ a * b := by
    calc
      a = a * 1 := (Nat.mul_one a).symm
      _ ≤ a * b := Nat.mul_le_mul_left a h1b
  have hba : b ≤ a * b := by
    calc
      b = 1 * b := (Nat.one_mul b).symm
      _ ≤ a * b := Nat.mul_le_mul_right b h1a
  omega

-- Signed determinant before passage to its absolute distance.
theorem reflectedSlopeDeterminant (p q : Int) :
    p * (-q) - p * q = -(2 * (p * q)) := by
  simp only [Int.mul_neg]
  omega

end R552NativeSlope

#print axioms R552NativeSlope.reflectedFiniteSlopeMagnitudes
#print axioms R552NativeSlope.reflectedSlopeDeterminant
