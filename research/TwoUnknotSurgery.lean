import Std

/-!
Integer implications of sphere-product surgery and the deletion count.
Cyclic surgery, the torus calculation, diagonalization and the disk
criterion in the two accompanying notes are geometric inputs.
-/

namespace TwoUnknotSurgery

-- Write the lens parameter as sign + (m*a)*(q + a*k).
theorem small_representative {m d a e u : Int}
    (hm : 2 ≤ m) (hd : 1 ≤ d) (hle : d ≤ m) (ha : 2 ≤ a)
    (he : e = 1 ∨ e = -1) (eq : d = e + (m*a)*u) :
    u = 0 ∧ d = 1 := by
  have lo := Int.mul_le_mul_of_nonneg_left ha (show 0 ≤ m by omega)
  have pos : 0 ≤ m*a := by omega
  by_cases h : 0 < u
  · have bound := Int.mul_le_mul_of_nonneg_left (show 1 ≤ u by omega) pos
    rw [Int.mul_one] at bound
    omega
  by_cases h' : u < 0
  · have bound := Int.mul_le_mul_of_nonneg_left (show u ≤ -1 by omega) pos
    rw [Int.mul_neg, Int.mul_one] at bound
    omega
  have hu : u = 0 := by omega
  rw [hu, Int.mul_zero] at eq
  omega

theorem lens_exclusion {m d a e q k : Int}
    (hm : 2 ≤ m) (hd : 1 ≤ d) (hle : d ≤ m) (ha : 2 ≤ a)
    (he : e = 1 ∨ e = -1) (hq : ¬a ∣ q)
    (eq : d = e + (m*a)*(q + a*k)) : False := by
  have h := (small_representative hm hd hle ha he eq).1
  apply hq
  refine ⟨-k, ?_⟩
  rw [Int.mul_neg]
  omega

theorem square_options {p x : Nat} (hp : 1 ≤ p)
    (sq : p = x*x) (bound : p ≤ 4) : p = 1 ∨ p = 4 := by
  have small : x ≤ 2 := by
    by_cases h : 3 ≤ x
    · have h9 : 3*3 ≤ x*x := Nat.mul_le_mul h h
      omega
    omega
  have hx : x = 0 ∨ x = 1 ∨ x = 2 := by omega
  rcases hx with h|h|h <;> subst x <;> omega

theorem integral_unit {p q x y : Nat} (hp : 1 ≤ p) (hq : 1 ≤ q)
    (sp : p = x*x) (sq : q = y*y)
    (bp : p ≤ 4) (bq : q ≤ 4) (co : Nat.gcd p q = 1) :
    p = 1 ∨ q = 1 := by
  rcases square_options hp sp bp with h|h
  · exact Or.inl h
  rcases square_options hq sq bq with j|j
  · exact Or.inr j
  rw [h, j] at co
  contradiction

-- The exponent-sum bounds for the braid and its mirror.
theorem braid_range {w d t : Int}
    (hd : 1 ≤ d) (hw : d ≤ w-2)
    (lo : -(w-1) ≤ d + t*(w-1)) (hi : d + t*(w-1) ≤ w-1) :
    t = -1 ∨ t = 0 := by
  have nonneg : 0 ≤ w-1 := by omega
  by_cases pos : 1 ≤ t
  · have h := Int.mul_le_mul_of_nonneg_right pos nonneg
    rw [Int.one_mul] at h
    omega
  by_cases neg : t ≤ -2
  · have h := Int.mul_le_mul_of_nonneg_right neg nonneg
    omega
  omega

theorem no_braid {w d t : Int}
    (hd : 1 ≤ d) (hw : d ≤ w-2)
    (lo : -(w-1) ≤ d + t*(w-1)) (hi : d + t*(w-1) ≤ w-1)
    (cycleZero : t = 0 → w-1 ≤ d)
    (cycleMinus : t = -1 → w-1 ≤ w-1-d) : False := by
  rcases braid_range hd hw lo hi with h|h
  · have := cycleMinus h
    omega
  · have := cycleZero h
    omega

theorem twist_product {q t : Int} (hq : q ≠ 0) (ht : t ≠ 0)
    (hs : 1 - q*t = 1 ∨ 1 - q*t = -1) : q*t = 2 := by
  have := Int.mul_ne_zero hq ht
  omega

theorem saturated_order {q z : Int} (hq : q ≤ -2 ∨ 2 ≤ q)
    (hs : (1-q*z).natAbs = 1 ∨ (1-q*z).natAbs = 2) :
    q*z = 0 ∨ q*z = 2 ∨ q*z = 3 := by
  have nonunit : q*z ≠ -1 := by
    intro h
    have ha : q.natAbs * z.natAbs = 1 := by
      rw [← Int.natAbs_mul, h]
      rfl
    have hq1 := Nat.le_of_dvd (by decide : 0 < 1)
      (show q.natAbs ∣ 1 from ⟨z.natAbs, ha.symm⟩)
    omega
  omega

theorem deletion {g b t : Nat} (ht : t + g + 2 = b) (many : 2 ≤ t) :
    b-(t-1) = g+3 ∧ g+3 < b := by omega

#print axioms small_representative
#print axioms lens_exclusion
#print axioms square_options
#print axioms integral_unit
#print axioms braid_range
#print axioms no_braid
#print axioms twist_product
#print axioms saturated_order
#print axioms deletion
end TwoUnknotSurgery
