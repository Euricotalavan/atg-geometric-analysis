from fractions import Fraction as Q
from itertools import combinations,product
import snappy

# Rational (cos theta, sin theta) with four exact quadrant rotations.
def rotate(a,b,j):
 return ((a,b),(-b,a),(-a,-b),(b,-a))[j]
def pts():
 for j in range(4):
  for k in range(32):
   t=Q(k,32);yield rotate((1-t*t)/(1+t*t),2*t/(1+t*t),j)
def zsquare(a,b):return a*a-b*b,2*a*b
def branch(a,b):
 c,d=zsquare(*zsquare(a,b));return ((4+a)*c,(4+a)*d,b)
components=[
 [branch(a,b) for a,b in pts()],
 [(0,0,-8),(0,0,8),(-12,0,8),(-12,0,-8)],
 [(Q(7,2)+Q(13,10)*a,0,Q(13,10)*b) for a,b in pts()]]
def proj(p):
 x,y,z=p;return (x+Q(7,113)*z,y-Q(19,107)*z)
def sub(a,b):return(a[0]-b[0],a[1]-b[1])
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
lines={}
for c,P in enumerate(components):
 for i,A in enumerate(P):
  B=P[(i+1)%len(P)];a=proj(A);delta=sub(proj(B),a)
  assert delta!=(0,0)
  lines[c,i]=(a,delta,A[2],B[2]-A[2])
passes=[[] for C in components]; crossings=[]; positions=set()
for I,J in combinations(lines,2):
 if I[0]==J[0] and (I[1]-J[1])%len(components[I[0]]) in (1,len(components[I[0]])-1):continue
 a,u,z,dz=lines[I];b,v,w,dw=lines[J];den=cross(u,v)
 aa=sub(b,a)
 if not den:
  if not cross(aa,u):
   axis=0 if u[0] else 1
   a0,a1=sorted([a[axis],a[axis]+u[axis]]);b0,b1=sorted([b[axis],b[axis]+v[axis]])
   assert a1<b0 or b1<a0
  continue
 t=Q(cross(aa,v),den);s=Q(cross(aa,u),den)
 if 0<=t<=1 and 0<=s<=1:
  assert 0<t<1 and 0<s<1
  xy=tuple(x+t*y for x,y in zip(a,u));assert xy not in positions
  positions.add(xy)
  zz=z+t*dz;ww=w+s*dw;assert zz!=ww
  n=len(crossings)
  crossings.append((I,J,(zz<ww),den>0))
  passes[I[0]].append((I[1],t,n,0))
  passes[J[0]].append((J[1],s,n,1))
labels={};offset=0
for P in passes:
 P.sort()
 for j,(_,_,n,r) in enumerate(P):
  labels[n,r]=(offset+(j-1)%len(P),offset+j)
 offset+=len(P)
pd=[]
for n,(I,J,i_under,positive) in enumerate(crossings):
 ur=0 if i_under else 1;vr=1-ur
 ui,uo=labels[n,ur];vi,vo=labels[n,vr]
 if positive!=i_under:vi,vo=vo,vi
 pd.append((ui,vi,uo,vo))


snappy.set_rand_seed(479)
PD=[(16,19,17,0),(24,1,25,0),(1,22,2,21),(2,33,3,28),
 (15,4,16,5),(32,3,33,4),(10,5,11,6),(26,7,27,6),(7,20,8,27),
 (8,29,9,30),(30,9,31,10),(25,12,26,11),(12,21,13,20),
 (13,28,14,29),(31,14,32,15),(23,18,24,17),(18,23,19,22)]
assert pd==PD
L=snappy.Link(pd)
assert L.linking_matrix()==[[0,4,-3],[4,0,0],[-3,0,0]]
assert list(map(len,L.link_components))==[20,8,6]
M=L.exterior()
assert M.triangulation_isosig()=='kLLLvQQkbefgjjiiijhxxuvfrvvbsj_cabBbEdabBcabBa'
G=M.fundamental_group()
assert G.generators()==['a','b','c']
chi=(1,0,1)
def value(w):
 return sum(chi[ord(c.lower())-ord('a')] for c in w)%2
