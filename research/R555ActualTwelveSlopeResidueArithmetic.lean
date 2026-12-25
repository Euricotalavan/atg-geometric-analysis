import Std.Tactic

namespace R555MarkedSignatureArithmetic

def w (n a : Int) : Int := n - 1 - 2 * (n * a / 12)

theorem phi6phi12_odd_same (n q : Int)
    (hn : n % 2 = 1) (h : n < 12*q)
    (hc : w n 1 + w n 2 + w n 5 = 20*q) : n = 12*q - 1 := by
  simp only [w] at hc
  omega

theorem phi6phi12_odd_mixed (n q : Int)
    (hn : n % 2 = 1) (h : n < 12*q) :
    w n 1 + w n 2 - w n 5 ≤ 16*q := by
  simp only [w]
  omega

theorem phi6phi12_even_same (n q : Int)
    (hq : q % 2 = 1) (h : n < 6*q) :
    w n 1 + w n 2 + w n 5 ≠ 10*q := by
  simp only [w]
  omega

theorem phi6phi12_even_mixed (n q : Int)
    (hq : q % 2 = 1) (h : n < 6*q) :
    w n 1 + w n 2 - w n 5 ≤ 8*q := by
  let k := n / 12
  let s := n % 12
  have hk : n = 12*k+s := by
    simp only [k,s]
    omega
  have hs0 : 0 ≤ s := by simp only [s]; omega
  have hs12 : s < 12 := by simp only [s]; omega
  have e1 : w n 1 = 10*k + w s 1 := by
    simp only [w]
    omega
  have e2 : w n 2 = 8*k + w s 2 := by
    simp only [w]
    omega
  have e5 : w n 5 = 2*k + w s 5 := by
    simp only [w]
    omega
  rw [e1,e2,e5]
  by_cases hs : s < 6
  · have hr : w s 1 + w s 2 - w s 5 ≤ 8 := by
      have hcases : s=0 ∨ s=1 ∨ s=2 ∨ s=3 ∨ s=4 ∨ s=5 := by omega
      rcases hcases with hv|hv|hv|hv|hv|hv <;> rw [hv] <;> decide
    omega
  · have hr : w s 1 + w s 2 - w s 5 ≤ 16 := by
      have hcases : s=6 ∨ s=7 ∨ s=8 ∨ s=9 ∨ s=10 ∨ s=11 := by omega
      rcases hcases with hv|hv|hv|hv|hv|hv <;> rw [hv] <;> decide
    omega

#print axioms phi6phi12_odd_same
#print axioms phi6phi12_odd_mixed
#print axioms phi6phi12_even_same
#print axioms phi6phi12_even_mixed
end R555MarkedSignatureArithmetic
