import Std

/-!
R556 arithmetic only: the forced Near order and the three counted cyclic
intervals in the actual complementary shared even-two-return calculation.
No character-variety, topology, Floer, or Fourier theorem is formalized.
-/
namespace R556EvenTwo

theorem forcedNearOrder (s q : Int) (hs : 3 ≤ s) (hq : 0 < q)
    (hbound : q ≤ 3*s)
    (hrow : q % (6*s-2) = s ∨ q % (6*s-2) = 5*s-2) : q = s := by
  have hp : 0 ≤ q := by omega
  have hl : q < 6*s-2 := by omega
  have hh : q % (6*s-2) = q := Int.emod_eq_of_lt hp hl
  rw [hh] at hrow
  omega

theorem farScale (q : Int) :
    (3*q)*(4*q-1) - q = (6*q-2)*(2*q) := by
  simp only [Int.mul_sub, Int.sub_mul, Int.mul_assoc]
  have a : 3 * (q * (4 * q)) = 12 * (q * q) := by
    simp [← Int.mul_assoc, Int.mul_comm, Int.mul_left_comm] <;> omega
  have b : 6 * (q * (2 * q)) = 12 * (q * q) := by
    simp [← Int.mul_assoc, Int.mul_comm, Int.mul_left_comm] <;> omega
  rw [a, b]
  omega

theorem farBInvolution (k : Int) :
    (3*(2*k+1))*(3*(2*k+1)) - 1 =
      (6*(2*k+1)-2)*(3*k+2) := by
  let b := 3*(2*k+1)
  have bu : b+1 = 2*(3*k+2) := by dsimp [b]; omega
  have bm : 6*(2*k+1)-2 = 2*(b-1) := by dsimp [b]; omega
  change b*b-1 = (6*(2*k+1)-2)*(3*k+2)
  calc
    b*b-1 = (b-1)*(b+1) := by simp [Int.sub_mul, Int.mul_add] <;> omega
    _ = (6*(2*k+1)-2)*(3*k+2) := by
      rw [bu, bm]
      simp [Int.mul_assoc, Int.mul_comm, Int.mul_left_comm]

def bit (P : Prop) [Decidable P] : Int := if P then 1 else 0

/-- Third interval includes one wrap: its upper endpoint equals the modulus. -/
def farCoeff (q i : Int) : Int :=
  bit (0 ≤ i ∧ i ≤ 4*q-2) + bit (q ≤ i ∧ i ≤ 5*q-2) +
    bit (2*q ≤ i ∧ i ≤ 6*q-3) + bit (i=0) - 2

theorem exactFarRegister (q i : Int) (hi : 0 ≤ i)
    (hj : i < 6*q-2) :
    farCoeff q i =
      if (1 ≤ i ∧ i ≤ q-1) ∨ (5*q-1 ≤ i ∧ i ≤ 6*q-3) then -1
      else if 2*q ≤ i ∧ i ≤ 4*q-2 then 1 else 0 := by
  unfold farCoeff bit
  repeat' split <;> omega

theorem supportLengths (q : Int) :
    (q-1) + ((4*q-2)-(2*q)+1) + ((6*q-3)-(5*q-1)+1) = 4*q-3 := by
  omega

theorem supportConflict (q : Int) (hq : 3 ≤ q) :
    5*q < 6*q-2 ∧ 6*q-2 < 6*q ∧ 7 < 4*q-3 := by
  omega

theorem backupOcticResidue :
    (((List.range 3).flatMap fun u =>
      (List.range 3).map fun v => (3*u+5*v)%8).filter (· == 0)).length - 1 = 2 := by
  decide

end R556EvenTwo

#print axioms R556EvenTwo.forcedNearOrder
#print axioms R556EvenTwo.farScale
#print axioms R556EvenTwo.farBInvolution
#print axioms R556EvenTwo.exactFarRegister
#print axioms R556EvenTwo.supportLengths
#print axioms R556EvenTwo.supportConflict
#print axioms R556EvenTwo.backupOcticResidue
