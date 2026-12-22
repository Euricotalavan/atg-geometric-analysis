import Mathlib

/-!
Local algebra for the separated epigraph comparison.  This is a candidate,
not an executed Lean result.  It does not formalize the continuous polar
energy, the existence of geodesics, or any tensor-price selection.
-/

namespace ATG.R179

/-- Compare two leg norms with the same longitudinal vector, changing only
the transverse term. -/
theorem norm_leg_le
    {E : Type*} [NormedAddCommGroup E] [NormedSpace ℝ E]
    (u v w : E) (θ B : ℝ) (hθ : 0 ≤ θ) (hB : ‖v - w‖ ≤ B) :
    ‖u + θ • v‖ ≤ ‖u + θ • w‖ + θ * B := by
  have hsplit : u + θ • v = (u + θ • w) + θ • (v - w) := by
    rw [smul_sub]
    abel
  calc
    ‖u + θ • v‖ = ‖(u + θ • w) + θ • (v - w)‖ :=
      congrArg (fun z : E => ‖z‖) hsplit
    _ ≤ ‖u + θ • w‖ + ‖θ • (v - w)‖ := norm_add_le _ _
    _ = ‖u + θ • w‖ + θ * ‖v - w‖ := by
      rw [norm_smul, Real.norm_eq_abs, abs_of_nonneg hθ]
    _ ≤ ‖u + θ • w‖ + θ * B :=
      add_le_add_left (mul_le_mul_of_nonneg_left hB hθ) _

/-- A finite error ledger. On every leg, the angular width is at most δ, and
its absolute radial increment is at most the discrete leg length. -/
theorem sum_cell_le
    {ι : Type*} (s : Finset ι) (l d θ v : ι → ℝ) (δ L : ℝ)
    (hδ : 0 ≤ δ) (hL : 0 ≤ L)
    (hθ : ∀ i ∈ s, θ i ≤ δ)
    (hv : ∀ i ∈ s, |v i| ≤ d i)
    (hc : ∀ i ∈ s, l i ≤ d i + θ i * L * |v i|) :
    (∑ i ∈ s, l i) ≤ (1 + δ * L) * (∑ i ∈ s, d i) := by
  calc
    (∑ i ∈ s, l i) ≤ ∑ i ∈ s, (d i + (δ * L) * d i) := by
      apply Finset.sum_le_sum
      intro i hi
      have h₁ := mul_le_mul_of_nonneg_right (hθ i hi)
        (mul_nonneg hL (abs_nonneg (v i)))
      have h₂ := mul_le_mul_of_nonneg_left (hv i hi) (mul_nonneg hδ hL)
      calc
        l i ≤ d i + θ i * L * |v i| := hc i hi
        _ = d i + θ i * (L * |v i|) := by rw [mul_assoc]
        _ ≤ d i + δ * (L * |v i|) := add_le_add_left h₁ _
        _ = d i + (δ * L) * |v i| := by rw [mul_assoc]
        _ ≤ d i + (δ * L) * d i := add_le_add_left h₂ _
    _ = (1 + δ * L) * (∑ i ∈ s, d i) := by
      rw [Finset.sum_add_distrib, ← Finset.mul_sum]
      ring

end ATG.R179
