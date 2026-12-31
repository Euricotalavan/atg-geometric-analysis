import Std

/-!
Arithmetic consequences of the two cover and matrix arguments.
The Euler pairing, genus comparison and geometric actions are hypotheses.
For the action we use the extrema of the nonempty finite level set
of the seminorm on the integer line containing the original page.
-/

namespace CyclicPageBounds

theorem two_signs {base slope : Int}
    (hp : base + 1 ≤ 1 + (base + slope))
    (hm : base + 1 ≤ 1 + (base - slope)) :
    slope = 0 := by omega

theorem all_parameters {base slope : Int}
    (hp : base + 1 ≤ 1 + (base + slope))
    (hm : base + 1 ≤ 1 + (base - slope)) (r : Int) :
    1 + (base + r*slope) = base + 1 := by
  rw [two_signs hp hm, Int.mul_zero]
  omega

theorem quotient_lower_bound {g k : Int} (lift : g + 1 ≤ k - 1) :
    g + 2 ≤ k := by omega

def inside (lo hi x : Int) : Prop := lo ≤ x ∧ x ≤ hi

def isometry (f : Int → Int) : Prop :=
  (∃ k, ∀ x, f x = x + k) ∨ (∃ k, ∀ x, f x = k - x)

theorem at_most_two {lo hi : Int} {f : Int → Int}
    (affine : isometry f) (a : inside lo hi (f lo))
    (b : inside lo hi (f hi)) (x : Int) :
    f x = x ∨ f x = lo + hi - x := by
  unfold inside at *
  rcases affine with ⟨k,h⟩ | ⟨k,h⟩
  · rw [h] at a b ⊢
    omega
  · rw [h] at a b ⊢
    omega

theorem orbit_collision {lo hi : Int} {f g h : Int → Int}
    (step : ∀ w : Int → Int, w = f ∨ w = g ∨ w = h →
      isometry w ∧ inside lo hi (w lo) ∧ inside lo hi (w hi)) (x : Int) :
    f x = g x ∨ f x = h x ∨ g x = h x := by
  obtain ⟨fa, fb, fc⟩ := step f (Or.inl rfl)
  obtain ⟨ga, gb, gc⟩ := step g (Or.inr (Or.inl rfl))
  obtain ⟨ha, hb, hc⟩ := step h (Or.inr (Or.inr rfl))
  have := at_most_two fa fb fc x
  have := at_most_two ga gb gc x
  have := at_most_two ha hb hc x
  omega

theorem cap_shift {N G e : Int}
    (cap : N*(G+1) + e = N*G + 0 + (N+1)) :
    e = 1 := by
  rw [Int.mul_add, Int.mul_one] at cap
  omega

theorem make_zero (c : Int) {s : Int} (hs : s = 1 ∨ s = -1) :
    c + (-c)*s*s = 0 := by
  rcases hs with rfl | rfl <;> simp <;> omega

theorem single_row {c s y e : Int} (he : e = 1)
    (zeroTwist : 1 - y - ((-c)*s)*e = 1) :
    y = s*c := by
  rw [he, Int.mul_one, Int.neg_mul, Int.mul_comm c s] at zeroTwist
  omega

theorem residual {y c s t tr : Int} (ss : s = 1 ∨ s = -1) :
    y - t*s + t*s*tr - s*(c+t) = y - s*c + t*(tr-2)*s := by
  rcases ss with rfl | rfl <;> simp [Int.mul_sub, Int.neg_mul] <;> omega

theorem independent_tests {a : Int} (ha : a ≠ 0) : -2*a ≠ 0 := by omega

#print axioms two_signs
#print axioms all_parameters
#print axioms quotient_lower_bound
#print axioms at_most_two
#print axioms orbit_collision
#print axioms cap_shift
#print axioms make_zero
#print axioms single_row
#print axioms residual
#print axioms independent_tests
end CyclicPageBounds
