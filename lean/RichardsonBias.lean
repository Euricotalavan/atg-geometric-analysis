import Std

-- Algebra only: b is coarse trace bias in common integer units.
-- The half-scale bias is 4*b. Clear the Richardson denominator of 3.
theorem richardson_constant_bias (b : Int) :
    4 * (4 * b) - b = 3 * (5 * b) := by
  calc
    4 * (4 * b) - b = (4 * 4) * b - 1 * b := by
      rw [Int.mul_assoc, Int.one_mul]
    _ = (4 * 4 - 1) * b := (Int.sub_mul _ _ _).symm
    _ = 3 * (5 * b) := by rw [← Int.mul_assoc] <;> rfl

#print axioms richardson_constant_bias
