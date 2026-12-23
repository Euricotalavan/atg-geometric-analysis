import base64, gzip, json, sys
from pathlib import Path
import sympy as sp

class Fixed:
 def __init__(self,d): self.Q=10**d
 def add(self,a,b): return a[0]+b[0],a[1]+b[1]
 def neg(self,a): return -a[1],-a[0]
 def im(self,k,a): return (k*a[0],k*a[1]) if k>=0 else (k*a[1],k*a[0])
 def iq(self,a,k): assert k>0;return a[0]//k,-((-a[1])//k)
 def mul(self,a,b): # nonnegative endpoints suffice
  assert a[0]>=0 and b[0]>=0
  return a[0]*b[0]//self.Q,-((-a[1]*b[1])//self.Q)
 def quo(self,a,b): # nonnegative numerator and positive denominator
  assert a[0]>=0 and b[0]>0
  return a[0]*self.Q//b[1],-((-a[1]*self.Q)//b[0])
 def arctan(self,k):
  a=(0,0); p=k; i=0
  while True:
   t=self.iq((self.Q,self.Q),p*(2*i+1))
   if t[1]<=1:return self.add(a,(0,t[1]) if i%2==0 else (-t[1],0))
   a=self.add(a,self.im((-1)**i,t));p*=k*k;i+=1
 def pi(self): return self.add(self.im(16,self.arctan(5)),self.im(-4,self.arctan(239)))
 def sin(self,t):
  assert t[0]>=0 and t[1]<2*self.Q
  t2=self.mul(t,t); z=(0,0);i=0
  while True:
   if t[1]<=1:return self.add(z,(0,t[1]) if i%2==0 else (-t[1],0))
   z=self.add(z,self.im((-1)**i,t));t=self.iq(self.mul(t,t2),(2*i+2)*(2*i+3));i+=1
 def log_hi(self,a):  # a contained in [1,2]
  Q=self.Q; assert Q<=a[0]<=a[1]<=2*Q
  x=self.quo((a[0]-Q,a[1]-Q),(a[0]+Q,a[1]+Q))
  x2=self.mul(x,x); z=(0,0);i=0
  while True:
   if x[1]<=1:return 2*z[0],2*z[1]+3*x[1]
   z=self.add(z,self.iq(x,2*i+1));x=self.mul(x,x2);i+=1
 def log(self,a):
  Q=self.Q
  if a==(Q,Q): return 0,0
  if a[1]<=Q:return self.neg(self.log(self.quo((Q,Q),a)))
  s=0
  while a[1]>2*Q:a=self.iq(a,2);s+=1
  return self.add(self.log_hi(a),self.im(s,self.log2))
 def init(self):
  self.log2=self.log_hi((2*self.Q,2*self.Q)); pi=self.pi()
  self.sine={i:self.sin(self.iq(self.im(i,pi),47)) for i in range(1,24)}
 def log_embedding(self,i,j):
  k=(i*j)%47;k=min(k,47-k)
  return self.log(self.quo(self.sine[k],self.sine[i]))

def inverse_check():
 f=Fixed(40); f.init();Q=f.Q; scale=10**6
 def nearest_cert(a):
  u,v=a; x=(u*scale+Q//2)//Q; y=(v*scale+Q//2)//Q; assert x==y;return x
 L=sp.Matrix(22,22,lambda i,j:nearest_cert(f.log_embedding(i+1,j+2)))
 A=scale*L.inv();assert max(sum(abs(A[i,j]) for j in range(22)) for i in range(22))<5
 # ||A(L_true-L/scale)||∞ ≤ 5⋅22/(2⋅10^6), hence ||L_true^-1||∞ < 6.
 print('inverse-cert < 6',flush=True)

def logs(k):
 f=Fixed(k+30);f.init();Q=f.Q; G=10**k
 Z=[]
 for j in range(2,24):
  u,v=f.log_embedding(1,j);x=u*G//Q;y=v*G//Q;assert x==y;Z.append(x)
 print("cert logs",k,flush=True)
 return Z

def exact_cert(V,L,B):
 M=sp.Matrix(22,22,lambda i,j:L[i] if j==21 else int(i==j))
 V=sp.Matrix(V);assert abs(V.det(method='bareiss'))==1
 N=V*M
 G=sp.zeros(22); Gram=N*N.T
 for i in range(22):
  for j in range(i):
   G[i,j]=(Gram[i,j]-sum(G[i,r]*G[j,r]*G[r,r] for r in range(j)))/G[j,j]
  G[i,i]=Gram[i,i]-sum(G[i,r]**2*G[r,r] for r in range(i))
 good=min(G[i,i] for i in range(22))>(50*B)**2
 print('strict Gram–Schmidt lower bound verified at B =',B,flush=True)
 assert good


def verify(encoded):
 data=json.loads(gzip.decompress(base64.b64decode(encoded)))
 inverse_check()
 top=2288; large=logs(top)
 stages=[(2288,10**98),(240,2*10**6),(176,2*10**5)]
 assert sorted(map(int,data))==sorted(k for k,_ in stages)
 for k,B in stages:
  low=[n//10**(top-k) for n in large]
  assert len(data[str(k)])==22 and all(len(row)==22 for row in data[str(k)])
  exact_cert(data[str(k)],low,B)
 # Replace all decimal comparisons in the text by rational ones.
 from fractions import Fraction as Q
 from math import factorial
 assert 2*30**25*22**5*23**2*5*70**22<10**90
 assert sum((Q(231,100)**i/factorial(i) for i in range(9)),Q(0))>10
 assert sum((Q(7,10)**i/factorial(i) for i in range(4)),Q(0))>2
 assert Q(7,10)+Q(2288,2)*Q(231,100)<2700
 assert Q(7,10)+Q(240,2)*Q(231,100)<278
 assert Q(7,10)+Q(176,2)*Q(231,100)<204
 assert 528*2700<2*10**6 and 528*278<2*10**5
 assert 2-Q(64,47**2)>Q(59,30)
 assert 2*(Q(29,89)+Q(29,89)**3/3)>Q(2,3)
 print('exact constant bounds verified',flush=True)

if __name__=="__main__":
 path=Path(__file__).with_name("poincare-r03-final-six-hit-winding-two-excluded-by-certified-unit-bound-lattice.b64")
 verify(sys.stdin.read() if sys.argv[1:]==["--stdin"] else path.read_text())
