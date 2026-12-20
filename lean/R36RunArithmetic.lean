import Std

namespace R36RunArithmetic

theorem subtractive_crossing_budget {m r : Nat} (hm : 2 ≤ m)
    (h : 4*m - 2 ≤ 6 + 2*r) : 2*m - 4 ≤ r := by
  omega

theorem additive_crossing_budget {m r : Nat}
    (h : 4*m + 6 ≤ 6 + 2*r) : 2*m ≤ r := by
  omega

theorem excludes_one_crossing {m r : Nat} (hm : 3 ≤ m)
    (h : 4*m - 2 ≤ 6 + 2*r) : r ≠ 1 := by
  have budget : 2*m - 4 ≤ r := subtractive_crossing_budget (by omega) h
  omega

#print axioms subtractive_crossing_budget
#print axioms additive_crossing_budget
#print axioms excludes_one_crossing
end R36RunArithmetic
