import Std

/-!
Arithmetic of the four possible axes in a pure ordinary planar presentation.
The three by three surgery matrix at axis 0 has diagonal a,b,c and upper
triangle x,y,z in order 12,13,23. All inputs (including negative entries)
are arbitrary integers. No finite search and no native evaluation are used.
-/

namespace FiberedAxis

def det (a b c x y z : Int) : Int :=
  a*b*c + 2*x*y*z - a*z*z - b*y*y - c*x*x

/-- Sum of the off-diagonal entries above the diagonal, after changing
to the first inner vertex as axis. x,y meet it and z is opposite it. -/
def change (a x y z : Int) : Int := (a-x) + (a-y) + (z-x-y+a)

theorem difference (a x y z : Int) :
    change a x y z - (x+y+z) = 3*(a-x-y) := by
  unfold change
  omega

theorem adjugate (a b c x y z : Int) :
    det a b c x y z = (b*c-z*z)*(a+x+y) +
      (y*z-c*x)*(b+x+z) + (x*z-b*y)*(c+y+z) := by
  unfold det
  rw [show 2*x = x+x by omega]
  simp only [Int.sub_mul, Int.add_mul, Int.mul_sub, Int.mul_add,
             Int.mul_assoc, Int.mul_left_comm, Int.mul_comm]
  omega

theorem even_product (u v : Int) (h : v % 2 = 0) : u*v % 2 = 0 := by
  rw [Int.mul_emod, h]
  simp

theorem even_rows (a b c x y z : Int)
    (ha : (a+x+y)%2 = 0) (hb : (b+x+z)%2 = 0) (hc : (c+y+z)%2 = 0) :
    det a b c x y z % 2 = 0 := by
  rw [adjugate]
  have ea := even_product (b*c-z*z) _ ha
  have eb := even_product (y*z-c*x) _ hb
  have ec := even_product (x*z-b*y) _ hc
  omega

theorem row_test (a x y z : Int)
    (h : change a x y z % 2 = (x+y+z)%2) : (a+x+y)%2 = 0 := by
  have step := difference a x y z
  omega

theorem abs_parity (u v : Int) (n : Nat)
    (hu : n = 4*u.natAbs) (hv : n = 4*v.natAbs) : u%2 = v%2 := by
  omega

/-- Odd determinant alone forces two distinct parities. -/
theorem different_parity (a b c x y z : Int) (h : det a b c x y z % 2 = 1) :
    change a x y z % 2 ≠ (x+y+z)%2 ∨
    change b x z y % 2 ≠ (x+y+z)%2 ∨
    change c y z x % 2 ≠ (x+y+z)%2 := by
  by_cases ha : change a x y z % 2 = (x+y+z)%2
  · by_cases hb : change b x z y % 2 = (x+y+z)%2
    · right
      right
      intro hc
      have ea := row_test a x y z ha
      have eb := row_test b x z y (hb.trans (by rw [Int.add_right_comm]))
      have ec := row_test c y z x (hc.trans (by rw [Int.add_comm (y+z), Int.add_assoc]))
      have bad := even_rows a b c x y z ea eb ec
      omega
    · exact .inr (.inl hb)
  · exact .inl ha

/-- An index step staying put or moving forward cyclically leaves a
nonzero C3 syllable between the two adjacent order-two letters. -/
theorem no_cancellation (i j : Int)
    (h : (j-i)%3 = 0 ∨ (j-i)%3 = 1) :
    ((i-2)+(1-j))%3 ≠ 0 := by omega

/-- Application with the geometric alternative as input. For any axis
whose closure fails to fiber, the cyclically reduced length in C2 * C3
is four times the absolute half-exponent. -/
theorem one_fibers (a b c x y z : Int) (h : det a b c x y z % 2 = 1)
    (length : Nat) (f0 f1 f2 f3 : Prop)
    (l0 : ¬f0 → length = 4*(x+y+z).natAbs)
    (l1 : ¬f1 → length = 4*(change a x y z).natAbs)
    (l2 : ¬f2 → length = 4*(change b x z y).natAbs)
    (l3 : ¬f3 → length = 4*(change c y z x).natAbs) :
    f0 ∨ f1 ∨ f2 ∨ f3 := by
  apply Classical.byContradiction
  intro none
  have e0 := l0 fun p => none (.inl p)
  have e1 := l1 fun p => none (.inr (.inl p))
  have e2 := l2 fun p => none (.inr (.inr (.inl p)))
  have e3 := l3 fun p => none (.inr (.inr (.inr p)))
  rcases different_parity a b c x y z h with d | d | d
  · exact d (abs_parity _ _ _ e1 e0)
  · exact d (abs_parity _ _ _ e2 e0)
  · exact d (abs_parity _ _ _ e3 e0)

#print axioms difference
#print axioms adjugate
#print axioms even_product
#print axioms even_rows
#print axioms row_test
#print axioms abs_parity
#print axioms different_parity
#print axioms no_cancellation
#print axioms one_fibers

end FiberedAxis
