# R671 independent Python exact rank-two short-closed aggregate.
# Multiplicity counts, signed normals, local physical masks, no word or realization.
import itertools as it
from functools import lru_cache
from collections import Counter
from math import gcd
import json
T=[(a,b,3-a-b) for a in range(4) for b in range(4-a)]
def parity(v): return sum((x%2)<<i for i,x in enumerate(v))
def dot(a,b): return sum(x*y for x,y in zip(a,b))
def normal(a,b):
 v=(a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
 g=gcd(gcd(*v[:2]),v[2])
 if not g:return None
 q=next(x for x in v if x);return tuple((x//g)*(1 if q>0 else -1) for x in v)
V={v for t in T for v in it.product(*(range(-x,x+1,2) for x in t))}
NN={v for a,b in it.combinations(V,2) if (v:=normal(a,b)) is not None}
Z=(0,)*6
@lru_cache(None)
def local(typ,eta,nrm):
 # Use ordered pair orientations on the cyclic oriented triangle.
 labels=tuple(j for j,m in enumerate(T[typ]) for _ in range(m))
 result=set()
 for dirs in it.product((1,-1),repeat=3):
  rays=[[] for _ in range(3)];ordered=[];B=[0,0,0]
  for k,(u,v) in enumerate(((0,1),(2,0),(1,2))):
   # same unordered edge order 01,02,12 as A, canonical positive orientation.
   a=labels[k];d=dirs[k];B[a]+=d
   if d==-1:u,v=v,u
   miss=3-u-v;sgn=d*(-1 if a==0 else 1)
   rays[u].append((2*a,miss,sgn));rays[v].append((2*a+1,miss,sgn))
   ordered.append((u,v,a))
  if dot(B,nrm):continue
  for co in it.product((0,1),repeat=3):
   f={};ok=True
   for u,v,a in ordered:
    if co[u]^co[v] != ((eta>>a)&1) or (a in f and f[a]!=co[u]):ok=False;break
    f[a]=co[u]
   if not ok:continue
   load=tuple(T[typ][a] if f.get(a)==0 else 0 for a in range(3))
   for d in (-1,1):
    I=[[0]*6 for _ in range(2)];N=[[0]*6 for _ in range(2)];selfs=[0,0];mu=0
    for (r,x,s),(q,y,t) in rays:
     if r==q:
      if r>=4:selfs[r-4]+=1
      continue
     z=d*s*t*(1 if (y-x)%3==1 else -1)
     if r>=4 and q>=4:mu+=1
     if r>=4:I[r-4][q]+=z;N[r-4][q]+=1
     if q>=4:I[q-4][r]-=z;N[q-4][r]+=1
    result.add((load,tuple(map(tuple,I)),tuple(map(tuple,N)),tuple(selfs),mu))
 return tuple(sorted(result))
def sumvec(A,B):return tuple(a+b for a,b in zip(A,B))
def summat(A,B):return tuple(sumvec(a,b) for a,b in zip(A,B))
def addmats(M):return tuple(tuple(sum(x[i][j] for x in M) for j in range(6)) for i in range(2))
@lru_cache(None)
def tip_masks(z,odd,eps):
 if any(z[x] for x in (0,4,5)):return ()
 A=[]
 for bits in it.product((0,1),repeat=4):
  m=sum(b<<i for i,b in enumerate(bits));n=sum(bits)
  if not n or n%2!=odd:continue
  p0,p1,e0,e1=bits
  for d in (-1,1):
   if (z[1],z[2],z[3])==(d*(p1-p0),d*e0,-d*e1):A.append((m,d,d*(eps*(p1-p0)+e0+e1)))
 return tuple(A)
# Instead of generating parent tuples, independently enumerate ancestry relations
# as directed rooted forests, then choose parents as the nearest strict ancestor.
@lru_cache(None)
def forests(d):
 out=[]
 for a in it.product(range(3),repeat=d*(d-1)//2):
  R=[[False]*d for _ in range(d)]
  for (i,j),q in zip(it.combinations(range(d),2),a):
   if q==1:R[i][j]=True  # i inside j
   if q==2:R[j][i]=True
  if any(R[i][j] and R[j][k] and not R[i][k] for i in range(d) for j in range(d) for k in range(d)):continue
  if any(R[i][j] and R[i][k] and j!=k and not(R[j][k] or R[k][j]) for i in range(d) for j in range(d) for k in range(d)):continue
  par=[]
  for i in range(d):
   p=[j for j in range(d) if R[i][j] and not any(R[i][k] and R[k][j] for k in range(d))]
   assert len(p)<=1
   par.append(p[0] if p else -1)
  out.append((tuple(tuple(x) for x in R),tuple(par)))
 return tuple(out)
@lru_cache(None)
def pathword(parent,n,start,end):
 # Independent labelled-edge usage dynamic programming over all count tuples.
 if sum(n)==0:return start==end
 for i,x in enumerate(n):
  if x and start in (parent[i],i):
   w=n[:i]+(x-1,)+n[i+1:]
   if pathword(parent,w,parent[i] if start==i else i,end):return True
 return False
@lru_cache(None)
def tree(masks,dirs,N,figure):
 d=len(masks)
 for R,par in forests(d):
  good=True
  for i,j in it.combinations(range(d),2):
   u=masks[i]&masks[j]
   if R[i][j]:good &= (u==masks[i])
   elif R[j][i]:good &= (u==masks[j])
   else:good &= (u==0)
  if not good:continue
  if figure:
   if (R[0][1] or R[1][0])!=(dirs[0]==dirs[1]):continue
   if R[0][2]!=R[1][2]:continue
  zones=[]
  for x in range(4):
   inside=[i for i,m in enumerate(masks) if m>>x&1]
   deepest=[i for i in inside if not any(R[j][i] for j in inside)]
   assert len(deepest)<=1
   zones.append(deepest[0] if deepest else -1)
  starts=(-1,zones[0],-1,zones[3]);ends=(-1,zones[1],zones[2],-1)
  if all(pathword(par,tuple(x[r] for x in N),starts[r],ends[r]) for r in range(4)):return True
 return False
def masktest(C):
 I=addmats([x[1] for x in C]);N=addmats([x[2] for x in C])
 if I[0][0] or I[1][0] or I[0][5]:return False
 selfs=[j for j,x in enumerate(C) if any(x[3])]
 for eps in (1,-1):
  if not selfs and not any(x[4] for x in C):
   for a,b in it.product(tip_masks(I[0],0,eps),tip_masks(I[1],0,eps)):
    if a[2]==b[2] and (a[0]&b[0]) in (a[0],b[0]) and tree((a[0],b[0]),(a[1],b[1]),N,False):return True
  elif len(C)==3 and len(selfs)==1 and not any(x[4] for x in C):
   k=selfs[0];s=0 if C[k][3][0] else 1;j=1-s
   X=[x for i,x in enumerate(C) if i!=k]
   for a,b,c in it.product(tip_masks(X[0][1][s],1,eps),tip_masks(X[1][1][s],1,eps),tip_masks(I[j],0,eps)):
    if a[2]+b[2]==c[2] and tree((a[0],b[0],c[0]),(a[1],b[1],c[1]),(X[0][2][s],X[1][2][s],N[j]),True):return True
 return False
def loadDP(states,Q):
 D={(0,0,0)}
 for s in states:
  L=set(x[0] for x in s)
  D={z for z in (sumvec(a,b) for a,b in it.product(D,L)) if all(x<=y for x,y in zip(z,Q))}
 return D
counts=Counter();rows=[]
for labels in it.combinations_with_replacement(range(10),8):
 L=tuple(sum(T[i][j] for i in labels) for j in range(3));C=[i for i in labels if T[i][2]];O=[i for i in labels if not T[i][2]]
 if not L[0] or not L[1] or L[2] not in (2,4):continue
 if len(C)<(2 if L[2]==2 else 3):continue
 bits=sorted({parity(T[i]) for i in labels})
 if len(bits)!=2:continue
 reached={0}
 for _ in range(3):
  for i in labels:
   s={j for j,x in enumerate(T[i]) if x}
   if s&reached:reached|=s
 if len(reached)<3:continue
 ker=next(k for k in range(1,8) if all((k&b).bit_count()%2==0 for b in bits))
 Q=tuple((x+1)//2 for x in L);goals={(Q[0],Q[1],Q[2]),(Q[0],L[1]//2,Q[2])}
 flags=[0,0];num=[0,0];counts['domain-'+str(L[2])]+=1
 for h,eta in enumerate((0,ker)):
  for nrm in NN:
   if parity(nrm)!=ker:continue
   S={i:local(i,eta,nrm) for i in set(labels)}
   if any(not x for x in S.values()):continue
   CS=[tuple(x for x in S[i] if not (len(C)==3 and x[4])) for i in C]
   OS=[S[i] for i in O]
   if not all(CS):continue
   if not loadDP(OS+CS,Q)&goals:continue
   flags[h]|=1;num[h]+=1
   if flags[h]&2:continue
   DL=loadDP(OS,Q)
   for X in it.product(*CS):
    v=tuple(sum(x[0][j] for x in X) for j in range(3))
    if not any(tuple(a-b for a,b in zip(g,v)) in DL for g in goals):continue
    if masktest(X):flags[h]|=2;break
 key=','.join(map(str,L))+':'+''.join(map(str,bits))+':'+str(len(C))+':'+''.join(str(labels.count(i)) for i in range(10))
 rows.append((key,flags,num))
 for h in range(2):
  if flags[h]&1:counts[f'colored-{L[2]}-{h}']+=1
  if flags[h]&2:counts[f'mask-{L[2]}-{h}']+=1
 if any(x&1 for x in flags):counts[f'colored-{L[2]}-any']+=1
 if any(x&2 for x in flags):counts[f'mask-{L[2]}-any']+=1
J=lambda x:json.dumps(x,separators=(',',':'))
print(J(dict(columns=len(V),normals=len(NN),totals=sorted(counts.items()))))
for row in sorted(rows):print(J(row))
