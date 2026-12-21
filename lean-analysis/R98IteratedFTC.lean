import Mathlib

open Set MeasureTheory

namespace R98Rectangle

/-- Mixed rectangular increments are iterated interval integrals when both scalar
FTC steps apply. The derivatives and interval integrability are explicit hypotheses. -/
theorem rect_eq_iteratedIntegral (F G K : ℝ → ℝ → ℝ) {a b c d : ℝ}
    (hS : ∀ s ∈ uIcc a b, ∀ t ∈ uIcc c d,
      HasDerivAt (fun u => F u t) (G s t) s)
    (hT : ∀ s ∈ uIcc a b, ∀ t ∈ uIcc c d,
      HasDerivAt (G s) (K s t) t)
    (hG : IntervalIntegrable (fun s => G s d - G s c) volume a b)
    (hK : ∀ s ∈ uIcc a b, IntervalIntegrable (K s) volume c d) :
    (F b d - F b c) - (F a d - F a c) =
      (∫ s in a..b, (∫ t in c..d, K s t)) := by
  have hd : d ∈ uIcc c d := right_mem_uIcc
  have hc : c ∈ uIcc c d := left_mem_uIcc
  have hs : ∀ s ∈ uIcc a b,
      HasDerivAt (fun u => F u d - F u c) (G s d - G s c) s := by
    intro s h
    exact (hS s h d hd).sub (hS s h c hc)
  rw [← intervalIntegral.integral_eq_sub_of_hasDerivAt hs hG]
  apply intervalIntegral.integral_congr
  intro s hs'
  exact (intervalIntegral.integral_eq_sub_of_hasDerivAt (hT s hs') (hK s hs')).symm

#print axioms rect_eq_iteratedIntegral

end R98Rectangle
