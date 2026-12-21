import Mathlib

namespace R90Reflection

noncomputable def planarDistance (a b : ℝ × ℝ) : ℝ :=
  Real.sqrt ((a.1 - b.1)^2 + (a.2 - b.2)^2)

def reflect (a : ℝ × ℝ) : ℝ × ℝ := (a.1, -a.2)

theorem reflection_lower (p s : ℝ × ℝ) (hp : p.2 ≤ 0) (hs : 0 ≤ s.2) :
    planarDistance (reflect p) s ≤ planarDistance p s := by
  unfold planarDistance reflect
  apply Real.sqrt_le_sqrt
  have hn : p.2 * s.2 ≤ 0 := mul_nonpos_of_nonpos_of_nonneg hp hs
  change (p.1 - s.1)^2 + (-p.2 - s.2)^2 ≤ (p.1 - s.1)^2 + (p.2 - s.2)^2
  nlinarith only [hn]

theorem reflection_edge (p s : ℝ × ℝ) (hs : s.2 = 0) :
    planarDistance (reflect p) s = planarDistance p s := by
  unfold planarDistance reflect
  congr 1
  rw [hs]
  ring

/-- The reflection lower bound attains equality at an admitted straight contact.
The Euclidean triangle inequality and the collinear contact are explicit hypotheses here. -/
theorem reflected_detour_minimum
    (p w z : ℝ × ℝ) (K : Set (ℝ × ℝ))
    (hp : p.2 ≤ 0) (hK : ∀ s ∈ K, 0 ≤ s.2)
    (hz : z ∈ K) (hedge : z.2 = 0)
    (hstraight : planarDistance (reflect p) z + planarDistance z w =
      planarDistance (reflect p) w)
    (htriangle : ∀ s ∈ K, planarDistance (reflect p) w ≤
      planarDistance (reflect p) s + planarDistance s w) :
    IsLeast ((fun s => planarDistance p s + planarDistance s w) '' K)
      (planarDistance (reflect p) w) := by
  constructor
  · refine ⟨z, hz, ?_⟩
    change planarDistance p z + planarDistance z w = planarDistance (reflect p) w
    rw [← reflection_edge p z hedge, hstraight]
  · rintro a ⟨s, hs, rfl⟩
    exact (htriangle s hs).trans (add_le_add_right (reflection_lower p s hp (hK s hs)) _)

#print axioms reflection_lower
#print axioms reflection_edge
#print axioms reflected_detour_minimum
end R90Reflection
