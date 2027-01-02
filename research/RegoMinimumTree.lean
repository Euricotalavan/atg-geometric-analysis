import Std

/-!
The graph lemma behind the forest of minima. A vertex may be a component
of a critical level or a subdivision vertex. Hypotheses on labels say
that they return a reachable sink of smallest height. All thresholds are
ranks of levels. The realization of a graph path by disjoint arcs on a
surface is a separate geometric argument.
-/

namespace RegoTree
variable {V : Type}

inductive Walk (e : V → V → Prop) : V → V → Prop
  | stay (x : V) : Walk e x x
  | step {x y z : V} : e x y → Walk e y z → Walk e x z

def Sink (e : V → V → Prop) (x : V) : Prop := ∀ y, ¬ e x y

structure Labels (e : V → V → Prop) (h : V → Nat) (L : V → V) : Prop where
  down : ∀ {x y}, e x y → h y < h x
  ends : ∀ x, Sink e (L x)
  lands : ∀ x, Walk e x (L x)
  best : ∀ {x m}, Walk e x m → Sink e m → L x = m ∨ h (L x) < h m

variable {e : V → V → Prop} {h : V → Nat} {L : V → V}

/-- Existence of a point at or below the height cap from which both
the chosen minimum and some strictly lower minimum can be reached. -/
def Common (e : V → V → Prop) (h : V → Nat) (m : V) (cap : Nat) : Prop :=
  ∃ x b, h x ≤ cap ∧ Walk e x m ∧ Sink e b ∧ h b < h m ∧ Walk e x b

/-- The local edge test uses only the labels at the two endpoints. -/
def Fork (e : V → V → Prop) (h : V → Nat) (L : V → V) (m : V) (cap : Nat) : Prop :=
  ∃ x y, h x ≤ cap ∧ e x y ∧ L y = m ∧ h (L x) < h m

private theorem sinkWalk {a b : V} (s : Sink e a) (w : Walk e a b) : b = a := by
  cases w with
  | stay => rfl
  | step edge _ => exact (s _ edge).elim

private theorem findEdge (p : Labels e h L) {x m : V}
    (path : Walk e x m) (last : Sink e m) (low : h (L x) < h m) :
    Fork e h L m (h x) := by
  induction path with
  | stay z =>
    rw [sinkWalk last (p.lands z)] at low
    exact (Nat.lt_irrefl _ low).elim
  | @step x y z edge rest ih =>
    rcases p.best rest last with eq|smaller
    · exact ⟨x, y, Nat.le_refl _, edge, eq, low⟩
    obtain ⟨a, b, ha, hab, hb, lt⟩ := ih last smaller
    exact ⟨a, b, Nat.le_trans ha (Nat.le_of_lt (p.down edge)), hab, hb, lt⟩

/-- Equivalence at every level, hence also at the first possible peak. -/
theorem common_iff_fork (p : Labels e h L) {m : V} (last : Sink e m)
    (cap : Nat) : Common e h m cap ↔ Fork e h L m cap := by
  constructor
  · rintro ⟨x, b, hx, xm, sb, lt, xb⟩
    have low : h (L x) < h m := by
      rcases p.best xb sb with eq|smaller
      · rw [eq]
        exact lt
      exact Nat.lt_trans smaller lt
    obtain ⟨a, c, ha, edge, eq, ht⟩ := findEdge p xm last low
    exact ⟨a, c, Nat.le_trans ha hx, edge, eq, ht⟩
  · rintro ⟨x, y, hx, edge, rfl, lt⟩
    exact ⟨x, L x, hx, .step edge (p.lands y), p.ends x, lt, p.lands x⟩

theorem noReturn {parent : V → V → Prop}
    (dec : ∀ {a b}, parent a b → h b < h a)
    {x y : V} (start : parent x y) (back : Walk parent y x) : False := by
  have weak : ∀ {a b}, Walk parent a b → h b ≤ h a := by
    intro a b path
    induction path with
    | stay => exact Nat.le_refl _
    | step edge _ ih => exact Nat.le_trans ih (Nat.le_of_lt (dec edge))
  exact (Nat.not_le_of_gt (dec start)) (weak back)

#print axioms common_iff_fork
#print axioms noReturn
end RegoTree
