import Std

/-!
Arithmetic used in the local page surgeries and the omission bound.
The strip repair, disk transfers, and existence of a suitable graph
vertex are separate geometric or combinatorial arguments.
-/

namespace ClaspPivot

def UnitSign (e : Int) : Prop := e = 1 ∨ e = -1

/-- Signed contribution of the auxiliary twist and the two unit moves
to an entry of the surviving matrix. The coefficient on u is a, that
on v is b. The intermediate comparison replaces b by η. -/
def moves (a b η e x y z w : Int) : Int :=
  (b-η)*x*z - η*y*w + (η-a)*(x-η*e*y)*(z-η*e*w)

/-- The zero case allows every integral b. -/
theorem zero_pair (b η e x y z w : Int) (hs : UnitSign η) (he : UnitSign e) :
    moves 0 b η e x y z w = b*x*z - e*(x*w+y*z) := by
  rcases hs with h | h <;> rcases he with k | k <;> rw [h, k] <;>
    simp [moves, Int.mul_sub, Int.sub_mul, Int.mul_add, Int.add_mul,
      Int.neg_mul, Int.mul_neg, Int.mul_assoc] <;> omega

/-- The product-two case has v a unit and u twice that unit. -/
theorem product_two (η e x y z w : Int) (hs : UnitSign η) (he : UnitSign e) :
    moves (2*η) η η e x y z w =
      -(η*x*z) + e*(x*w+y*z) - (2*η)*y*w := by
  rcases hs with h | h <;> rcases he with k | k <;> rw [h, k] <;>
    simp [moves, Int.mul_sub, Int.sub_mul, Int.mul_add, Int.add_mul,
      Int.neg_mul, Int.mul_neg, Int.mul_assoc] <;> omega

/-- A single physical contact at either disk leaves a signed unit or
zero at the remaining pivot. This is only the signed entry. -/
theorem next_entry {x y η e : Int} (hs : UnitSign η) (he : UnitSign e)
    (alone : (x = 0 ∧ -1 ≤ y ∧ y ≤ 1) ∨ (y = 0 ∧ -1 ≤ x ∧ x ≤ 1)) :
    -1 ≤ x-η*e*y ∧ x-η*e*y ≤ 1 := by
  rcases hs with h | h <;> rcases he with k | k <;> rw [h, k] <;> omega

def cost (r : Nat) : Nat := (r-1)/2

def budget : List Nat → Nat
  | [] => 0
  | r :: rest => cost r + budget rest

theorem combine (rs : List Nat) : budget rs ≤ cost rs.sum := by
  induction rs with
  | nil => exact Nat.le_refl _
  | cons r rs ih =>
    rw [budget, List.sum_cons]
    unfold cost at *
    omega

theorem spend_one {r : Nat} (rs : List Nat) (hr : 3 ≤ r)
    (decrease : rs.sum + 2 ≤ r) : 1 + budget rs ≤ cost r := by
  have h := combine rs
  unfold cost at *
  omega

theorem through_eight {r : Nat} (h : r ≤ 8) : cost r ≤ 3 := by
  unfold cost
  omega

#print axioms zero_pair
#print axioms product_two
#print axioms next_entry
#print axioms combine
#print axioms spend_one
#print axioms through_eight

end ClaspPivot
