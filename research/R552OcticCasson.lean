import Std.Tactic

namespace R552OcticCasson

-- The signs at the three nontrivial character testers are left unknown.
-- hZ0 and hZ1 are the rational and sqrt(2) coefficients at exp(pi*i/4).
theorem octicRegister
    (c0 a1 a2 a3 a4 s u v : Int)
    (hs : s = -1 ∨ s = 1)
    (hu : u = -1 ∨ u = 1)
    (hv : v = -1 ∨ v = 1)
    (hOne : c0 + 2*a1 + 2*a2 + 2*a3 + 2*a4 = 1)
    (hI : c0 - 2*a2 + 2*a4 = u)
    (hNeg : c0 - 2*a1 + 2*a2 - 2*a3 + 2*a4 = v)
    (hZ0 : c0 - 2*a4 = 3*s)
    (hZ1 : a1 - a3 = -2*s) :
    c0 = -1 ∧ a1 = 1 ∧ a2 = 0 ∧ a3 = -1 ∧ a4 = 1 := by
  rcases hs with hs | hs <;>
    rcases hu with hu | hu <;>
    rcases hv with hv | hv <;> omega

private theorem squareStep (i h : Int) :
    (i + 8*h) * (i + 8*h) = i*i + 16*(i*h+4*(h*h)) := by
  simp only [Int.add_mul, Int.mul_add, Int.mul_assoc]
  rw [Int.mul_comm h i, Int.mul_left_comm i 8 h,
      Int.mul_left_comm h 8 h]
  omega

-- A signed residue class modulo eight determines its squared weight modulo sixteen.
theorem octicSquareResidue (k i h : Int)
    (hk : k = i + 8*h ∨ k = -i + 8*h) :
    (k*k) % 16 = (i*i) % 16 := by
  rcases hk with hk | hk
  · rw [hk, squareStep]
    omega
  · rw [hk, squareStep]
    simp only [Int.neg_mul, Int.mul_neg, Int.neg_neg]
    omega

-- Once the squared-weight residue-class summation has supplied hWeight,
-- the genuine half-derivative residue is forced by the register.
theorem octicHalfDerivativeResidue
    (a1 a2 a3 a4 A k : Int)
    (h1 : a1 = 1) (h2 : a2 = 0) (h3 : a3 = -1) (h4 : a4 = 1)
    (hWeight : A = a1 + 4*a2 + 9*a3 + 16*a4 + 16*k) :
    A % 16 = 8 := by
  omega

-- Multiplying the two possible nonzero lens-orientation discrepancies by 16
-- cannot give an even integer (as an element of (1/8)Z would).
theorem noOppositeOrientationDifference (k : Int) :
    2*k ≠ 7 ∧ 2*k ≠ -7 := by
  omega

-- A = Delta''(1)/2 and A = -r*lambda after oriented lens cancellation.
theorem oddCassonFromOcticResidue
    (A r lam : Int) (hr : r = 8 ∨ r = -8)
    (hA : A % 16 = 8) (hSurgery : A = -r*lam) :
    lam % 2 = 1 := by
  rcases hr with hr | hr <;> subst r <;> omega

end R552OcticCasson

#print axioms R552OcticCasson.octicRegister
#print axioms R552OcticCasson.octicSquareResidue
#print axioms R552OcticCasson.octicHalfDerivativeResidue
#print axioms R552OcticCasson.noOppositeOrientationDifference
#print axioms R552OcticCasson.oddCassonFromOcticResidue
