import Std
set_option maxRecDepth 8192
set_option maxHeartbeats 0

namespace R23ReturningPartition

abbrev Partition := List (List Nat)

def addToBlock (x : Nat) : Partition → List Partition
  | [] => []
  | b :: bs => ((x :: b) :: bs) :: ((addToBlock x bs).map fun p => b :: p)

def partitions : List Nat → List Partition
  | [] => [[]]
  | x :: xs => (partitions xs).flatMap fun p => ([x] :: p) :: addToBlock x p

-- Given outer component 0 owns X=0,Y=1; inner component 1 owns I=2.
-- Keep edges with multiplicities; blocks are vertices 2,3,... .
def edgesFor (p : Partition) : List (Nat × Nat) :=
  (p.zip (List.range p.length)).flatMap fun b =>
    b.1.map fun x => ((if x == 2 then 1 else 0), b.2 + 2)

def includeVertex (seen : List Nat) (v : Nat) : List Nat :=
  if seen.contains v then seen else v :: seen

def grow (es : List (Nat × Nat)) (seen : List Nat) : List Nat :=
  es.foldl (fun s e =>
    if s.contains e.1 || s.contains e.2 then
      includeVertex (includeVertex s e.1) e.2
    else s) seen

def flood (es : List (Nat × Nat)) : Nat → List Nat → List Nat
  | 0, seen => seen
  | Nat.succ n, seen => flood es n (grow es seen)

-- Output: connected, genus when connected, tree. Both given N genera are zero.
def classify (p : Partition) : Bool × Option Nat × Bool :=
  let es := edgesFor p
  let n := p.length + 2
  let seen := flood es n [0]
  let connected := (List.range n).all (fun v => seen.contains v)
  let g := if connected then some (es.length + 1 - n) else none
  (connected, g, connected && (es.length + 1 == n))

def matchesDecision (p : Partition) (c : Bool) (g : Option Nat) (tree : Bool) : Bool :=
  let actual := classify p
  (actual.1 == c) && (actual.2.1 == g) && (actual.2.2 == tree)

def censusOK : Bool :=
  ((partitions [0,1,2]) ==
    [[[0],[1],[2]], [[0,1],[2]], [[1],[0,2]], [[0],[1,2]], [[0,1,2]]]) &&
  matchesDecision [[0],[1],[2]] false none false &&
  matchesDecision [[0,1],[2]] false none false &&
  matchesDecision [[1],[0,2]] true (some 0) true &&
  matchesDecision [[0],[1,2]] true (some 0) true &&
  matchesDecision [[0,1,2]] true (some 1) false

def acceptedPartitions : List Partition :=
  (partitions [0,1,2]).filter (fun p => (classify p).2.2)

theorem returning_partition_decisions : censusOK = true := by decide
theorem returning_planar_connected :
    (acceptedPartitions == [[[1],[0,2]], [[0],[1,2]]]) = true := by decide

#print axioms returning_partition_decisions
#print axioms returning_planar_connected
end R23ReturningPartition
