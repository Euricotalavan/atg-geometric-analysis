import Std

namespace R41AssistedArithmetic

-- Each input is an integer numerator over a common positive denominator.
abbrev Enclosure (d h : Int) : Prop :=
  33419024481*d < 10000000000*h ∧ 10000000000*h < 33419024483*d

theorem routed_identities {d h a b : Int}
    (ha : a = h-2*d) (hb : b = 4*d-h) :
    2*a+b = h ∧ 2*a+2*b = 4*d ∧ a+2*d = h ∧ a+b+2*d = 4*d ∧
    11*a+4*b+16*d = 7*h+10*d := by
  refine ⟨?_, ?_, ?_, ?_, ?_⟩ <;> omega

theorem threshold_dominates {d h : Int} (dpos : 0 < d)
    (enclosure : Enclosure d h) :
    10000*(12*h-16*d) < 246496*d ∧ 10000*(7*h-d) < 246496*d := by
  rcases enclosure with ⟨lower, upper⟩
  have hsimple : 1000*h < 3342*d := by omega
  exact ⟨by omega, by omega⟩

private theorem swapMiddle (a x b y : Int) :
    (a*x)*(b*y) = (a*b)*(x*y) := by
  calc
    (a*x)*(b*y) = a*(x*(b*y)) := Int.mul_assoc _ _ _
    _ = a*(b*(x*y)) := congrArg (fun z => a*z) (Int.mul_left_comm x b y)
    _ = (a*b)*(x*y) := (Int.mul_assoc _ _ _).symm

def assistedNumerator (d t f : Int) : Int := 27*(d*d) - 8*(t*(d-f))

theorem assisted_lower_bound {d t f : Int} (dpos : 0 < d)
    (_tpos : 0 < t) (t_upper : 100*t < 113*d)
    (f_lower : 74*d < 100*f) (f_upper : f < d) :
    246496*(d*d) < 10000*assistedNumerator d t f := by
  have gapPos : 0 < 100*(d-f) := by omega
  have gapUpper : 100*(d-f) < 26*d := by omega
  have tBoundPos : 0 < 113*d := by omega
  have prod : 10000*(t*(d-f)) < 2938*(d*d) := by
    calc
      10000*(t*(d-f)) = (100*t)*(100*(d-f)) :=
        (swapMiddle 100 t 100 (d-f)).symm
      _ < (113*d)*(100*(d-f)) := Int.mul_lt_mul_of_pos_right t_upper gapPos
      _ < (113*d)*(26*d) := Int.mul_lt_mul_of_pos_left gapUpper tBoundPos
      _ = 2938*(d*d) := swapMiddle 113 d 26 d
  unfold assistedNumerator
  omega

theorem assisted_beats_limits {d h t f : Int} (dpos : 0 < d)
    (enclosure : Enclosure d h) (tpos : 0 < t) (t_upper : 100*t < 113*d)
    (f_lower : 74*d < 100*f) (f_upper : f < d) :
    (12*h-16*d)*d < assistedNumerator d t f ∧
    (7*h-d)*d < assistedNumerator d t f := by
  obtain ⟨l, r⟩ := threshold_dominates dpos enclosure
  have l' : 10000*((12*h-16*d)*d) < 246496*(d*d) := by
    simpa only [Int.mul_assoc] using Int.mul_lt_mul_of_pos_right l dpos
  have r' : 10000*((7*h-d)*d) < 246496*(d*d) := by
    simpa only [Int.mul_assoc] using Int.mul_lt_mul_of_pos_right r dpos
  have lb := assisted_lower_bound dpos tpos t_upper f_lower f_upper
  have l'' := Int.lt_trans l' lb
  have r'' := Int.lt_trans r' lb
  exact ⟨by omega, by omega⟩

#print axioms routed_identities
#print axioms threshold_dominates
#print axioms assisted_lower_bound
#print axioms assisted_beats_limits
end R41AssistedArithmetic
