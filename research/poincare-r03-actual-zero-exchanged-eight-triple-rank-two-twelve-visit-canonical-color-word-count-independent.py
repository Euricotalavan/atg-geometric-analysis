# R664 actual E-zero t8 rank-two L12 canonical counts by separate Burnside fixed-word arithmetic.
import json,math,itertools
splits=["0220|0220","0220|0301","0220|1030","0220|1111","0220|2002","0301|1030","0301|1111","1030|1111","1111|1111"]
F=math.factorial
def countP(s):
 d=1
 for i,n in enumerate(map(int,s)):
  if i<3:d*=F(3-i)**n*F(n)
 assert F(6)%d==0
 return F(6)//d
def countC(s):
 d=math.prod(F(i)**int(n) for i,n in enumerate(s))
 return F(6)//d
def fixed(s,fixedslots,swap):
 # At most two full-C absent-P labels. Remaining P-named labels fixed independently.
 counts=[i for i,n in enumerate(s) for j in range(int(n)) if i]
 absent=[j for j,c in enumerate(counts) if c==3]
 if swap:
  assert len(absent)==2
  # Full-C swap uses exactly three opposite-label transposed pairs. No fixed slot allowed.
  if fixedslots:return 0
  assert len(counts)==2
  return 2**3
 out=0
 for slots in itertools.product(range(len(counts)),repeat=fixedslots):
  k=counts[:]
  for j in slots:k[j]-=1
  if any(x<0 or x%2 for x in k):continue
  d=math.prod(F(x//2) for x in k)
  out+=F((6-fixedslots)//2)//d
 return out
def fix(s,f):
 return sum(fixed(s,f,swap) for swap in range(F(int(s[3]))))
for S in splits:
 a,b=S.split("|");p=[countP(a),countP(b)];c=[countC(a),countC(b)]
 # Each nonidentity even shift moves a singleton label fixed by P naming in at least one color.
 assert int(a[1])+int(b[1])>0
 order=12*F(int(a[3]))*F(int(b[3]))
 n=c[0]*c[1]+3*(fix(a,2)*fix(b,0)+fix(a,0)*fix(b,2))
 assert n%order==0
 C=n//order;P=p[0]*p[1]
 print(json.dumps({"S":S,"Pparts":p,"Cnamed":c,"P":P,"C":C,"words":P*C},separators=(",",":")))
