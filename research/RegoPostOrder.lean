import Std

/-!
Predecessor clauses in the post order test. Clauses and sites need not
be finite for the obstruction argument. A finite prefix of placements is
covered by the corresponding stage. The numerical lemma uses integer
bounds (clear rational denominators and translate before applying it).
Neither argument asserts the existence of any geometric post.
-/

namespace RegoPostOrder
variable {V : Type}

abbrev Rules (V : Type) := V → (V → Prop) → Prop

def Legal (C : Rules V) (rank : V → Nat) : Prop :=
  ∀ v c, C v c → ∃ w, c w ∧ rank w < rank v

def Blocked (C : Rules V) (R : V → Prop) : Prop :=
  ∀ v, R v → ∃ c, C v c ∧ ∀ w, c w → R w

def Stage (C : Rules V) : Nat → V → Prop
  | 0 => fun _ => False
  | n+1 => fun v => ∀ c, C v c → ∃ w, c w ∧ Stage C n w

variable {C : Rules V} {rank : V → Nat} {R S : V → Prop}

theorem legal_builds (ok : Legal C rank) (n : Nat) :
    ∀ v, rank v < n → Stage C n v := by
  induction n with
  | zero =>
    intro v h
    exact (Nat.not_lt_zero _ h).elim
  | succ n ih =>
    intro v h c rule
    obtain ⟨w, hw, lt⟩ := ok v c rule
    exact ⟨w, hw, ih w (Nat.lt_of_lt_of_le lt (Nat.le_of_lt_succ h))⟩

theorem blocked_never (stuck : Blocked C R) (n : Nat) :
    ∀ v, R v → ¬Stage C n v := by
  induction n with
  | zero => exact fun _ _ h => h
  | succ n ih =>
    intro v hv step
    obtain ⟨c, hc, inside⟩ := stuck v hv
    obtain ⟨w, hw, prev⟩ := step c hc
    exact ih w (inside w hw) prev

theorem no_order (stuck : Blocked C R) (someSite : ∃ v, R v)
    (order : V → Nat) : ¬Legal C order := by
  intro ok
  obtain ⟨v, hv⟩ := someSite
  exact blocked_never stuck (order v + 1) v hv
    (legal_builds ok _ v (Nat.lt_succ_self _))

def Terminal (C : Rules V) (R : V → Prop) : Prop :=
  Blocked C R ∧ ∀ v, R v ∨ ∃ n, Stage C n v

theorem contains_blocked (done : Terminal C R) (stuck : Blocked C S)
    (v : V) (hv : S v) : R v := by
  rcases done.2 v with yes | ⟨n, hn⟩
  · exact yes
  exact (blocked_never stuck n v hv hn).elim

theorem same_remainder (first : Terminal C R) (second : Terminal C S)
    (v : V) : R v ↔ S v :=
  ⟨contains_blocked second first.1 v, contains_blocked first second.1 v⟩

#print axioms no_order
#print axioms same_remainder

/-- B v is the maximum of the lower endpoints up to and including v. -/
structure Prefix (r lo B : V → Nat) : Prop where
  dominates : ∀ v w, r w ≤ r v → lo w ≤ B v
  attained : ∀ v, ∃ w, r w ≤ r v ∧ B v = lo w

/-- A strict ranking, with each rank below n and every earlier lower
endpoint strictly below every later upper endpoint. -/
structure Bounds (r lo hi : V → Nat) (n : Nat) : Prop where
  distinct : ∀ v w, r v = r w → v = w
  small : ∀ v, r v < n
  valid : ∀ v, lo v ≤ hi v
  gaps : ∀ v w, r v < r w → lo v < hi w

variable {r lo hi B : V → Nat} {n : Nat}

def offset (r lo hi : V → Nat) (v : V) : Nat :=
  if lo v = hi v then 0 else r v + 1

def height (r lo hi B : V → Nat) (n : Nat) (v : V) : Nat :=
  (n+1) * B v + offset r lo hi v

private theorem peak_bounds (b : Bounds r lo hi n) (p : Prefix r lo B) (v : V) :
    lo v ≤ B v ∧ (B v = lo v ∨ B v < hi v) := by
  refine ⟨p.dominates v v (Nat.le_refl _), ?_⟩
  obtain ⟨w, hw, eq⟩ := p.attained v
  rcases Nat.lt_or_eq_of_le hw with h | h
  · exact Or.inr (eq.symm ▸ b.gaps w v h : B v < hi v)
  · rw [b.distinct w v h] at eq
    exact Or.inl eq

private theorem below (b : Bounds r lo hi n) (v : V) {x : Nat}
    (lt : B v < x) : height r lo hi B n v < (n+1) * x := by
  have small : offset r lo hi v < n+1 := by
    unfold offset
    split
    · exact Nat.zero_lt_succ _
    · exact Nat.succ_lt_succ (b.small v)
  have next := Nat.mul_le_mul_left (n+1) (Nat.succ_le_of_lt lt)
  rw [Nat.mul_succ] at next
  exact Nat.lt_of_lt_of_le (Nat.add_lt_add_left small _) next

theorem height_in_bounds (b : Bounds r lo hi n) (p : Prefix r lo B) (v : V) :
    (lo v = hi v → height r lo hi B n v = (n+1) * lo v) ∧
    (lo v < hi v → (n+1) * lo v < height r lo hi B n v ∧
                       height r lo hi B n v < (n+1) * hi v) := by
  obtain ⟨base, casesB⟩ := peak_bounds b p v
  constructor
  · intro fix
    have eq : B v = lo v := by
      rcases casesB with h | h
      · exact h
      · rw [← fix] at h
        exact (Nat.not_lt_of_ge base h).elim
    unfold height offset
    rw [if_pos fix, Nat.add_zero, eq]
  · intro gap
    constructor
    · unfold height offset
      rw [if_neg (Nat.ne_of_lt gap)]
      exact Nat.lt_of_le_of_lt (Nat.mul_le_mul_left (n+1) base)
        (Nat.lt_add_of_pos_right (Nat.zero_lt_succ _))
    · apply below b
      rcases casesB with h | h
      · rwa [h]
      exact h

theorem height_strict (b : Bounds r lo hi n) (p : Prefix r lo B)
    {v w : V} (lt : r v < r w) :
    height r lo hi B n v < height r lo hi B n w := by
  obtain ⟨u, le, eq⟩ := p.attained v
  have before := Nat.lt_of_le_of_lt le lt
  have mono : B v ≤ B w := by
    rw [eq]
    exact p.dominates w u (Nat.le_of_lt before)
  rcases Nat.lt_or_eq_of_le mono with gap | tie
  · exact Nat.lt_of_lt_of_le (below b v gap) (Nat.le_add_right _ _)
  have free : lo w ≠ hi w := by
    intro fixed
    have bad := b.gaps u w before
    rw [← fixed, ← eq, tie] at bad
    exact Nat.not_lt_of_ge (p.dominates w w (Nat.le_refl _)) bad
  unfold height offset
  rw [tie, if_neg free]
  apply Nat.add_lt_add_left
  split
  · exact Nat.zero_lt_succ _
  exact Nat.succ_lt_succ lt

#print axioms height_in_bounds
#print axioms height_strict

end RegoPostOrder
