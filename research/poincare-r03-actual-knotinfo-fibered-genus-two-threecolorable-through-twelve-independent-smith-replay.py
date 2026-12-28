# Exact R663 replay of the selected KnotInfo invariant rows.
# Input JSON Lines from stdin: name, crossing, det, pd, alex, monodromy, symmetry, fullsymmetry, geometry.
import sys,json,itertools
from sympy import Matrix,ZZ
from sympy.matrices.normalforms import smith_normal_form

def DSU(n):
 p=list(range(n))
 def root(x):
  while p[x]!=x:
   p[x]=p[p[x]]
   x=p[x]
  return x
 def merge(a,b):
  a,b=root(a),root(b)
  if a==b:return False
  p[b]=a
  return True
 return root,merge

def pddata(pd):
 n=len(pd);root,merge=DSU(2*n+1)
 for a,b,c,d in pd:
  assert c==a%(2*n)+1
  assert b%(2*n)+1==d or d%(2*n)+1==b
  merge(b,d)
 roots=sorted({root(i) for i in range(1,2*n+1)})
 assert len(roots)==n
 arc=[roots.index(root(i)) for i in range(1,2*n+1)]
 C=[(arc[a-1],arc[b-1],arc[c-1]) for a,b,c,d in pd]
 return C,arc

def actual_color_orbits(C,n):
 # Independent exact F_3 RREF; normalize first Wirtinger arc to 0.
 A=[]
 for a,b,c in C:
  row=[0]*n;row[a]+=1;row[c]+=1;row[b]-=2
  A.append([x%3 for x in row])
 A.append([1]+[0]*(n-1))
 pos=0; piv=[]
 for c in range(n):
  j=next((j for j in range(pos,len(A)) if A[j][c]),None)
  if j is None:continue
  A[pos],A[j]=A[j],A[pos]
  inv=1 if A[pos][c]==1 else 2
  A[pos]=[(x*inv)%3 for x in A[pos]]
  for j in range(len(A)):
   if j!=pos and A[j][c]:
    q=A[j][c];A[j]=[(x-q*y)%3 for x,y in zip(A[j],A[pos])]
  piv.append(c);pos+=1
 free=[c for c in range(n) if c not in piv]
 ans=[]
 for vals in itertools.product(range(3),repeat=len(free)):
  if not any(vals):continue
  v=[0]*n
  for c,z in zip(free,vals):v[c]=z
  for j,c in enumerate(piv):v[c]=(-sum(A[j][d]*v[d] for d in free))%3
  assert v[0]==0 and all((v[a]+v[c]-2*v[b])%3==0 for a,b,c in C)
  assert len(set(v))==3
  if next(x for x in v if x)==1:ans.append(v)
 assert len(ans)==(3**len(free)-1)//2
 return sorted(ans),len(free)

def snf(rows,cols):
 n=len(cols)
 D=smith_normal_form(Matrix([[r[i] for i in cols] for r in rows]),domain=ZZ)
 d=[abs(int(D[i,i])) for i in range(min(D.rows,D.cols))]
 nz=[a for a in d if a]
 return [n-len(nz),[a for a in nz if a>1]]

def tree_for(edges,n,reverse=False):
 root,merge=DSU(3);T=[]
 for k in (range(n-1,-1,-1) if reverse else range(n)):
  s,t=edges[k]
  if merge(s,t):T.append(k)
 assert len(T)==2
 return T

def branched_reduced(C,v,reverse=False):
 n=len(v)
 # One unoriented edge joining the two swapped sheets per meridian.
 edges=[tuple(s for s in range(3) if s!=x) for x in v]
 T=tree_for(edges,n,reverse)
 cols=[i for i in range(n) if i not in T]
 def lift(word,s):
  p=s;row=[0]*n
  for i in word:
   q=(2*v[i]-p)%3
   row[i]+=(q>p)-(q<p)
   p=q
  assert p==s
  return row
 rows=[lift((c,b,a,b),s) for a,b,c in C for s in range(3)]
 return snf(rows,cols)

def ordinary_full(pd,C,v,sgn=1,reverse=False):
 n=len(v)
 # Actual 3-sheet lifts of each oriented generator edge.
 edges=[(s,(2*v[i]-s)%3) for s in range(3) for i in range(n)]
 T=tree_for(edges,3*n,reverse)
 cols=[i for i in range(3*n) if i not in T]
 eps=[sgn*(1 if d%(2*n)+1==b else -1) for a,b,c,d in pd]
 order=sorted(range(n),key=lambda j:pd[j][0])
 assert all(C[j][2]==C[order[(i+1)%n]][0] for i,j in enumerate(order))
 base=C[order[0]][0]+1
 w=sum(eps)
 lon=[eps[j]*(C[j][1]+1) for j in reversed(order)]
 if w:lon += [-((w>0)-(w<0))*base]*abs(w)
 def lift(word,s):
  p=s;row=[0]*(3*n)
  for x in word:
   i=abs(x)-1;q=(2*v[i]-p)%3
   row[(p if x>0 else q)*n+i]+=(1 if x>0 else -1)
   p=q
  assert p==s
  return row
 rels=[[-(c+1),eps[j]*(b+1),a+1,-eps[j]*(b+1)] for j,(a,b,c) in enumerate(C)]
 relrows=[lift(rel,s) for rel in rels for s in range(3)]
 caprows=[lift([i+1] if s==v[i] else [i+1,i+1],s) for i in range(n) for s in range(3)]
 Nrows=[lift(lon,s) for s in range(3)]
 return snf(relrows+caprows,cols),snf(relrows+Nrows,cols)

for l in sys.stdin:
 if not l.strip():continue
 row=json.loads(l);pd=json.loads(row["pd"]);C,arc=pddata(pd);n=len(C)
 colors,dim=actual_color_orbits(C,n)
 result=[]
 for v in colors:
  q=branched_reduced(C,v);assert q==branched_reduced(C,v,True)
  qn=ordinary_full(pd,C,v);assert qn[0]==q
  for sign in (-1,1):
   for reverse in (False,True):
    assert ordinary_full(pd,C,v,sign,reverse)==qn
  # Also swap the two sheets fixing the normalized base color.
  vs=[(-x)%3 for x in v]
  assert ordinary_full(pd,C,vs)==qn and branched_reduced(C,vs)==q
  result.append({"color":v,"Q":q,"N":qn[1]})
 print(json.dumps({"name":row["name"],"det":row["det"],"normalized_color_dim":dim,"orbits":result},separators=(",",":")))
