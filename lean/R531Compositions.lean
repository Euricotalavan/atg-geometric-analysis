import Lean

namespace ATG.FiniteComposition

def increments : Nat → Nat → List (List Nat)
  | 0, n => if n = 0 then [[]] else []
  | k+1, n => (List.range (n+1)).flatMap fun x =>
      (increments k (n-x)).map fun tail => x :: tail

-- Exact exhaustive lists of ordered nonnegative integer compositions.
theorem membership_iff (k n : Nat) (xs : List Nat) :
    xs ∈ increments k n ↔ xs.length = k ∧ xs.sum = n := by
  induction k generalizing n xs with
  | zero =>
    cases xs <;> simp [increments] <;> omega
  | succ k ih =>
    cases xs with
    | nil =>
      simp [increments, List.mem_flatMap, List.mem_map]
    | cons x xs =>
      simp only [increments, List.mem_flatMap, List.mem_range, List.mem_map, List.cons.injEq, List.length_cons, List.sum_cons]
      constructor
      · rintro ⟨j, hj, ys, hy, h1, h2⟩
        subst j
        subst ys
        have hh := (ih (n-x) xs).mp hy
        omega
      · intro h
        have hx : x < n+1 := by omega
        have hy : xs ∈ increments k (n-x) := (ih (n-x) xs).mpr (by omega)
        exact ⟨x, hx, xs, hy, rfl, rfl⟩

#print axioms membership_iff

end ATG.FiniteComposition
