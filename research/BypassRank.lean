import Std

/-!
Arithmetic consequences of the bypass triangles in the companion note.
Each rank or exactness input is a hypothesis. No Floer groups are defined here.
-/

namespace BypassRank

theorem transportedImage (x y l m d e a b c h : Int)
    (im : e-a = d-b)
    (right : x-y = c-2*a) (left : m-l = c-2*b)
    (subspace : a-h ≤ e-b) :
    (x-d)-(y-e) = c-a-b ∧ (m-e)-(l-d) = c-a-b ∧ e ≥ a+b-h := by
  omega

/-- Products Np and Dp have already been evaluated. -/
theorem middleGrades (Np Dp p q L L' H H' δ δ' : Int)
    (length : L+L' = q+1-Dp)
    (hi : H = L+Dp) (hi' : H' = L'+Dp)
    (shift : δ = Np-p-q) (shift' : δ' = -Np-p-q) :
    L+L'+δ-1 = Np-p-Dp ∧ -H-H'-δ'+1 = Np+p-Dp := by
  omega

/-- Products NR and DR have already been evaluated. -/
theorem totalEnds (NR DR R c g k a b d e : Int)
    (count : (NR+g)+(NR+k) =
       (2*d+DR)+(2*e+DR)+(NR-R-DR)+(NR+R-DR))
    (plus : d ≥ c-R-a) (minus : e ≥ c-R-b) :
    g+k = 2*(d+e) ∧ 2*(2*(c-R)-a-b) ≤ g+k := by
  omega

theorem halfSlope (x y c u v δ α β z : Int)
    (ur : 2*u = y+c-x) (vr : 2*v = x+c-y)
    (rowLoss : δ = u-α) (columnLoss : δ = v-β)
    (exact : z = x+y-2*δ) :
    z = 2*x-c+2*α ∧ z = 2*y-c+2*β := by
  omega

/-- The two signs use opposite values of mR. -/
theorem oneSide (NR mR R g c A α r : Int)
    (loss : α ≤ A)
    (triangle : r ≥ (2*(NR+g)-c+2*A)-(2*NR-mR-R+g)) :
    r ≥ R+mR+g-c+2*α := by
  omega

theorem missingSlope (r r' R mR g c α : Int)
    (adjacent : r' ≤ r+R)
    (next : r' ≥ R+(mR+R)+g-c+2*α) :
    r ≥ R+mR+g-c+2*α := by
  omega

theorem conclude (mR R c g k r a b α β h : Int)
    (positive : r ≥ R+mR+g-c+2*α)
    (negative : r ≥ R-mR+k-c+2*β)
    (tails : 2*(2*(c-R)-a-b) ≤ g+k)
    (first : 0 ≤ c-2*(a+b)+α+β+2*h)
    (rowLoss : h ≤ α) (columnLoss : h ≤ β)
    (rank : 2*((c-R)/2) = c-R) :
    c ≤ 2*R+2*r-(R%2) := by
  omega

end BypassRank
