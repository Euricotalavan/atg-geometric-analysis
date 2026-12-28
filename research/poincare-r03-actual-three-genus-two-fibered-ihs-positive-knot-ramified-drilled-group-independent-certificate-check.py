# Independently verify the exact lifted Wirtinger plus partial-cap Tietze certificates.
# Input stdin: one JSON value {"cases":[...],"cert":[...]}.
import json,sys
A=json.load(sys.stdin)
cases={r["name"]:r for r in A["cases"]}

def reduce(w):
 out=[]
 for a in w:
  if out and out[-1]==-a:out.pop()
  else:out.append(a)
 return out
def inv(w):return [-a for a in w[::-1]]
def canon(w):
 w=reduce(w)
 while len(w)>1 and w[0]==-w[-1]:w=w[1:-1]
 if not w:return ()
 return min(tuple(x[j:]+x[:j]) for x in (w,inv(w)) for j in range(len(x)))
def norm(rels):return {c for w in rels if (c:=canon(list(w)))}
def DSU(n):
 p=list(range(n))
 def rt(x):
  while p[x]!=x:x=p[x]
  return x
 def merge(x,y):
  a,b=rt(x),rt(y)
  if a==b:return False
  p[b]=a;return True
 return rt,merge

def pres(case,fill,reverse=False,mirror=False,flip=False):
 PD=json.loads(case["pd"]);n=len(PD);v=case["color"].copy()
 if flip:v=[(-x)%3 for x in v]
 rt,merge=DSU(2*n+1)
 for a,b,c,d in PD:
  assert c==(a%(2*n))+1 and (b%(2*n)+1==d or d%(2*n)+1==b)
  merge(b,d)
 roots=sorted(set(rt(i) for i in range(1,2*n+1)))
 assert len(roots)==n
 arcs={i:roots.index(rt(i)) for i in range(1,2*n+1)}
 cc=[(arcs[a],arcs[b],arcs[c]) for a,b,c,d in PD]
 assert v[0]==0 and all((v[a]+v[c]-2*v[b])%3==0 for a,b,c in cc)
 rt,merge=DSU(3);tree=[]
 for e in (range(3*n-1,-1,-1) if reverse else range(3*n)):
  s,i=divmod(e,n);t=(2*v[i]-s)%3
  if merge(s,t):tree.append(e+1)
 assert len(tree)==2
 gens=set(range(1,3*n+1))-set(tree)
 def lift(w,s):
  p=s;out=[]
  for x in w:
   i=abs(x)-1;t=(2*v[i]-p)%3
   if x>0:e=p*n+i+1
   else:e=-(t*n+i+1)
   if abs(e) in gens:out.append(e)
   p=t
  assert p==s
  return out
 eps=[(1 if d%(2*n)+1==b else -1)*(-1 if mirror else 1) for a,b,c,d in PD]
 rels=[lift([-c-1,eps[j]*(b+1),a+1,-eps[j]*(b+1)],s) for j,(a,b,c) in enumerate(cc) for s in range(3)]
 for i in range(n):
  for s in range(3):
   if s==v[i] and "J" in fill:rels.append(lift([i+1],s))
   if s!=v[i] and "R" in fill:rels.append(lift([i+1]*2,s))
 return tree,gens,norm(rels)

def step(gens,rels,g,r,rep):
 assert g in gens and canon(r) in rels and sum(abs(x)==g for x in r)==1
 j=next(j for j,x in enumerate(r) if abs(x)==g)
 tail=list(r[j+1:])+list(r[:j])
 assert list(rep)==(inv(tail) if r[j]>0 else tail)
 assert all(abs(x)!=g and abs(x) in gens for x in rep)
 old=rels-{canon(r)}
 return gens-{g},norm([sum((list(rep) if x==g else inv(rep) if x==-g else [x] for x in w),[]) for w in old])

def independent(gens,rels):
 count=0
 while True:
  opts=[]
  for r in sorted(rels):
   for g in sorted(gens):
    if sum(abs(x)==g for x in r)!=1:continue
    i=next(i for i,x in enumerate(r) if abs(x)==g)
    tail=list(r[i+1:])+list(r[:i]);rep=inv(tail) if r[i]>0 else tail
    used=sum(sum(abs(x)==g for x in w) for w in rels)
    cost=(len(rep)-1)*(used-1)-len(r)
    opts.append((cost,len(rep),g,r,rep))
  if not opts:break
  _,_,g,r,rep=min(opts)
  gens,rels=step(gens,rels,g,r,rep);count+=1
 return gens,rels,count
for rec in A["cert"]:
 case=cases[rec["name"]]
 tree,gens,rels=pres(case,rec["fill"])
 assert tree==rec["tree"] and gens==set(rec["gens"]) and rels==norm(rec["rels"])
 for o in rec["final"]["logs"]:
  gens,rels=step(gens,rels,o["g"],o["rel"],o["rep"])
 assert gens==set(rec["final"]["gens"]) and rels==norm(rec["final"]["rels"])
 row={"name":rec["name"],"fill":rec["fill"],"certificate":True,"remaining":len(gens),"relations":len(rels),"different_tree_sign_and_label":[]}
 if rec["fill"] in ("J","JR"):
  for mirror in (False,True):
   for reverse in (False,True):
    for flip in (False,True):
     _,g,r=pres(case,rec["fill"],reverse,mirror,flip)
     g,r,steps=independent(g,r)
     assert len(g)==(1 if rec["fill"]=="J" else 0) and not r
     row["different_tree_sign_and_label"].append([int(mirror),int(reverse),int(flip),len(g),len(r),steps])
 print(json.dumps(row,separators=(",",":")))
