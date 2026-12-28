from itertools import product, combinations
from math import gcd
C=[v for v in product(range(-3,4),repeat=3) if sum(map(abs,v)) in (1,3)]
N=set()
for a,b in combinations(C,2):
 v=(a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
 d=gcd(gcd(v[0],v[1]),v[2])
 if not d: continue
 v=tuple(x//d for x in v)
 if next(x for x in v if x)<0: v=tuple(-x for x in v)
 N.add(v)
from collections import Counter
count=Counter(''.join(str(abs(x)%2) for x in v) for v in N)
print(len(C),len(N),dict(sorted(count.items())))
print('max absolute coefficient',max(abs(x) for v in N for x in v))
