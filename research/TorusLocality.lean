import Std

/-!
The Boolean consequences of torus replacement. A relation R or S
represents strict containment of sublinks on the corresponding side.
Base and joint are nonlocality without and with the new label.
The 3-manifold input is supplied in the accompanying proof.
-/

namespace TorusLocality

def rule (base joint active : Prop) : Prop := base ∨ (joint ∧ active)

theorem select {base joint : Prop} (active : Prop) (h : base → joint) :
    rule base joint active ↔
      ((¬active ∧ base) ∨ (active ∧ joint)) := by
  constructor
  · intro t
    by_cases ha : active
    · exact Or.inr ⟨ha, t.elim h And.left⟩
    · exact Or.inl ⟨ha, t.elim id (fun a => False.elim (ha a.2))⟩
  · rintro (⟨_, a⟩ | ⟨b, c⟩)
    · exact Or.inl a
    · exact Or.inr ⟨c, b⟩

theorem retain {base joint : Prop} (active : Prop) (h : base) :
    rule base joint active := Or.inl h

theorem representative {base joint active : Prop} (hm : base → joint)
    (ha : active) : rule base joint active ↔ joint := by
  exact ⟨fun p => p.elim hm And.left, fun q => Or.inr ⟨q, ha⟩⟩

theorem compare {base joint a b : Prop} (h : a → b) :
    rule base joint a → rule base joint b := by
  exact fun p => p.elim Or.inl (fun t => Or.inr ⟨t.1, h t.2⟩)

variable {X Y : Type} {R : X → X → Prop} {S : Y → Y → Prop}
variable {base joint : X → Prop} {active : Y → Prop}

def critical {Z : Type} (rel : Z → Z → Prop) (p : Z → Prop) (z : Z) : Prop :=
  p z ∧ ∀ z', rel z' z → ¬p z'

def crossing (r : X → X → Prop) (s : Y → Y → Prop)
    (a b : X → Prop) (c : Y → Prop) (x : X) (y : Y) : Prop :=
  critical r (fun u => rule (a u) (b u) (c y)) x ∧
  critical s (fun v => rule (a x) (b x) (c v)) y

theorem product_criterion {x : X} {y : Y}
    (mono : ∀ u v, R u v → base u → base v)
    (proper : ∃ z, S z y) :
    crossing R S base joint active x y ↔
      (¬base x ∧ critical R joint x ∧ critical S active y) := by
  constructor
  · rintro ⟨⟨h, hx⟩, _, hy⟩
    obtain ⟨z, hz⟩ := proper
    have no : ¬base x := fun f => hy z hz (Or.inl f)
    obtain ⟨j, a⟩ := h.resolve_left no
    exact ⟨no, ⟨j, fun u h' ju => hx u h' (Or.inr ⟨ju, a⟩)⟩,
      a, fun v h' av => hy v h' (Or.inr ⟨j, av⟩)⟩
  · rintro ⟨no, ⟨j, hx⟩, a, hy⟩
    refine ⟨⟨Or.inr ⟨j, a⟩, ?_⟩, Or.inr ⟨j, a⟩, ?_⟩
    · intro u hu h
      rcases h with b | ⟨j', _⟩
      · exact no (mono u x hu b)
      · exact hx u hu j'
    · intro v hv h
      exact hy v hv (h.resolve_left no).2

theorem swap {x x' : X} {y y' : Y}
    (mono : ∀ u v, R u v → base u → base v)
    (py : ∃ z, S z y) (py' : ∃ z, S z y')
    (h : crossing R S base joint active x y)
    (h' : crossing R S base joint active x' y') :
    crossing R S base joint active x y' ∧
    crossing R S base joint active x' y := by
  obtain ⟨n, a, b⟩ := (product_criterion mono py).mp h
  obtain ⟨n', a', b'⟩ := (product_criterion mono py').mp h'
  exact ⟨(product_criterion mono py').mpr ⟨n, a, b'⟩,
         (product_criterion mono py).mpr ⟨n', a', b⟩⟩

-- At the uniform distribution, k is half the number of erased-side
-- sublinks, a counts base rows and d counts rows changed by the new core.
theorem count_bound (a d k e : Nat) (he : k ≤ e) :
    k * (2*a+d) ≤ 2*k*a + e*d := by
  rw [Nat.mul_add, ← Nat.mul_assoc, Nat.mul_comm k 2]
  exact Nat.add_le_add_left (Nat.mul_le_mul_right d he) _

#print axioms select
#print axioms retain
#print axioms representative
#print axioms compare
#print axioms product_criterion
#print axioms swap
#print axioms count_bound
end TorusLocality
