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

/-! Arithmetic for zero-linking pairs and the odd-rank argument. -/

/-- With linking y = 0, the remaining two equations force the time
circle to be killed at X and the preferred longitude to be x times it. -/
theorem longitude_factor {x nX nK : Int} (hx : x ≠ 0)
    (cross_eq : x*nX = 0) (slope_eq : 0 = -1 - x*nK) :
    nX = 0 ∧ 1 + x*nK = 0 := by
  constructor
  · exact (Int.mul_eq_zero.mp cross_eq).resolve_left hx
  · omega

/-- Two nonzero opposite units give two regular caps. -/
theorem opposite_regular {x y nX nY nK : Int} (hx : UnitSign x)
    (hy : y = -x) (cross_eq : x*nX = y*nY)
    (slope_eq : y*nY = -1 - (x+y)*nK) :
    UnitSign nX ∧ UnitSign nY := by
  subst y
  rcases hx with a | a <;> rw [a] at cross_eq slope_eq <;>
    simp at cross_eq slope_eq <;> unfold UnitSign <;> omega

/-- Both possible pair factors have absolute value at least three.
Multiplying the numerator and denominator gives positive sign. -/
theorem leaf_pair_factor {w : Int} (hw : w = 2 ∨ w = -2) :
    (1+2*w ≤ -3 ∨ 3 ≤ 1+2*w) ∧ 0 < w*(1+2*w) := by
  rcases hw with a | a <;> rw [a] <;> decide

/-- At odd rank, a total drop of at least three saves one omission. -/
theorem drop_three {k : Nat} (h : 2 ≤ k) (rs : List Nat)
    (drop : rs.sum + 3 ≤ 2*k+1) : 1 + budget rs ≤ k-1 := by
  have hc := combine rs
  unfold cost at *
  omega

/-- Two nonempty lists of components, both of positive total rank. -/
theorem split_positive {k : Nat} (h : 2 ≤ k) (a b : List Nat)
    (ha : 0 < a.sum) (hb : 0 < b.sum) (ht : a.sum+b.sum ≤ 2*k-1) :
    1 + budget a + budget b ≤ k-1 := by
  have h1 := combine a
  have h2 := combine b
  unfold cost at *
  omega

/-- The even bank is untouched. The odd bank either loses rank or
splits in two parts of positive total rank. -/
theorem odd_bridge {a b : Nat} (ha : 1 ≤ a) (hb : 1 ≤ b) (u v : List Nat)
    (cut : u.sum+v.sum ≤ 2*b ∨
      (0 < u.sum ∧ 0 < v.sum ∧ u.sum+v.sum ≤ 2*b+1)) :
    1 + cost (2*a) + budget u + budget v ≤ a+b-1 := by
  have h1 := combine u
  have h2 := combine v
  unfold cost at *
  omega

#print axioms longitude_factor
#print axioms opposite_regular
#print axioms leaf_pair_factor
#print axioms drop_three
#print axioms split_positive
#print axioms odd_bridge

end ClaspPivot
