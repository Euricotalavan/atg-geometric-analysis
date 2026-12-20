import Std

-- Algebra only. Clear the denominator; b is the signed coarse bias.
theorem richardson_constant_bias (b : Int) :
    4 * (4 * b) - b = 3 * (5 * b) := by
  calc
    4 * (4 * b) - b = (4 * 4) * b - 1 * b := by
      rw [Int.mul_assoc, Int.one_mul]
    _ = (4 * 4 - 1) * b := (Int.sub_mul _ _ _).symm
    _ = 3 * (5 * b) := by rw [← Int.mul_assoc] <;> rfl

-- Signed coefficient control, evaluated in the kernel without axioms.
theorem richardson_signed_example :
    4 * (4 * (-7 : Int)) - (-7) = 3 * (5 * (-7)) := rfl

#print axioms richardson_constant_bias
#print axioms richardson_signed_example
