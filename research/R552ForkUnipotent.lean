import Std.Tactic

namespace R552ForkUnipotent
set_option maxRecDepth 100000
set_option maxHeartbeats 0

def P : Nat := 1657231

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

def tr (A : Mat) : Nat := (A.a + A.d)%P

def mpowAux : Nat → Mat → Nat → Mat → Mat
  | 0, _, _, r => r
  | fuel+1, A, n, r => mpowAux fuel (mul A A) (n/2)
      (if n%2=1 then mul r A else r)

def mpow (A : Mat) (n : Nat) : Mat := mpowAux 8 A n I

def S : Mat := ⟨878328,0,0,609771⟩
def V : Mat := ⟨554333,1,291235,1428680⟩

def C : Mat :=
  mul (mul (mul (mul (mul S (mpow V 2)) (mpow S 2)) (mpow V 17))
    (mpow S 3)) (mpow V 12)

def U1 : Mat := mul C C
def U2 : Mat := mul (mul S U1) (adj S)

theorem wordRegister :
    C = ⟨442042,203210,920976,1215187⟩ ∧
    det C = 1 ∧ tr C = P-2 ∧ C.b ≠ 0 ∧ C.c ≠ 0 := by decide

theorem conjugateRegister :
    U1 = ⟨773146,1250811,1472510,884087⟩ ∧ tr U1 = 2 ∧ U1 ≠ I ∧
    U2 = ⟨773146,1500095,720271,884087⟩ ∧ tr U2 = 2 ∧ U2 ≠ I := by decide

theorem diagonalRegister :
    S.b = 0 ∧ S.c = 0 ∧ S.a ≠ S.d ∧
    mul S (adj S) = I ∧ mul (adj S) S = I := by decide

end R552ForkUnipotent

#print axioms R552ForkUnipotent.wordRegister
#print axioms R552ForkUnipotent.conjugateRegister
#print axioms R552ForkUnipotent.diagonalRegister
