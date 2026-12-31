import Std

/-!
Discrete part of the mixed-parity argument for a common surgery sign.
All variables are integers. For the j-th point (a/n,1/n), the analytic
argument gives P(a/n-u0) >= q/n-j and D*u0 >= 2*l. Clearing the
denominators gives the last inequality in Hit. No topological existence
or statement about representations is formalized here.
-/
namespace OneSign

structure Hit (P q D Q l k j a n : Int) : Prop where
  height : n = 3 ∨ n = 5
  coord : 1 ≤ a ∧ a < n
  level : q - P * a = n * (k+j-1)
  band : Q + D * a < n * (2*l+2)
  drift : D * (q - j*n) ≤ P * (D*a - n*(2*l))

/-- Positive drift at thirds cannot fit below the top of the even band. -/
theorem third {P q D Q l k j a : Int}
    (hP : 0 < P) (hD : 0 < D) (hQ : 5 ≤ Q) (hq : 3*j ≤ q)
    (h : Hit P q D Q l k j a 3) :
    Q = 5 ∧ D*a = 3*(2*l) ∧ q = 3*j := by
  have hb := h.band
  have hr := h.drift
  have hx := Int.mul_nonneg (show 0 ≤ D by omega) (show 0 ≤ q-j*3 by omega)
  have he : D*a - 3*(2*l) = 0 := by
    by_cases hn : D*a - 3*(2*l) = 0
    · exact hn
    have ht := Int.mul_lt_mul_of_pos_left (show D*a - 3*(2*l) < 0 by omega) hP
    simp only [Int.mul_zero] at ht
    omega
  rw [he, Int.mul_zero] at hr
  by_cases ht : 3*j = q
  · omega
  have hp := Int.mul_pos hD (show 0 < q-j*3 by omega)
  omega

private theorem consecutiveFifths {P q k a b : Int}
    (hp : 0 < P) (hq : 6 ≤ q) (ha : 1 ≤ a ∧ a < 5) (hb : 1 ≤ b ∧ b < 5)
    (h1 : q - P*a = 5*(k+1-1)) (h2 : q - P*b = 5*(k+2-1)) :
    P = 5 ∧ 10 ≤ q := by
  have ea : a = 1 ∨ a = 2 ∨ a = 3 ∨ a = 4 := by omega
  have eb : b = 1 ∨ b = 2 ∨ b = 3 ∨ b = 4 := by omega
  rcases ea with rfl|rfl|rfl|rfl <;>
    rcases eb with rfl|rfl|rfl|rfl <;> omega

/-- Two consecutive fifths cannot satisfy the two phase bounds. -/
theorem noTwoFifths {P q D Q l k a b : Int}
    (hP : 0 < P) (hq : 6 ≤ q) (hD : 4 ≤ D) (hQ : 5 ≤ Q)
    (hl : 1 ≤ l) (h0 : 2*l < D)
    (h1 : Hit P q D Q l k 1 a 5) (h2 : Hit P q D Q l k 2 b 5) : False := by
  obtain ⟨rfl, hq10⟩ := consecutiveFifths hP hq h1.coord h2.coord h1.level h2.level
  have hd := Int.mul_le_mul_of_nonneg_left (show 5 ≤ q-1*5 by omega) (show 0 ≤ D by omega)
  have hr := h1.drift
  have hb := h1.band
  have h4 : D = 4 := by omega
  subst D
  have he : l = 1 := by omega
  subst l
  omega

/-- Precisely the two remaining coefficient possibilities in Section 2. -/
theorem twoLevels {P q D Q l k a b n m : Int}
    (hP : 0 < P) (hq : 5 ≤ q) (hD : 4 ≤ D) (hQ : 5 ≤ Q)
    (hl : 1 ≤ l) (h0 : 2*l < D) (h5 : q = 5 → ¬ 5 ∣ P)
    (h1 : Hit P q D Q l k 1 a n) (h2 : Hit P q D Q l k 2 b m) :
    P = 3 ∧ q = 6 ∧ Q = 5 ∧ D = 6*l ∧ (l = 1 ∨ l = 2) ∧
    a = 2 ∧ b = 1 ∧ n = 5 ∧ m = 3 ∧ k = 0 := by
  rcases h1.height with rfl|rfl
  · have := third hP (by omega) hQ (by omega) h1
    omega
  have ha := h1.coord
  have eq1 := h1.level
  have ea : a = 1 ∨ a = 2 ∨ a = 3 ∨ a = 4 := by omega
  have hq6 : 6 ≤ q := by
    by_cases hn : 6 ≤ q
    · exact hn
    have hx := h5 (by omega)
    rcases ea with rfl|rfl|rfl|rfl <;> omega
  rcases h2.height with rfl|rfl
  · have ht := third hP (by omega) hQ (by omega) h2
    have hb := h2.coord
    have eq2 := h2.level
    have bd := h1.band
    have eb : b = 1 ∨ b = 2 := by omega
    rcases ea with rfl|rfl|rfl|rfl <;> rcases eb with rfl|rfl <;> omega
  · exact (noTwoFifths hP hq6 hD hQ hl h0 h1 h2).elim

/-- The original grid cannot touch a side in the lower half-unit strip. -/
theorem noExit {l a b n : Int}
    (hl : l = 1 ∨ l = 2) (hn : 2 ≤ n ∧ n ≤ 5)
    (ha : 0 < a ∧ a < n) (hb : 0 < b ∧ 2*b < n) :
    ¬ (6*b-3*a = -n ∨ 6*b-3*a = 2*n ∨
        5*b+6*l*a = n*(2*l) ∨ 5*b+6*l*a = n*(2*l+2)) := by
  rcases hl with rfl|rfl <;> omega

#print axioms third
#print axioms noTwoFifths
#print axioms twoLevels
#print axioms noExit
end OneSign
