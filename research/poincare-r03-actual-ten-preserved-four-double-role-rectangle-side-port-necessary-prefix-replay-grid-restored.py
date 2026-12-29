from collections import defaultdict,Counter
from functools import lru_cache
from itertools import product
from pathlib import Path
import sys,json,time
L=10;N=24-L;pmark=1

def parse(key):
 x=list(map(int,key.split()));xi,f,d=x[:3];cur=3;used=set();pairs=[];events=[];single=[]
 def pp(r,a,t,b):pairs.append(((r,a),(t,b)))
 for _ in range(f):
  a,b,c,sh=x[cur:cur+4];cur+=4;idx=[a,b,c];used.update(idx)
  if sh<6:
   r,j=divmod(sh,2);j+=j>=r;rr=[i for i in idx if i!=idx[r]];jj=[i for i in idx if i!=idx[j]];pp(0,*rr[:1],0,rr[1]);pp(1,*jj[:1],1,jj[1]);pp(0,idx[r],1,idx[j])
  else:
   for i in range(3):pp(0,idx[i],1,idx[(i+(1 if sh==6 else 2))%3])
 for _ in range(d):
  a,b,t,o=x[cur:cur+4];cur+=4;used.update((a,b));p=(a+xi)%2
  if t==0:
   mr,mj=(a,b) if o else (b,a);pp(0,mr,1,mj);ports=((0,mj),(1,mr))
  elif t==1:pp(0,a,0,b);ports=((1,a),(1,b))
  else:pp(1,a,1,b);ports=((0,a),(0,b))
  events.append((p,ports,-1,-1))
 for i in range(L):
  if i in used:continue
  n=len(single);e=len(events);single.append(i);p=(i+xi)%2;events.extend(((p,((0,i),),n,e+1),(p,((1,i),),n,e)))
 assert cur==len(x);return pairs,events,single

