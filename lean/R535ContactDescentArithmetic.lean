import Lean

namespace ATG.R535ContactDescentArithmetic

/- The arithmetic inputs in the actual index-one and index-two
   contact-descent arguments. No surface, disk, Heegaard, group injection,
   Hempel theorem, or Poincaré statement is formalized here. -/

theorem short_odd_cycle_descent
    (n r : Nat) (hr : r ≤ n) (hodd : n % 2 = 1) :
    2 * min r (n-r) < n := by
  by_cases h : r ≤ n-r
  · rw [Nat.min_eq_left h]
    omega
  · have h' : n-r ≤ r := by omega
    rw [Nat.min_eq_right h']
    omega

theorem one_cuff_rank_parity
    (g s : Nat) (hg : g % 2 = 0) (hpos : 2 ≤ g)
    (hRank : 2*s = g-1) : False := by
  omega

theorem individual_index_bound
    (h d r : Nat) (hh : 2 ≤ h) (hd : 1 ≤ d)
    (hSchreier : r = 1 + d*(h-1)) (hEuler : r ≤ 2*h-1) :
    d = 1 ∨ d = 2 := by
  have hmax : ¬ 3 ≤ d := by
    intro ht
    have hm : 3*(h-1) ≤ d*(h-1) := Nat.mul_le_mul_right (h-1) ht
    omega
  omega

theorem index_two_boundary_equality
    (h r : Nat) (hh : 2 ≤ h)
    (hSchreier : r = 1 + 2*(h-1)) :
    r = 2*h-1 := by
  omega

#print axioms short_odd_cycle_descent
#print axioms one_cuff_rank_parity
#print axioms individual_index_bound
#print axioms index_two_boundary_equality

end ATG.R535ContactDescentArithmetic
