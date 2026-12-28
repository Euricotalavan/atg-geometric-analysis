from itertools import combinations_with_replacement, permutations
import json
N=10
CANON=True
P=[(i,j) for i in range(0,N,2) for j in range(1,N,2)]
non=[(i,j) for i,j in P if (i-j)%N not in (1,N-1)]
FULL=(1<<N)-1
all_outer=[sum(m<<(N*i) for i in range(N) if m>>i&1) for m in range(1<<N)]
counts=dict(base=0,checks=0,hits=0,covered=0,actualWords=0,evenWords=0,fullParityWords=0)
diagrams=set()
def findwords(g,p,q,s,t,ms):
    pairs=[p,p,q,q,s,t]
    allowed=[]
    for i in range(N):
        j=(i+1)%N
        local=[e for e in range(6) if i in pairs[e]]
        arr=[]
        for w in permutations([i,j]+[N+e for e in local]):
            xi=w.index(i);xj=w.index(j)
            if (xi>xj)!=bool(g>>i&1):continue
            marks=[]
            for e in local:
                pos=w.index(N+e)
                # A visit on a_i belongs to I_i iff before x_i;
                # it belongs to I_(i+1) iff after x_(i+1).
                marks.append((e,((1<<i) if pos<xi else 0)^((1<<j) if pos>xj else 0)))
            arr.append((w,marks))
        allowed.append(arr)
    seen=[0]*6
    sums=[0]*6
    word=[]
    def rec(i):
        if i==N:
            counts['actualWords']+=1
            ends=[[] for _ in range(N+6)]
            for k,e in enumerate(word):ends[e].append(k)
            adj=[0]*(N+6)
            for k in range(N+6):
                a,b=ends[k]
                for j in range(k+1,N+6):
                    c,d=ends[j]
                    if ((a<c<b)!=(a<d<b)):
                        adj[k]|=1<<j;adj[j]|=1<<k
            odd=[k for k,m in enumerate(adj) if m.bit_count()%2]
            
            if odd:return
            counts['evenWords']+=1
            if any((adj[k]&adj[j]).bit_count()%2 for k in range(N+6) for j in range(k+1,N+6) if not (adj[k]>>j&1)):return
            counts['fullParityWords']+=1
            ren={}; lab=tuple(ren.setdefault(x,len(ren)) for x in word)
            diagrams.add((tuple(len(a[0][0]) if a else 0 for a in allowed),lab))
            return
        for w,marks in allowed[i]:
            valid=True
            for e,m in marks:
                if seen[e] and ((sums[e]&m) or (sums[e]^m)!=ms[e]):valid=False;break
            if not valid:continue
            for e,m in marks:seen[e]+=1;sums[e]^=m
            word.extend(w);rec(i+1);del word[-len(w):]
            for e,m in marks:seen[e]-=1;sums[e]^=m
    rec(0)
for g in range(1<<N):
    if CANON and any((((g<<s)|(g>>(N-s)))&FULL)<g for s in range(N)):continue
    counts['base']+=1
    adj=[0]*N
    for i in range(N):
        if g>>i&1:
            j=(i+1)%N;adj[i]|=1<<j;adj[j]|=1<<i
    # Use a full row-major matrix, not the first checker's upper-triangle signature.
    # Keep all diagonal and nonadjacent off-diagonal entries.
    keep=sum((FULL^adj[i])<<(N*i) for i in range(N))
    req=0
    for i in range(N):
        z=0
        for j in range(N):
            if adj[i]>>j&1:z^=adj[j]
        req|=z<<(N*i)
    req&=keep
    cz=[i for i,m in enumerate(adj) if not m]
    def options(i):
        j=(i+1)%N
        if g>>i&1:return [(1<<i),(1<<i)|(1<<j),(1<<j)]
        return [(1<<i),0,(1<<j)]
    opts={p:sorted(set(a^b for a in options(p[0]) for b in options(p[1]) if not a&b)) for p in P}
    sig={m:all_outer[m]&keep for arr in opts.values() for m in arr}
    singles={}
    allone=[(p,m) for p in P for m in opts[p]]
    for (p,m),(q,k) in combinations_with_replacement(allone,2):
        singles.setdefault(sig[m]^sig[k],[]).append((p,m,q,k))
    doubles={}
    totals={}
    for p in non:
        d={}
        for a,b in combinations_with_replacement(opts[p],2):d.setdefault(sig[a]^sig[b],[]).append((a,b))
        doubles[p]=d;totals[p]=len(opts[p])*(len(opts[p])+1)//2
    for ix,p in enumerate(non):
        for q in non[ix+1:]:
            counts['checks']+=totals[p]*totals[q]
            for x,left in doubles[p].items():
                target=req^x
                for y,right in doubles[q].items():
                    ss=singles.get(target^y)
                    if not ss:continue
                    counts['hits']+=len(left)*len(right)*len(ss)
                    for a,b in left:
                        for c,d in right:
                            for s,e,t,f in ss:
                                ms=[a,b,c,d,e,f]
                                if any(sum(m>>i&1 for m in ms)<2 for i in cz):continue
                                counts['covered']+=1
                                findwords(g,p,q,s,t,ms)
counts['unique']=len(diagrams)
from collections import Counter
profiles=Counter()
for lens,w in diagrams:
    ends=[[] for _ in range(16)]
    for i,x in enumerate(w): ends[x].append(i)
    G=[set() for _ in range(16)]
    for i,(a,b) in enumerate(ends):
        for j in range(i+1,16):
            c,d=ends[j]
            if (a<c<b)!=(a<d<b):G[i].add(j);G[j].add(i)
    seen=set();P=[];bits=tuple(i%2 for i,n in enumerate(lens) for _ in range(n))
    for i in range(16):
        if i in seen:continue
        q=[i];seen.add(i)
        for x in q:
            for y in G[x]:
                if y not in seen:seen.add(y);q.append(y)
        B=[bits[i] for i,x in enumerate(w) if x in q]
        P.append((len(q),sum(x!=B[(i+1)%len(B)] for i,x in enumerate(B))//2))
    profiles[tuple(sorted(P))]+=1
print(json.dumps(dict(counts=counts,diagrams=sorted(diagrams),profiles=sorted(profiles.items())),separators=(',',':')))
