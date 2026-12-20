import Std

namespace R31PermutationWitness
abbrev Table := List Nat

inductive Letter where
  | a | b | invA | invB

structure Witness where
  n : Nat
  a : Table
  b : Table
  aInv : Table
  bInv : Table
  word : List Letter

def lookup : Table → Nat → Option Nat
  | [], _ => none
  | x :: _, 0 => some x
  | _ :: xs, Nat.succ j => lookup xs j

-- p ∘ q; both inputs are separately checked for range and length.
def compose (p q : Table) : Table :=
  q.map (fun j => (lookup p j).getD p.length)

def interpret (w : Witness) : Letter → Table
  | .a => w.a
  | .b => w.b
  | .invA => w.aInv
  | .invB => w.bInv

def tableOK (n : Nat) (f : Table) : Bool :=
  (f.length == n) && f.all (fun i => decide (i < n))

def inverseOK (id p q : Table) : Bool :=
  (compose p q == id) && (compose q p == id)

def witnessOK (w : Witness) : Bool :=
  let id := List.range w.n
  let relator := w.word.foldl (fun p l => compose p (interpret w l)) id
  [w.a,w.b,w.aInv,w.bInv].all (tableOK w.n) &&
  inverseOK id w.a w.aInv && inverseOK id w.b w.bInv &&
  (relator == id) && !(compose w.a w.b == compose w.b w.a)

-- AAABBBAAAbbbbbbbAAbbbbbbb
def witness5 : Witness where
  n := 5
  a := [0,2,3,4,1]
  b := [1,3,2,0,4]
  aInv := [0,4,1,2,3]
  bInv := [3,0,2,1,4]
  word := List.replicate 3 Letter.invA ++ List.replicate 3 Letter.invB ++
    List.replicate 3 Letter.invA ++ List.replicate 7 Letter.b ++
    List.replicate 2 Letter.invA ++ List.replicate 7 Letter.b

-- AAAAAbbbAAAAAbbbbaabbbb
def witness4 : Witness where
  n := 4
  a := [0,2,3,1]
  b := [1,3,2,0]
  aInv := [0,3,1,2]
  bInv := [3,0,2,1]
  word := List.replicate 5 Letter.invA ++ List.replicate 3 Letter.b ++
    List.replicate 5 Letter.invA ++ List.replicate 4 Letter.b ++
    List.replicate 2 Letter.a ++ List.replicate 4 Letter.b

theorem degree_five_fixture : witnessOK witness5 = true := by decide
theorem degree_four_fixture : witnessOK witness4 = true := by decide

#print axioms degree_five_fixture
#print axioms degree_four_fixture
end R31PermutationWitness
