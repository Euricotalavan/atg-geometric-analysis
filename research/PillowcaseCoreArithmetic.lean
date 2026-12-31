import Std

/-!
Integer implications used in the two notes on dense filling characters.
Here P = m |p|, q > 0, and a finite exceptional peripheral point has
coordinates (a/(2n), b/(2n)) in turns. This file checks the arithmetic
after the topological and Lie group inputs. It makes no existence claim
about a character, a knot, or a manifold.
-/
namespace PillowcaseCore

/-- No exceptional core angle r*pi/n can be strictly below pi/q for q >= 5. -/
theorem firstInterval {q r n : Nat} (hq : 5 ≤ q) (hr : 0 < r) (hn : n ≤ 5) :
    ¬ q * r < n := by
  have h := Nat.mul_le_mul hq (show 1 ≤ r from hr)
  omega

/-- At a possible exceptional intersection on level k. This deliberately
overestimates the grid, including every b and every octahedral point. -/
def Hit (P q k : Nat) : Prop :=
  ∃ n a b : Nat, 2 ≤ n ∧ n ≤ 5 ∧ 0 < a ∧ a < n ∧
    0 < b ∧ b < 2 * n ∧ q * b = P * a + k * n

/-- A hit at zero bounds the denominator after reducing P/q. -/
theorem reducedBound {P q : Nat} (hq : 0 < q) (h : Hit P q 0) :
    q ≤ 4 * Nat.gcd P q := by
  obtain ⟨n, a, b, _, hn, ha, han, _, _, he⟩ := h
  simp only [Nat.zero_mul, Nat.add_zero] at he
  have h1 : q ∣ P * a := he ▸ Nat.dvd_mul_right q b
  have h2 := Nat.dvd_gcd h1 (Nat.dvd_mul_right q a)
  rw [Nat.gcd_mul_right] at h2
  have hg := Nat.gcd_pos_of_pos_right P hq
  have hm := Nat.le_of_dvd (Nat.mul_pos hg ha) h2
  rw [Nat.mul_comm] at hm
  exact Nat.le_trans hm (Nat.mul_le_mul_right _ (by omega))

/-- On a level k coprime to q, a hit forces the common divisor to divide n. -/
theorem commonBound {P q k : Nat} (hk : Nat.gcd k q = 1) (h : Hit P q k) :
    Nat.gcd P q ≤ 5 := by
  obtain ⟨n, a, b, hn, hn', _, _, _, _, he⟩ := h
  have hP := Nat.gcd_dvd_left P q
  have hq := Nat.gcd_dvd_right P q
  have h1 := Nat.dvd_trans hP (Nat.dvd_mul_right P a)
  have h2 := Nat.dvd_trans hq (Nat.dvd_mul_right q b)
  rw [he] at h2
  have h3 := (Nat.dvd_add_iff_right h1).mpr h2
  have h4 := Nat.dvd_gcd h3 (Nat.dvd_trans hq (Nat.dvd_mul_right q n))
  rw [Nat.gcd_mul_right, hk, Nat.one_mul] at h4
  exact Nat.le_trans (Nat.le_of_dvd (by omega) h4) hn'

/-- The first two allowed levels are 0 and gcd(2, |p|).
At least one avoids all exceptional points in the stated range. -/
theorem coveredAlternative {m p q : Nat}
    (hq : 0 < q) (hpq : Nat.gcd p q = 1) (hw : m * p < 2 * q)
    (hlarge : 4 * Nat.gcd (m * p) q < q ∨ 5 < Nat.gcd (m * p) q ∨ 20 < q) :
    ∃ k : Nat, k ≤ 2 * q - m * p ∧ Nat.gcd 2 p ∣ k ∧ ¬ Hit (m * p) q k := by
  let s := Nat.gcd 2 p
  have hsp : s ∣ p := Nat.gcd_dvd_right 2 p
  have hsq : Nat.gcd s q = 1 := by
    apply Nat.dvd_one.mp
    rw [← hpq]
    exact Nat.gcd_dvd_gcd_of_dvd_left q hsp
  have hs : s ≤ 2 * q - m * p := by
    have h1 := Nat.dvd_trans (Nat.gcd_dvd_left 2 p) (Nat.dvd_mul_right 2 q)
    have h2 := Nat.dvd_trans hsp (Nat.dvd_mul_left p m)
    exact Nat.le_of_dvd (by omega) (Nat.dvd_sub h1 h2)
  by_cases hr : 4 * Nat.gcd (m * p) q < q
  · exact ⟨0, Nat.zero_le _, Nat.dvd_zero _, fun h => Nat.not_lt_of_ge (reducedBound hq h) hr⟩
  · refine ⟨s, hs, Nat.dvd_refl s, ?_⟩
    intro h
    have h1 := commonBound hsq h
    omega

/-- At m=5, p=7, q=20 even the n=5 grid alone hits every level.
These are possible grid points only, without any realization assertion. -/
theorem boundaryExample (k : Nat) (hk : k ≤ 5) : Hit 35 20 k := by
  have h : k = 0 ∨ k = 1 ∨ k = 2 ∨ k = 3 ∨ k = 4 ∨ k = 5 := by omega
  rcases h with rfl | rfl | rfl | rfl | rfl | rfl
  · exact ⟨5, 4, 7, by decide⟩
  · exact ⟨5, 1, 2, by decide⟩
  · exact ⟨5, 2, 4, by decide⟩
  · exact ⟨5, 3, 6, by decide⟩
  · exact ⟨5, 4, 8, by decide⟩
  · exact ⟨5, 1, 3, by decide⟩

#print axioms firstInterval
#print axioms reducedBound
#print axioms commonBound
#print axioms coveredAlternative
#print axioms boundaryExample

end PillowcaseCore
