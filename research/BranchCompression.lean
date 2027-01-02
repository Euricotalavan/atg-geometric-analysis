import Std

/-!
Algebra in compressing-branch-interfaces-with-cyclic-cover-torsion.md.

Use the direct sum of the vertex spaces for X and one letter for each
directed edge. Each letter acts by its single nonzero block or the zero
map. The proof below allows arbitrary pointed sets with pointed actions.
No manifold or matrix calculation is encoded here.
-/

namespace BranchCompression

universe u v

structure System (L : Type v) where
  X : Type u
  zero : X
  act : L → X → X
  pointed : ∀ a, act a zero = zero

variable {L : Type v} (A : System.{u} L)

/-- Apply the letters from left to right. -/
def run : List L → A.X → A.X
  | [], x => x
  | a :: w, x => run w (A.act a x)

theorem run_zero (w : List L) : run A w A.zero = A.zero := by
  induction w with
  | nil => rfl
  | cons a w ih => simp only [run, A.pointed, ih]

/-- All sufficiently long words act as zero. -/
def Kills (d : Nat) : Prop := ∀ w : List L, d ≤ w.length → ∀ x, run A w x = A.zero

variable {A} {B : System.{u} L} {d : Nat}

structure Map (A B : System.{u} L) where
  f : A.X → B.X
  zero : f A.zero = B.zero
  commute : ∀ a x, f (A.act a x) = B.act a (f x)

theorem Map.onWord (g : Map A B) (w : List L) (x : A.X) :
    g.f (run A w x) = run B w (g.f x) := by
  induction w generalizing x with
  | nil => rfl
  | cons a w ih => simp only [run, ih, g.commute]

theorem run_append (p q : List L) (x : A.X) :
    run A (p ++ q) x = run A q (run A p x) := by
  induction p generalizing x with
  | nil => rfl
  | cons a p ih => simp only [List.cons_append, run, ih]

/-- Restrict to a subsystem containing the image of every letter. -/
theorem afterRestriction (g : Map B A)
    (images : ∀ a x, ∃ y, A.act a x = g.f y)
    (h : Kills B d) : Kills A (d+1) := by
  intro w hw x
  cases w with
  | nil => simp at hw
  | cons a w =>
    obtain ⟨y, hy⟩ := images a x
    have len : d ≤ w.length := by simpa using hw
    rw [run, hy, ← g.onWord, h w len, g.zero]

/-- Quotient by a subspace killed by every letter. -/
theorem afterQuotient (g : Map A B)
    (ker : ∀ x, g.f x = B.zero → ∀ a, A.act a x = A.zero)
    (h : Kills B d) : Kills A (d+1) := by
  intro w hw x
  rw [← List.reverse_reverse w] at hw ⊢
  cases heq : w.reverse with
  | nil => simp [heq] at hw
  | cons a p =>
    have len : d ≤ p.reverse.length := by
      simpa [heq, List.reverse_cons] using hw
    have hx : g.f (run A p.reverse x) = B.zero := by rw [g.onWord, h p.reverse len]
    rw [List.reverse_cons, run_append, run, run, ker _ hx]

/-- Each step can decrease dimension by more than one. -/
inductive Reduction : System.{u} L → Nat → Prop
  | empty (A : System.{u} L) (allZero : ∀ x : A.X, x = A.zero) : Reduction A 0
  | restrict {A B : System.{u} L} {d : Nat} (g : Map B A)
      (images : ∀ a x, ∃ y, A.act a x = g.f y) (tail : Reduction B d) :
      Reduction A (d+1)
  | quotient {A B : System.{u} L} {d : Nat} (g : Map A B)
      (ker : ∀ x, g.f x = B.zero → ∀ a, A.act a x = A.zero) (tail : Reduction B d) :
      Reduction A (d+1)

theorem reduction_kills (h : Reduction A d) : Kills A d := by
  induction h with
  | empty _ allZero => exact fun _ _ _ => allZero _
  | restrict g images _ ih => exact afterRestriction g images ih
  | quotient g ker _ ih => exact afterQuotient g ker ih

theorem dimension_bound {n : Nat} (h : Reduction A d) (small : d ≤ n) : Kills A n :=
  fun w hw => reduction_kills h w (Nat.le_trans small hw)

end BranchCompression
