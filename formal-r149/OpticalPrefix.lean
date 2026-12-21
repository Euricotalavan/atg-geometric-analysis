import Mathlib

/-!
A finite algebraic sublemma for R153c. The caller supplies derivatives
of each existing arm by first variation. This file models the cancellation
at all reflected junctions; it does not prove optical existence, planar
registration, interval soundness, or the spectral pricing theorem.
-/

open scoped BigOperators

namespace ATG.OpticalPrefix

def dot2 (u v : ℝ × ℝ) : ℝ :=
  u.1 * v.1 + u.2 * v.2

/-- If the direction jump is normal and the velocity is tangent, the two
directional projections of the velocity are equal. -/
theorem equal_projection_of_normal_jump
    (v ein eout normal : ℝ × ℝ) (c : ℝ)
    (hx : eout.1 - ein.1 = c * normal.1)
    (hy : eout.2 - ein.2 = c * normal.2)
    (ht : dot2 v normal = 0) :
    dot2 v ein = dot2 v eout := by
  have h₁ : eout.1 = ein.1 + c * normal.1 := by linarith only [hx]
  have h₂ : eout.2 = ein.2 + c * normal.2 := by linarith only [hy]
  change v.1 * normal.1 + v.2 * normal.2 = 0 at ht
  change v.1 * ein.1 + v.2 * ein.2 = v.1 * eout.1 + v.2 * eout.2
  rw [h₁, h₂]
  calc
    _ = (v.1 * ein.1 + v.2 * ein.2) + c * (v.1 * normal.1 + v.2 * normal.2) := by
      rw [ht, mul_zero, add_zero]
    _ = _ := by ring

private theorem telescoping_arm_rates
    (a b : ℕ → ℝ) :
    ∀ n : ℕ, (∀ i : ℕ, i < n → b i = a (i + 1)) →
      (∑ i ∈ Finset.range n, (b i - a i)) = a n - a 0 := by
  intro n
  induction n with
  | zero =>
      intro h
      simp
  | succ n ih =>
      intro h
      have hp : ∀ i : ℕ, i < n → b i = a (i + 1) := fun i hi =>
        h i (Nat.lt_trans hi (Nat.lt_succ_self n))
      rw [Finset.sum_range_succ, ih hp, h n (Nat.lt_succ_self n)]
      change (a n - a 0) + (a (n + 1) - a n) = a (n + 1) - a 0
      ring

/-- Arm i is directed from position i to i+1 along e i. The direction e n
is the outgoing direction at the last point (also covered by a reflection).
H' is the target derivative and is chosen to cancel the initial velocity.
The derivative of the budget after subtracting all n arm rates is then
minus the final velocity projected onto the final outgoing direction. -/
theorem remaining_budget_rate
    (n : ℕ) (H' : ℝ) (V e normal : ℕ → ℝ × ℝ) (c : ℕ → ℝ)
    (hstart : H' = -dot2 (V 0) (e 0))
    (hx : ∀ i : ℕ, i < n → (e (i + 1)).1 - (e i).1 = c i * (normal i).1)
    (hy : ∀ i : ℕ, i < n → (e (i + 1)).2 - (e i).2 = c i * (normal i).2)
    (ht : ∀ i : ℕ, i < n → dot2 (V (i + 1)) (normal i) = 0) :
    H' - (∑ i ∈ Finset.range n,
          (dot2 (V (i + 1)) (e i) - dot2 (V i) (e i))) =
      -dot2 (V n) (e n) := by
  have hs :
      (∑ i ∈ Finset.range n,
        (dot2 (V (i + 1)) (e i) - dot2 (V i) (e i))) =
        dot2 (V n) (e n) - dot2 (V 0) (e 0) :=
    telescoping_arm_rates
      (fun i => dot2 (V i) (e i))
      (fun i => dot2 (V (i + 1)) (e i)) n
      (fun i hi => equal_projection_of_normal_jump
        (V (i + 1)) (e i) (e (i + 1)) (normal i) (c i)
        (hx i hi) (hy i hi) (ht i hi))
  rw [hs, hstart]
  ring

end ATG.OpticalPrefix

#print axioms ATG.OpticalPrefix.equal_projection_of_normal_jump
#print axioms ATG.OpticalPrefix.remaining_budget_rate
