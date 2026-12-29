# Independent collapsed selected P graph, canonical port-region descriptors P10 three doubles.
import sys
from itertools import product
from collections import defaultdict,Counter
L=10;p=1

def modes(key):
 v=list(map(int,key.split()));assert v[1:3]==[0,3] and len(v)==15
 pos=[{},{}];ports=[];used=set()
 for z in range(3):
  a,b,t,o=v[3+4*z:7+4*z];assert a<b and a%2==b%2 and t in (0,1,2) and o<=int(t==0);used.update((a,b))
  if t==0:
   r,j=(a,b) if o else (b,a);pos[0][r]=z;pos[1][j]=z;ports.extend(((0,j),(1,r)))
  else:pos[t-1][a]=z;pos[t-1][b]=z;ports.extend(((2-t,a),(2-t,b)))
 for i in range(L):
  if i not in used:ports.extend(((0,i),(1,i)))
 assert len(ports)==14
 src=[];dst=[];adj=defaultdict(list);germs=defaultdict(list);R0={};cuff=[];C=list(range(3,7));T=[7,8];mind=[];pd={}
 def edge(a,b,first):
  i=len(src);src.extend((a,b));dst.extend((b,a));mind.extend((first,first+1));adj[a].append(b);adj[b].append(a);return i
 for r,ends in enumerate(((C[0],C[p]),tuple(T))):
  O=[(-1,ends[0])]+sorted(pos[r].items())+[(L,ends[1])];ed=[]
  for (lo,a),(hi,b) in zip(O,O[1:]):
   d=edge(a,b,2*(r*(L+1)+lo+1));ed.append(d)
   for k in range(lo+1,hi):pd[r,k]=d
  R0[ends[0]]=ed[0];R0[ends[1]]=ed[-1]^1
  for k,(_,z) in enumerate(O[1:-1]):germs[z].append((ed[k]^1,ed[k+1]))
 for i in range(4):cuff.append(edge(C[i],C[(i+1)%4],2*(2*(L+1)+i)))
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
 result=[]
 for choices in product((0,1),repeat=3):
  D=base.copy()
  for z,sg in enumerate(choices):
   (a,c),(b,d)=germs[z];rot(D,[a,d,c,b] if sg else [a,b,c,d])
  faces=[];seen=set();Fnum=Counter();fids={}
  for i in range(len(src)):
   if i in seen:continue
   w=[];x=i
   while x not in seen:seen.add(x);fids[x]=len(faces);w.append(x);x=D[x^1]
   assert x==i;comp=cmap[src[i]];Fnum[comp]+=1
   q=sum(src[x]<3 for x in w);t=sum(src[x] in T for x in w);h=sum(src[x] in [C[2],C[3]] for x in w);r=sum((x&1) and (x^1) in cuff for x in w);faces.append((comp,q,t,h,r,w))
  if any(Fnum[j]!=2-Vn[j]+En[j] for j in range(len(Vn))):continue
  exterior=[i for i,f in enumerate(faces) if set(f[-1])==set(cuff)]
  if len(exterior)!=1:continue
  ext=exterior[0];R=[i for i,f in enumerate(faces) if f[0]==extComp and i!=ext]
  merges=[(-1,-1)] if len(Vn)==1 else list(product(R,[i for i,f in enumerate(faces) if f[0]==other]))
  for a,b in merges:
   z={i:list(f[1:5]) for i,f in enumerate(faces) if i not in (ext,b)}
   if a>=0:z[a]=[x+y for x,y in zip(z[a],faces[b][1:5])]
   assert sum(w[0] for w in z.values())==12 and sum(w[1] for w in z.values())==2 and sum(w[2] for w in z.values())==2 and sum(w[3] for w in z.values())==4
   F=[a if fids[d]==b else fids[d] for d in range(len(src))]
   cm={z:i for i,z in enumerate(sorted(z,key=lambda x:min(mind[d] for d in range(len(src)) if F[d]==x)))}
   ec=[cm[F[cuff[i]^1]] for i in (2,3)]
   suffix=[]
   for x in ports:
    d=pd[x];u,w=sorted((cm[F[d]],cm[F[d^1]]));suffix.append(8*u+w)
   for j0,j1 in product(z,repeat=2):
    H=0;good=True
    for f,(q,t,h,r) in z.items():
     G=3*((j0==f)+(j1==f))+q+t-4*(f!=a)-2*h
     if G%2:good=False;break
     x=max(0,-G//2)
     if x>r:good=False;break
     H+=x
    if good and H<=3:result.append(bytes(ec[:1]+[cm[j1],cm[j0],ec[1]]+suffix))
 return sorted(result)
for s in sys.stdin:
 if s.strip():
  M=modes(s.strip());assert len(M)<=255 and all(len(x)==18 for x in M);sys.stdout.buffer.write(bytes([len(M)])+b''.join(M))
