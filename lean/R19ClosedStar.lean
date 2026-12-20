import Std
set_option maxRecDepth 8192
set_option maxHeartbeats 0

namespace R19ClosedStar
abbrev Face := List Nat
abbrev Facets := List Face
def subset (a b : Face) : Bool := a.all (fun v => b.contains v)
def sortFace (a : Face) : Face := a.mergeSort (fun x y => decide (x ≤ y))
def faceKey (a : Face) : Nat := a.foldl (fun k v => 9*k + v) 1
def ordered (k : Facets) : Facets :=
  k.mergeSort (fun a b => decide (faceKey a ≤ faceKey b))
def boundary (s : Face) : Facets := s.map fun v => s.filter (· != v)
def distinct (k : Facets) : Facets :=
  k.foldl (fun seen t => if seen.contains t then seen else t :: seen) []
def below (k : Facets) : Facets := distinct (k.flatMap boundary)
def fVector (k : Facets) : List Nat :=
  let ts := below k
  let es := below ts
  let vs := below es
  [vs.length, es.length, ts.length, k.length]
def vertices (k : Facets) : List Nat :=
  sortFace ((below (below (below k))).flatMap (fun t => t))
def star (k : Facets) (s : Face) : Facets := ordered (k.filter (subset s))
def present (k : Facets) (s : Face) : Bool := k.any (subset s)
def tetSplit (k : Facets) (s : Face) (v : Nat) : Facets :=
  (k.filter (· != s)) ++ (boundary s).map (fun t => sortFace (v :: t))
def edgeSplit (k : Facets) (e : Face) (v : Nat) : Facets :=
  k.flatMap fun t =>
    if subset e t then e.map (fun w => sortFace (v :: t.filter (· != w))) else [t]
def base : Facets := boundary [0,1,2,3,4]
def once : Facets := tetSplit base [0,1,3,4] 5
def seed : Facets := tetSplit once [0,1,3,5] 6
def c : Facets := edgeSplit seed [3,5] 7
def d : Facets := edgeSplit seed [3,4] 7
def markedFace : Face := [0,1,2]
def oppositeEdge : Face := [3,4]

theorem matched_face_data :
    (vertices c, vertices d, fVector c, fVector d,
     star c markedFace, star d markedFace) =
    ([0,1,2,3,4,5,6,7], [0,1,2,3,4,5,6,7],
     [8,23,30,15], [8,23,30,15],
     [[0,1,2,3],[0,1,2,4]], [[0,1,2,3],[0,1,2,4]]) := by decide

theorem complementary_edge_control :
    (star seed [3,4], star seed [3,5], present c oppositeEdge, present d oppositeEdge) =
    ([[0,2,3,4],[0,3,4,5],[1,2,3,4],[1,3,4,5]],
     [[0,3,4,5],[0,3,5,6],[1,3,4,5],[1,3,5,6]], true, false) := by decide

-- An abstract finite implementation, not a formal theorem of PL topology.
def twoThree (k : Facets) (s : Face) : Option Facets :=
  match star k s with
  | [a,b] =>
    match a.filter (fun v => !(s.contains v)), b.filter (fun v => !(s.contains v)) with
    | [x],[y] =>
      let e := sortFace [x,y]
      if (x != y) && !(present k e) then
        some (ordered ((k.filter (fun t => !(subset s t))) ++
          (boundary s).map (fun t => sortFace (t ++ e))))
      else none
    | _,_ => none
  | _ => none
def edgeLink (k : Facets) (e : Face) : Facets :=
  ordered ((star k e).map (fun t => t.filter (fun v => !(e.contains v))))
theorem replacement_control :
    (twoThree c markedFace,
     (twoThree d markedFace).map (fun k => (fVector k, edgeLink k oppositeEdge))) =
    (none, some ([8,24,32,16], [[0,1],[0,2],[1,2]])) := by decide

#print axioms matched_face_data
#print axioms complementary_edge_control
#print axioms replacement_control
end R19ClosedStar
