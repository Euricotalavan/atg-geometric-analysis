from sympy import Poly, symbols
from math import gcd
import json
w=symbols('w');Z=lambda a: Poly(a,w,domain='ZZ')
zero,one,W=Z(0),Z(1),Z(w)
def alt(a,b,s=1):return (a[0]+s*b[0],a[1]+s*b[1])
def mul(a,b):
 x,y=a;z,t=b;h=y*t
 return (x*z-h,x*t+y*z+W*h)
a,b=(one,one),(one+W,-one)
minus=alt(mul(a,b),b,-1)
def trace(x,y):
 if not y:return a
 if not x:return b
 if y<0:x,y=-x,-y
 A,B,C=a,b,b if x>0 else minus
 x=abs(x)
 while x!=y:
  if x>y:x-=y;A,B,C=A,C,alt(mul(A,C),B,-1)
  else:y-=x;A,B,C=C,B,alt(mul(B,C),A,-1)
 return C
def setup(q):
 k=Z(w*w+w-4);J=[Z(2),k]
 for j in range(2,8*q+1):J.append(k*J[-1]-J[-2])
 P=(J[-1]-Z(w+1)).exquo(Z(w-1)); assert P.is_monic and P.degree()==16*q-1
 g=((J[4*q-1]-Z(w*w-2)*J[4*q]).exquo(Z(1-w))*J[4*q]*(P+1).exquo(Z(w+3))).rem(P)
 assert (g*(W-g)-one).rem(P).is_zero
 return P,g,k

def cyc(q,A,k,P):
 d=Z(2)-((Z(2)-k)*A*A).rem(P)
 f0,f1=one,d
 for j in range(2,q):f0,f1=f1,(d*f1-f0).rem(P)
 return f1

def val(f,w0,p):
 return int(f.eval(w0))%p

def run_axes():
 out=[]
 for q in range(2,15):
  P,u,k=setup(q)
  AA,BB=one+u,one+W-u
  assert abs(int(P.resultant(AA)))==abs(int(P.resultant(BB)))==1
  UA,UB=[cyc(q,H,k,P) for H in (AA,BB)]
  C=gcd(int(P.resultant(UA)),int(P.resultant(UB)))
  out.append(C)
  primes={1:[],9:[3],24219:[3,13,23]}[C]
  assert C==1 or (q,C) in [(8,9),(12,24219)]
  for p in primes:
   pm=Poly(P,w,modulus=p)
   gp=pm.gcd(Poly(UA,w,modulus=p)).gcd(Poly(UB,w,modulus=p))
   exp={3:w*w+1,13:w+4,23:w-10}[p]
   assert gp==Poly(exp,w,modulus=p)
   print(json.dumps({"q":q,"p":p,"common_polynomial":str(gp.as_expr())}))
   if p in [13,23]:
    w0,x,y,ev={13:(9,1,2,[9,7,6]),23:(10,2,-1,[21,4,1])}[p]
    H0,H1=trace(x,y);H=(H0+H1*u).rem(P)
    A=val(H,w0,p);d=(2-(2-val(k,w0,p))*A*A)%p
    U=val(cyc(q,H,k,P),w0,p)
    assert [A,d,U]==ev
    print(json.dumps({"q":q,"p":p,"w":w0,"miss":[x,y],"A":A,"d":d,"U":U}))
 assert out==[1,1,1,1,1,1,9,1,1,1,24219,1,1]
 print(json.dumps({"axis_norm_gcds_q_2_to_14":out}))
if __name__=="__main__":
 run_axes()
