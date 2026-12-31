import Std

/-!
Numerical statements for the rational two-core move. We compare
the counts of weights below increasing thresholds. For lists of
equal length the first increase of a cumulative count corresponds
to a lexicographic decrease of the sorted list of weights.
-/

namespace RationalHopfPairs

theorem nearest (L : Int) {w : Nat} (h : 0 < w) :
    ∃ b : Int, 2 * (L + b*w).natAbs ≤ w := by
  let d := L / (w : Int)
  let r := L % (w : Int)
  have hw : 0 < (w : Int) := by omega
  have h0 : 0 ≤ r := Int.emod_nonneg L (by omega)
  have h1 : r < (w : Int) := Int.emod_lt_of_pos L hw
  have h2 : (w : Int)*d + r = L := Int.ediv_add_emod L w
  by_cases h3 : 2*r ≤ w
  · refine ⟨-d, ?_⟩
    rw [Int.neg_mul, Int.mul_comm d]
    omega
  · refine ⟨-d-1, ?_⟩
    rw [Int.sub_mul, Int.neg_mul, Int.mul_comm d, Int.one_mul]
    omega

def upto (t : Nat) (xs : List Nat) := xs.countP (fun x => decide (x ≤ t))

def improves (old new : List Nat) : Prop :=
  ∃ t, (∀ s, s < t → upto s old = upto s new) ∧ upto t old < upto t new

theorem smaller_entry {u v a b : Nat} (h : a < u) (k : a < v)
    (xs : List Nat) : improves (u :: v :: xs) (a :: b :: xs) := by
  refine ⟨min a b, ?_, ?_⟩
  · intro s hs
    have su : ¬ u ≤ s := by omega
    have sv : ¬ v ≤ s := by omega
    have sa : ¬ a ≤ s := by omega
    have sb : ¬ b ≤ s := by omega
    simp [upto, List.countP_cons, su, sv, sa, sb]
  · have hu : ¬ u ≤ min a b := by omega
    have hv : ¬ v ≤ min a b := by omega
    simp only [upto, List.countP_cons, decide_eq_true_eq, if_neg hu, if_neg hv]
    split <;> split <;> omega

theorem arbitrary_second_weight (L : Int) {u v : Nat}
    (hu : 0 < u) (hv : u ≤ v) (z : Nat) (xs : List Nat) :
    ∃ b : Int, improves (u :: v :: xs) ((L+b*u).natAbs :: z :: xs) := by
  obtain ⟨b, hb⟩ := nearest L hu
  exact ⟨b, smaller_entry (by omega) (by omega) xs⟩

theorem gap (L : Int) {u v : Nat} (hu : 0 < u) (z : Nat) (xs : List Nat)
    (stable : ∀ b : Int,
      ¬ improves (u :: v :: xs) ((L+b*u).natAbs :: z :: xs)) :
    2*v ≤ u := by
  obtain ⟨b, hb⟩ := nearest L hu
  by_cases h : 2*v ≤ u
  · exact h
  · exact False.elim (stable b (smaller_entry (by omega) (by omega) xs))

theorem shear_zero (b x y s : Int) (hs : s*s = 1) :
    b * (s*y) + s * (s*x - b*y) = x ∧ s * (s*y) = y := by
  rw [Int.mul_sub, ← Int.mul_assoc s s, ← Int.mul_assoc s s, hs,
    Int.one_mul, Int.one_mul, ← Int.mul_assoc s b, Int.mul_comm s b, Int.mul_assoc]
  omega

#print axioms nearest
#print axioms smaller_entry
#print axioms arbitrary_second_weight
#print axioms gap
#print axioms shear_zero
end RationalHopfPairs
