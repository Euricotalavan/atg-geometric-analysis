import Std
namespace S1Cap

inductive Down {R : Type} (leq : R → R → Prop) : R → List R → Prop where
  | nil (a : R) : Down leq a []
  | cons {a b : R} {xs : List R} : leq b a → Down leq b xs → Down leq a (b :: xs)

def Fits {R : Type} (leq : R → R → Prop) (xs : List R) (cap : R) : Prop :=
  ∀ x, x ∈ xs → leq x cap

theorem down_fits {R : Type} {leq : R → R → Prop}
    (trans : ∀ {a b c}, leq a b → leq b c → leq a c)
    {a cap : R} {xs : List R} (h : Down leq a xs) (bound : leq a cap) : Fits leq xs cap := by
  induction h with
  | nil a =>
    intro x hx
    nomatch hx
  | @cons a b xs hba _ ih =>
    intro x hx
    rcases List.mem_cons.mp hx with hxb | hxt
    · subst x
      exact trans hba bound
    · exact ih (trans hba bound) x hxt

/-- Abstract trace-cost implication; the topology provides first and good. -/
theorem cap_iff {R I : Type} (leq : R → R → Prop)
    (trans : ∀ {a b c}, leq a b → leq b c → leq a c)
    (base : R) (raise : R → R) (w : I → R) (j : I)
    (cheapest : ∀ k, leq (w j) (w k))
    (raise_mono : ∀ {x y}, leq x y → leq (raise x) (raise y))
    (base_le_first : leq base (raise (w j)))
    (Legal : List R → Prop)
    (first : ∀ xs, Legal xs → ∃ k rest, xs = base :: raise (w k) :: rest)
    (good : ∃ tail, Legal (base :: raise (w j) :: tail) ∧ Down leq (raise (w j)) tail)
    (cap : R) : (∃ xs, Legal xs ∧ Fits leq xs cap) ↔ leq (raise (w j)) cap := by
  constructor
  · rintro ⟨xs, hlegal, hfit⟩
    obtain ⟨k, rest, rfl⟩ := first xs hlegal
    exact trans (raise_mono (cheapest k)) (hfit _ (List.Mem.tail _ (List.Mem.head _)))
  · intro hcap
    obtain ⟨tail, hlegal, hdown⟩ := good
    refine ⟨_, hlegal, ?_⟩
    intro x hx
    rcases List.mem_cons.mp hx with h | ht
    · subst x
      exact trans base_le_first hcap
    · rcases List.mem_cons.mp ht with h | ht'
      · subst x
        exact hcap
      · have hb : Fits leq tail cap :=
          down_fits (leq := leq) (a := raise (w j)) (cap := cap) (xs := tail)
            (fun hab hbc => trans hab hbc) hdown hcap
        exact hb x ht'

#print axioms cap_iff
end S1Cap
