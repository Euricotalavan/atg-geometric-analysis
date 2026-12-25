import Lean

/- Arithmetic/finite checks used in R545. These verify only the displayed
   finite angular orders and integer relations, not any 3-manifold proof. -/
namespace R545

def orders : List (List Nat) :=
  [[0,1,2,3],[0,1,3,2],[0,2,1,3],[0,2,3,1],[0,3,1,2],[0,3,2,1]]

def pos (n : Nat) (xs : List Nat) : Nat := xs.idxOf n

-- For four distinct labels in a cyclic order, the pairs interleave
-- precisely when the endpoints of the first pair differ by two.
def crosses (a b : Nat) (xs : List Nat) : Bool :=
  decide ((pos a xs + 2) % 4 = pos b xs)

theorem different_footprints_never_both_interleave :
    orders.all (fun xs => !(crosses 0 1 xs && crosses 1 2 xs)) = true := by decide

def sign (i : Nat) : Bool := i % 2 == 0
def equalGaps (xs : List Nat) : Nat :=
  ((xs.zip (xs.drop 1 ++ xs.take 1)).filter (fun ab => sign ab.1 == sign ab.2)).length

theorem alternating_joining_gap_count :
    orders.map equalGaps = [0,2,2,2,2,0] := by decide

theorem opposite_sign_cap_count (n : Nat) (h : n ≤ 3) (h' : n % 2 = 0)
    (hn : n ≠ 0) : n = 2 := by omega

theorem whitehead_cover_augmentation (m : Int) :
    1 - m * (1 - 1)^2 = 1 := by simp

theorem cap_companion_difference (n k : Int) (h : n - k = 1 ∨ n - k = -1) :
    n ≠ k := by omega

#print axioms different_footprints_never_both_interleave
#print axioms alternating_joining_gap_count
#print axioms opposite_sign_cap_count
#print axioms whitehead_cover_augmentation
#print axioms cap_companion_difference
end R545
