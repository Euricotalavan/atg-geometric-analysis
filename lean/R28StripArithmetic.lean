import Std

namespace R28StripArithmetic

-- Integer numerators with a common positive denominator d.
abbrev Strip (d x y : Int) : Prop :=
  d ≤ x ∧ x ≤ 7*d ∧ 2*x ≤ y ∧ y ≤ 3*x

theorem other_parallel_lifts_miss {d x y offset : Int}
    (hd : 0 < d) (base : Strip d x y)
    (candidate :
      (y = 3*x + offset ∧ (offset ≤ -(12*d) ∨ 12*d ≤ offset)) ∨
      (y = 2*x + offset ∧ (offset ≤ -(8*d) ∨ 8*d ≤ offset))) : False := by
  rcases base with ⟨xlo, xhi, ylo, yhi⟩
  rcases candidate with h | h
  all_goals
    rcases h with ⟨line, sep⟩
    rcases sep with hneg | hpos <;> omega

theorem period_translates_disjoint {d x y u v : Int}
    (hd : 0 < d) (base : Strip d x y)
    (translated : Strip d (x+u) (y+v))
    (separated :
      (v = 0 ∧ (u ≤ -(4*d) ∨ 4*d ≤ u)) ∨
      (v ≤ -(24*d) ∨ 24*d ≤ v)) : False := by
  rcases base with ⟨xlo, xhi, ylo, yhi⟩
  rcases translated with ⟨tlo, thi, wlo, whi⟩
  rcases separated with h | h
  · rcases h with ⟨vzero, hu⟩
    rcases hu with hneg | hpos <;> omega
  · rcases h with hneg | hpos <;> omega

theorem a_pin_positions {d : Int} (hd : 0 < d) :
    (d ≤ 2*d ∧ 2*d ≤ 7*d) ∧ (d ≤ 6*d ∧ 6*d ≤ 7*d) ∧ 7*d < 10*d := by
  refine ⟨⟨?_, ?_⟩, ⟨?_, ?_⟩, ?_⟩ <;> omega

def detCols (a b : Int × Int) : Int := a.1*b.2 - a.2*b.1

theorem fixture_determinants :
    detCols (2,-3) (3,-4) = 1 ∧ detCols (2,-2) (3,-5) = -4 := by decide

#print axioms other_parallel_lifts_miss
#print axioms period_translates_disjoint
#print axioms a_pin_positions
#print axioms fixture_determinants
end R28StripArithmetic
