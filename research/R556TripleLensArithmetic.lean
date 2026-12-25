import Std

/-!
R556 arithmetic for the actual (2,3,5) residual of the multiple-sum theorem.
Checks the finite CRT binary register, Laurent coefficient register, three
cyclic residues, second derivative and Casson rational numerator identities.
No topology, character homology, Floer, Fourier or Casson theorem is formalized.
-/
namespace R556TripleLens

def a (n : Nat) : Int :=
  if 15 * (n % 2) + 10 * (n % 3) + 6 * (n % 5) < 30 then 1 else 0

def coeff (n : Nat) : Int :=
  (if n = 30 then 1 else a n) -
    (if n = 0 then 0 else a (n - 1))

def expn (n : Nat) : Int := (n : Int) - 15

theorem widthNumerators : (15 + 20 + 24 : Int) = 59 := by decide

theorem binaryRegister :
    (List.range 30).filter (fun n => a n == 1) =
      [0,6,10,12,15,16,18,20,21,22,24,25,26,27,28] := by decide

theorem coefficientRegister :
    (List.range 31).map coeff =
      [1,-1,0,0,0,0,1,-1,0,0,1,-1,1,-1,0,1,0,-1,1,-1,1,0,0,-1,1,0,0,0,0,-1,1] := by decide

def residue (p r : Nat) : Int :=
  (List.range 31).foldl (fun z n =>
    z + (if expn n % (p : Int) = (r : Int) then coeff n else 0)) 0

theorem pureResidues :
    (List.range 2).map (residue 2) = [-7,8] ∧
    (List.range 3).map (residue 3) = [7,-3,-3] ∧
    (List.range 5).map (residue 5) = [5,-1,-1,-1,-1] := by decide

theorem derivativeRegister :
    (List.range 31).foldl
      (fun z n => z + coeff n * expn n * (expn n - 1)) 0 = 120 := by decide

theorem signedLensNumerators :
    (2-1 : Int) * (2-2) * 180 = 0 * (24*2) ∧
    (3-1 : Int) * (3-2) * 180 = 5 * (24*3) ∧
    (5-1 : Int) * (5-2) * 180 = 18 * (24*5) ∧
    (30-1 : Int) * (30-2) * 180 = 203 * (24*30) := by decide

theorem cassonNumerator :
    ((-5 : Int)-18) - (-203) - 2*180 = -180 := by decide

end R556TripleLens

#print axioms R556TripleLens.widthNumerators
#print axioms R556TripleLens.binaryRegister
#print axioms R556TripleLens.coefficientRegister
#print axioms R556TripleLens.pureResidues
#print axioms R556TripleLens.derivativeRegister
#print axioms R556TripleLens.signedLensNumerators
#print axioms R556TripleLens.cassonNumerator