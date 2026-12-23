from sympy import Poly, symbols
from math import gcd,isqrt
from functools import lru_cache
import sys,json
w=symbols('w');Z=lambda a: Poly(a,w,domain='ZZ')
zero,one,W=Z(0),Z(1),Z(w)
def sg(a,b):
 s,t=2*a+b,b
 if not s:return (t>0)-(t<0)
 if not t or s*t>0:return (s>0)-(s<0)
 c=s if s*s>5*t*t else t
 return (c>0)-(c<0)
def slopes(M):
 D=2*(isqrt(M)+1); R=[]
 for a in range(-D,D+1):
  for b in range(-D,D+1):
   n=abs(a*a-a*b-b*b); r=a*a+b*b;s=b*b-2*a*b
   if 0<n<=M and gcd(a,b)==1 and sg(a,-b)>0 and sg(r-2*n,s+n)>=0 and sg(r-n,s-n)<0:R.append((a,b,n))
 return R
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
def test(q,P,u,k,tx):
 A=(tx[0]+tx[1]*u).rem(P);N1=int(P.resultant(A))
 if abs(N1)!=1:return N1,None
 d=Z(2)-((Z(2)-k)*A*A).rem(P)
 z0,z1=one,d
 for j in range(2,q): z0,z1=z1,(d*z1-z0).rem(P)
 return N1,int(P.resultant(z1))
def run(M,qs):
 ss=slopes(M);trs={};group={}
 for x,y,n in ss:
  A=trace(x,y);key=(tuple(A[0].all_coeffs()),tuple(A[1].all_coeffs()))
  trs[key]=A;group.setdefault(key,[]).append((x,y,n))
 assert len(ss)==520 and len(trs)==262
 print(json.dumps({"norm":M,"phases":len(ss),"trace_classes":len(trs)}),flush=True)
 for q in qs:
  P,u,k=setup(q);surv=[]; axes={}; minN=None
  for key,A in trs.items():
   N1,N2=test(q,P,u,k,A)
   if abs(N1)==1:
    for x,y,n in group[key]:
     assert n==1 and N2 is not None
     axes[str((x,y))]=[len(str(abs(N2))),N2%1000003]
     if abs(N2)==1:surv.append((x,y,n))
   else:
    assert N1!=0
    ab=abs(N1);minN=ab if minN is None else min(ab,minN)
  assert len(axes)==2 and not surv
  print(json.dumps({"q":q,"axes_degrees_and_residues":axes,"min_trace_norm":str(minN)}),flush=True)
if __name__=="__main__":
 run(1000,list(map(int,sys.argv[1:])) or range(2,15))
