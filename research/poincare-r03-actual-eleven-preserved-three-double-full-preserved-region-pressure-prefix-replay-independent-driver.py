from itertools import combinations,product
E=tuple(range(0,11,2));O=tuple(range(1,11,2))
def match(A):
 if not A:return [()]
 a=A[0]
 return [((a,b),)+r for b in A[1:] for r in match(tuple(x for x in A if x not in (a,b)))]
R=[(0,0),(0,1),(1,0),(2,0)]
K=[]
for T in combinations(E,2):
 for D in match(tuple(x for x in E if x not in T)):
  for d in combinations(O,2):
   pairs=sorted(D+(d,))
   for role in product(R,repeat=3):K.append((1,0,3,*[x for p,r in zip(pairs,role) for x in (*p,*r)]))
assert len(K)==len(set(K))==28800
for k in sorted(K,key=lambda k:(sum(k[i]==1 for i in (5,9,13)),k)):print(*k)
