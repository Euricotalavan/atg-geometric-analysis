import Std.Tactic

namespace ATG.R144.Native

/-- Arithmetic endgame only: this assumes every pair of pages, including
the spine, contains at most four marks. -/
theorem exact_seven_counts (s a b c d : Nat)
    (hab : s + a + b ≤ 4) (hac : s + a + c ≤ 4)
    (had : s + a + d ≤ 4) (hbc : s + b + c ≤ 4)
    (hbd : s + b + d ≤ 4) (hcd : s + c + d ≤ 4)
    (h : s + a + b + c + d = 7) :
    s = 0 ∧ ((a = 1 ∧ b = 2 ∧ c = 2 ∧ d = 2) ∨
             (a = 2 ∧ b = 1 ∧ c = 2 ∧ d = 2) ∨
             (a = 2 ∧ b = 2 ∧ c = 1 ∧ d = 2) ∨
             (a = 2 ∧ b = 2 ∧ c = 2 ∧ d = 1)) := by omega

end ATG.R144.Native

#print axioms ATG.R144.Native.exact_seven_counts
