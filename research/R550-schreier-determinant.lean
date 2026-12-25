import Lean

namespace R550SchreierDeterminant

/-- Factor the determinant of the actual three-row Schreier matrix.
    This is only integer arithmetic, not a formalization of the topology. -/
theorem determinant_factor (A B d e f : Int) :
    A * (e*e-f*f) - B * (d*e-f*d) + B * (d*f-e*d) =
      (e-f) * (A*(e+f)-2*d*B) := by
  have h : 2*d*B = d*B+d*B := by
    rw [show (2:Int)=1+1 by decide, Int.add_mul, Int.one_mul, Int.add_mul]
  rw [h]
  simp only [Int.mul_sub, Int.sub_mul, Int.mul_add, Int.add_mul]
  simp only [Int.mul_assoc, Int.mul_left_comm, Int.mul_comm]
  omega

/-- The signed anti-count is a unit if both actual determinant factors are units. -/
theorem anti_count (A B d e f : Int)
    (hQ : A*(e+f)-2*d*B = 1 ∨ A*(e+f)-2*d*B = -1)
    (hD : A * (e*e-f*f) - B * (d*e-f*d) + B * (d*f-e*d) = 1 ∨
          A * (e*e-f*f) - B * (d*e-f*d) + B * (d*f-e*d) = -1) :
    e-f = 1 ∨ e-f = -1 := by
  rw [determinant_factor] at hD
  rcases hQ with hQ | hQ <;> rw [hQ] at hD <;> omega

end R550SchreierDeterminant

#print axioms R550SchreierDeterminant.determinant_factor
#print axioms R550SchreierDeterminant.anti_count
