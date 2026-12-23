# Run the rational shape replay in the same directory before this script.
# It supplies the exact enclosing balls and elementary rational operations.
# Usage: python -B '...-cusp-cutoff.py'
from pathlib import Path
from math import prod
name='poincare-r03-the-fixed-winding-seven-parent-has-a-twelve-tetrahedron-exact-hyperbolic-certificate-shapes.py'
exec(compile(Path(__file__).with_name(name).read_text(),name,'exec'))

# Cusp link geometry: the arbitrary seed edge has length one for each cusp.
TC=M._get_tetrahedra_gluing_data()
CI,PC=M._get_cusp_indices_and_peripheral_curve_data()
assert not any(any(R) for R in PC[1::2])
faces=[(1,2,3),(0,3,2),(0,1,3),(0,2,1)]
def cb(a):return (a,Q(0))
def invb(x):
 c=inv(x[0]);r=ab(c)*x[1];assert r<1
 return c,ab(c)*r/(1-r)
def factor(q):return cb((Q(q),Q(0)))
divb=lambda a,b:mulb(a,invb(b))
ZZ=[]
for q in Z:
 w=addb(cb(one),negb(q))
 ZZ.append((q,invb(w),divb(negb(w),q)))
def shape(t,f,g):
 h,j=sorted(set(range(4))-{f,g})
 return ZZ[t][{(0,1):0,(2,3):0,(0,2):1,(1,3):1,(0,3):2,(1,2):2}[(h,j)]]
E={}
def populate(t,v,f,u):
 F=faces[v];i=F.index(f);l=F[(i-1)%3];r=F[(i+1)%3]
 E[t,v]={f:u,l:negb(mulb(shape(t,l,f),u)),r:negb(divb(u,shape(t,f,r)))}
def input_edge(t,v,f):
 t1=TC[t][0][f];p=TC[t][1][f]
 return t1,p[v],p[f]
for c in range(3):
 t,v=next((t,v) for t in range(n) for v in range(4) if CI[t][v]==c)
 populate(t,v,faces[v][0],cb(one));active=[(t,v)]
 while active:
  t,v=active.pop()
  for f,e in E[t,v].items():
   t1,v1,f1=input_edge(t,v,f)
   assert CI[t1][v1]==c
   if (t1,v1) not in E:
    populate(t1,v1,f1,negb(e));active.append((t1,v1))
assert len(E)==48
def abs2(u):
 a,b=u[0];r=u[1]
 return max(abs(a)-r,0)**2+max(abs(b)-r,0)**2,(abs(a)+r)**2+(abs(b)+r)**2
TUV=[[cb(zero) for _ in range(2)] for _ in range(3)]
for (t,v),D in E.items():
 c=CI[t][v];F=faces[v]
 for j in range(2):
  for i,f in enumerate(F):
   d=PC[4*t+2*j][4*v+f] +2*PC[4*t+2*j][4*v+F[(i-1)%3]]
   TUV[c][j]=addb(TUV[c][j],mulb(D[f],factor(Q(d,6))))
std=[[] for _ in range(3)];links={}
for (t,v),D in E.items():
 c=CI[t][v];F=faces[v]
 # Use simple exact circumradius upper bound after geometric development.
 u,w=[D[f] for f in F[:2]]
 g=mulb(u,((w[0][0],-w[0][1]),w[1]))
 cross_min=max(Q(0),abs(g[0][1])-g[1]);assert cross_min>0
 radius2=prod(abs2(D[f])[1] for f in F)/(4*cross_min**2)
 std[c].append(radius2)
 for v1 in range(v+1,4):
  d=CI[t][v1];a,b=sorted((c,d));ids=(a,b);f=min(set(range(4))-{v,v1})
  p=abs2(D[f])[1]*abs2(E[t,v1][f])[1]
  links.setdefault(ids,[]).append(p)
# Exact seed factors, controlling all lifted tetrahedra simultaneously.
scales=list(map(Q,('17/10','8/5','9/20')))
assert all(scales[c]**2*max(v)<1 for c,v in enumerate(std))
assert all((scales[i]*scales[j])**2*max(v)<1 for (i,j),v in links.items())
def outlen(c,a,b):
 u,v=TUV[c]
 return abs2(mulb(factor(scales[c]),addb(mulb(u,factor(a)),mulb(v,factor(b)))))
for c in (0,1):
 assert outlen(c,1,0)[0]>Q(79,50)**2
 assert outlen(c,1,-1)[1]<Q(9,5)**2
assert outlen(2,0,-1)[0]>4
assert outlen(2,-1,0)[1]<Q(9,4)**2
assert 5*Q(79,50)-Q(9,5)>6 and 25*2-Q(9,4)>6
print('all simultaneous cusp standardity and separation checks pass')
print('both true binding slopes and true belt slope are >6 for |a|>=5')
