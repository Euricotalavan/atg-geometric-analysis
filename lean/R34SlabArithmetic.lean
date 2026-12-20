import Std

namespace R34SlabArithmetic

theorem half_slab_index {lo hi k : Int} :
    (2*lo < 2*k+3 ∧ 2*k+1 ≤ 2*hi) ↔ lo-1 ≤ k ∧ k ≤ hi-1 := by
  constructor <;> intro h <;> rcases h with ⟨a,b⟩ <;> constructor <;> omega

-- Enumerate shifted indices j=k+1 common to two inclusive ranges.
def overlap (lo hi lo' hi' : Nat) : List Nat :=
  let start := max lo lo'
  (List.range (min hi hi' + 1 - start)).map (fun j => start + j)

theorem four_overlap_profile {p q : Nat} (hpq : p ≤ q) :
    (overlap 0 p 0 q).length = p+1 ∧
    (overlap q (p+q) p (p+q)).length = p+1 ∧
    overlap 0 p p (p+q) = [p] ∧
    overlap q (p+q) 0 q = [q] := by
  have hp : p ≤ p+q := by omega
  have hq : q ≤ p+q := by omega
  have pd : p+1-p = 1 := by omega
  have qd : q+1-q = 1 := by omega
  refine ⟨?_, ?_, ?_, ?_⟩
  · simp [overlap, Nat.min_eq_left hpq]
  · simp only [overlap, List.length_map, List.length_range,
      Nat.min_self, Nat.max_eq_left hpq]
    omega
  · unfold overlap
    rw [Nat.max_eq_right (Nat.zero_le p), Nat.min_eq_left hp]
    change (List.range (p+1-p)).map (fun j => p+j) = [p]
    rw [pd] <;> rfl
  · unfold overlap
    rw [Nat.max_eq_left (Nat.zero_le q), Nat.min_eq_right hq]
    change (List.range (q+1-q)).map (fun j => q+j) = [q]
    rw [qd] <;> rfl

theorem corner_order {p q : Int} (hp : 0 < p) (hpq : p < q) :
    (-1 : Int) < p-1 ∧ p-1 < q-1 ∧ q-1 < p+q-1 := by
  refine ⟨?_, ?_, ?_⟩ <;> omega

abbrev Corner := Bool × Bool
abbrev Neck := Bool × Corner

def corners : List Corner := [(false,false),(true,false),(false,true),(true,true)]
def minus (c : Corner) : Bool := c.1 == c.2

def glue (u : Neck) : Neck := (!u.1, (!u.2.1,!u.2.2))

def neckOK : Bool :=
  [false,true].all (fun s => corners.all (fun c =>
    let v := glue (s,c)
    (v.1 != s) && (minus v.2 == minus c) && (glue v == (s,c))))

def removed : Nat × Nat :=
  ((corners.filter minus).length, (corners.filter (fun c => !(minus c))).length)

theorem neck_sign_census : neckOK = true ∧ removed = (2,2) :=
  ⟨by decide, by decide⟩

def capSigned (p q : Nat) : Nat × Nat :=
  ((overlap 0 p 0 q).length + (overlap q (p+q) p (p+q)).length,
   (overlap 0 p p (p+q)).length + (overlap q (p+q) 0 q).length)

private theorem cap_signed_tally {p q : Nat} (hpq : p ≤ q) :
    capSigned p q = ((p+1)+(p+1),2) := by
  rcases four_overlap_profile hpq with ⟨a,b,c,d⟩
  rw [capSigned,a,b,c,d] <;> simp

def familyCounts (m : Nat) : (Nat × Nat) × Nat × Nat :=
  let l := capSigned 2 (2*m+1)
  let r := capSigned 3 (3*m+1)
  let nMinus := l.1+r.1-removed.1
  let nPlus := l.2+r.2-removed.2
  ((nMinus,nPlus), nMinus+nPlus, 2*(nMinus+nPlus))

theorem family_counts {m : Nat} (hm : 2 ≤ m) :
    familyCounts m = ((12,2),14,28) := by
  have hl := cap_signed_tally (p := 2) (q := 2*m+1) (by omega)
  have hr := cap_signed_tally (p := 3) (q := 3*m+1) (by omega)
  simp [familyCounts, hl, hr, neck_sign_census.2]

#print axioms half_slab_index
#print axioms four_overlap_profile
#print axioms corner_order
#print axioms neck_sign_census
#print axioms family_counts
end R34SlabArithmetic
