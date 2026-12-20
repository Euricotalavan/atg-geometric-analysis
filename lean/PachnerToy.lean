import Std

set_option maxHeartbeats 0
set_option maxRecDepth 4096
namespace ATGGeometry

abbrev Simplex := List Nat
abbrev Facets := List Simplex
def contains (a b : Simplex) : Bool := a.all (fun v => b.contains v)
def sortFace (a : Simplex) : Simplex := a.mergeSort (fun x y => decide (x ≤ y))
def faceHull (a : Simplex) : List Simplex := a.map (fun v => a.filter (· != v))
def join (a b : Simplex) : Simplex := sortFace (a ++ b)
def faceKey (a : Simplex) : Nat := a.foldl (fun i v => 8*i + v) 0
def normalized (f : Facets) : Facets := f.mergeSort (fun a b => decide (faceKey a ≤ faceKey b))

def octahedral : Facets :=
  [0,4].flatMap fun a => [1,5].flatMap fun b =>
    [2,6].flatMap fun c => [3,7].map fun d => sortFace [a,b,c,d]

def simplexBoundary : Facets := faceHull [0,1,2,3,7]

def step (f : Facets) (s u : Simplex) : Option Facets :=
  let old := (faceHull u).map (join s)
  let oldStar := f.filter (contains s)
  if s.length + u.length == 5 && !(f.any (contains u)) &&
     (normalized oldStar == normalized old) then
    some ((f.filter (fun t => !(contains s t))) ++ (faceHull s).map (join u))
  else none

def chain : List (Simplex × Simplex) :=
  [([4,5,6], [7,3]), ([4,5], [7,2,3]), ([4,6], [7,1,3]),
   ([4], [7,1,2,3]), ([5,6], [7,0,3]), ([5], [7,0,2,3]), ([6], [7,0,1,3])]

def replay (f : Facets) (moves : List (Simplex × Simplex)) :
    Option (Facets × List Nat) :=
  match moves with
  | [] => some (f, [f.length])
  | (s,u) :: tail => do
      let next ← step f s u
      let (last, counts) ← replay next tail
      return (last, f.length :: counts)

def incident (f : Facets) (s : Simplex) : Nat := (f.filter (contains s)).length
def allEdges : List Simplex :=
  (List.range 8).flatMap fun x =>
    ((List.range 8).filter fun y => x < y).map fun y => [x,y]

theorem facet_count : octahedral.length = 16 := by decide
theorem vertex_incidence :
    ((List.range 8).map fun v => incident octahedral [v]).all (· == 8) = true := by decide
theorem edge_incidence :
    (allEdges.map (incident octahedral)).all (fun n => n == 0 || n == 4) = true := by decide
theorem checked_chain :
    (replay octahedral chain).map (fun x => (normalized x.1, x.2)) =
      some (normalized simplexBoundary, [16,17,16,15,12,11,8,5]) := by decide

#print axioms facet_count
#print axioms vertex_incidence
#print axioms edge_incidence
#print axioms checked_chain
end ATGGeometry
