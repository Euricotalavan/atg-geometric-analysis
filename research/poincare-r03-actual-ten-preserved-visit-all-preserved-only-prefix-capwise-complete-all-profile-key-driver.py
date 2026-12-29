from itertools import combinations as C,product
import sys
T={'A':(0,1),'B':(0,2),'C':(1,0),'D':(1,1)}
R=[(0,0),(0,1),(1,0),(2,0)]
G={'22111111':[('A','A')],'2221111':[('A','B'),('B','A')],'222211':[('B','B')],'3211111':[('A','C'),('C','A')],'322111':[('A','D'),('D','A'),('B','C'),('C','B')],'32221':[('B','D'),('D','B')],'331111':[('C','C')],'33211':[('C','D'),('D','C')],'3322':[('D','D')]}
expected={'22111111':3200,'2221111':38400,'222211':115200,'3211111':12800,'322111':128000,'32221':307200,'331111':12800,'33211':102400,'3322':204800}
def options(c,k):
 a=list(range(c,10,2));f,d=T[k]
 for fs in C(list(C(a,3)),f):
  used={x for z in fs for x in z};assert len(used)==3*f
  r=[x for x in a if x not in used]
  for ds in C(list(C(r,2)),d):
   if len({x for z in ds for x in z})!=2*d:continue
   yield fs,ds
def make(k):
 for u,v in G[k]:
  for (fe,de),(fo,do) in product(options(0,u),options(1,v)):
   fs=fe+fo;ds=tuple(sorted(de+do))
   for xi in range(2):
    for sh in product(range(8),repeat=len(fs)):
     for roles in product(R,repeat=len(ds)):
      yield (xi,len(fs),len(ds),*[x for pair,z in zip(fs,sh) for x in (*pair,z)],*[x for pair,r in zip(ds,roles) for x in (*pair,*r)])
k=sys.argv[1];modes=list(make(k));assert len(modes)==len(set(modes))==expected[k]
def key(m):
 f,d=m[1:3];return (sum(m[6+4*j]<6 for j in range(f))+sum(m[5+4*f+4*j]==1 for j in range(d)),m)
for m in sorted(modes,key=key):print(*m)