assert [value(r) for r in G.relators()]==[0,0]
assert [tuple(map(value,p)) for p in G.peripheral_curves()]==[(1,0),(0,0),(0,1)]
M.dehn_fill((2,0),0)
N=M.cover([[1,0],[0,1],[1,0]])
assert N.cover_info()['degree']==2 and N.cover_info()['type']=='cyclic'
assert [tuple(c['filling']) for c in N.cusp_info()]==[(1,0),(0,0),(0,0),(0,0)]
assert N.triangulation_isosig()=='uLLLvMPMLMPPMPcbefgjllkmomnqqrprstttxxuvrauhqpablxpkaheha_dabcBabBbCbBbaabaBba(1,0)(0,0)(0,0)(0,0)'
Y=N.filled_triangulation()
SIG='mLLPvMPPQcdefiikklljlkhsxxxhdeltfjr_cabaBbBaBbBbaBb'
assert Y.num_cusps()==3 and Y.num_tetrahedra()==12 and Y.triangulation_isosig()==SIG

def peripheral_push(base,lift):
 G=base._get_tetrahedra_gluing_data(); H=lift._get_tetrahedra_gluing_data()
 C,P=base._get_cusp_indices_and_peripheral_curve_data()
 D,R=lift._get_cusp_indices_and_peripheral_curve_data()
 assert len(H)==2*len(G) and all(len(row)==16 for row in P+R)
 assert not any(any(row) for S in (P,R) for row in S[1::2])
 assert all(H[i][0][f]//2==G[i//2][0][f] and H[i][1][f]==G[i//2][1][f] for i in range(len(H)) for f in range(4))
 def go(g,x):
  i,v,f=x;j=g[i][0][f];p=g[i][1][f];return (j,p[v],p[f])
 def edges(g,c,j):
  return [x for i in range(len(g)) for v in range(4) for f in range(4)
          if f!=v and c[i][v]==j and (x:=(i,v,f))<go(g,x)]
 def rref(rows):
  B={}
  for row in rows:
   u=list(map(Q,row))
   for k,b in sorted(B.items()):
    t=u[k]
    if t:u=[x-t*y for x,y in zip(u,b)]
   k=next((i for i,v in enumerate(u) if v),None)
   if k is not None:
    v=u[k];B[k]=[x/v for x in u]
  return B
 def side(g,P,j,x):
  i,v,f=x
  return P[4*i+2*j][4*v+f]
 out=[]
 for k in range(4):
  downstairs={C[i//2][v] for i in range(len(H)) for v in range(4) if D[i][v]==k}
  assert len(downstairs)==1
  c=downstairs.pop()
  E=edges(G,C,c); pos={e:j for j,e in enumerate(E)}; l=len(E)
  B=[]
  # Every small dual two-cell closes about a true cusp vertex.
  for i,v,f in E:
   for w in range(4):
    if w in (v,f):continue
    start=(i,v,f,w);x=start;bd=[0]*l;used=set()
    while x not in used:
     used.add(x)
     j,u,g,h=x; t,U,G0=go(G,(j,u,g))
     z=min((j,u,g),(t,U,G0))
     bd[pos[z]]+=(1 if z==(j,u,g) else -1)
     V=G[j][1][g][h]
     G1,=set(range(4))-{U,G0,V}
     x=t,U,G1,V
    assert x==start
    B.append(bd+[0,0])
  for j in range(2):
   assert all(side(G,P,j,e)==-side(G,P,j,go(G,e)) for e in E)
   B.append([side(G,P,j,e) for e in E]+[int(j==0),int(j==1)])
  # Output a fully marked matrix (columns are lifted basis images).
  piv=rref(B)
  assert all(i<l for i in piv)
  ans=[]
  for j in range(2):
   u=[Q(0)]*(l+2)
   for e in edges(H,D,k):
    assert side(H,R,j,e)==-side(H,R,j,go(H,e))
    i,v,f=e; x=(i//2,v,f);y=min(x,go(G,x))
    u[pos[y]]+=(1 if x==y else -1)*side(H,R,j,e)
   for i,b in sorted(piv.items()):
    t=u[i]
    if t:u=[x-t*y for x,y in zip(u,b)]
   assert not any(u[:l]) and all(v.denominator==1 for v in u[l:])
   ans.append(tuple(-int(t) for t in u[l:]))
  out.append((c,tuple(ans)))
 return out
expected=[(0,((2,0),(-4,1))),(1,((0,1),(-1,1))),
          (1,((0,1),(-1,1))),(2,((-1,0),(0,-2)))]
assert peripheral_push(M,N)==expected
print(PD)
print('verified peripheral columns',expected)
print('12-tetrahedron decorated signature',SIG)
