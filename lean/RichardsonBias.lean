import Std

-- Algebra only: b is coarse trace bias in common integer units.
-- The half-scale bias is 4*b. Clear the Richardson denominator of 3.
theorem richardson_constant_bias (b : Int) :
    4 * (4 * b) - b = 3 * (5 * b) := by
  omega

#print axioms richardson_constant_bias
