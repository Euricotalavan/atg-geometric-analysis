from fractions import Fraction as Q
import snappy

SIG='mLLPvMPPQcdefiikklljlkhsxxxhdeltfjr_cabaBbBaBbBbaBb'
M=snappy.Manifold(SIG)
assert M.num_tetrahedra()==12 and M.num_cusps()==3
rows=[(list(a),list(b),int(c)) for a,b,c in M.gluing_equations('rect')]
logs=[list(r) for r in M.gluing_equations()]
S=[*range(9),12,14,16]
centers=[
 ('0.43532079614','0.82531048505'),('0.35142174591','0.28168466114'),
 ('0.86623865216','0.69433990367'),('0.5','0.73077818291'),
 ('0.26752269568','1.38867980733'),('1.29715650818','0.56336932229'),
 ('0.43532079614','0.82531048505'),('0.43532079614','0.82531048505'),
 ('0.5','0.94793367600'),('0.5','0.7307781829'),
 ('0.43532079614','0.82531048505'),('0.5','0.94793367600')]
z=[tuple(map(Q,c)) for c in centers]
n=len(z); rho=Q(1,10**6)
assert all(q[1]-rho>Q(28,100) for q in z)
zero=(Q(0),Q(0)); one=(Q(1),Q(0))
def add(a,b): return (a[0]+b[0],a[1]+b[1])
def neg(a): return (-a[0],-a[1])
def mul(a,b):return(a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0])
def ab(a): return abs(a[0])+abs(a[1])
def addb(a,b):return (add(a[0],b[0]),a[1]+b[1])
def negb(a):return (neg(a[0]),a[1])
def mulb(a,b):return (mul(a[0],b[0]),ab(a[0])*b[1]+ab(b[0])*a[1]+a[1]*b[1])
def sumc(seq):
 a=zero
 for b in seq:a=add(a,b)
 return a
def factors(a,b,sgn):
 return [(i,0) for i in range(n) for j in range(max(sgn*a[i],0))]+[(i,1) for i in range(n) for j in range(max(sgn*b[i],0))]
Z=[(x,rho) for x in z]; W=[(add(one,neg(x)),rho) for x in z]
def pro(seq):
 a=(one,Q(0))
 for i,kind in seq:a=mulb(a,(Z,W)[kind][i])
 return a
def deriv(seq,j):
 a=(zero,Q(0))
 for k,(i,kind) in enumerate(seq):
  if i==j:
   x=pro(seq[:k]+seq[k+1:]);a=addb(a,negb(x) if kind else x)
 return a
F0=[]; J=[]; JR=[]
for r in S:
 a,b,c=rows[r];u,v=factors(a,b,1),factors(a,b,-1)
 v0=pro(v);F0.append(addb(pro(u),negb(v0) if c==1 else v0)[0])
 J_row=[];JR_row=[]
 for j in range(n):
  vj=deriv(v,j);x=addb(deriv(u,j),negb(vj) if c==1 else vj)
  J_row.append(x[0]);JR_row.append(x[1])
 J.append(J_row);JR.append(JR_row)
# Compute the inverse in Q(i), then round each entry rationally to
# 16 decimal places to keep the certification fractions small.
def inv(a):
 t=a[0]**2+a[1]**2
 return (a[0]/t,-a[1]/t)
aug=[J[i][:]+[one if i==j else zero for j in range(n)] for i in range(n)]
for j in range(n):
 k=max(range(j,n),key=lambda k:ab(aug[k][j]));aug[k],aug[j]=aug[j],aug[k]
 t=inv(aug[j][j]);aug[j]=[mul(t,v) for v in aug[j]]
 for i in range(n):
  if i!=j:
   t=neg(aug[i][j]);aug[i]=[add(a,mul(t,b)) for a,b in zip(aug[i],aug[j])]
def rounded(x): return Q(round(x*10**16),10**16)
B=[[(rounded(x),rounded(y)) for x,y in row[n:]] for row in aug]
scale=max(sum(ab(x) for x in row) for row in B)
var=max(sum(row) for row in JR)
err=max(sum(ab(add(one if i==j else zero,neg(sumc(mul(B[i][k],J[k][j]) for k in range(n))))) for j in range(n)) for i in range(n))
T=err+scale*var
D=max(ab(sumc(mul(row[j],F0[j]) for j in range(n))) for row in B)
assert T<Q(1,1000) and D<Q(11,10**12) and D<rho*(1-T)
# Rank over Q, with actual edge argument target 2pi and constants
# beta*log(1-z)+alpha*log(z)+sum(c_j)pi*i from the z'' branch.
def rank(rows):
 A=[list(map(Q,r)) for r in rows];r=0
 for i in range(len(A[0])):
  piv=next((k for k in range(r,len(A)) if A[k][i]),None)
  if piv is None: continue
  A[r],A[piv]=A[piv],A[r];t=A[r][i];A[r]=[x/t for x in A[r]]
  for j in range(r+1,len(A)):
   t=A[j][i];A[j]=[a-t*b for a,b in zip(A[j],A[r])]
  r+=1
 return r
A=[a+b for a,b,c in rows]
assert len(A)==len(logs)==18
for i,v in enumerate(logs):
 assert rows[i][2] in (-1,1) and rows[i][2]==(-1)**(sum(v[2::3])%2)
 assert A[i]==[a-c for a,c in zip(v[0::3],v[2::3])]+[c-b for b,c in zip(v[1::3],v[2::3])]
A1=[A[i]+[2*(i<n)-sum(logs[i][2::3])] for i in range(len(A))]
assert rank([A[i] for i in S])==n
assert rank(A1[:9])==rank(A1[:12])==9
# Check the exact log branches with rational arctangent brackets, no
# floating-point angle comparisons. All complex shapes are upper-half-plane.
def ia(a,b):return(a[0]+b[0],a[1]+b[1])
def im(a,k):return (a[0]*k,a[1]*k) if k>=0 else (a[1]*k,a[0]*k)
def ar0(t):
 assert 0<=t<=1
 m=64
 a=sum(((-1)**j)*t**(2*j+1)/Q(2*j+1) for j in range(m))
 return (a,a+t**(2*m+1)/Q(2*m+1))
pi=ia(im(ar0(Q(1,5)),16),im(ar0(Q(1,239)),-4))
def ar(t):
 if t<0:return im(ar(-t),-1)
 if t>1:return ia(im(pi,Q(1,2)),im(ar0(1/t),-1))
 return ar0(t)
def arg(a):
 x,y=a
 if y<0: return im(arg((x,-y)),-1)
 assert y>0
 if x==0:return im(pi,Q(1,2))
 if x<0:return ia(pi,im(ar(y/(-x)),-1))
 return ar(y/x)
def argb(a):
 assert abs(a[1])>rho
 s=rho/(abs(a[1])-rho)
 return ia(arg(a),(-s,s))
args=[]
for x in z:
 a=argb(x);b=argb(add(one,neg(x)))
 args.extend([a,im(b,-1),ia(pi,ia(b,im(a,-1)))])
for i in range(len(logs)):
 e=(Q(0),Q(0))
 for k,a in zip(logs[i],args): e=ia(e,im(a,k))
 target=im(pi,2 if i<n else 0)
 e=ia(e,im(target,-1))
 assert -1<e[0] and e[1]<1
print('HIKMOT ADMISSIBLE: n=12, cusp=3, full selected row rank;')
print('positive min imag > 0.28; Krawczyk rational upper bounds T,D:',float(T),float(D))
print('argument branches verified by rational enclosures')
