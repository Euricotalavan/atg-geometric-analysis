import Lean

namespace ATG.R530ShortPair

-- Rows/columns indexed 0,1,2; flat index 3*i+j.  These are the three
-- normalized positions of one/two size-two entries used in R530.
def increments : Nat → Nat → List (List Nat)
  | 0, n => if n = 0 then [[]] else []
  | k+1, n => (List.range (n+1)).flatMap fun x =>
      (increments k (n-x)).map fun tail => x :: tail

def makeMatrix (twos : List Nat) (extra : List Nat) : List Nat :=
  (List.range 9).map fun i =>
    if twos.contains i then 2 else
      3 + extra[(List.range i).filter (fun j => !(twos.contains j)) |>.length]!

def entry (m : List Nat) (i j : Nat) : Nat := m[3*i+j]!

def rowWidth (m : List Nat) (i : Nat) : Nat := (List.range 3).foldl (fun s j => s + entry m i j) 0

def colWidth (m : List Nat) (j : Nat) : Nat := (List.range 3).foldl (fun s i => s + entry m i j) 0

def oddDet (m : List Nat) : Bool :=
  let a : Int := entry m 0 0; let b : Int := entry m 0 1; let c : Int := entry m 0 2
  let d : Int := entry m 1 0; let e : Int := entry m 1 1; let f : Int := entry m 1 2
  let g : Int := entry m 2 0; let h : Int := entry m 2 1; let k : Int := entry m 2 2
  (a*(e*k-f*h)-b*(d*k-f*g)+c*(d*h-e*g)) % 2 == 1

def noLight (m : List Nat) : Bool := (List.range 3).all fun i =>
  decide (8 ≤ rowWidth m i ∧ 8 ≤ colWidth m i)

def candidates (twos : List Nat) (n : Nat) : List (List Nat) :=
  ((increments (9-twos.length) n).map (makeMatrix twos)).filter fun m =>
    oddDet m && noLight m

def hasShort (m : List Nat) : Bool := (List.range 9).any fun i =>
  m[i]! == 2 && decide (rowWidth m (i/3) ≤ 10 ∧ colWidth m (i%3) ≤ 10)

def perms : List (List Nat) := [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]]

def permute (m r c : List Nat) (transpose : Bool) : List Nat :=
  (List.range 9).map fun i => if transpose then
    entry m c[i%3]! r[i/3]! else entry m r[i/3]! c[i%3]!

def exceptional : List (List Nat) := [[2,7,3,3,2,3,3,3,3], [2,6,3,3,2,3,3,3,4], [2,6,3,3,2,4,3,3,3]]

def exceptionOrbit : List (List Nat) := exceptional.flatMap fun m =>
  perms.flatMap fun r => perms.flatMap fun c => [permute m r c false, permute m r c true]

def disjointBad : List (List Nat) := (candidates [0,4] 4).filter fun m => !hasShort m

set_option maxRecDepth 100000 in
set_option maxHeartbeats 0 in
theorem one_pair_short : (candidates [0] 3).all hasShort = true := by decide

set_option maxRecDepth 100000 in
set_option maxHeartbeats 0 in
theorem shared_row_two_pairs_short : (candidates [0,1] 4).all hasShort = true := by decide

set_option maxRecDepth 100000 in
set_option maxHeartbeats 0 in
theorem disjoint_pairs_only_three_exception_orbits :
  disjointBad.all (fun m => exceptionOrbit.contains m) = true := by decide

-- Additional closed checks on the explicit lists; all remain kernel computations.
set_option maxRecDepth 100000 in
set_option maxHeartbeats 0 in
theorem candidate_counts :
    ((candidates [0] 3).length, (candidates [0,1] 4).length,
     (candidates [0,4] 4).length, disjointBad.length) = (64,10,129,8) := by decide

set_option maxRecDepth 100000 in
set_option maxHeartbeats 0 in
theorem intended_contact_totals :
    (candidates [0] 3).all (fun m => m.length == 9 && m.sum == 29 && (m.filter (· == 2)).length == 1) = true ∧
    (candidates [0,1] 4).all (fun m => m.length == 9 && m.sum == 29 && (m.filter (· == 2)).length == 2) = true ∧
    (candidates [0,4] 4).all (fun m => m.length == 9 && m.sum == 29 && (m.filter (· == 2)).length == 2) = true := by decide

#print axioms one_pair_short
#print axioms shared_row_two_pairs_short
#print axioms disjoint_pairs_only_three_exception_orbits
#print axioms candidate_counts
#print axioms intended_contact_totals

end ATG.R530ShortPair
