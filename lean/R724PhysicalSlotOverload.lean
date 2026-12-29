import Std

/-
Finite slot-capacity certificate. Geometry must independently supply the
actual band occurrence IDs, allowed physical slot IDs, and injectivity.
This file proves only the finite impossibility implication.
-/
namespace ATG.SlotCapacity

private theorem nodup_length_le_cover {α : Type} [DecidableEq α]
    (xs ys : List α) (hn : xs.Nodup)
    (hs : ∀ x, x ∈ xs → x ∈ ys) : xs.length ≤ ys.length := by
  induction xs generalizing ys with
  | nil => simp
  | cons a xs ih =>
    have hm : a ∈ ys := hs a (by simp)
    have hnd := List.nodup_cons.mp hn
    have ht : ∀ x, x ∈ xs → x ∈ ys.erase a := by
      intro x hx
      have hne : x ≠ a := by
        intro h
        subst x
        exact hnd.1 hx
      apply (List.mem_erase_of_ne hne).2
      exact hs x (by simp [hx])
    have h := ih (ys.erase a) hnd.2 ht
    rw [List.length_erase_of_mem hm] at h
    have hp : 0 < ys.length := by
      cases ys with
      | nil => simp at hm
      | cons b bs => simp
    simp
    omega

private theorem map_nodup_of_injective_on {α β : Type} (xs : List α)
    (f : α → β) (hn : xs.Nodup)
    (hi : ∀ a, a ∈ xs → ∀ b, b ∈ xs → f a = f b → a = b) :
    (xs.map f).Nodup := by
  induction xs with
  | nil => simp
  | cons a xs ih =>
    rw [List.map_cons, List.nodup_cons]
    have hnd := List.nodup_cons.mp hn
    constructor
    · intro h
      obtain ⟨b, hb, he⟩ := List.mem_map.mp h
      have hab := hi b (by simp [hb]) a (by simp) he
      subst b
      exact hnd.1 hb
    · apply ih hnd.2
      intro x hx y hy h
      exact hi x (by simp [hx]) y (by simp [hy]) h

/-- A witnessed overloaded subset of distinct demands is impossible.
`slots` must cover every allowed slot of the indicated demands; duplicates
in `slots` only weaken the certificate. No matching converse is asserted. -/
theorem overload {Band Slot : Type} [DecidableEq Slot]
    (demands : List Band) (slots : List Slot)
    (allowed : Band → Slot → Prop)
    (nodup : demands.Nodup)
    (cover : ∀ b, b ∈ demands → ∀ s, allowed b s → s ∈ slots)
    (over : slots.length < demands.length) :
    ¬ ∃ f : Band → Slot,
      (∀ b, b ∈ demands → allowed b (f b)) ∧
      (∀ a, a ∈ demands → ∀ b, b ∈ demands → f a = f b → a = b) := by
  rintro ⟨f, hgood, hinj⟩
  have hnd := map_nodup_of_injective_on demands f nodup hinj
  have hs : ∀ x, x ∈ demands.map f → x ∈ slots := by
    intro x hx
    obtain ⟨b, hb, he⟩ := List.mem_map.mp hx
    rw [← he]
    exact cover b hb (f b) (hgood b hb)
  have h := nodup_length_le_cover (demands.map f) slots hnd hs
  simp at h
  omega

/-- R724's finite two-band, one genuine physical slot contradiction.
The actual geometry establishing the slot is outside this theorem. -/
theorem mixed_cap_terminal :
    ¬ ∃ f : Nat → Nat,
      (∀ b, b ∈ ([0, 1] : List Nat) → f b = 0) ∧
      (∀ a, a ∈ ([0, 1] : List Nat) → ∀ b, b ∈ ([0, 1] : List Nat) →
        f a = f b → a = b) := by
  apply overload [0, 1] [0] (fun _ s => s = 0)
  · decide
  · intro b hb s h; simp [h]
  · decide

/-- Distinct physical slot IDs permit both permutations. The theorem makes
no assertion about whether the two slots have equal projected endpoints. -/
theorem two_distinct_slot_fixtures :
    (∀ a b : Fin 2, a = b → a = b) ∧
    (∀ a b : Fin 2, (1 - a) = (1 - b) → a = b) := by
  decide

/-- A proper subset can overload even if the full demand and slot counts match. -/
theorem proper_subset_fixture :
    ¬ ∃ f : Nat → Nat,
      (∀ b, b ∈ ([0, 1, 2, 3] : List Nat) →
        if b = 3 then f b = 2 ∨ f b = 3 else f b = 0 ∨ f b = 1) ∧
      (∀ a, a ∈ ([0, 1, 2, 3] : List Nat) →
        ∀ b, b ∈ ([0, 1, 2, 3] : List Nat) → f a = f b → a = b) := by
  rintro ⟨f, hg, hi⟩
  have veto := overload ([0, 1, 2] : List Nat) ([0, 1] : List Nat)
    (fun _ s => s = 0 ∨ s = 1) (by decide)
    (by intro b hb s h; simpa [List.mem_cons] using h) (by decide)
  apply veto
  refine ⟨f, ?_, ?_⟩
  · intro b hb
    have hb3 : b ≠ 3 := by simp at hb; omega
    have hmem : b ∈ ([0, 1, 2, 3] : List Nat) := by simp at hb ⊢; omega
    simpa [hb3] using hg b hmem
  · intro a ha b hb h
    apply hi a (by simp at ha ⊢; omega) b (by simp at hb ⊢; omega) h

/-- A greedy choice can fail although the alternate assignment is valid. -/
theorem greedy_fixture :
    ∃ f : Fin 2 → Fin 2,
      (∀ b, b = 1 → f b = 0) ∧
      (∀ a b, f a = f b → a = b) := by
  refine ⟨fun b => 1 - b, ?_⟩
  decide

end ATG.SlotCapacity
#print axioms ATG.SlotCapacity.overload
#print axioms ATG.SlotCapacity.mixed_cap_terminal

#print axioms ATG.SlotCapacity.two_distinct_slot_fixtures
#print axioms ATG.SlotCapacity.proper_subset_fixture
#print axioms ATG.SlotCapacity.greedy_fixture
