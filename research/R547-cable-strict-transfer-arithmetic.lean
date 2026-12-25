import Lean

namespace R546CableArithmetic

theorem outer_section
    (p N D v u : Int)
    (hp : 0 < p) (hv : 0 < v) (hu : 0 < u)
    (hD : D ≤ 2 * N) (hstrict : N * v < p)
    (hdegree : p * u ≤ D * v + 1) : u = 1 := by
  have hDv : D * v ≤ (2 * N) * v :=
    Int.mul_le_mul_of_nonneg_right hD (by omega)
  have hassoc : (2 * N) * v = 2 * (N * v) :=
    Int.mul_assoc 2 N v
  have hpu : p * u < 2 * p := by omega
  by_cases htwo : 2 ≤ u
  · have hmul : 2 * p ≤ u * p :=
      Int.mul_le_mul_of_nonneg_right htwo (by omega)
    rw [Int.mul_comm u p] at hmul
    omega
  · omega

theorem inner_strict
    (d L R v N p e : Int)
    (hd : 2 ≤ d) (hv : 1 ≤ v)
    (hN : N = d * R + L * (d - 1))
    (hp : p = d * L * v + e)
    (he : e = 1 ∨ e = -1)
    (hstrict : N * v < p) :
    d * R ≤ L ∧ (d * d * R) * v < p := by
  have hN' : N = (d * R - L) + d * L := by
    rw [hN, Int.mul_sub, Int.mul_one, Int.mul_comm L d]
    omega
  have hNv : N * v = (d * R - L) * v + (d * L) * v := by
    rw [hN', Int.add_mul]
  have hsmall : (d * R - L) * v < e := by omega
  have hL : d * R ≤ L := by
    by_cases hlt : L < d * R
    · have hpos : 1 ≤ d * R - L := by omega
      have hmul : 1 * v ≤ (d * R - L) * v :=
        Int.mul_le_mul_of_nonneg_right hpos (by omega)
      simp only [Int.one_mul] at hmul
      omega
    · omega
  have hmulN : (d * R) * (d - 1) ≤ L * (d - 1) :=
    Int.mul_le_mul_of_nonneg_right hL (by omega)
  have hdiden : (d * d) * R = d * R + (d * R) * (d - 1) := by
    rw [Int.mul_sub, Int.mul_one, Int.mul_assoc d d R, Int.mul_comm (d * R) d]
    omega
  have hdN : d * d * R ≤ N := by
    rw [hdiden, hN]
    omega
  have hdNv : (d * d * R) * v ≤ N * v :=
    Int.mul_le_mul_of_nonneg_right hdN (by omega)
  exact ⟨hL, by omega⟩

#print axioms outer_section
#print axioms inner_strict

end R546CableArithmetic
