#!/usr/bin/env python3
"""Independent literal complete P24 archive and residual physical-face verifier.
Usage: python verify.py Q-archive-dir M-archive-dir Leaf-A.txt Leaf-B.txt
Each archive dir contains manifest.jsonl and part000.txt etc, exactly as archived.
No generation/pruning kernel is imported. Python standard library only.
"""
import base64, collections, hashlib, itertools, json, lzma, pathlib, sys
H=lambda b:hashlib.sha256(b).hexdigest()
ROOTS={
 "Q":(31,904796,"285dff3b2a465af07aa4e0801ff4b8b9ca4990addd7a19977b9e923e5e29373f",9548193,"624f5da07100132a148f6b2eeaef9d2b83ff31afabe7116f164ca12a293b25af","9bfadf594dcef05b863a4657b22bf9cb0a04b780b4d03149d7fd7bbfc2cbed0a"),
 "M":(37,1100500,"30082e7c729e51c564c2eac45b1b8e1aecfc0ce95c6dfbb16ddff1f370b3e4b4",17965562,"b6820bc32c1bf57e184eafe9df321ccd08d557590d84689cc9485224aaf74bea","b8b1c59020199ad64ccad39b5a4267809fd6d6b2a9353342523508cba0e4be2c")
}
def unpack(folder,k):
 n,zlen,zha,ulen,uha,mha=ROOTS[k]
 folder=pathlib.Path(folder)
 m=folder.joinpath("manifest.jsonl").read_bytes()
 assert H(m)==mha
 lines=list(map(json.loads,m.splitlines()))
 assert [(x["v"],x["lo"]) for x in lines]==[(v,i) for i in range(0,15400,100) for v in "AB"]
 z=base64.b64decode(b"".join(folder.joinpath(f"part{i:03d}.txt").read_bytes() for i in range(n)),validate=True)
 assert (len(z),H(z))==(zlen,zha)
 u=lzma.decompress(z);assert (len(u),H(u))==(ulen,uha)
 D={};start=0
 for x in lines:
  d=u[start:start+x["bytes"]];start+=len(d)
  assert d.endswith(b"\n") and (len(d),len(d.splitlines()),H(d))==(x["bytes"],x["lines"],x["sha256"])
  D[x["v"],x["lo"]]=d
 assert start==len(u)
 print("ARCHIVE",k,"parts",n,"bytes",len(u),"sha256",H(u),"shards",len(D))
 return D
# Independent choose-position canonical parity word generation.
def words():
 out=[]
 def go(rem,w,k):
  if not rem:
   out.append(tuple(w));return
  for a,b in itertools.combinations(rem[1:],2):
   use=(rem[0],a,b);z=w[:]
   for x in use:z[x]=k
   go([x for x in rem if x not in use],z,k+1)
 go(list(range(12)),[None]*12,0)
 return sorted(out)
def name(w):
 d={};return tuple(d.setdefault(x,len(d)) for x in w)
def wordstr(a,b):return "".join(str(x) for ij in zip(a,(y+4 for y in b)) for x in ij)
def fields(x,start):
 a=x.decode().split()[start:];assert len(a)%2==0
 return dict(zip(a[::2],map(int,a[1::2])))
