import Std

/-!
Elementary implications used after the geometric inputs and linear elimination
in the nonlocal extension theorem. No manifold or matrix is formalized here.
-/

namespace NonlocalExtensions

def sign (t : Int) : Prop := t = -1 ∨ t = 1

theorem impossible_areas {a b c d : Int}
    (ha : sign a) (hb : sign b) (hc : sign c) (hd : sign d) :
    ¬ sign (a*d-b*c) := by
  rcases ha with rfl | rfl <;> rcases hb with rfl | rfl <;>
    rcases hc with rfl | rfl <;> rcases hd with rfl | rfl <;> unfold sign <;> decide

theorem odd_divisor {v : Nat} (pos : 0 < v) (ht : v ∣ 2)
    (odd : v % 2 = 1) : v = 1 := by
  have := Nat.le_of_dvd (by decide : 0 < 2) ht
  omega

theorem all_extensions_rank {s g b : Int}
    (sat : s = b-g-1) (hg : 0 < g) (row : b-2 = s-1) : False := by omega

theorem endpoint_signs {x y n u v : Int}
    (hs : x+y=2) (hn : 5 ≤ n) (hu : sign u) (hv : sign v)
    (eq : u*(x-n)=v*(y-n)) : u=v ∧ x=1 ∧ y=1 := by
  rcases hu with rfl | rfl <;> rcases hv with rfl | rfl <;>
    simp at eq <;> omega

theorem column_divisor {n : Nat} (hn : 5 ≤ n)
    (hd : n-2 ∣ 1) : False := by
  have := Nat.le_of_dvd (by decide : 0 < 1) hd
  omega

theorem unique_opposite {pos neg n : Int}
    (count : pos+neg=n) (total : pos-neg=n-2) : neg=1 := by omega

theorem eliminate_columns {n rowSum inverseA inverseH da rhs : Int}
    (column : rowSum = da + 3*inverseA)
    (rows : rhs = -rowSum + 2*inverseH + (n-1)*inverseA) :
    2*inverseH+(n-4)*inverseA = rhs+da := by
  rw [Int.sub_mul, Int.one_mul] at rows
  rw [Int.sub_mul, Int.mul_comm 4]
  omega

theorem diagonal_contradiction {n aa ah hh : Int}
    (aDiag : aa = 2*aa) (hDiag : hh = 2*ah)
    (aRow : 2*ah + (n-4)*aa = 2)
    (hRow : 2*hh + (n-4)*ah = 1) : n=1 := by
  have zero : aa=0 := by omega
  rw [zero, Int.mul_zero] at aRow
  have one : ah=1 := by omega
  rw [one, Int.mul_one] at hRow
  omega

theorem degree_count {p isolated edges deg : Nat}
    (handshake : 2*edges = deg)
    (covered : p ≤ deg + isolated) (few : isolated ≤ 3) :
    p ≤ 2*edges + 3 := by omega

theorem incidence_step {nonunits units lowerN lowerU nsum usum s r answer : Nat}
    (hn : nonunits*lowerN ≤ nsum) (hu : units*lowerU ≤ usum)
    (doubleCount : nsum+usum = (s-r)*answer) (hr : r < s) :
    (nonunits*lowerN + units*lowerU + (s-r-1)) / (s-r) ≤ answer := by
  have pos : 0 < s-r := by omega
  suffices (nonunits*lowerN + units*lowerU + (s-r-1)) / (s-r) < answer+1 by
    omega
  apply (Nat.div_lt_iff_lt_mul pos).mpr
  rw [Nat.add_mul, Nat.one_mul, Nat.mul_comm answer]
  omega

#print axioms impossible_areas
#print axioms odd_divisor
#print axioms all_extensions_rank
#print axioms endpoint_signs
#print axioms column_divisor
#print axioms unique_opposite
#print axioms eliminate_columns
#print axioms diagonal_contradiction
#print axioms degree_count
#print axioms incidence_step
end NonlocalExtensions
