import Mathlib.Analysis.SpecialFunctions.Pow.Real
import Mathlib.Tactic

/-!
Scalar exactness for two aligned-tip Euclidean detours after choosing the
unsquared (nonnegative-leg) branch. This checks no support geometry, coordinates,
or spectral extension. It is a candidate for pinned Mathlib v4.19 CI.
-/

namespace R104

theorem alignedTipArms_iff (L delta D rho along focal G : ℝ)
    (hDelta : 0 ≤ rho + delta) (hD : 0 ≤ D - rho)
    (hTipSq : 0 ≤ rho ^ 2 - 2 * L * along + L ^ 2)
    (hFocSq : 0 ≤ rho ^ 2 - 2 * focal + G) :
    (Real.sqrt (rho ^ 2 - 2 * L * along + L ^ 2) = rho + delta ∧
      Real.sqrt (rho ^ 2 - 2 * focal + G) = D - rho) ↔
    (2 * L * along = L ^ 2 - delta ^ 2 - 2 * delta * rho ∧
      2 * focal = G - D ^ 2 + 2 * D * rho) := by
  constructor
  · rintro ⟨hTip, hFoc⟩
    have hsTip := Real.sq_sqrt hTipSq
    have hsFoc := Real.sq_sqrt hFocSq
    rw [hTip] at hsTip
    rw [hFoc] at hsFoc
    exact ⟨by nlinarith only [hsTip], by nlinarith only [hsFoc]⟩
  · rintro ⟨hTip, hFoc⟩
    have hsTip : rho ^ 2 - 2 * L * along + L ^ 2 = (rho + delta) ^ 2 := by
      nlinarith only [hTip]
    have hsFoc : rho ^ 2 - 2 * focal + G = (D - rho) ^ 2 := by
      nlinarith only [hFoc]
    constructor
    · rw [hsTip, Real.sqrt_sq_eq_abs, abs_of_nonneg hDelta]
    · rw [hsFoc, Real.sqrt_sq_eq_abs, abs_of_nonneg hD]

end R104

#print axioms R104.alignedTipArms_iff
