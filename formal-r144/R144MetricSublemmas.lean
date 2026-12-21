import Mathlib

namespace ATG.R144
open scoped BigOperators

/-- A labeled metric transfer preserves the ordered middle point. The target is
a genuinely strictly convex normed affine space (in particular a Euclidean
unfolding); no claim about existence of arbitrary geodesics is used. -/
theorem ordered_image_of_three_distances
    {M V P : Type*} [MetricSpace M] [NormedAddCommGroup V]
    [NormedSpace ℝ V] [StrictConvexSpace ℝ V] [MetricSpace P]
    [NormedAddTorsor V P] {a b c : M} {A B C : P}
    (hab : dist A B = dist a b) (hbc : dist B C = dist b c)
    (hac : dist A C = dist a c)
    (h : dist a b + dist b c = dist a c) :
    Wbtw ℝ A B C := by
  apply (dist_add_dist_eq_iff (a := A) (b := B) (c := C)).1
  simpa only [hab, hbc, hac] using h

/-- Exact location at a prescribed fraction, not merely membership in the
segment. Works for a finite distance table; no global isometry is required. -/
theorem affine_fraction_of_three_distances
    {M V P : Type*} [MetricSpace M] [NormedAddCommGroup V]
    [NormedSpace ℝ V] [StrictConvexSpace ℝ V] [MetricSpace P]
    [NormedAddTorsor V P] {a b c : M} {A B C : P} {t : ℝ}
    (hab : dist A B = dist a b) (hbc : dist B C = dist b c)
    (hac : dist A C = dist a c)
    (hx : dist a b = t * dist a c)
    (hy : dist b c = (1 - t) * dist a c) :
    B = AffineMap.lineMap A C t := by
  apply eq_lineMap_of_dist_eq_mul_of_dist_eq_mul
  · simpa only [hab, hac] using hx
  · simpa only [hbc, hac] using hy

section Pages

variable {ι : Type*} [Fintype ι]

private theorem sum_page_counts_le (n : ι → ℕ) (b : ℕ)
    (h : ∀ j, n j ≤ b) :
    (∑ j, n j) ≤ Fintype.card ι * b := by
  calc
    (∑ j, n j) ≤ ∑ _j : ι, b :=
      Finset.sum_le_sum (fun j _ => h j)
    _ = Fintype.card ι * b := by simp

private theorem sum_page_counts_except_le (n : ι → ℕ) (i : ι) (b : ℕ)
    (h : ∀ j, j ≠ i → n j ≤ b) :
    (∑ j, n j) ≤ n i + (Fintype.card ι - 1) * b := by
  classical
  rw [← Finset.add_sum_erase (Finset.univ : Finset ι) n
      (Finset.mem_univ i)]
  apply Nat.add_le_add_left
  calc
    (∑ j ∈ (Finset.univ : Finset ι).erase i, n j)
        ≤ ∑ _j ∈ (Finset.univ : Finset ι).erase i, b :=
      Finset.sum_le_sum (fun j hj => h j (Finset.mem_erase.mp hj).1)
    _ = (Fintype.card ι - 1) * b := by simp

/-- A point count above (m+2) in a book with a two-page cap of four forces
no points on the spine and at most two in each open page.  The geometric
two-page cap is an explicit premise; the finite counting step is proved. -/
theorem spine_and_doubles_of_pair_cap [Nontrivial ι]
    (n : ι → ℕ) (s : ℕ)
    (hpair : ∀ i j, i ≠ j → s + n i + n j ≤ 4)
    (hlarge : Fintype.card ι + 2 < s + ∑ j, n j)
    (hcard : 2 ≤ Fintype.card ι) :
    s = 0 ∧ ∀ i, n i ≤ 2 := by
  have hsmall : ∀ i, s + n i ≤ 2 := by
    intro i
    by_contra hi
    by_cases hpos : ∃ j, j ≠ i ∧ 0 < n j
    · obtain ⟨j, hji, hj⟩ := hpos
      have hi3 : s + n i ≤ 3 := by
        have hb := hpair j i hji
        omega
      have hsum := sum_page_counts_except_le n i 1 (fun k hki => by
        have hb := hpair k i hki
        omega)
      omega
    · obtain ⟨j, hji⟩ := exists_ne i
      have hi4 : s + n i ≤ 4 := by
        have hb := hpair j i hji
        omega
      have hsum := sum_page_counts_except_le n i 0 (fun k hki => by
        by_contra hk
        exact hpos ⟨k, hki, by omega⟩)
      omega
  have hs0 : s = 0 := by
    by_contra hs
    obtain ⟨i⟩ := (inferInstance : Nonempty ι)
    have hs2 : s ≤ 2 := by have hb := hsmall i; omega
    have hsum := sum_page_counts_le n 1 (fun j => by
      have hb := hsmall j
      omega)
    omega
  exact ⟨hs0, fun i => by have hb := hsmall i; omega⟩

/-- The general-position numerical book bound, given the two-page cap. -/
theorem total_le_twice_pages_of_pair_cap [Nontrivial ι]
    (n : ι → ℕ) (s : ℕ)
    (hpair : ∀ i j, i ≠ j → s + n i + n j ≤ 4)
    (hcard : 2 ≤ Fintype.card ι) :
    s + (∑ j, n j) ≤ 2 * Fintype.card ι := by
  by_cases hlarge : Fintype.card ι + 2 < s + ∑ j, n j
  · obtain ⟨hs, hn⟩ := spine_and_doubles_of_pair_cap n s hpair hlarge hcard
    have hsum := sum_page_counts_le n 2 hn
    omega
  · omega

end Pages

/-- R143 gap comparison after importing the analytic height estimates:
the actual square roots, rather than just the squared expressions, are ordered. -/
theorem gap_order_of_height_bounds
    {x y z ha hb hc : ℝ}
    (hyz : z < y) (hH : 0 ≤ 2 * ha + hb + hc)
    (hdiff : hb - hc ≤ y - z)
    (hsum : 2 * ha + hb + hc < 2 * x + y + z)
    (hgap : 0 ≤ (x + z)^2 - (ha + hc)^2) :
    Real.sqrt ((x + z)^2 - (ha + hc)^2) <
      Real.sqrt ((x + y)^2 - (ha + hb)^2) := by
  apply Real.sqrt_lt_sqrt hgap
  have h₁ := mul_le_mul_of_nonneg_right hdiff hH
  have h₂ := mul_lt_mul_of_pos_left hsum (sub_pos.mpr hyz)
  have h₃ := lt_of_le_of_lt h₁ h₂
  nlinarith only [h₃]

end ATG.R144

#print axioms ATG.R144.ordered_image_of_three_distances
#print axioms ATG.R144.affine_fraction_of_three_distances
#print axioms ATG.R144.spine_and_doubles_of_pair_cap
#print axioms ATG.R144.total_le_twice_pages_of_pair_cap
#print axioms ATG.R144.gap_order_of_height_bounds
