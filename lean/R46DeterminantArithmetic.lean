import Std
namespace R46DeterminantArithmetic
private theorem swapMiddle (a x b y : Int) :
    (a*x)*(b*y) = (a*b)*(x*y) := by
  calc
    (a*x)*(b*y) = a*(x*(b*y)) := Int.mul_assoc _ _ _
    _ = a*(b*(x*y)) := congrArg (fun z => a*z) (Int.mul_left_comm x b y)
    _ = (a*b)*(x*y) := (Int.mul_assoc _ _ _).symm

abbrev Enclosures (d k1 k2 k3 : Int) : Prop :=
  (1450*d < 10000*k1 ∧ 10000*k1 < 1453*d) ∧
  (2437*d < 10000*k2 ∧ 10000*k2 < 2440*d) ∧
  (3959*d < 10000*k3 ∧ 10000*k3 < 3962*d)

theorem determinant_negative {d k1 k2 k3 : Int}
    (hd : 0 < d) (hb : Enclosures d k1 k2 k3) :
    k1*k3 < k2*k2 := by
  rcases hb with ⟨⟨l1, u1⟩, ⟨l2, u2⟩, ⟨l3, u3⟩⟩
  have z2 : 0 < 10000*k2 := by omega
  have z3 : 0 < 10000*k3 := by omega
  have pos1453 : 0 < 1453*d := by omega
  have pos2437 : 0 < 2437*d := by omega
  have sqPos : 0 < d*d := by
    simpa only [Int.zero_mul] using Int.mul_lt_mul_of_pos_right hd hd
  have upper : 100000000*(k1*k3) < 5756786*(d*d) := by
    calc
      100000000*(k1*k3) = (10000*k1)*(10000*k3) := (swapMiddle 10000 k1 10000 k3).symm
      _ < (1453*d)*(10000*k3) := Int.mul_lt_mul_of_pos_right u1 z3
      _ < (1453*d)*(3962*d) := Int.mul_lt_mul_of_pos_left u3 pos1453
      _ = 5756786*(d*d) := swapMiddle 1453 d 3962 d
  have lower : 5938969*(d*d) < 100000000*(k2*k2) := by
    calc
      5938969*(d*d) = (2437*d)*(2437*d) := (swapMiddle 2437 d 2437 d).symm
      _ < (10000*k2)*(2437*d) := Int.mul_lt_mul_of_pos_right l2 pos2437
      _ < (10000*k2)*(10000*k2) := Int.mul_lt_mul_of_pos_left l2 z2
      _ = 100000000*(k2*k2) := swapMiddle 10000 k2 10000 k2
  omega

theorem mu_bounds {d k1 k2 k3 : Int} (hb : Enclosures d k1 k2 k3) :
    529*d < 10000*(k3-2*k2+k1) ∧ 10000*(k3-2*k2+k1) < 541*d := by
  rcases hb with ⟨⟨l1, u1⟩, ⟨l2, u2⟩, ⟨l3, u3⟩⟩
  exact ⟨by omega, by omega⟩

#print axioms determinant_negative
#print axioms mu_bounds
end R46DeterminantArithmetic
