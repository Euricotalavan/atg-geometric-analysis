from itertools import product
def match(A):
 if not A:return [()]
 p=A[0];Z=[]
 for q in A[1:]:
  for m in match([a for a in A if a not in (p,q)]):Z.append(((p,q),)+m)
 return Z
def part(p):
 A=list(range(p,10,2));return [m for s in A for m in match([a for a in A if a!=s])]
def options():
 for X,Y in product(part(0),part(1)):
  pairs=sorted(X+Y)
  for r in product(((0,0),(0,1),(1,0),(2,0)),repeat=4):
   for xi in (0,1):
    yield (xi,0,4,*[x for e,t in zip(pairs,r) for x in (*e,*t)])
K=list(options());assert len(K)==len(set(K))==115200
for m in sorted(K,key=lambda m:(sum(m[i]==1 for i in (5,9,13,17)),m)):print(*m)
