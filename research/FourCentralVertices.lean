import Std

/-!
Arithmetic certificate for the four central vertices.  The six inputs are the
signed linking numbers in order 01,02,03,12,13,23.  Global reversal of the
three pants coefficients is immaterial to every test.  The topology which
rules out each marked target is separate.
-/

namespace FourCentralVertices

def cost (x : Int) : Nat := if x = 0 then 2 else x.natAbs

def tau (a b c d e f : Int) : Int :=
  let x := a+b+c
  let y := a+d+e
  let z := b+d+f
  x*y*z - x*d*d - y*b*b - z*a*a - 2*a*b*d

def ordered (p : Nat) (u v w : Int) : Bool :=
  (u.natAbs == 2) &&
    ((2*v == -3*u && 1 ≤ p && p ≤ 5) ||
     (v == -2*u && 2*w == -5*u && p == 2) ||
     (v == -u && w.natAbs > 5 && p == 4))

def veto (p : Nat) (u v w : Int) : Bool :=
  (p ≤ 4 && (u.natAbs ≤ 1 || v.natAbs ≤ 1 || w.natAbs ≤ 1)) ||
  ordered p u v w || ordered p u w v || ordered p v u w ||
  ordered p v w u || ordered p w u v || ordered p w v u

/-- The first three arguments are incident links. Each remaining argument
is opposite the corresponding incident edge. -/
def atVertex (a b c f e d : Int) : Bool :=
  let s := a+b+c
  veto s.natAbs (s*f+b*c) (s*e+a*c) (s*d+a*b)

def excluded (a b c d e f : Int) : Bool :=
  (tau a b c d e f).natAbs != 1 ||
  atVertex a b c f e d || atVertex a d e f c b ||
  atVertex b d f e c a || atVertex c e f d b a

def test : List Int → Bool
  | [a,b,c,d,e,f] => excluded a b c d e f
  | _ => false

def choices (n : Nat) : List Int :=
  (if 2 ≤ n then [0] else []) ++
  (List.range n).flatMap fun i => [Int.ofNat (i+1), -Int.ofNat (i+1)]

theorem mem_choices {x : Int} {n : Nat} (h : cost x ≤ n) : x ∈ choices n := by
  unfold choices
  apply List.mem_append.mpr
  by_cases hx : x = 0
  · left
    subst x
    have h2 : 2 ≤ n := by simpa [cost] using h
    simp [h2]
  · right
    have h1 : x.natAbs ≤ n := by simpa [cost,hx] using h
    apply List.mem_flatMap.mpr
    refine ⟨x.natAbs-1, List.mem_range.mpr (by omega), ?_⟩
    simp only [List.mem_cons, List.not_mem_nil, or_false]
    rw [Nat.sub_add_cancel (show 1 ≤ x.natAbs by omega)]
    cases x with
    | ofNat n => exact Or.inl rfl
    | negSucc n => exact Or.inr rfl

def weight : List Int → Nat
  | [] => 0
  | x :: xs => cost x + weight xs

theorem length_le (xs : List Int) : xs.length ≤ weight xs := by
  induction xs with
  | nil => simp [weight]
  | cons x xs ih =>
    have hx : 0 < cost x := by unfold cost; split <;> omega
    rw [List.length_cons, weight]
    omega

def sweep : Nat → Nat → List Int → Bool
  | 0, _, acc => test acc
  | k+1, n, acc =>
    (choices (n-k)).all fun z => sweep k (n-cost z) (z :: acc)

/-- Completeness of the variable-cost loop, including zero linkings. -/
theorem sound (xs acc : List Int) (n : Nat)
    (fits : weight xs ≤ n) (checked : sweep xs.length n acc = true) :
    test (xs.reverse ++ acc) = true := by
  induction xs generalizing n acc with
  | nil => simpa [sweep] using checked
  | cons x xs ih =>
    have len := length_le xs
    rw [weight] at fits
    rw [List.length_cons, sweep, List.all_eq_true] at checked
    have ok := checked x (mem_choices (by omega))
    have result := ih (x :: acc) (n-cost x) (by omega) ok
    simpa using result

/-- The finite evaluation uses Lean's native compiler. -/
theorem computed : sweep 6 14 [] = true := by native_decide

theorem fourteen (a b c d e f : Int)
    (h : cost a + cost b + cost c + cost d + cost e + cost f ≤ 14) :
    excluded a b c d e f = true := by
  have fits : weight [f,e,d,c,b,a] ≤ 14 := by simp only [weight]; omega
  exact sound [f,e,d,c,b,a] [] 14 fits computed

/-- A first example which passes the four numerical tests, with no claim
that a link diagram with this marking exists in the intended setting. -/
theorem passes_fifteen : excluded (-1) (-1) (-4) (-6) (-1) 2 = false := by decide

#print axioms mem_choices
#print axioms length_le
#print axioms sound
#print axioms computed
#print axioms fourteen
#print axioms passes_fifteen

end FourCentralVertices
