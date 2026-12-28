# R668 independent full 1024 marking, six-extra fixed support, exactly integer full symmetric necessity.
from itertools import combinations_with_replacement,product,permutations
from collections import defaultdict,Counter
import json,sys
n=10; full=(1<<n)-1
supports=[(a,b) for a in range(0,n,2) for b in range(1,n,2)]
outer=[sum((m<<(i*n)) for i in range(n) if m>>i&1) for m in range(1<<n)]
cnt=dict(base=0,checks=0,hits=0,covered=0); out=[]; diagrams=set()
wordcnt=dict(actualWords=0,evenWords=0,fullParityWords=0)
def comp_table(lens,w,G):
    seen=set(); profiles=[]
    bits=tuple(i%2 for i,k in enumerate(lens) for _ in range(k))
    for i in range(16):
        if i in seen:continue
        todo=[i];seen.add(i)
        for v in todo:
            for j in range(16):
                if G[v]>>j&1 and j not in seen:seen.add(j);todo.append(j)
        B=[bits[j] for j,x in enumerate(w) if x in todo]
        runs=sum(x!=B[(i+1)%len(B)] for i,x in enumerate(B))//2
        profiles.append((len(todo),runs))
    return tuple(sorted(profiles))
profile_count=Counter()
for g in range(1<<n):
    cnt['base']+=1
    G=[0]*n
    for i in range(n):
        if g>>i&1:
            j=(i+1)%n
            G[i]|=1<<j;G[j]|=1<<i
    C=tuple(i for i in range(n) if not G[i])
    keep=sum((full^row)<<(i*n) for i,row in enumerate(G))
    sq=0
    for i,row in enumerate(G):
        r=0
        for j in range(n):
            if row>>j&1:r^=G[j]
        sq|=r<<(i*n)
    req=sq&keep
    slot=[]
    for j in range(n):
        # Independent membership: before/after each actual designated visit.
        d=((j+1)%n,j) if g>>j&1 else (j,(j+1)%n)
        slot.append(tuple(((1<<j) if k<=d.index(j) else 0)|((1<<((j+1)%n)) if k>d.index((j+1)%n) else 0) for k in range(3)))
    choices=[]
    maps=[]
    for u,v in supports:
        z=defaultdict(list)
        for i,j in product(range(3),repeat=2):
            a,b=slot[u][i],slot[v][j]
            if not a&b:z[a^b].append((i,j))
        choices.append(sorted(z));maps.append(z)
    single=tuple((i,m,outer[m]&keep) for i,x in enumerate(choices) for m in x)
    pair=defaultdict(list)
    for i,j in combinations_with_replacement(range(len(single)),2):
        pair[single[i][2]^single[j][2]].append((i,j))
    k=1 # actual a0,a3, repeated unique nonadjacent odd support
    for a,b in combinations_with_replacement(choices[k],2):
        cnt['checks']+=1;target=req^((outer[a]^outer[b])&keep)
        for key,first in pair.items():
            second=pair.get(target^key)
            if not second:continue
            for i,j in first:
                s,u,_=single[i];t,v,_=single[j]
                for z,q in second:
                    if z<j:continue
                    h,wm,_=single[z];f,x,_=single[q]
                    cnt['hits']+=1
                    masks=(a,b,u,v,wm,x)
                    if any(sum(m>>r&1 for m in masks)<2 for r in C):continue
                    cnt['covered']+=1
                    out.append((g,a,b,s,u,t,v,h,wm,f,x))
                    ss=(1,1,s,t,h,f)
                    ars=[supports[f1] for f1 in ss]
                    lens=[2]*n
                    for aa,bb in ars:lens[aa]+=1;lens[bb]+=1
                    for chosen in product(*(maps[f1][m] for f1,m in zip(ss,masks))):
                        cells=[[[] for _ in range(3)] for _ in range(n)]
                        for e,((aa,bb),(i0,j0)) in enumerate(zip(ars,chosen)):
                            cells[aa][i0].append(n+e);cells[bb][j0].append(n+e)
                        for P in product(*(tuple(permutations(c)) for cell in cells for c in cell)):
                            word=[]
                            for j0 in range(n):
                                d0,d1=j0,(j0+1)%n
                                if g>>j0&1:d0,d1=d1,d0
                                word+=list(P[3*j0])+[d0]+list(P[3*j0+1])+[d1]+list(P[3*j0+2])
                            wordcnt['actualWords']+=1
                            ends=[[] for _ in range(16)]
                            for i0,x0 in enumerate(word):ends[x0].append(i0)
                            adj=[0]*16
                            for j0,(a1,b1) in enumerate(ends):
                                for k1 in range(j0+1,16):
                                    c,d=ends[k1]
                                    if (a1<c<b1)!=(a1<d<b1):adj[j0]|=1<<k1;adj[k1]|=1<<j0
                            if any(row.bit_count()%2 for row in adj):continue
                            wordcnt['evenWords']+=1
                            if any((adj[j0]&adj[k1]).bit_count()%2 for j0 in range(16) for k1 in range(j0+1,16) if not adj[j0]>>k1&1):continue
                            wordcnt['fullParityWords']+=1
                            ren={};v0=tuple(ren.setdefault(x0,len(ren)) for x0 in word)
                            wordkey=(tuple(lens),v0)
                            if wordkey not in diagrams:
                                diagrams.add(wordkey)
                                profile_count[comp_table(lens,word,adj)]+=1
    if g%64==63:print(g,cnt,file=sys.stderr,flush=True)
# Exact lossless packed records, sorted numerical lexicographic; 2 base32 digits per mask field, hex one char per length/crossing.
B32='0123456789abcdefghijklmnopqrstuv'
def enc(x): return B32[x>>5]+B32[x&31]
print(json.dumps(dict(counts=cnt,wordcounts=dict(records=len(out),**wordcnt,unique=len(diagrams))),separators=(',',':')))
print(''.join(enc(x) for row in sorted(out) for x in row))
print(''.join(format(x,'x') for L,w0 in sorted(diagrams) for x in L+w0))
print(json.dumps(sorted(profile_count.items()),separators=(',',':')))
