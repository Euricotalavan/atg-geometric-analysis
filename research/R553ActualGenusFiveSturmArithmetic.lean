import Std

/-!
R553: exact integer certificate for four genus-five Sturm rows.
The file checks coefficients, positive remainder certificates, endpoint signs
and variation counts only. It does not formalize Sturm's theorem, the
Levine--Tristram signature, instanton homology, or Dehn surgery.
-/
namespace R553Sturm

abbrev Coeffs := List Int

def evaluate (p : Coeffs) (x : Int) : Int :=
  p.foldr (fun a v => a + x * v) 0

def derivative (p : Coeffs) : Coeffs :=
  p.tail.zipIdx.map (fun (a,i) => a * Int.ofNat (i+1))

def sign (a : Int) : Int := if a < 0 then -1 else if 0 < a then 1 else 0

def variations (p : List Int) : Nat :=
  let w := p.filter (· != 0)
  (w.zip w.tail).foldl (fun n (a,b) => n + if a = b then 0 else 1) 0

/-- The four integer signs at x = -2,-1,1,2, with zeros retained. -/
def register (s : List Coeffs) : List (Coeffs × Nat) :=
  ([-2,-1,1,2] : List Int).map fun x =>
    let signs := s.map fun p => sign (evaluate p x)
    (signs, variations signs)

/-- l A = (q + r X) B - k C, with positive l,k and strict degree drop.
    This checks every coefficient; lengths rule out missing high terms. -/
def step (A B C : Coeffs) (l q r k : Int) : Bool :=
  decide (0 < l ∧ 0 < k ∧ A.length = B.length + 1 ∧
    B.length = C.length + 1) &&
  (List.range A.length).all fun i =>
    let previous := if i = 0 then 0 else B.getD (i-1) 0
    decide (l * A.getD i 0 =
      q * B.getD i 0 + r * previous - k * C.getD i 0)

def p9_0 : Coeffs := [-1, 5, 4, -5, -1, 1]
def p9_1 : Coeffs := [5, 8, -15, -4, 5]
def p9_2 : Coeffs := [20, -108, -45, 54]
def p9_3 : Coeffs := [-64, -84, 63]
def p9_4 : Coeffs := [-83, 30]
def p9_5 : Coeffs := [-1]

theorem row9 :
    derivative p9_0 = p9_1 ∧
    step p9_0 p9_1 p9_2 25 (-1) 5 1 = true ∧
    step p9_1 p9_2 p9_3 2916 9 270 225 = true ∧
    step p9_2 p9_3 p9_4 3969 1701 3402 2268 = true ∧
    step p9_3 p9_4 p9_5 900 2709 1890 167247 = true ∧
    register [p9_0, p9_1, p9_2, p9_3, p9_4, p9_5] = [([-1, 1, -1, 1, -1, -1], 4), ([1, -1, 1, 1, -1, -1], 3), ([1, -1, -1, -1, -1, -1], 1), ([1, 1, 1, 1, -1, -1], 1)] := by decide


def p12_0 : Coeffs := [-3, 4, 5, -5, -1, 1]
def p12_1 : Coeffs := [4, 10, -15, -4, 5]
def p12_2 : Coeffs := [71, -90, -60, 54]
def p12_3 : Coeffs := [-38, -117, 96]
def p12_4 : Coeffs := [-1390, 1167]
def p12_5 : Coeffs := [1]

theorem row12 :
    derivative p12_0 = p12_1 ∧
    step p12_0 p12_1 p12_2 25 (-1) 5 1 = true ∧
    step p12_1 p12_2 p12_3 2916 84 270 150 = true ∧
    step p12_2 p12_3 p12_4 9216 558 5184 486 = true ∧
    step p12_3 p12_4 p12_5 1361889 (-3099) 112032 56059392 = true ∧
    register [p12_0, p12_1, p12_2, p12_3, p12_4, p12_5] = [([1, 1, -1, 1, -1, 1], 4), ([1, -1, 1, 1, -1, 1], 4), ([1, 0, -1, -1, -1, 1], 2), ([1, 1, 1, 1, 1, 1], 0)] := by decide


def p13_0 : Coeffs := [-5, 5, 5, -5, -1, 1]
def p13_1 : Coeffs := [5, 10, -15, -4, 5]
def p13_2 : Coeffs := [60, -55, -30, 27]
def p13_3 : Coeffs := [-3, -4, 6]
def p13_4 : Coeffs := [-12, 11]
def p13_5 : Coeffs := [1]