qkeys="reps mass bin support odd match pack packmass steps".split()
mkeys="reps mass templates dirs nodes leaves unique p1 p3 fail".split()
rkeys="templates dirs nodes leaves unique p1 p3 fail".split()
Q,M=unpack(sys.argv[1],"Q"),unpack(sys.argv[2],"M")
W=words();assert len(W)==len(set(W))==15400
R={w:i for i,w in enumerate(W)};rev=[R[name(w[::-1])] for w in W]
assert all(rev[rev[i]]==i for i in range(len(W)))
qsum={v:collections.Counter() for v in "AB"};msum={v:collections.Counter() for v in "AB"}
nonzero=[]
for lo in range(0,15400,100):
 q={v:Q[v,lo].splitlines() for v in "AB"}
 m={v:M[v,lo].splitlines() for v in "AB"}
 assert q["A"][:-1]==q["B"][:-1]
 old=(-1,-1);mass=0
 labels=[]
 for x in q["A"][:-1]:
  a=x.decode().split();assert len(a)==6 and a[0]=="WORD"
  i,j,h=map(int,a[1:4]);assert lo<=i<lo+100 and 0<=j<15400 and (i,j)>old and i<=rev[j]
  assert h==(1 if i==rev[j] else 2)
  assert a[4]==wordstr(W[i],W[j]);assert int(a[5])>=20
  old=(i,j);mass+=h;labels.append(a[1:4])
 f={v:fields(q[v][-1],3) for v in "AB"};g={v:fields(m[v][-1],1) for v in "AB"}
 assert all(q[v][-1].decode().split()[:3]==["TOTAL",str(lo),str(lo+100)] for v in "AB")
 assert all(m[v][-1].startswith(b"TOTAL ") for v in "AB")
 for v in "AB":
  assert list(f[v])==qkeys and list(g[v])==mkeys
  assert f[v]["reps"]==sum(15400-i for i in range(lo,lo+100))
  assert f[v]["mass"]==2*f[v]["reps"]-100
  assert all(f[v][a]>=f[v][b] for a,b in zip(qkeys[:1]+qkeys[2:6],qkeys[2:7]))
  assert f[v]["pack"]==len(labels)==g[v]["reps"] and f[v]["packmass"]==mass==g[v]["mass"]
 assert all(f["A"][k]==f["B"][k] for k in qkeys[:-1])
 assert len(m["A"])==len(m["B"])==len(labels)+1
 sums={v:collections.Counter() for v in "AB"}
 for j,pair in enumerate(zip(m["A"][:-1],m["B"][:-1])):
  r={v:fields(x,4) for v,x in zip("AB",pair)}
  for v,x in zip("AB",pair):
   a=x.decode().split();assert a[:4]==["ROW"]+labels[j] and list(r[v])==rkeys
   assert r[v]["p1"]==r[v]["p3"]==0
   sums[v].update(r[v])
  assert all(r["A"][k]==r["B"][k] for k in ("templates","dirs","unique","p1","p3"))
  if r["A"]["unique"]:
   nonzero.append((q["A"][j].decode(),pair[0].decode(),pair[1].decode()))
 for v in "AB":
  assert all(sums[v][k]==g[v][k] for k in rkeys)
  qsum[v].update(f[v]);msum[v].update(g[v])
assert (qsum["A"]["reps"],qsum["A"]["mass"])==(118587700,237160000)
assert len(nonzero)==1 and nonzero[0][0]=="WORD 13066 13066 1 041526370415263704152637 81"
for v in "AB":
 print("Q",v,*(f"{k} {qsum[v][k]}" for k in qkeys))
 print("M",v,*(f"{k} {msum[v][k]}" for k in mkeys))
 for k,D in (("Q",Q),("M",M)):
  x=b"".join(D[v,lo] for lo in range(0,15400,100));print("STREAM",k,v,len(x),len(x.splitlines()),H(x))
