import Lean

namespace ATG.R527SignedMatrix

-- R527 §2: an arithmetic certificate on the stated ordered finite domain only.
def evenCoords : List Int := [-4, -2, 0, 2, 4]
def oddCoords : List Int := [-3, -1, 1, 3]

def tuples : List (Int × Int × Int × Int) :=
  evenCoords.flatMap fun a =>
  oddCoords.flatMap fun b =>
  oddCoords.flatMap fun c =>
  evenCoords.map fun d => (a, b, c, d)

def directDet (a b c d : Int) : Int :=
  a * (d - 9) - b * (c - 9) + 3 * (3 * c - 3 * d)

def factoredDet (a b c d : Int) : Int :=
  (9 - a) * (9 - d) - (9 - b) * (9 - c)

def determinants : List Int :=
  tuples.map fun (a, b, c, d) => factoredDet a b c d

set_option maxRecDepth 100000 in
set_option maxHeartbeats 0 in
theorem domain_size : tuples.length = 400 := by decide

set_option maxRecDepth 100000 in
set_option maxHeartbeats 0 in
theorem direct_matches_factored_in_domain :
    tuples.all (fun (a, b, c, d) => directDet a b c d == factoredDet a b c d) = true := by decide

set_option maxRecDepth 100000 in
set_option maxHeartbeats 0 in
theorem signed_determinant_counts :
    ((determinants.filter fun x => x == 1).length,
     (determinants.filter fun x => x == -1).length) = (8, 8) := by decide

-- Exact unrestricted identity, separate from the finite computation.
theorem determinant_identity (a b c d : Int) : directDet a b c d = factoredDet a b c d := by
  simp only [directDet, factoredDet, Int.mul_sub, Int.sub_mul, Int.mul_assoc, Int.mul_comm a 9, Int.mul_comm b 9, Int.mul_comm c 9, Int.mul_comm d 9]
  omega

#print axioms domain_size
#print axioms direct_matches_factored_in_domain
#print axioms signed_determinant_counts
#print axioms determinant_identity

end ATG.R527SignedMatrix
