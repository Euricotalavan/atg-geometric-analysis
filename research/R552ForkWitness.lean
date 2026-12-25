import Std.Tactic

namespace R552ForkWitness
set_option maxRecDepth 100000
set_option maxHeartbeats 0

def P : Nat := 1657231

-- Fixed-fuel binary modular powering. 24 steps cover every printed exponent.
def powModAux : Nat → Nat → Nat → Nat → Nat
  | 0, _, _, r => r
  | fuel + 1, a, n, r =>
    powModAux fuel ((a*a) % P) (n/2)
      (if n % 2 = 1 then (r*a) % P else r)

def powMod (a n : Nat) : Nat := powModAux 24 a n 1

theorem primeOrderRegister :
    P - 1 = 2*3*5*37*1493 ∧
    powMod 23 (P-1) = 1 ∧
    [2,3,5,37,1493].map (fun q => powMod 23 ((P-1)/q)) =
      [1657230,502428,815543,1193913,309042] := by decide

theorem factor1493Register :
    [2,3,5,7,11,13,17,19,23,29,31,37].map (fun q => 1493 % q) =
      [1,2,3,2,8,11,14,11,21,14,5,13] := by decide

structure Mat where
  a : Nat
  b : Nat
  c : Nat
  d : Nat
  deriving DecidableEq, Repr

def I : Mat := ⟨1,0,0,1⟩
def mul (A B : Mat) : Mat :=
  ⟨(A.a*B.a+A.b*B.c)%P, (A.a*B.b+A.b*B.d)%P,
   (A.c*B.a+A.d*B.c)%P, (A.c*B.b+A.d*B.d)%P⟩

def det (A : Mat) : Nat :=
  ((A.a*A.d)%P + P - (A.b*A.c)%P)%P

def adj (A : Mat) : Mat :=
  ⟨A.d, (P-A.b)%P, (P-A.c)%P, A.a⟩

def mpowAux : Nat → Mat → Nat → Mat → Mat
  | 0, _, _, r => r
  | fuel+1, A, n, r => mpowAux fuel (mul A A) (n/2)
      (if n%2=1 then mul r A else r)

def mpow (A : Mat) (n : Nat) : Mat := mpowAux 8 A n I

def S : Mat := ⟨878328,0,0,609771⟩
def V : Mat := ⟨554333,1,291235,1428680⟩
def W : Mat := mul (mul (mpow S 2) (mpow V 2)) (mpow S 2)

theorem matrixDeterminants : det S = 1 ∧ det V = 1 ∧ det W = 1 := by decide

theorem matrixPeriods : mpow S 5 = I ∧ mpow V 37 = I ∧ V.b = 1 := by decide

theorem physicalForkWord : W = ⟨1147751,325782,988789,1106829⟩ := by decide

theorem matrixInverseCheck : mul W (adj W) = I ∧ mul (adj W) W = I := by decide

theorem signedForkRelator :
    mul (mul (mul (mul S W) (mpow V 5)) (adj W)) V = I := by decide

end R552ForkWitness

#print axioms R552ForkWitness.primeOrderRegister
#print axioms R552ForkWitness.factor1493Register
#print axioms R552ForkWitness.matrixDeterminants
#print axioms R552ForkWitness.matrixPeriods
#print axioms R552ForkWitness.physicalForkWord
#print axioms R552ForkWitness.matrixInverseCheck
#print axioms R552ForkWitness.signedForkRelator
