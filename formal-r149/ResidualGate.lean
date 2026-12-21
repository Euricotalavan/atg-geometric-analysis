import Mathlib

namespace ATG.ResidualGate

/-- Three of the two row and two column annihilation equations already
determine a two-by-two block as a scalar outer product, when the two pivot heights are nonzero.
This checks only scalar algebra, not the geometric reduction to a block. -/
theorem outerProduct {K : Type*} [Field K]
    {a b c d x y u v : K}
    (hy : y ≠ 0) (hv : v ≠ 0)
    (hL₀ : y * a = x * c) (hL₁ : y * b = x * d)
    (hR₁ : v * c = u * d) :
    ∃ g : K, a = g * x * u ∧ b = g * x * v ∧
      c = g * y * u ∧ d = g * y * v := by
  have hden : y * v ≠ 0 := mul_ne_zero hy hv
  have fit (r w : K) (hr : r * (y * v) = d * w) :
      r = d / (y * v) * w := by
    calc
      r = (d * w) / (y * v) := (eq_div_iff hden).2 hr
      _ = d / (y * v) * w := by
        simp only [div_eq_mul_inv]
        ring
  have ha : a * (y * v) = d * (x * u) := by
    calc
      a * (y * v) = (y * a) * v := by ring
      _ = (x * c) * v := by rw [hL₀]
      _ = x * (v * c) := by ring
      _ = x * (u * d) := by rw [hR₁]
      _ = d * (x * u) := by ring
  have hb : b * (y * v) = d * (x * v) := by
    calc
      b * (y * v) = (y * b) * v := by ring
      _ = (x * d) * v := by rw [hL₁]
      _ = d * (x * v) := by ring
  have hc : c * (y * v) = d * (y * u) := by
    calc
      c * (y * v) = y * (v * c) := by ring
      _ = y * (u * d) := by rw [hR₁]
      _ = d * (y * u) := by ring
  refine ⟨d / (y * v), ?_, ?_, ?_, ?_⟩
  · simpa only [mul_assoc] using fit a (x * u) ha
  · simpa only [mul_assoc] using fit b (x * v) hb
  · simpa only [mul_assoc] using fit c (y * u) hc
  · simpa only [mul_assoc] using fit d (y * v) (by ring)

/-- In particular, when all heights are positive, checking any single
cross-wire residual is equivalent to checking all four residuals. -/
theorem zeroOfOne {K : Type*} [Field K]
    {a b c d x y u v : K}
    (hx : x ≠ 0) (hy : y ≠ 0) (hu : u ≠ 0) (hv : v ≠ 0)
    (hL₀ : y * a = x * c) (hL₁ : y * b = x * d)
    (hR₁ : v * c = u * d) :
    (a = 0 ∨ b = 0 ∨ c = 0 ∨ d = 0) ↔
      (a = 0 ∧ b = 0 ∧ c = 0 ∧ d = 0) := by
  constructor
  · intro gate
    obtain ⟨g, ha, hb, hc, hd⟩ := outerProduct hy hv hL₀ hL₁ hR₁
    have factorZero {p q : K} (hp : p ≠ 0) (hq : q ≠ 0)
        (hh : g * p * q = 0) : g = 0 := by
      by_contra hg
      exact (mul_ne_zero (mul_ne_zero hg hp) hq) hh
    have hg : g = 0 := by
      rcases gate with h | h | h | h
      · exact factorZero hx hu (ha.symm.trans h)
      · exact factorZero hx hv (hb.symm.trans h)
      · exact factorZero hy hu (hc.symm.trans h)
      · exact factorZero hy hv (hd.symm.trans h)
    exact ⟨by simpa [hg] using ha, by simpa [hg] using hb,
      by simpa [hg] using hc, by simpa [hg] using hd⟩
  · intro h
    exact Or.inl h.1

#print axioms outerProduct
#print axioms zeroOfOne

end ATG.ResidualGate
