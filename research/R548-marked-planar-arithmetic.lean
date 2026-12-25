import Lean

namespace R548MarkedArithmetic

/-- A true fibre-lens determinant ±1 with p=vkb±1 determines the longitude
coefficient. This only formalizes the integer step, not a manifold assertion. -/
theorem fibre_section
    (p s e d : Int) (hp : 5 ≤ p)
    (he : e = 1 ∨ e = -1) (hd : d = 1 ∨ d = -1)
    (h : p * (s - 1) + e = d) : s = 1 := by
  by_cases hs : s = 1
  · exact hs
  · have hsmall : -2 ≤ p * (s - 1) ∧ p * (s - 1) ≤ 2 := by
      rcases he with he | he <;> rcases hd with hd | hd <;> omega
    by_cases hpos : 1 ≤ s - 1
    · have m := Int.mul_le_mul_of_nonneg_left hpos (show 0 ≤ p by omega)
      rw [Int.mul_one] at m
      omega
    · have hneg : s - 1 ≤ -1 := by omega
      have m := Int.mul_le_mul_of_nonneg_left hneg (show 0 ≤ p by omega)
      rw [Int.mul_neg, Int.mul_one] at m
      omega

/-- The smaller positive block is uniquely determined by its residue up to
sign once the other positive integer is strictly less than half the modulus. -/
theorem small_mark
    (p k a t : Int) (hp : 0 < p) (hk : 0 < k) (ha : 0 < a)
    (hkh : 2 * k ≤ p) (hah : 2 * a < p)
    (h : k - a = p * t ∨ k + a = p * t) : k = a := by
  rcases h with h | h
  · by_cases ht : t = 0
    · simp [ht] at h
      omega
    · by_cases hpos : 1 ≤ t
      · have m := Int.mul_le_mul_of_nonneg_left hpos (show 0 ≤ p by omega)
        rw [Int.mul_one] at m
        omega
      · have hneg : t ≤ -1 := by omega
        have m := Int.mul_le_mul_of_nonneg_left hneg (show 0 ≤ p by omega)
        rw [Int.mul_neg, Int.mul_one] at m
        omega
  · by_cases hpos : 1 ≤ t
    · have m := Int.mul_le_mul_of_nonneg_left hpos (show 0 ≤ p by omega)
      rw [Int.mul_one] at m
      omega
    · have hnon : t ≤ 0 := by omega
      have m := Int.mul_le_mul_of_nonneg_left hnon (show 0 ≤ p by omega)
      rw [Int.mul_zero] at m
      omega

#print axioms fibre_section
#print axioms small_mark

end R548MarkedArithmetic

