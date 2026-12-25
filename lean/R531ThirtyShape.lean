import Lean

namespace ATG.R531ThirtyShape

-- Finite unsigned matrices at total 30 with each entry >=3.
-- Analytic reduction to this input and actual realizability are separate.
def increments : Nat → Nat → List (List Nat)
  | 0, n => if n = 0 then [[]] else []
  | k+1, n => (List.range (n+1)).flatMap fun x =>
      (increments k (n-x)).map fun tail => x :: tail

def entry (m : List Nat) (i j : Nat) : Nat := m[3*i+j]!

def oddDet (m : List Nat) : Bool :=
  let a : Int := entry m 0 0; let b : Int := entry m 0 1; let c : Int := entry m 0 2
  let d : Int := entry m 1 0; let e : Int := entry m 1 1; let f : Int := entry m 1 2
  let g : Int := entry m 2 0; let h : Int := entry m 2 1; let k : Int := entry m 2 2
  (a*(e*k-f*h)-b*(d*k-f*g)+c*(d*h-e*g)) % 2 == 1

def unsigned : List (List Nat) := (increments 9 3).map (List.map (· + 3))

def candidates : List (List Nat) := unsigned.filter oddDet

def perms : List (List Nat) := [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]]

def permute (m r c : List Nat) : List Nat :=
  (List.range 9).map fun i => entry m r[i/3]! c[i%3]!

def lShape : List Nat := [4,4,3,4,3,3,3,3,3]
def orbit : List (List Nat) := perms.flatMap fun r => perms.map fun c => permute lShape r c

set_option maxRecDepth 100000 in
set_option maxHeartbeats 0 in
theorem input_size : unsigned.length = 165 := by decide

set_option maxRecDepth 100000 in
set_option maxHeartbeats 0 in
theorem l_shape_only : candidates.all (fun m => orbit.contains m) = true := by decide

set_option maxRecDepth 100000 in
set_option maxHeartbeats 0 in
theorem valid_unsigned_inputs : unsigned.all (fun m => m.length == 9 && m.sum == 30 && m.all (fun x => decide (3 ≤ x))) = true := by decide

set_option maxRecDepth 100000 in
set_option maxHeartbeats 0 in
theorem containing_count : candidates.length = 36 := by decide

#print axioms input_size
#print axioms l_shape_only
#print axioms valid_unsigned_inputs
#print axioms containing_count

end ATG.R531ThirtyShape