print("ONLY NONZERO UNIQUE",*nonzero[0],sep="\n")
# Independently assemble both true sheet-label gauges, all physical dart origins and
# positive cyclic successor permutations; compare each candidate's native diagnostic.
w=tuple(map(int,"041526370415263704152637"))
def physical(s,p,gauge):
 # two preserved members in parameter order, each 25 edges; then mixed zero arms and outer cuff.
 V=[None]*112;F=[None]*112
 dd=[[] for _ in range(24)]
 end=[None]*8
 for r in range(2):
  for j in range(25):
   d=2*(25*r+j)
   if j==0:V[d]=24+4*r;end[4*r]=d
   else:dd[j-1].append((r,1,d))
   if j==24:V[d+1]=24+4*r+p;end[4*r+p]=d+1
   else:dd[j].append((r,0,d+1))
 rem=[i for i in (1,2,3) if i!=p]
 for r in (0,1):
  d=100+2*r;x=4*r+rem[0];z=4*(1-r)+rem[1];V[d]=24+x;V[d+1]=24+z;end[x]=d;end[z]=d+1
 for i in range(4):
  d=104+2*i;V[d]=24+i;V[d+1]=24+(i+1)%4
 for i in range(4):
  o=104+2*i;b=104+2*((i-1)%4)+1
  # actual positive order around cuff is outward next, inward track, outward previous.
  for a,c in zip((o,end[i],b),(end[i],b,o)):F[a^1]=c
  F[end[i+4]^1]=end[i+4]
 def orient(a,b):return 1 if (b-a)%3==1 else -1
 for y in range(8):
  slots=[j for j,x in enumerate(w) if x==y]
  m=s[y]%8;det=s[y]//8
  if gauge=="A":
   pairs=[(0,1),(0,2),(1,2)];pairs=[ab[::-1] if m>>i&1 else ab for i,ab in enumerate(pairs)]
  else:
   pairs=[(0,1),(1,2),(0,2)] if m&1 else [(0,1),(0,2),(1,2)]
   pairs=[ab[::-1] if i and m>>i&1 else ab for i,ab in enumerate(pairs)]
  local=[[] for _ in range(3)]
  for j,(a,b) in zip(slots,pairs):
   for r,z in enumerate((a,b)):
    rays={d:t for rr,d,t in dd[j] if rr==r}
    local[z].append((rays[1],rays[0],3-a-b,-orient(a,b)))
  for z,lines in enumerate(local):
   (ao,ai,an,asp),(bo,bi,bn,bsp)=lines
   rot=[ao,bo,ai,bi]
   if orient(an,bn)*asp*bsp*(-1 if det else 1)<0:rot=[ao,bi,ai,bo]
   for a,b in zip(rot,rot[1:]+rot[:1]):V[a]=3*y+z;F[a^1]=b
 assert sorted(F)==list(range(112)) and None not in V
 return V,F
def cycles(V,F):
 ds=set(range(112));out=[]
 while ds:
  d=min(ds);f=[];e=d
  while e in ds:ds.remove(e);f.append(e);e=F[e]
  assert e==d
  weight=sum(V[x]<24 or V[x]>=28 for x in f)
  out.append((weight,len(f),f))
 return out
def connected(V):
 g=[set() for _ in range(32)]
 for a,b in zip(V[::2],V[1::2]):g[a].add(b);g[b].add(a)
 seen={0};q=[0]
 for x in q:
  for y in g[x]-seen:seen.add(y);q.append(y)
 return len(seen)==32
for gauge,path in zip("AB",sys.argv[3:5]):
 raw=pathlib.Path(path).read_bytes();print("LEAF_ARCHIVE",gauge,len(raw),len(raw.splitlines()),H(raw))
 by={}
 for l in raw.decode().splitlines():
  if not l.startswith("LEAF "):continue
  a=l.split();s=tuple(map(int,a[1].strip(",").split(",")));assert s not in by
  by[s]=a
 assert set(by)=={(k,)*8 for k in (2,5,10,13)}
 for s,a in sorted(by.items()):
  for p,j in [(1,4),(3,7)]:
   V,F=physical(s,p,gauge)
   assert V==list(map(int,a[j].strip(",").split(","))) and F==list(map(int,a[j+6].strip(",").split(",")))
   cy=cycles(V,F);Histo=collections.Counter(x[0] for x in cy)
   assert connected(V) and len(cy)==24 and Histo=={0:1,4:21,6:1,10:1}
   big=next(x[2] for x in cy if x[0]==10)
   print("OBSTRUCTION",gauge,s[0],"p",p,"connected",True,"V",32,"E",56,"F",24,"chi",0,"bigface",",".join(map(str,big)))
print("EXACT COMPLETE ARCHIVE AND ALL RESIDUAL TRUE PHYSICAL FACES VERIFIED")
