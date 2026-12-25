import Std

/-!
Native low-degree half-Alexander arithmetic only.

For a skew-symmetric centered Laurent quotient of Laurent degree at most three
with value 1 at t=1, evaluation at i is
  (1 - 4 a₂) + 2 (a₁ - a₃) i.
The squared complex norm is the ordinary integer expression below.
No polynomial factorization, knot, filling, or Floer theorem is formalized.
-/
namespace R556NativeGaussian

private theorem square_nonneg (x : Int) : 0 ≤ x*x := by
  by_cases hx : 0 ≤ x
  · exact Int.mul_nonneg hx hx
  · have hnx : 0 ≤ -x := by omega
    have h := Int.mul_nonneg hnx hnx
    rw [Int.neg_mul, Int.mul_neg, Int.neg_neg] at h
    exact h

private theorem abs_le_one_of_square_le_one (x : Int)
    (h : x*x ≤ 1) : -1 ≤ x ∧ x ≤ 1 := by
  constructor
  · by_cases hh : -1 ≤ x
    · exact hh
    · have hx : (2 : Int) ≤ -x := by omega
      have hm := Int.mul_self_le_mul_self (a := 2) (b := -x)
        (by decide) hx
      rw [Int.neg_mul, Int.mul_neg, Int.neg_neg] at hm
      omega
  · by_cases hh : x ≤ 1
    · exact hh
    · have hx : (2 : Int) ≤ x := by omega
      have hm := Int.mul_self_le_mul_self (a := 2) (b := x)
        (by decide) hx
      omega

theorem norm_one_bounds (x y : Int)
    (h : x*x + y*y = 1) :
    (-1 ≤ x ∧ x ≤ 1) ∧ (-1 ≤ y ∧ y ≤ 1) := by
  have hxn := square_nonneg x
  have hyn := square_nonneg y
  exact ⟨abs_le_one_of_square_le_one x (by omega),
         abs_le_one_of_square_le_one y (by omega)⟩

theorem skew_unit_residue (a₁ a₂ a₃ : Int)
    (h : (1-4*a₂)*(1-4*a₂) + (2*(a₁-a₃))*(2*(a₁-a₃)) = 1) :
    a₂ = 0 ∧ a₁ = a₃ := by
  have hb := norm_one_bounds (1-4*a₂) (2*(a₁-a₃)) h
  omega

end R556NativeGaussian

#print axioms R556NativeGaussian.norm_one_bounds
#print axioms R556NativeGaussian.skew_unit_residue
