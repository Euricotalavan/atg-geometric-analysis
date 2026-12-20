import Std

/- A finite moment inequality for arbitrary lists of integer-offset magnitudes
   and nonnegative rational weights after clearing a common denominator.
   Each pair is (offset magnitude in one coordinate, integer weight numerator). -/

def square (k : Nat) : Nat := k * k

def secondMoment : List (Nat × Nat) → Nat
  | [] => 0
  | (k,w) :: tail => w * square k + secondMoment tail

def fourthMoment : List (Nat × Nat) → Nat
  | [] => 0
  | (k,w) :: tail => w * square (square k) + fourthMoment tail

theorem le_square (k : Nat) : k ≤ square k := by
  cases k with
  | zero => exact Nat.le_refl 0
  | succ n =>
    have hn : 1 ≤ Nat.succ n := Nat.succ_le_succ (Nat.zero_le n)
    have h := Nat.mul_le_mul_left (Nat.succ n) hn
    rw [Nat.mul_one] at h
    exact h

theorem fourth_dominates_second (xs : List (Nat × Nat)) :
    secondMoment xs ≤ fourthMoment xs := by
  induction xs with
  | nil => exact Nat.le_refl 0
  | cons p xs ih =>
    cases p with
    | mk k w =>
      exact Nat.add_le_add (Nat.mul_le_mul_left w (le_square (square k))) ih

#print axioms fourth_dominates_second
