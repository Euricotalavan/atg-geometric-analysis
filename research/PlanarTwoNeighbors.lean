import Std

/-!
Integer implications in the sharp two-neighbor inequality.
The input inequality, coprime orders, and linkings are supplied
by the topological proof. No surface or 3-manifold is encoded.
-/

namespace PlanarTwoNeighbors

theorem arrange (u v m M : Nat) (hu : u ≤ v) (hm : m ≤ M) :
    u*M + v*m ≤ u*m + v*M := by
  have h := Nat.mul_le_mul_right (M-m) hu
  rw [Nat.mul_sub, Nat.mul_sub] at h
  have a := Nat.mul_le_mul_left u hm
  have b := Nat.mul_le_mul_left v hm
  omega

theorem sharp_with_gap {u v w m M : Nat} (hu : 2 ≤ u) (hv : 3 ≤ v)
    (h : u*v*w ≤ 1 + u*m + v*M) :
    (u*v)*(6*w) + (u*v-6) ≤ (u*v)*(1+2*m+3*M) := by
  have h0 : 6 ≤ u*v := Nat.mul_le_mul hu hv
  have h00 : (u*v-6)+6 = u*v := Nat.sub_add_cancel h0
  have h1 := Nat.mul_le_mul_left 6 h
  have h2 := Nat.mul_le_mul_left (2*m) (Nat.mul_le_mul_left u hv)
  have h3 := Nat.mul_le_mul_left (3*M) (Nat.mul_le_mul_right v hu)
  simp only [Nat.mul_add, Nat.add_mul, Nat.one_mul, Nat.mul_one, Nat.mul_comm, Nat.mul_left_comm, Nat.mul_assoc, show (2:Nat)*3 = 6 by rfl]
    at h1 h2 h3 ⊢
  omega

theorem sharp {u v w m M : Nat} (hu : 2 ≤ u) (hv : 3 ≤ v)
    (h : u*v*w ≤ 1 + u*m + v*M) :
    6*w ≤ 3*M + 2*m + 1 := by
  have h0 : 6 ≤ u*v := Nat.mul_le_mul hu hv
  have gap := sharp_with_gap hu hv h
  have p : 0 < u*v := by omega
  have h4 : (u*v)*(6*w) ≤ (u*v)*(1+2*m+3*M) := by omega
  have h5 := Nat.le_of_mul_le_mul_left h4 p
  omega

theorem equality_orders {u v w m M : Nat} (hu : 2 ≤ u) (hv : 3 ≤ v)
    (h : u*v*w ≤ 1 + u*m + v*M) (eq : 6*w = 3*M + 2*m + 1) :
    u = 2 ∧ v = 3 := by
  have gap := sharp_with_gap hu hv h
  have h1 : 6*w = 1+2*m+3*M := by omega
  rw [h1] at gap
  have lo := Nat.mul_le_mul_right v hu
  have hi := Nat.mul_le_mul_left u hv
  omega

theorem maximal_core {u v w m M : Nat} (hu : 2 ≤ u) (hv : 3 ≤ v)
    (h : u*v*w ≤ 1 + u*m + v*M) (hm : m ≤ M) (hM : M ≤ w) :
    w ≤ 1 := by
  have := sharp hu hv h
  omega

theorem ordinary_signs {x y e : Int} (hx : x = 2 ∨ x = -2)
    (hy : y = 3 ∨ y = -3) (he : e = 1 ∨ e = -1)
    (eq : (1+e*(x+y)).natAbs = 6) :
    x = 2*e ∧ y = 3*e := by
  rcases hx with a | a <;> rcases hy with b | b <;> rcases he with c | c <;>
    rw [a,b,c] at eq ⊢ <;> first | decide | contradiction

theorem equality_family (j : Nat) :
    6*(5*j+1) = 5*(6*j+1)+1 ∧
    (6*j+1)%2 = 1 ∧ (6*j+1)%3 = 1 := by
  omega

#print axioms arrange
#print axioms sharp_with_gap
#print axioms sharp
#print axioms equality_orders
#print axioms maximal_core
#print axioms ordinary_signs
#print axioms equality_family

end PlanarTwoNeighbors