def geometries(pairs,events):
 m=len(pairs);par=list(range(2*L+6))
 def find(a):
  if par[a]!=a:par[a]=find(par[a])
  return par[a]
 def union(a,b):par[find(b)]=find(a)
 for (r,a),(t,b) in pairs:union(r*L+a,t*L+b)
 orig=[];dest=[];inc={};out={};kind=[];bo=[];end={};
 def edge(a,b,k):
  u=len(orig);orig.extend((find(a),find(b)));dest.extend((find(b),find(a)));kind.extend((k,k));return u
 for r in (0,1):
  a,b=(2*L,2*L+pmark) if r==0 else (2*L+4,2*L+5)
  for i in range(L+1):
   z=edge(a if i==0 else r*L+i-1,b if i==L else r*L+i,r)
   if i==0:end[a]=z
   else:out[r,i-1]=z
   if i==L:end[b]=z^1
   else:inc[r,i]=z^1
 for i in range(4):bo.append(edge(2*L+i,2*L+(i+1)%4,2))
 base=[-1]*len(orig)
 def cyclic(rot,a):
  for i,v in enumerate(a):rot[v]=a[(i+1)%len(a)]
 obs=set(x for q in pairs for x in q)
 for r in (0,1):
  for i in range(L):
   if (r,i) not in obs:cyclic(base,[inc[r,i],out[r,i]])
 for i in range(4):
  a=[bo[i]]
  if i in (0,pmark):a.append(end[2*L+i])
  a.append(bo[(i+3)%4]^1);cyclic(base,a)
 for i in (2*L+4,2*L+5):cyclic(base,[end[i]])
 connected=any(r!=t for (r,a),(t,b) in pairs)
 for mask in range(1<<m):
  rot=base[:]
  for j,((r,a),(t,b)) in enumerate(pairs):
   x,y,u,v=out[r,a],out[t,b],inc[r,a],inc[t,b]
   cyclic(rot,[x,v,u,y] if mask>>j&1 else [x,y,u,v])
  assert -1 not in rot
  f=[-1]*len(orig);fc=[]
  for i in range(len(f)):
   if f[i]>=0:continue
   a=i;seq=[]
   while f[a]<0:f[a]=len(fc);seq.append(a);a=rot[a^1]
   assert a==i;fc.append(seq)
  ext=f[bo[0]]
  if sorted(fc[ext])!=sorted(bo):continue
  if connected:
   if len(fc)!=m+2:continue
   maps=[(list(range(len(fc))),-1)]
  else:
   jf=[i for i,z in enumerate(fc) if all(kind[a]==1 for a in z)];rf=[i for i in range(len(fc)) if i not in jf]
   kr=sum(r==t==0 for (r,_),(t,__) in pairs);kj=sum(r==t==1 for (r,_),(t,__) in pairs)
   if len(jf)!=kj+1 or len(rf)!=kr+3:continue
   maps=[]
   for a in rf:
    if a==ext:continue
    for b in jf:
     mp=list(range(len(fc)));mp[b]=a;maps.append((mp,a))
  for mp,ann in maps:
   F=[mp[i] for i in f];q=Counter();t=Counter();h=Counter();rim=Counter()
   for a,b in pairs:
    for x in (a,b):q[F[inc[x]]]+=1;q[F[out[x]]]+=1
   for i in (2*L+4,2*L+5):t[F[end[i]]]+=1
   rem=[i for i in range(4) if i not in (0,pmark)]
   for i in rem:h[F[bo[i]^1]]+=1
   for z in bo:rim[F[z^1]]+=1
   regs=sorted(set(F)-{ext});assert sum(q.values())==4*m and sum(t.values())==2 and len(regs)==m+1+(not connected)
   E=[]
   for p,ports,n,mate in events:
    side=[]
    for a in ports:
     assert a not in obs;u=out[a];v=inc[a]
     assert F[u]==F[v^1] and F[u^1]==F[v]
     side.append((F[u],F[u^1]))
    E.append((p,tuple(side),n,mate))
   ec=[F[bo[i]^1] for i in rem]
   for j0,j1 in product(regs,repeat=2):
    num=Counter((j0,j1));G={a:3*num[a]+q[a]+t[a]-4*(a!=ann)-2*h[a] for a in regs};assert sum(G.values())==0
    if any(g%2 or max(0,-g//2)>rim[a] for a,g in G.items()) or sum(max(0,-g//2) for g in G.values())>3:continue
    # Canonical actual region names by least oriented restored P/cuff dart.
    cm={z:i for i,z in enumerate(sorted(regs,key=F.index))}
    desc=bytearray([cm[ec[0]],cm[j1],cm[j0],cm[ec[1]]])
    for parity,side,n,mate in E:
     for a,b in side:
      u,v=sorted((cm[a],cm[b]));desc.append(8*u+v)
    assert len(desc)==16
    ports=[u for _,P,_,_ in events for u in P];pid={find(r*L+i):k for k,(r,i) in enumerate(ports)};assert len(pid)==len(ports)
    pp={find(r*L+i) for P in pairs for r,i in P};tips={2*L+4,2*L+5};grid=[]
    for reg in regs:
     if reg==ann or rim[reg]:continue
     j=num[reg]
     if j!=0 and not (j==1 and G[reg]==0):continue
     assert j in (0,1) and q[reg]+t[reg]+3*j==4+G[reg]
     fs=[i for i,z in enumerate(mp) if z==reg];assert len(fs)==1;W=fc[fs[0]];C=[i for i,d in enumerate(W) if orig[d] in pp or orig[d] in tips];assert len(C)==q[reg]+t[reg]
     A=[]
     for i,k in zip(C,C[1:]+[C[0]+len(W)]):A.append([pid[orig[W[l%len(W)]]] for l in range(i+1,k)])
     enc=[]
     for Z in [A,[x[::-1] for x in A[::-1]]]:
      for o in range(len(Z)):
       w=[]
       for x in Z[o:]+Z[:o]:w.extend([len(x),*x])
       enc.append(bytes(w))
     tip=(0 if j0==reg else 1) if j else 255;grid.append(bytes([cm[reg],j,t[reg],tip,len(A),int(G[reg]==0)])+min(enc))
    desc.append(len(grid))
    for x in sorted(grid):desc.extend(x)
    yield bytes(desc)

cache={}
for line in sys.stdin:
 if line.strip():
  key=line.strip();k=key.split(' ',1)[1]
  if k not in cache:
   pairs,events,single=parse(key);assert len(pairs)==4 and len(single)==2
   cache[k]=sorted(geometries(pairs,events))
  M=cache[k];assert len(M)<=65535
  sys.stdout.buffer.write(len(M).to_bytes(2,'little')+b''.join(len(x).to_bytes(2,'little')+x for x in M))
