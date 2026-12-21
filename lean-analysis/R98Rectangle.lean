import Mathlib

open Set
namespace R98Rectangle
variable {E : Type*} [NormedAddCommGroup E]

noncomputable def normRect (d x y : E) : ℝ :=
  ‖d - x + y‖ - ‖d - x‖ - ‖d + y‖ + ‖d‖

theorem cancelArms (d x y : E) (lX lY hX hY h0 : ℝ)
    (hx : lX + ‖d - x‖ = hX) (hy : lY + ‖d + y‖ = hY)
    (hbase : ‖d‖ = h0) :
    lX + ‖d - x + y‖ + lY = normRect d x y + hX + hY - h0 := by
  unfold normRect
  linarith only [hx, hy, hbase]

theorem existsExactFromRectangle (d x : E) (y : ℝ → E) (lX : ℝ) (lY : ℝ → ℝ)
    {a b hX hY h0 target : ℝ} (hab : a ≤ b) (hc : ContinuousOn y (Icc a b))
    (hx : lX + ‖d - x‖ = hX)
    (hy : ∀ t ∈ Icc a b, lY t + ‖d + y t‖ = hY) (hbase : ‖d‖ = h0)
    (hL : normRect d x (y a) ≤ target - hX - hY + h0)
    (hR : target - hX - hY + h0 ≤ normRect d x (y b)) :
    ∃ t ∈ Icc a b, lX + ‖d - x + y t‖ + lY t = target := by
  let f : ℝ → ℝ := fun t => normRect d x (y t)
  have hc₁ : ContinuousOn (fun t => ‖(d - x) + y t‖) (Icc a b) :=
    (continuousOn_const.add hc).norm
  have hc₂ : ContinuousOn (fun t => ‖d + y t‖) (Icc a b) :=
    (continuousOn_const.add hc).norm
  have hf : ContinuousOn f (Icc a b) :=
    ((hc₁.sub continuousOn_const).sub hc₂).add continuousOn_const
  have hm : target - hX - hY + h0 ∈ Icc (f a) (f b) := ⟨hL, hR⟩
  obtain ⟨t, ht, hval⟩ := intermediate_value_Icc hab hf hm
  change normRect d x (y t) = target - hX - hY + h0 at hval
  have canceled := cancelArms d x (y t) lX (lY t) hX hY h0 hx (hy t ht) hbase
  exact ⟨t, ht, by linarith only [canceled, hval]⟩

#print axioms cancelArms
#print axioms existsExactFromRectangle
end R98Rectangle
