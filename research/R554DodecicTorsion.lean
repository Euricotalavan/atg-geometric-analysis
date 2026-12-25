import Lean

namespace R554Dodecic

theorem signs_forced (a b c d e : Int)
    (ha : 0 ≤ a ∧ a ≤ 1) (hb : 0 ≤ b ∧ b ≤ 1)
    (hc : 0 ≤ c ∧ c ≤ 1) (hd : 0 ≤ d ∧ d ≤ 1)
    (he : 0 ≤ e ∧ e ≤ 1)
    (h0 : (a + 2*b + 2*c + 2*d + 28*e) % 6 = 0)
    (h1 : (-a - b + d - 24*e) % 6 = 0)
    (h2 : (a - b - 2*c - d + 14*e) % 6 = 0)
    (h6 : (a + 2*b - 2*c + 2*d - 28*e) % 12 = 0) :
    a = 0 ∧ b = 0 ∧ c = 0 ∧ d = 0 ∧ e = 0 := by
  have hdb : d = a + b := by omega
  have ha0 : a = 0 := by omega
  have hsum : b + c = e := by omega
  have hb0 : b = 0 := by omega
  omega

theorem constant_forced (a b c d e p0 : Int)
    (ha : 0 ≤ a ∧ a ≤ 1) (hb : 0 ≤ b ∧ b ≤ 1)
    (hc : 0 ≤ c ∧ c ≤ 1) (hd : 0 ≤ d ∧ d ≤ 1)
    (he : 0 ≤ e ∧ e ≤ 1)
    (h0 : (a + 2*b + 2*c + 2*d + 28*e) % 6 = 0)
    (h1 : (-a - b + d - 24*e) % 6 = 0)
    (h2 : (a - b - 2*c - d + 14*e) % 6 = 0)
    (h6 : (a + 2*b - 2*c + 2*d - 28*e) % 12 = 0)
    (hc0 : 6*(p0 - 3) = -(a + 2*b + 2*c + 2*d + 28*e)) :
    p0 = 3 := by
  obtain ⟨e1,e2,e3,e4,e5⟩ := signs_forced a b c d e ha hb hc hd he h0 h1 h2 h6
  omega

#print axioms signs_forced
#print axioms constant_forced

end R554Dodecic
