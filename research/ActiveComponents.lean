import Std

/-!
Set-level consequences of compatible active components. The geometry which
chooses a unique component by a fixed predicate is an input. The tree argument
uses a rooted tree with a bound on depth. It needs no enumeration of the bags.
-/

namespace ActiveComponents

abbrev Region (V : Type) := V → Prop

def Inside {V : Type} (A B : Region V) : Prop := ∀ x, A x → B x

theorem one_step {V : Type} (old new : Region V)
    (oldPart chosen : Region V → Prop)
    (split : Inside new old ∨ oldPart new)
    (yes : chosen new)
    (only : ∀ C, oldPart C → chosen C → C = old) :
    Inside new old := by
  rcases split with h | h
  · exact h
  · rw [only new h yes]
    exact fun _ hv => hv

theorem survives {V : Type} (old new : Region V)
    (newPart chosen : Region V → Prop)
    (intact : newPart old)
    (yes : chosen old)
    (only : ∀ C, newPart C → chosen C → C = new) :
    old = new :=
  only old intact yes

structure Rooted (T : Type) where
  root : T
  parent : T → T
  depth : T → Nat
  bound : Nat
  bounded : ∀ t, depth t ≤ bound
  step : ∀ t, t ≠ root → depth t = depth (parent t) + 1

variable {T V : Type}

def Sink (R : Rooted T) (down : T → Prop) (t : T) : Prop :=
  (t = R.root ∨ down t) ∧
  (∀ y, y ≠ R.root → R.parent y = t → ¬ down y)

theorem has_sink (R : Rooted T) (down : T → Prop) : ∃ t, Sink R down t := by
  classical
  suffices aux : ∀ k t, R.depth t + k ≥ R.bound →
      (t = R.root ∨ down t) → ∃ z, Sink R down z by
    exact aux R.bound R.root (by omega) (Or.inl rfl)
  intro k
  induction k with
  | zero =>
    intro t h ht
    refine ⟨t, ht, ?_⟩
    intro y hy hp _
    have e := R.step y hy
    rw [hp] at e
    have := R.bounded y
    omega
  | succ k ih =>
    intro t h ht
    by_cases he : ∃ y, y ≠ R.root ∧ R.parent y = t ∧ down y
    · obtain ⟨y, hy, hp, hd⟩ := he
      have e := R.step y hy
      rw [hp] at e
      exact ih y (by omega) (Or.inr hd)
    · exact ⟨t, ht, fun y hy hp hd => he ⟨y, hy, hp, hd⟩⟩

/-- The root has no edge above it. At each other node y the edge above y
is oriented down when its chosen component lies on the side below y. -/
theorem large_bag (R : Rooted T) (down : T → Prop)
    (bag sep below : T → Region V)
    (admissible : Region V → Prop)
    (active : Region V → Region V)
    (nonempty : ∀ A, admissible A → ∃ v, active A v)
    (avoids : ∀ A, admissible A → ∀ v, active A v → ¬ A v)
    (edge : ∀ y, y ≠ R.root → ∀ v, active (sep y) v → (down y ↔ below y v))
    (outside : ∀ t v, ¬ bag t v →
      (t ≠ R.root ∧ ¬ below t v) ∨
      (∃ y, y ≠ R.root ∧ R.parent y = t ∧ below y v))
    (up : ∀ t, t ≠ R.root → admissible (bag t) →
      Inside (active (bag t)) (active (sep t)))
    (child : ∀ t y, y ≠ R.root → R.parent y = t → admissible (bag t) →
      Inside (active (bag t)) (active (sep y))) :
    ∃ t, Sink R down t ∧ ¬ admissible (bag t) := by
  obtain ⟨t, ht⟩ := has_sink R down
  refine ⟨t, ht, ?_⟩
  intro small
  obtain ⟨v, hv⟩ := nonempty (bag t) small
  rcases outside t v (avoids (bag t) small v hv) with ⟨hne, hno⟩ | ⟨y, hy, hp, yes⟩
  · have hd := ht.1.resolve_left hne
    exact hno ((edge t hne v (up t hne small v hv)).mp hd)
  · exact ht.2 y hy hp ((edge y hy v (child t y hy hp small v hv)).mpr yes)

/-- If every further omission can choose a contained region, pay two units
of rank per step using a vertex which lowers every component by at least two. -/
theorem iterated_rank (family : Nat → Nat → Prop) (G : Nat)
    (base : ∀ r, family 0 r → G ≤ r)
    (drop : ∀ k r, family (k+1) r → ∃ s, family k s ∧ s+2 ≤ r) :
    ∀ k r, family k r → G + 2*k ≤ r := by
  intro k
  induction k with
  | zero => simpa using base
  | succ k ih =>
    intro r h
    obtain ⟨s, hs, p⟩ := drop k r h
    have := ih s hs
    omega

theorem central_four {G a b c d r : Nat}
    (ha : G ≤ a) (hb : G ≤ b) (hc : G ≤ c) (hd : G ≤ d) (hr : 5 ≤ r) :
    4*G + 5 ≤ a+b+c+d+r := by omega

theorem equality_floor {g t : Nat} (hg : 3 ≤ g)
    (h : 2*(g-2)^2 ≤ t^2 + g*t) : g-2 ≤ t := by
  by_cases good : g-2 ≤ t
  · exact good
  · let k := g-3
    have eq : g = k+3 := by unfold k; omega
    have ht : t ≤ k := by omega
    rw [eq, show k+3-2=k+1 by omega, Nat.pow_two, Nat.pow_two] at h
    have e1 := Nat.mul_le_mul ht ht
    have e2 := Nat.mul_le_mul_left (k+3) ht
    rw [Nat.add_mul k 1 (k+1), Nat.one_mul, Nat.mul_add k k 1, Nat.mul_one] at h
    rw [Nat.add_mul k 3 k] at e2
    omega

#print axioms equality_floor
#print axioms one_step
#print axioms survives
#print axioms has_sink
#print axioms large_bag
#print axioms iterated_rank
#print axioms central_four

end ActiveComponents
