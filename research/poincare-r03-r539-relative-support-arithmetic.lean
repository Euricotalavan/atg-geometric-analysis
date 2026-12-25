import Std

/-! R539: finite matrix and arithmetic checks only. These do not formalize
the actual 3-manifolds, induced Alexander modules, or surgery theorem. -/
namespace R539Checks
structure Mat2 where
  a : Nat
  b : Nat
  c : Nat
  d : Nat
  deriving DecidableEq

def mul (x y : Mat2) : Mat2 :=
  ⟨(x.a*y.a+x.b*y.c)%3, (x.a*y.b+x.b*y.d)%3,
   (x.c*y.a+x.d*y.c)%3, (x.c*y.b+x.d*y.d)%3⟩
def neg (x : Mat2) : Mat2 :=
  ⟨(3-x.a%3)%3, (3-x.b%3)%3, (3-x.c%3)%3, (3-x.d%3)%3⟩
def X : Mat2 := ⟨0,1,2,0⟩
def Y : Mat2 := ⟨1,1,1,2⟩
def negI : Mat2 := ⟨2,0,0,2⟩

theorem x_square : mul X X = negI := by decide
theorem y_square : mul Y Y = negI := by decide
theorem anticommute : mul X Y = neg (mul Y X) := by decide
theorem commutator : mul (mul (mul X Y) (neg X)) (neg Y) = negI := by decide
theorem support_bound (m t : Nat) (h : 2*m ≤ 2*t) : m ≤ t := by omega

#print axioms x_square
#print axioms y_square
#print axioms anticommute
#print axioms commutator
#print axioms support_bound
end R539Checks
