#!/usr/bin/env python3
# Independent t8 one-C true occurrence color and closed intersection parity profiles.
import itertools as it, collections as co, json
T=[(a,b,3-a-b) for a in range(4) for b in range(4-a)]
# Generate local ordered incidence by assigning each physical point a color
# and ORIENTING the three distinct pair edges using all ordered direction choices.
def local(m,e):
 labels=tuple(i for i,x in enumerate(m) for _ in range(x));out=set()
 for pairs in it.product(((0,1),(1,0)),((0,2),(2,0)),((1,2),(2,1))):
  incident=[[] for _ in range(3)]
  for j,(a,b) in enumerate(pairs):
   incident[a].append(2*labels[j]);incident[b].append(2*labels[j]+1)
  h=0
  for u in incident:
   s=set(u)
   for j,d in enumerate(({0,4},{0,5},{4,5})):
    if s==d:h^=1<<j
  for col in it.product(range(2),repeat=3):
   first=[None]*3
   good=True
   for r,(a,b) in zip(labels,pairs):
    if (col[a]^col[b])!=((e>>r)&1) or (first[r] is not None and first[r]!=col[a]):
     good=False;break
    first[r]=col[a]
   if good:out.add(tuple(m[i] if first[i]==0 else 0 for i in range(3))+(h,))
 return out
M={(e,i):local(m,e) for e in range(8) for i,m in enumerate(T)}
S=co.Counter();L=co.defaultdict(lambda:[0]*5);domain=0
for idx in it.combinations_with_replacement(range(10),8):
 domain+=1
 n=[idx.count(i) for i in range(10)]
 length=tuple(sum(T[i][r] for i in idx) for r in range(3))
 if min(length[:2])==0 or length[2]<2 or length[2]%2:continue
 if length[2]==2 and any(T[i][2]>1 for i in idx):continue
 seen={0}
 while True:
  add=set(seen)
  for i in idx:
   u={r for r,x in enumerate(T[i]) if x}
   if seen&u:add|=u
  if add==seen:break
  seen=add
 if len(seen)!=3:continue
 ker=[e for e in range(8) if all(sum(T[i][r]*((e>>r)&1) for r in range(3))%2==0 for i in idx)]
 rank=3-(len(ker).bit_length()-1)
 S[f'profiles-r{rank}']+=1
 Q=tuple((v+1)//2 for v in length);row=[0]*4
 for e in ker:
  S[f'mode-r{rank}-eta{e}']+=1
  d={(0,0,0,0)}
  for i in idx:
   d={(a+A,b+B,c+C,h^H) for a,b,c,h in d for A,B,C,H in M[e,i] if a+A<=Q[0] and b+B<=Q[1] and c+C<=Q[2]}
   if not d:break
  f=any(a==Q[0] and c==Q[2] and b in (Q[1],length[1]//2) for a,b,c,h in d)
  g=any((Q[0],b,Q[2],0) in d for b in (Q[1],length[1]//2))
  if f:S[f'color-r{rank}-eta{e}']+=1;row[bool(e)]=1
  if g:S[f'parity-r{rank}-eta{e}']+=1;row[2+bool(e)]=1
 a,b,c,d=row
 S[f'profiles-color-r{rank}']+=bool(a or b)
 S[f'profiles-parity-r{rank}']+=bool(c or d)
 S[f'profiles-homo-r{rank}']+=c;S[f'profiles-hetero-r{rank}']+=d;S[f'profiles-both-r{rank}']+=bool(c and d)
 k=','.join(map(str,length))+f':r{rank}'
 for i,v in enumerate((1,bool(a or b),bool(c or d),c,d)):L[k][i]+=v
print(json.dumps({'types':T,'domain':domain,'totals':sorted(S.items())},separators=(',',':')))
for k,a in sorted(L.items()):print(k,','.join(map(str,a)))
