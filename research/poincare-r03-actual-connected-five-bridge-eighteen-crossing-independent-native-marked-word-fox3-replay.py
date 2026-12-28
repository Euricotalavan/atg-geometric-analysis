# Independent native c18 marked word restoration from complete exact masks.
import itertools,json,sys,zlib,base64,hashlib
from collections import defaultdict
n=10;k=8;SUP=[(a,b) for a in range(0,n,2) for b in range(1,n,2)]
def comp(D):
    used=set();ret=[]
    for i in range(len(D)):
        if i in used:continue
        Q=[i];used.add(i)
        for v in Q:
            for j in range(len(D)):
                if D[v]>>j&1 and j not in used:used.add(j);Q.append(j)
        ret.append(sum(1<<j for j in Q))
    return ret
def visits(g,j):
    a,b=j,(j+1)%n;order=[b,a] if (g>>j)&1 else [a,b]
    return [((1<<a) if q<=order.index(a) else 0)|((1<<b) if q>order.index(b) else 0) for q in range(3)]
# Independent true cyclic under-arc labels with modular row elimination.
def color(l,w):
    c=len(w)//2
    bank=[j for j,z in enumerate(l) for _ in range(z)]
    under=[j for j,b in enumerate(bank) if b%2]
    start={j:i for i,j in enumerate(under)}
    A=[[0]*c for _ in range(c)]
    for j,x in enumerate(w):
        if j in start:
            i=start[j];A[x][i]-=1;A[x][(i-1)%c]-=1
        else:
            p=max((i for i in under if i<j),default=under[-1]);A[x][start[p]]+=2
    A=[[z%3 for z in r[:-1]] for r in A];rank=0
    for j in range(c-1):
        i=next((t for t in range(rank,c) if A[t][j]),None)
        if i is None:continue
        A[i],A[rank]=A[rank],A[i]
        u=A[rank][j]
        A[rank]=[(v*u)%3 for v in A[rank]]
        for q in range(rank+1,c):
            if A[q][j]:
                t=A[q][j];A[q]=[(a-t*b)%3 for a,b in zip(A[q],A[rank])]
        rank+=1
    return rank<c-1
def emit(s):
    b=(s+'\n').encode('ascii');q=zlib.compress(b,9);assert zlib.decompress(q)==b
    print(len(b),hashlib.sha256(b).hexdigest(),base64.b64encode(q).decode('ascii'),flush=True)
rows=[]
for line in sys.stdin:
    if line.strip()=="END":break
    if not line.strip():continue
    r=json.loads(zlib.decompress(base64.b64decode(line.split(" ",2)[2])))
    if r.get("rows"):rows.append((r["g"],r["rows"]))

# Independent true support/slot placement and even-position constrained permutations
W=set();COL={};cnt=[0]*8;gh=[]
for g,R in rows:
    V=[visits(g,j) for j in range(n)];O=defaultdict(list);Z=defaultdict(list)
    for s,(a,b) in enumerate(SUP):
        for u,v in itertools.product(range(3),repeat=2):
            if not V[a][u]&V[b][v]:
                m=V[a][u]^V[b][v];O[m].append((s,u,v));Z[s,m].append((s,u,v))
    phys=set();local=[0]*8
    for mm in R:
        local[0]+=1
        for Q in itertools.product(*(O[x] for x in mm)):
            Q=tuple(sorted(Q))
            if Q in phys:continue
            phys.add(Q);local[1]+=1
            seen=set();pair=False
            for si,u,v in Q:
                a,b=SUP[si]
                if (a-b)%n in (1,n-1):continue
                if si in seen:pair=True
                seen.add(si)
            if not pair:continue
            local[2]+=1
            slots=[[[] for _ in range(3)] for _ in range(n)]
            for j,(s0,u,v) in enumerate(Q):
                x,y=SUP[s0];slots[x][u].append(n+j);slots[y][v].append(n+j)
            L=tuple(2+sum(map(len,T)) for T in slots)
            # independent exact absolute positions of each designated visit
            dp=[[] for _ in range(n)];start=[];pos=0
            order=[]
            for j in range(n):
                a0,b0=j,(j+1)%n
                if (g>>j)&1:a0,b0=b0,a0
                order.append((a0,b0))
                T=slots[j];start.append((pos,pos+len(T[0])+1,pos+len(T[0])+len(T[1])+2))
                dp[a0].append(pos+len(T[0]));dp[b0].append(pos+len(T[0])+1+len(T[1]));pos+=L[j]
            if any((a0-b0)%2==0 for a0,b0 in dp):continue
            pp={};words=[]
            def check():
                local[3]+=1;w=[]
                for j in range(n):
                    a0,b0=order[j]
                    w.extend(words[3*j]);w.append(a0);w.extend(words[3*j+1]);w.append(b0);w.extend(words[3*j+2])
                P=[tuple(i for i,v in enumerate(w) if v==j) for j in range(n+k)]
                assert all((a0-b0)%2 for a0,b0 in P)
                local[4]+=1;D=[0]*(n+k)
                for j,(a0,b0) in enumerate(P):
                    for i0,(c0,d0) in enumerate(P[:j]):
                        if (a0<c0<b0)!=(a0<d0<b0):D[i0]|=1<<j;D[j]|=1<<i0
                if len(comp(D))!=1:return
                local[5]+=1
                if any((D[j]&D[i0]).bit_count()%2 for j in range(n+k) for i0 in range(j) if not (D[j]>>i0)&1):return
                local[6]+=1
                lab={};nw=tuple(lab.setdefault(x,len(lab)) for x in w);key=(L,nw)
                if key not in COL:COL[key]=color(L,nw)
                if not COL[key]:return
                local[7]+=1;W.add(key)
            def rec(q):
                if q==3*n:check();return
                j,v=divmod(q,3)
                for T in itertools.permutations(slots[j][v]):
                    added=[];ok=True
                    for pos0,x in enumerate(T):
                        parity=(start[j][v]+pos0)%2
                        if x in pp:
                            if pp[x]==parity:ok=False;break
                        else:pp[x]=parity;added.append(x)
                    if ok:words.append(T);rec(q+1);words.pop()
                    for x in added:del pp[x]
            rec(0)
    for j in range(8):cnt[j]+=local[j]
    gh.append((g,*local))
WORDS=sorted(W)
emit(json.dumps(dict(cnt=cnt,unique=len(WORDS),gh=gh),separators=(",",":")))
emit(json.dumps(WORDS,separators=(",",":")))
