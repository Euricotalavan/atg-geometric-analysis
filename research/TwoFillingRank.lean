import Std

/-!
Numerical steps for the two-filling bound. Topological inputs and
dimension formulas are proved or cited in the accompanying note.
-/

namespace TwoFillingRank

/-- For an arrow with ordered endpoints i < j in [-N,N], the two
outgoing bends include it at s ≤ i and s ≥ j respectively. -/
theorem oneArrow (i j N : Int) (h₁ : -N ≤ i) (h₂ : i < j) (h₃ : j ≤ N) :
    0 ≤ i + N + 1 ∧ 0 ≤ N - j + 1 ∧ 0 ≤ j - i - 1 ∧
    (i + N + 1) + (N - j + 1) + (j - i - 1) = 2*N + 1 := by
  omega

/-- Nearest rank bounds from the two intervals, after writing nR = x
and mR = y. This includes m = 0. -/
theorem tails (left right x y E r : Int)
    (h : 2*E = left + right - 2*x)
    (hl : left ≤ r + (x + y)) (hr : right ≤ r + (x - y)) :
    E ≤ r := by
  omega

/-- Exact defect identity (4), nonnegativity and its equality case.
c is the total knot rank, R the ambient rank, and r the other rank. -/
theorem defect (c R r E a b k α β A B L u : Int)
    (hodd : c % 2 = 1)
    (hα : k ≤ α) (hβ : k ≤ β) (hA : α ≤ A) (hB : β ≤ B)
    (hL : 0 ≤ L) (hu : 0 ≤ u)
    (kernel : u = c - 2*(a+b) + α + β + 2*k)
    (arrows : E = c - R - a - b + L + A + B)
    (upper : E ≤ r) :
    2*R + 2*E - c = u + (α-k) + (β-k) + 2*(L + (A-α) + (B-β)) ∧
    c ≤ 2*R + 2*r - 1 ∧
    (c = 2*R + 2*r - 1 → E = r ∧ L = 0 ∧ A = α ∧ B = β) := by
  omega

end TwoFillingRank
