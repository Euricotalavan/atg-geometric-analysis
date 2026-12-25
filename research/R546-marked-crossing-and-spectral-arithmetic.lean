import Lean

/- R546 elementary arithmetic checks. No manifold or geometric lemma is formalized here. -/
namespace R546

theorem spotted_port_counts (s a b : Nat)
    (hs : s = 1 ∨ s = 2) (hab : a + b = 2)
    (pa : (1+s+a) % 2 = 1) (pb : (1+s+b) % 2 = 1) :
    (s = 1 ∧ 1+s+a = 3 ∧ 1+s+b = 3) ∨
    (s = 2 ∧ ((1+s+a = 3 ∧ 1+s+b = 5) ∨
               (1+s+a = 5 ∧ 1+s+b = 3))) := by omega

theorem no_nontrivial_consecutive_divisor (c M : Nat) (hc : c > 1)
    (hM : 0 < M) (h₁ : c ∣ M) (h₂ : c ∣ (M-1)) : False := by
  have hh : c ∣ M - (M - 1) := Nat.dvd_sub h₁ h₂
  have he : M - (M - 1) = 1 := by omega
  rw [he] at hh
  have := Nat.dvd_one.mp hh
  omega

theorem offdiag_row_zero (a b : Int) (ha : a ≠ 0) (hab : a*b = 0) :
    b = 0 := by
  exact (Int.mul_eq_zero.mp hab).resolve_left ha

#print axioms spotted_port_counts
#print axioms no_nontrivial_consecutive_divisor
#print axioms offdiag_row_zero
end R546
