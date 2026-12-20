import Std

-- Bias magnitudes in integer units. Multiplying Richardson by its
-- denominator, the coarse term is moved to the right-hand side.
theorem richardson_constant_bias (b : Nat) :
    4 * (4 * b) = 3 * (5 * b) + b := by
  calc
    4 * (4 * b) = (4 * 4) * b := (Nat.mul_assoc _ _ _).symm
    _ = (3 * 5) * b + b := Nat.succ_mul 15 b
    _ = 3 * (5 * b) + b := congrArg (fun x => x + b) (Nat.mul_assoc _ _ _)

#print axioms richardson_constant_bias
