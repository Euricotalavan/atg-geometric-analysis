# R691 B independent collapsed-edge pressure-only P10 four-double roster.
import sys,json
from itertools import product
from collections import defaultdict,Counter
L=10;p=1

def calc(key):
 v=list(map(int,key.split()));assert v[1:3]==[0,4] and len(v)==19
 pos=[{},{}]
 for z in range(4):
  a,b,t,o=v[3+4*z:7+4*z];assert a<b and a%2==b%2 and t in (0,1,2) and o<=int(t==0)
  if t==0:
   r,j=(a,b) if o else (b,a);pos[0][r]=z;pos[1][j]=z
  else:pos[t-1][a]=z;pos[t-1][b]=z
 src=[];dst=[];adj=defaultdict(list);germs=defaultdict(list);R0={};R1={};cuff=[];C=list(range(4,8));T=[8,9]
 def edge(a,b):
  i=len(src);src.extend((a,b));dst.extend((b,a));adj[a].append(b);adj[b].append(a);return i
 for r,ends in enumerate(((C[0],C[p]),tuple(T))):
  X=[ends[0]]+[z for _,z in sorted(pos[r].items())]+[ends[1]];ed=[edge(a,b) for a,b in zip(X,X[1:])];R0[ends[0]]=ed[0];R0[ends[1]]=ed[-1]^1
  for k,z in enumerate(X[1:-1]):germs[z].append((ed[k]^1,ed[k+1]))
 for i in range(4):cuff.append(edge(C[i],C[(i+1)%4]))
 # Actual selected component graph and its sphere Euler counts, independent of face labels.
 cmap={};Vn=[];En=[]
 for a in adj:
  if a in cmap:continue
  k=len(Vn);todo=[a];cmap[a]=k;verts=[]
  while todo:
   x=todo.pop();verts.append(x)
   for y in adj[x]:
    if y not in cmap:cmap[y]=k;todo.append(y)
  Vn.append(len(verts));En.append(sum(len(adj[x]) for x in verts)//2)
 assert len(Vn) in (1,2);extComp=cmap[C[0]];other=1-extComp
 base={}
 def rot(D,A):
  for x,y in zip(A,A[1:]+A[:1]):D[x]=y
 for i in range(4):
  u=C[i];a=[cuff[i]]+([R0[u]] if i in (0,p) else [])+[cuff[(i-1)%4]^1];rot(base,a)
 for t in T:rot(base,[R0[t]])
 total=0
 for choices in product((0,1),repeat=4):
  D=base.copy()
  for z,sg in enumerate(choices):
   (a,c),(b,d)=germs[z];rot(D,[a,d,c,b] if sg else [a,b,c,d])
  faces=[];seen=set();Fnum=Counter()
  for i in range(len(src)):
   if i in seen:continue
   w=[];x=i
   while x not in seen:seen.add(x);w.append(x);x=D[x^1]
   assert x==i;comp=cmap[src[i]];Fnum[comp]+=1
   q=sum(src[x]<4 for x in w);t=sum(src[x] in T for x in w);h=sum(src[x] in [C[2],C[3]] for x in w);r=sum((x&1) and (x^1) in cuff for x in w);faces.append((comp,q,t,h,r,w))
  if any(Fnum[j]!=2-Vn[j]+En[j] for j in range(len(Vn))):continue
  exterior=[i for i,f in enumerate(faces) if set(f[-1])==set(cuff)]
  if len(exterior)!=1:continue
  ext=exterior[0];R=[i for i,f in enumerate(faces) if f[0]==extComp and i!=ext]
  if len(Vn)==1:merges=[(-1,-1)]
  else:merges=list(product(R,[i for i,f in enumerate(faces) if f[0]==other]))
  for a,b in merges:
   z={i:list(f[1:5]) for i,f in enumerate(faces) if i not in (ext,b)}
   if a>=0:
    z[a]=[x+y for x,y in zip(z[a],faces[b][1:5])]
   assert sum(w[0] for w in z.values())==16 and sum(w[1] for w in z.values())==2 and sum(w[2] for w in z.values())==2 and sum(w[3] for w in z.values())==4
   for u,w in product(z,repeat=2):
    H=0;good=True
    for f,(q,t,h,r) in z.items():
     G=3*((u==f)+(w==f))+q+t-4*(f!=a)-2*h
     if G%2:good=False;break
     x=max(0,-G//2)
     if x>r:good=False;break
     H+=x
    total+=good and H<=3
 return total
# Literal xi affects color names only, not geometric pressure count.
cache={}
for s in sys.stdin:
 if s.strip():
  key=s.strip();k=tuple(map(int,key.split()[1:]))
  if k not in cache:cache[k]=calc(s)
  print(json.dumps(dict(key=key,regionTipModes=cache[k]),separators=(',',':')),flush=True)
