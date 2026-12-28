from itertools import combinations_with_replacement, permutations
import json
N=10
P=[(i,j) for i in range(0,N,2) for j in range(1,N,2)]
non=[(i,j) for i,j in P if (i-j)%N not in (1,N-1)]
FULL=(1<<N)-1
all_outer=[sum(m<<(N*i) for i in range(N) if m>>i&1) for m in range(1<<N)]
counts=dict(base=0,checks=0,hits=0,covered=0,actualWords=0,evenWords=0,fullParityWords=0)
records=[]
words=[]
def findwords(g,p,q,s,ms,record):
    pairs=[p,p,q,q,s]
    allowed=[]
    for i in range(N):
        j=(i+1)%N
        local=[e for e in range(5) if i in pairs[e]]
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
    seen=[0]*5
    sums=[0]*5
    word=[]
    def rec(i):
        if i==N:
            counts['actualWords']+=1
            ends=[[] for _ in range(N+5)]
            for k,e in enumerate(word):ends[e].append(k)
            adj=[0]*(N+5)
            for k in range(N+5):
                a,b=ends[k]
                for j in range(k+1,N+5):
                    c,d=ends[j]
                    if ((a<c<b)!=(a<d<b)):
                        adj[k]|=1<<j;adj[j]|=1<<k
            odd=[k for k,m in enumerate(adj) if m.bit_count()%2]
            words.append([record,list(word),odd])
            if odd:return
            counts['evenWords']+=1
            if any((adj[k]&adj[j]).bit_count()%2 for k in range(N+5) for j in range(k+1,N+5) if not (adj[k]>>j&1)):return
            counts['fullParityWords']+=1
            return
        for w,marks in allowed[i]:
            valid=True
            for e,m in marks:
                if seen[e] and (sums[e]^m)!=ms[e]:valid=False;break
            if not valid:continue
            for e,m in marks:seen[e]+=1;sums[e]^=m
            word.extend(w);rec(i+1);del word[-len(w):]
            for e,m in marks:seen[e]-=1;sums[e]^=m
    rec(0)
for g in range(1<<N):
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
    opts={p:sorted(set(a^b for a in options(p[0]) for b in options(p[1]))) for p in P}
    sig={m:all_outer[m]&keep for arr in opts.values() for m in arr}
    singles={}
    for p in P:
        for m in opts[p]:singles.setdefault(sig[m],[]).append((p,m))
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
                            for s,e in ss:
                                ms=[a,b,c,d,e]
                                if any(sum(m>>i&1 for m in ms)<2 for i in cz):continue
                                counts['covered']+=1
                                record=[g,list(p),list(q),list(s),ms]
                                records.append(record)
                                findwords(g,p,q,s,ms,record)
print(json.dumps(dict(counts=counts,records=sorted(records),words=sorted(words)),separators=(',',':')))

