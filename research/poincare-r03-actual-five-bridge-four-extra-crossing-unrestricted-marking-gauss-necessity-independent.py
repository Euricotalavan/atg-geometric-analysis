# Independent full symmetric row-major Gram and explicit C-degree checks.
from itertools import combinations_with_replacement
import json
N=10;mask=(1<<N)-1
support=[(a,b) for a in range(0,N,2) for b in range(1,N,2)]
non=[s for s in support if (s[0]-s[1])%N not in (1,N-1)]
outer=[sum(m<<(N*i) for i in range(N) if m>>i&1) for m in range(1<<N)]
counts=dict(base=0,checks=0,hits=0,covered=0);survivors=[]
for g in range(1<<N):
 counts['base']+=1
 adj=[0]*N
 for i in range(N):
  if g>>i&1:
   j=(i+1)%N;adj[i]|=1<<j;adj[j]|=1<<i
 keep=sum((mask^adj[i])<<(N*i) for i in range(N))
 req=0
 for i in range(N):
  z=0
  for j in range(N):
   if adj[i]>>j&1:z^=adj[j]
  req|=z<<(N*i)
 req&=keep
 C=[i for i in range(N) if adj[i]==0]
 def visits(i):
  j=(i+1)%N
  return (1<<i, ((1<<i)|(1<<j)) if g>>i&1 else 0,1<<j)
 opts={}
 for s in support:
  opts[s]=sorted({a^b for a in visits(s[0]) for b in visits(s[1]) if not a&b})
 sig={m:outer[m]&keep for arr in opts.values() for m in arr}
 meet={}
 one=[(s,m) for s in support for m in opts[s]]
 for (p,u),(q,v) in combinations_with_replacement(one,2):
  meet.setdefault(sig[u]^sig[v],[]).append((p,u,q,v))
 for s in non:
  for a,b in combinations_with_replacement(opts[s],2):
   counts['checks']+=1
   cand=meet.get(req^sig[a]^sig[b],[])
   counts['hits']+=len(cand)
   for p,u,q,v in cand:
    if any(sum(m>>i&1 for m in [a,b,u,v])<2 for i in C):continue
    counts['covered']+=1
    survivors.append([g,support.index(s),a,b,support.index(p),u,support.index(q),v])
print(json.dumps(dict(counts=counts,survivors=survivors),separators=(',',':')))