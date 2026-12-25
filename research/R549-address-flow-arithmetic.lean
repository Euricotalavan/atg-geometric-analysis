import Lean

namespace R549AddressFlowArithmetic

universe u v

variable {I : Type u} {J : Type v}

/-- A chosen cyclic shift, iterated in its original direction.
This file concerns discrete arithmetic only, not the construction of a tree. -/
def walk (step : I → I) (i : I) : Nat → I
  | 0 => i
  | n + 1 => step (walk step i n)

theorem centered_walk
    (step : I → I) (X : I → J → Int) (j0 : J)
    (h : ∀ i j, X i j - X (step i) j = X i j0 - X (step i) j0)
    (i : I) (n : Nat) (j : J) :
    X (walk step i n) j - X (walk step i n) j0 = X i j - X i j0 := by
  induction n with
  | zero => rfl
  | succ n ih =>
      have hs := h (walk step i n) j
      change X (step (walk step i n)) j - X (step (walk step i n)) j0 =
        X i j - X i j0
      omega

/-- Connected first-coordinate shifts and independent differences force
integral row-plus-column separation. Connectivity is an explicit premise. -/
theorem address_separable
    (step : I → I) (X : I → J → Int) (i0 : I) (j0 : J)
    (h : ∀ i j, X i j - X (step i) j = X i j0 - X (step i) j0)
    (reach : ∀ i, ∃ n, walk step i n = i0) :
    ∃ (r : I → Int) (c : J → Int), ∀ i j, X i j = r i + c j := by
  refine ⟨(fun i => X i j0), (fun j => X i0 j - X i0 j0), ?_⟩
  intro i j
  rcases reach i with ⟨n, hn⟩
  have hc := centered_walk step X j0 h i n j
  rw [hn] at hc
  change X i j = X i j0 + (X i0 j - X i0 j0)
  omega

/-- Two distinct row potentials force a nonzero entry in every column
among those two rows. This is the local support assertion. -/
theorem distinct_rows_per_column
    (r : I → Int) (c : J → Int) (i i' : I) (h : r i ≠ r i') :
    ∀ j, r i + c j ≠ 0 ∨ r i' + c j ≠ 0 := by
  intro j
  by_cases hz : r i + c j = 0
  · right
    intro hz'
    omega
  · exact Or.inl hz

theorem constant_rows_nonzero_column
    (r : I → Int) (c : J → Int) (i0 : I) (j : J)
    (h : ∀ i, r i = r i0) (hn : r i0 + c j ≠ 0) :
    ∀ i, r i + c j ≠ 0 := by
  intro i
  rw [h i]
  exact hn

/-- A nonnegative separable array normalizes to nonnegative integer
potentials, using an actually selected minimum row in one column.
No finite cardinality formula or topological conclusion is formalized here. -/
theorem nonnegative_potentials
    (X : I → J → Int) (r : I → Int) (c : J → Int) (i0 : I) (j0 : J)
    (hsep : ∀ i j, X i j = r i + c j)
    (hx : ∀ i j, 0 ≤ X i j)
    (hmin : ∀ i, X i0 j0 ≤ X i j0) :
    ∃ (r' : I → Int) (c' : J → Int),
      (∀ i, 0 ≤ r' i) ∧ (∀ j, 0 ≤ c' j) ∧
      (∀ i j, X i j = r' i + c' j) := by
  refine ⟨(fun i => X i j0 - X i0 j0), (fun j => X i0 j), ?_, ?_, ?_⟩
  · intro i
    have hm := hmin i
    change 0 ≤ X i j0 - X i0 j0
    omega
  · intro j
    exact hx i0 j
  · intro i j
    have h1 := hsep i j
    have h2 := hsep i j0
    have h3 := hsep i0 j
    have h4 := hsep i0 j0
    change X i j = X i j0 - X i0 j0 + X i0 j
    omega

#print axioms centered_walk
#print axioms address_separable
#print axioms distinct_rows_per_column
#print axioms constant_rows_nonzero_column
#print axioms nonnegative_potentials

end R549AddressFlowArithmetic
