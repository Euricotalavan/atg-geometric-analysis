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
    yield E,(ec[0],j1),(j0,ec[1])

def count(E,start,end,single,reverse=False):
 M=(1<<len(E))-1;counts=[sum(e[0]==p for e in E) for p in (0,1)];blank=[sum(i%2==p for i in range(N))-counts[p] for p in (0,1)];assert min(blank)>=0 and all(n%3==0 for n in blank)
 if reverse:start,end=end,start
 def across(u,side):
  a,b=side
  if u==a:yield b
  if u==b:yield a
 @lru_cache(None)
 def rec(k,rem,a,b,pending,b0,b1):
  if k==N:return int(rem==0 and (a,b)==end and b0==blank[0] and b1==blank[1] and all(z==-1 for z in pending))
  q=N-1-k if reverse else k;par=q%2;ans=0
  if (b0,b1)[par]<blank[par]:ans+=rec(k+1,rem,a,b,pending,b0+(par==0),b1+(par==1))
  for i,(c,ports,n,mate) in enumerate(E):
   if c!=par or not(rem>>i&1):continue
   rr=rem^(1<<i)
   if len(ports)==2:
    for p in (0,1):
     for x in across(a,ports[p]):
      for y in across(b,ports[1-p]):ans+=rec(k+1,rr,x,y,pending,b0,b1)
   else:
    for r,u,w in ((0,a,b),(1,b,a)):
     pp=list(pending)
     if rem>>mate&1:assert pp[n]==-1;pp[n]=w
     else:
      if pp[n]!=w:continue
      pp[n]=-1
     for v in across(u,ports[0]):ans+=rec(k+1,rr,v if r==0 else a,v if r==1 else b,tuple(pp),b0,b1)
  return ans
 n=rec(0,M,*start,tuple([-1]*len(single)),0,0);return n,rec.cache_info().currsize

def run(key):
 pairs,events,single=parse(key);m=0;ans=[0,0];states=[0,0];live=0
 for E,a,b in geometries(pairs,events):
  m+=1;x,u=count(E,a,b,single);y,v=count(E,a,b,single,True);assert x==y;(ans[0],ans[1])=(ans[0]+x,ans[1]+y);states[0]+=u;states[1]+=v;live+=bool(x)
 return dict(key=key,regionTipModes=m,live=live,forward=ans[0],reverse=ans[1],states=states)
# R691 exact pressure geometry, independent of xi. Cache literal remainder of key only.
cache={}
for line in sys.stdin:
 if line.strip():
  key=line.strip()
  data=key.split(' ',1)[1]
  if data not in cache:
   pairs,events,single=parse(key)
   assert len(pairs)==4 and len(single)==2
   cache[data]=sum(1 for _ in geometries(pairs,events))
  print(json.dumps(dict(key=key,regionTipModes=cache[data]),separators=(',',':')),flush=True)
