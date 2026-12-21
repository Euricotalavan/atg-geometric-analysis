import Mathlib

/-!
R127/R129: the sharp scalar two-dimensional determinant bound used by the
frozen-germ obstruction. Geometry, first variation, and interval inputs remain
hypotheses outside this module.
-/

namespace R127Determinant

abbrev Point := ℝ × ℝ

def dot (a b : Point) : ℝ := a.1 * b.1 + a.2 * b.2

def normSq (a : Point) : ℝ := a.1 ^ 2 + a.2 ^ 2

def det (a b : Point) : ℝ := a.1 * b.2 - a.2 * b.1

theorem normSq_nonneg (a : Point) : 0 ≤ normSq a := by
  unfold normSq
  exact add_nonneg (sq_nonneg a.1) (sq_nonneg a.2)

/-- Squared Cramer's identity, without division or a nonzero-det assumption. -/
theorem inverse_norm_identity (a b w : Point) :
    det a b ^ 2 * normSq w =
      dot b w ^ 2 * normSq a + dot a w ^ 2 * normSq b -
        2 * (dot a w * dot b w * dot a b) := by
  unfold det normSq dot
  ring

private theorem sq_le_of_abs_le {r s : ℝ} (h : |r| ≤ s) : r ^ 2 ≤ s ^ 2 := by
  have hs := abs_le.mp h
  have hminus : 0 ≤ s - r := sub_nonneg.mpr hs.2
  have hplus : 0 ≤ s + r := by linarith only [hs.1]
  calc
    r ^ 2 ≤ r ^ 2 + (s - r) * (s + r) := le_add_of_nonneg_right (mul_nonneg hminus hplus)
    _ = s ^ 2 := by ring

/-- The cross-term retains the dot product of the two distortion vectors,
rather than replacing it by the product of their lengths. -/
theorem determinant_sq_le (a b w : Point) (eps ca cb : ℝ)
    (hw : normSq w = 1) (heps : 0 ≤ eps) (hca : 0 ≤ ca)
    (ha : |dot a w| ≤ eps * ca) (hb : |dot b w| ≤ eps * cb) :
    det a b ^ 2 ≤ eps ^ 2 *
      (ca ^ 2 * normSq b + cb ^ 2 * normSq a + 2 * ca * cb * |dot a b|) := by
  have h1 := mul_le_mul_of_nonneg_right (sq_le_of_abs_le hb) (normSq_nonneg a)
  have h2 := mul_le_mul_of_nonneg_right (sq_le_of_abs_le ha) (normSq_nonneg b)
  have hab : |dot a w * dot b w| ≤ (eps * ca) * (eps * cb) := by
    rw [abs_mul]
    exact mul_le_mul ha hb (abs_nonneg _) (mul_nonneg heps hca)
  have h3 : -(dot a w * dot b w * dot a b) ≤ (eps * ca) * (eps * cb) * |dot a b| := by
    calc
      _ ≤ |dot a w * dot b w * dot a b| := neg_le_abs _
      _ = |dot a w * dot b w| * |dot a b| := abs_mul _ _
      _ ≤ _ := mul_le_mul_of_nonneg_right hab (abs_nonneg _)
  calc
    _ = dot b w ^ 2 * normSq a + dot a w ^ 2 * normSq b -
          2 * (dot a w * dot b w * dot a b) := by
            simpa only [hw, mul_one] using inverse_norm_identity a b w
    _ = dot b w ^ 2 * normSq a + dot a w ^ 2 * normSq b +
          2 * (-(dot a w * dot b w * dot a b)) := by ring
    _ ≤ (eps * cb) ^ 2 * normSq a + (eps * ca) ^ 2 * normSq b +
          2 * ((eps * ca) * (eps * cb) * |dot a b|) :=
            add_le_add (add_le_add h1 h2) (mul_le_mul_of_nonneg_left h3 (by norm_num))
    _ = _ := by ring

end R127Determinant

#print axioms R127Determinant.inverse_norm_identity
#print axioms R127Determinant.determinant_sq_le
