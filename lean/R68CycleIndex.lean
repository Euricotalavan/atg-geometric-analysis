import Std

namespace R68CycleIndex
universe u v w

structure IndexEquiv (α : Type u) (β : Type v) where
  forward : α → β
  backward : β → α
  backward_forward : ∀ x, backward (forward x) = x
  forward_backward : ∀ y, forward (backward y) = y

inductive Edge where
  | e0 | e1 | e2

def next : Edge → Edge
  | .e0 => .e1
  | .e1 => .e2
  | .e2 => .e0

def prev : Edge → Edge
  | .e0 => .e2
  | .e1 => .e0
  | .e2 => .e1

-- Edge i starts at vertex i. The index on its target is sigma_i(q_i).
abbrev Fiber {D : Type u} (σ : Edge → IndexEquiv D D) (i : Edge) (a b : D) :=
  {q : Edge → D // q i = a ∧ (σ (prev i)).forward (q (prev i)) = b}

private def reconstruct {D : Type u} (σ : Edge → IndexEquiv D D)
    (i : Edge) (a b z : D) : Edge → D :=
  match i with
  | .e0 => fun
    | .e0 => a
    | .e1 => z
    | .e2 => (σ .e2).backward b
  | .e1 => fun
    | .e0 => (σ .e0).backward b
    | .e1 => a
    | .e2 => z
  | .e2 => fun
    | .e0 => z
    | .e1 => (σ .e1).backward b
    | .e2 => a

private def fill {D : Type u} (σ : Edge → IndexEquiv D D)
    (i : Edge) (a b z : D) : Fiber σ i a b := by
  refine ⟨reconstruct σ i a b z, ?_, ?_⟩
  · cases i <;> rfl
  · cases i
    · exact (σ .e2).forward_backward b
    · exact (σ .e0).forward_backward b
    · exact (σ .e1).forward_backward b

/-- At any vertex, fixing its outgoing and received incoming index leaves
the third edge's source index free. -/
def cycleFiberEquiv {D : Type u} (σ : Edge → IndexEquiv D D)
    (i : Edge) (a b : D) : IndexEquiv (Fiber σ i a b) D where
  forward q := q.val (next i)
  backward z := fill σ i a b z
  backward_forward q := by
    have hout : q.val i = a := q.property.1
    have hin : (σ (prev i)).backward b = q.val (prev i) := by
      calc
        (σ (prev i)).backward b =
            (σ (prev i)).backward ((σ (prev i)).forward (q.val (prev i))) :=
          congrArg (σ (prev i)).backward q.property.2.symm
        _ = q.val (prev i) := (σ (prev i)).backward_forward _
    apply Subtype.ext
    funext j
    change reconstruct σ i a b (q.val (next i)) j = q.val j
    cases i <;> cases j <;> first | exact hout.symm | exact hin | rfl
  forward_backward z := by
    change reconstruct σ i a b z (next i) = z
    cases i <;> rfl

def IndexEquiv.prodRight {α : Type u} {β : Type v}
    (e : IndexEquiv α β) (Γ : Type w) : IndexEquiv (α × Γ) (β × Γ) where
  forward p := (e.forward p.1, p.2)
  backward q := (e.backward q.1, q.2)
  backward_forward p := by
    cases p with
    | mk x y => exact congrArg (fun z => (z, y)) (e.backward_forward x)
  forward_backward p := by
    cases p with
    | mk x y => exact congrArg (fun z => (z, y)) (e.forward_backward x)

def taggedCycleFiberEquiv {D : Type u} (σ : IndexEquiv D D)
    (i : Edge) (a b : D) (τ : Nat) :
    IndexEquiv (Fiber (fun _ => σ) i a b × Fin τ) (D × Fin τ) :=
  (cycleFiberEquiv (fun _ => σ) i a b).prodRight (Fin τ)

#print axioms cycleFiberEquiv
#print axioms taggedCycleFiberEquiv
end R68CycleIndex
