import Std

namespace R37AlternatingSyllables

inductive Syllable where
  | a | b | bSquared

def onB : Syllable → Bool
  | .a => false
  | .b => true
  | .bSquared => true

def alternating : Bool → List Syllable → Bool
  | _, [] => true
  | expected, x :: xs =>
    (onB x == expected) && alternating (!expected) xs

def block : List Syllable := [.a,.b,.a,.bSquared]

def repetitions : Nat → List Syllable
  | 0 => []
  | Nat.succ k => block ++ repetitions k

def normalWord (k : Nat) : List Syllable := repetitions k ++ [.a,.b]

private theorem normalWord_succ (k : Nat) :
    normalWord (Nat.succ k) = block ++ normalWord k := by
  simp [normalWord, repetitions, List.append_assoc]

theorem compositional_checks (k : Nat) :
    (normalWord k).length = 4*k+2 ∧
    alternating false (normalWord k) = true ∧
    alternating false (normalWord k ++ [.a]) = true := by
  induction k with
  | zero => decide
  | succ k ih =>
    rcases ih with ⟨hLen,hAlt,hWrap⟩
    rw [normalWord_succ]
    refine ⟨?_, ?_, ?_⟩
    · rw [List.length_append, hLen]
      change 4 + (4*k+2) = 4 * (k+1)+2
      omega
    · exact hAlt
    · rw [List.append_assoc] <;> exact hWrap

#print axioms compositional_checks
end R37AlternatingSyllables
