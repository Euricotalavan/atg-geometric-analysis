import Std

/-!
UNCOMPILED CANDIDATE. Finite six-crossing ribbon check only; no kernel execution has yet been verified.
Visits 0,1,2,3,4,5 denote +1,-1,+2,-2,+3,-3.
Dart 2*v is outgoing and 2*v+1 incoming at visit v.
This does not prove realization, planarity-to-disk conversion, or Poincaré.
-/
namespace SixCuffs

abbrev V := Int × Int

private def vec : Nat → V
  | 0 => (1, 0)
  | 2 => (0, 1)
  | 4 => (-1, -1)
  | _ => (0, 0)

private def add (a b : V) : V := (a.1 + b.1, a.2 + b.2)
private def sub (a b : V) : V := (a.1 - b.1, a.2 - b.2)

private def head0 : List Nat → Nat
  | [] => 0
  | x :: _ => x

private def succIn (v : Nat) : List Nat → Nat
  | [] => 0
  | x :: xs => if x == v then head0 xs else succIn v xs

private def cyclicSucc (w : List Nat) (v : Nat) : Nat :=
  succIn v (w ++ [head0 w])

private def flip (w : List Nat) (d : Nat) : Nat :=
  if d % 2 == 0 then 2 * cyclicSucc w (d / 2) + 1
  else 2 * cyclicSucc w.reverse (d / 2)

/-- Positive cyclic order: +out, -out, +in, -in. -/
private def rotate (rev : Bool) (d : Nat) : Nat :=
  4 * (d / 4) +
    (if rev then
      match d % 4 with
      | 0 => 3
      | 1 => 2
      | 2 => 0
      | _ => 1
    else
      match d % 4 with
      | 0 => 2
      | 1 => 3
      | 2 => 1
      | _ => 0)

private def step (w : List Nat) (rev : Bool) (d : Nat) : Nat :=
  rotate rev (flip w d)

private def additional (w : List Nat) (rev : Bool) (start : Nat) :
    Nat → Nat → List Nat
  | 0, _ => []
  | n + 1, d =>
    if d == start then []
    else d :: additional w rev start n (step w rev d)

private def orbit (w : List Nat) (rev : Bool) (d : Nat) : List Nat :=
  d :: additional w rev d 11 (step w rev d)

private def dartOrbits (w : List Nat) (rev : Bool) : List (List Nat) :=
  ((List.range 12).map (orbit w rev)).filter
    (fun os => os.all (fun d => decide (head0 os ≤ d)))

private def cuffVector (w : List Nat) (os : List Nat) : V :=
  os.foldl (fun acc d => add acc (sub (vec (flip w d / 2)) (vec (d / 2)))) (0, 0)

private def atV : List V → Nat → V
  | [], _ => (0, 0)
  | x :: _, 0 => x
  | _ :: xs, i + 1 => atV xs i

private def subsets : List Nat → List (List Nat)
  | [] => [[]]
  | x :: xs =>
    let s := subsets xs
    s ++ s.map (fun ys => x :: ys)

private def sumAt (cups : List V) (s : List Nat) : V :=
  s.foldl (fun z i => add z (atV cups i)) (0, 0)

private def pureX (z : V) : Bool :=
  (z.1 == 1 || z.1 == (-1)) && z.2 == 0

private def pureY (z : V) : Bool :=
  z.1 == 0 && (z.2 == 1 || z.2 == (-1))

private def witness (cups : List V) : Bool :=
  let ss := subsets (List.range cups.length)
  let ys := ss.filter (fun t => pureY (sumAt cups t))
  ss.any (fun s =>
    pureX (sumAt cups s) &&
    ys.any (fun t => s.all (fun i => !(t.contains i))))

private def insertAll (x : Nat) : List Nat → List (List Nat)
  | [] => [[x]]
  | y :: ys => (x :: y :: ys) :: (insertAll x ys).map (fun zs => y :: zs)

private def permutations : List Nat → List (List Nat)
  | [] => [[]]
  | x :: xs => (permutations xs).flatMap (insertAll x)

private def words : List (List Nat) :=
  (permutations [1, 2, 3, 4, 5]).map (fun xs => 0 :: xs)

private def distinct {α : Type} [BEq α] : List α → Bool
  | [] => true
  | x :: xs => !(xs.contains x) && distinct xs

private def checkWord (rev : Bool) (w : List Nat) : Bool :=
  let os := dartOrbits w rev
  let ds := os.flatMap (fun x => x)
  let cups := os.map (cuffVector w)
  ds.length == 12 && distinct ds && ds.all (fun d => decide (d < 12)) &&
  os.all (fun cyc =>
    step w rev (cyc.foldl (fun _ d => d) 0) == head0 cyc) &&
  cups.foldl add (0, 0) == ((0, 0) : V) &&
  ([1, 3, 5] : List Nat).contains cups.length &&
  (if cups.length == 5 then witness cups else true)

private def checkRoster : Bool :=
  words.length == 120 && distinct words &&
  words.all (fun w =>
    w.length == 6 && head0 w == 0 && distinct w &&
    w.all (fun i => decide (i < 6)))

private def counts (rev : Bool) : List Nat :=
  let bs := words.map (fun w => (dartOrbits w rev).length)
  ([5, 3, 1] : List Nat).map (fun b => (bs.filter (fun k => b == k)).length)

set_option maxRecDepth 32768
set_option maxHeartbeats 0

-- Use kernel conversion; no native_decide, trustCompiler, sorry, or added axioms.
theorem exhaustiveRoster : checkRoster = true := by decide
theorem ccwWitnesses : words.all (checkWord false) = true := by decide
theorem cwWitnesses : words.all (checkWord true) = true := by decide
theorem ccwGenusCounts : counts false = [42, 66, 12] := by decide
theorem cwGenusCounts : counts true = [42, 66, 12] := by decide

#print axioms exhaustiveRoster
#print axioms ccwWitnesses
#print axioms cwWitnesses
#print axioms ccwGenusCounts
#print axioms cwGenusCounts

end SixCuffs
