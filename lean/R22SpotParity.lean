import Std
set_option maxRecDepth 8192
set_option maxHeartbeats 0

namespace R22SpotParity

structure Edge where
  u : Nat
  v : Nat
  flip : Bool

abbrev Paint := List (Nat × Bool)
inductive Replay where
  | finished (colors : Paint)
  | conflict (atVertex : Nat)
  | exhausted

def colorAt : Paint → Nat → Option Bool
  | [], _ => none
  | (u,c) :: more, v => if u == v then some c else colorAt more v

def propagate (edges : List Edge) (v : Nat) (c : Bool) : Paint :=
  edges.filterMap fun e =>
    let required := if e.flip then !c else c
    if e.u == v then some (e.v, required)
    else if e.v == v then some (e.u, required)
    else none

def bfs (edges : List Edge) : Nat → Paint → Paint → Replay
  | 0, _, _ => .exhausted
  | Nat.succ _, [], seen => .finished seen
  | Nat.succ n, (v,c) :: rest, seen =>
    match colorAt seen v with
    | some old => if old == c then bfs edges n rest seen else .conflict v
    | none => bfs edges n (rest ++ propagate edges v c) ((v,c) :: seen)

-- (a−, a+, b−, b+); a seeded replay of this one connected graph.
def endpoints : List (Nat × Nat) :=
  [(0,1),(0,2),(3,2),(3,2),(3,1),(0,1),(0,1),(0,2),(3,2),(3,2),(3,2),(3,1)]
def cutEdges : List Nat := [1,7,4,11]
def graphFor (crossed : List Nat) : List Edge :=
  (endpoints.zip (List.range endpoints.length)).map fun x =>
    ⟨x.1.1, x.1.2, crossed.contains x.2⟩

def hasColor (seen : Paint) (v : Nat) (wanted : Bool) : Bool :=
  match colorAt seen v with
  | some c => c == wanted
  | none => false

def agrees (seen : Paint) (e : Edge) : Bool :=
  match colorAt seen e.u with
  | some c => hasColor seen e.v (if e.flip then !c else c)
  | none => false

def acceptOK : Bool :=
  let edges := graphFor cutEdges
  match bfs edges 26 [(0,false)] [] with
  | .finished seen =>
    hasColor seen 0 false && hasColor seen 1 false &&
    hasColor seen 2 true && hasColor seen 3 true && edges.all (agrees seen)
  | _ => false

def conflictOK : Bool :=
  match bfs (graphFor (0 :: cutEdges)) 26 [(0,false)] [] with
  | .conflict v => v == 1
  | _ => false

theorem accepted_fixture : acceptOK = true := by decide
theorem flipped_parallel_edge_conflict : conflictOK = true := by decide

#print axioms accepted_fixture
#print axioms flipped_parallel_edge_conflict
end R22SpotParity