theorem row13 :
    derivative p13_0 = p13_1 ∧
    step p13_0 p13_1 p13_2 25 (-1) 5 2 = true ∧
    step p13_1 p13_2 p13_3 729 42 135 375 = true ∧
    step p13_2 p13_3 p13_4 36 (-72) 162 162 = true ∧
    step p13_3 p13_4 p13_5 121 28 66 27 = true ∧
    register [p13_0, p13_1, p13_2, p13_3, p13_4, p13_5] = [([-1, 1, -1, 1, -1, 1], 5), ([-1, -1, 1, 1, -1, 1], 3), ([0, 1, 1, -1, -1, 1], 2), ([1, 1, 1, 1, 1, 1], 0)] := by decide


def p10_0 : Coeffs := [-3, 6, 4, -5, -1, 1]
def p10_1 : Coeffs := [6, 8, -15, -4, 5]
def p10_2 : Coeffs := [69, -128, -45, 54]
def p10_3 : Coeffs := [-75, -26, 39]
def p10_4 : Coeffs := [-12, 7]
def p10_5 : Coeffs := [1]

theorem row10 :
    derivative p10_0 = p10_1 ∧
    step p10_0 p10_1 p10_2 25 (-1) 5 1 = true ∧
    step p10_1 p10_2 p10_3 2916 9 270 225 = true ∧
    step p10_2 p10_3 p10_4 1521 (-351) 2106 6552 = true ∧
    step p10_3 p10_4 p10_5 49 286 273 243 = true ∧
    register [p10_0, p10_1, p10_2, p10_3, p10_4, p10_5] = [([-1, 1, -1, 1, -1, 1], 5), ([-1, -1, 1, -1, -1, 1], 3), ([1, 0, -1, -1, -1, 1], 2), ([1, 1, 1, 1, 1, 1], 0)] := by decide

/-- Coefficient lists of t^a+t^(-a) in X = t+t^(-1) for a<=5. -/
def chebyshevRows : List Coeffs :=
  [[2], [0,1], [-2,0,1], [0,-3,0,1], [2,0,-4,0,1], [0,5,0,-5,0,1]]

def chebStep (a b c : Coeffs) : Bool :=
  (List.range c.length).all fun i =>
    let prev := if i = 0 then 0 else b.getD (i-1) 0
    decide (c.getD i 0 = prev - a.getD i 0)

theorem chebyshevSteps : (List.range 4).all (fun i =>
    chebStep (chebyshevRows.getD i []) (chebyshevRows.getD (i+1) [])
      (chebyshevRows.getD (i+2) [])) = true := by decide

def alternatingHalfDerivative (a : List Nat) : Int :=
  a.zipIdx.foldl (fun v (e,i) =>
    v + (-1 : Int)^i * (Int.ofNat e)^2) 0

def alternatingPolynomial (a : List Nat) : Coeffs :=
  (List.range 6).map fun j =>
    a.zipIdx.foldl (fun v (e,i) =>
      v + (-1 : Int)^i * (chebyshevRows.getD e []).getD j 0)
      (if j = 0 then (-1 : Int)^a.length else 0)

theorem markedSupportAndPolynomials :
    ([[5,4], [5,4,3], [5,4,2], [5,4,3,2],
      [5,4,1], [5,4,3,1], [5,4,2,1], [5,4,3,2,1]] : List (List Nat)).map
        alternatingHalfDerivative = [9,18,13,14,10,17,12,15] ∧
    alternatingPolynomial [5,4] = p9_0 ∧
    alternatingPolynomial [5,4,2,1] = p12_0 ∧
    alternatingPolynomial [5,4,2] = p13_0 ∧
    alternatingPolynomial [5,4,1] = p10_0 := by decide

/-- The marked angle estimates after clearing their positive denominators.
    In particular no small odd numerator split is needed for these linear
    inequalities. Coarse cases appear with their exact n-1 contribution. -/
theorem oddSlabBounds (n q : Int) (hq : 1 ≤ q) (h : n < 11*q) :
    (12*n+21 < 168*q) ∧ (5*n+9 < 60*q) ∧
    (n-1 < 11*q) ∧ (5*n+9 < 90*q) ∧ (8*n+15 < 120*q) ∧
    (11*n+20 < 140*q) ∧ (5*(n-1) < 56*q) ∧
    (3*(n-1) < 36*q) ∧ (n-1 < 12*q) ∧
    (11*n+15 < 156*q) ∧ (10*n+15 < 120*q) := by omega

end R553Sturm

#print axioms R553Sturm.row9
#print axioms R553Sturm.row12
#print axioms R553Sturm.row13
#print axioms R553Sturm.row10

#print axioms R553Sturm.chebyshevSteps
#print axioms R553Sturm.markedSupportAndPolynomials
#print axioms R553Sturm.oddSlabBounds
