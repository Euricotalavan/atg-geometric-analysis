import Lean

set_option maxRecDepth 32768
set_option maxHeartbeats 2000000

namespace ATG.R533SelectableNineTen

/- Finite signed-matrix portion of the coherent-k nine/ten selection.
   Genuine bank exchange and selection of a connected opposite pair are
   mathematical input, not formalized in this file. -/

structure Row where
  a : Int
  b : Int
  c : Int
  d : Int
  e : Int
  g : Int
  h : Int
  deriving DecidableEq, BEq, Repr

def evens : List Int := [-4,-2,0,2,4]
def odds : List Int := [-3,-1,1,3]
def p : List Int := [1,3]

def det (x : Row) : Int :=
  x.a * (3*x.e-x.h) - x.b*(3*x.d-x.g) + x.c*(x.d*x.h-x.e*x.g)

def rows : List Row :=
  evens.flatMap fun a =>
  evens.flatMap fun b =>
  evens.flatMap fun d =>
  odds.flatMap fun e =>
  p.flatMap fun c =>
  p.flatMap fun g =>
  p.flatMap fun h =>
    let x : Row := ⟨a,b,c,d,e,g,h⟩
    if det x = 1 ∨ det x = -1 then [x] else []

def tr (x : Row) : Row := ⟨x.a,x.d,x.g,x.b,x.e,x.c,x.h⟩
def mixed : List Row := rows.filter fun x => x.h == 1
def coherent : List Row := rows.filter fun x => x.h == 3
def keep (x : Row) : Bool := decide (x.c < x.g) || ((x.c == x.g) && decide (x.b ≤ x.d))
def chosen : List Row := mixed.filter keep

theorem base_count : rows.length = 166 := by decide
theorem sectors : mixed.length = 111 ∧ coherent.length = 55 := by decide
theorem transpose_closed : mixed.all (fun x => mixed.any (fun y => y == tr x)) = true := by decide
theorem fixed_count : (mixed.filter fun x => x == tr x).length = 11 := by decide
theorem exactly_one_per_nonfixed_pair :
    mixed.all (fun x => (keep x || keep (tr x)) &&
      (if x == tr x then true else !(keep x && keep (tr x)))) = true := by decide
theorem selected_count : chosen.length = 61 ∧ coherent.length + chosen.length = 116 := by decide

#print axioms base_count
#print axioms sectors
#print axioms transpose_closed
#print axioms fixed_count
#print axioms exactly_one_per_nonfixed_pair
#print axioms selected_count

end ATG.R533SelectableNineTen
