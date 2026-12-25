import Lean

/-!
R536: arithmetic-only checks for the enhanced lasso and the all-return
half-stem. No topology, graph recognition, or geometric occurrence is
formalized here.
-/

namespace ATGR536

theorem noRootedSupportCycle (t d ell : Nat)
    (positive : 0 < ell) (budget : d + ell ≤ t)
    (lasso : 2 * t ≤ 2 * d + ell) : False := by
  omega

theorem entireStemDepth (t depth used : Nat)
    (minimumDepth : t ≤ depth) (pathBound : depth ≤ used)
    (supportBudget : used ≤ t) : depth = t ∧ used = t := by
  omega

theorem equalityLassoBudget (n d ell : Nat)
    (minContact : n ≤ 2 * d + ell)
    (budget : 2 * d + ell ≤ n) : 2 * d + ell = n := by
  omega

#print axioms noRootedSupportCycle
#print axioms entireStemDepth
#print axioms equalityLassoBudget

end ATGR536
