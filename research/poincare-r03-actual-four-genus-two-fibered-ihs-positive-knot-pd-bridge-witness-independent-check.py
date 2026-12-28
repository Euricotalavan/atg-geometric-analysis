# Validate the four explicit actual PD diagram seed witnesses independently.
# stdin JSON object {"cases":[...],"witness":[...]}.
# Use graph component sets and sorted min actual edge representatives.
import sys,json
A=json.load(sys.stdin)
w={row["name"]:row for row in A["witness"]}
for row in A["cases"]:
 D=json.loads(row["pd"]);n=len(D);E={i:set() for i in range(1,2*n+1)}
 for a,b,c,d in D:
  assert a%(2*n)+1==c and (b%(2*n)+1==d or d%(2*n)+1==b)
  E[b].add(d);E[d].add(b)
 S=set(E); comps=[]
 while S:
  q=[min(S)]; seen=set(q)
  while q:
   i=q.pop()
   for j in E[i]-seen:
    seen.add(j);q.append(j)
  S-=seen;comps.append(seen)
 assert len(comps)==n
 idx={i:j for j,C in enumerate(comps) for i in C}
 canonical=[[idx[a],idx[b],idx[c]] for a,b,c,d in D]
 rec=w[row["name"]];X=rec["X"]
 # Stored root numbers use the first actual DSU union convention, not necessarily
 # our independent min-vertex component numbering. Verify a unique bijection.
 relabel={}
 for r,t in zip(canonical,X):
  for i,j in zip(r,t):
   if i in relabel: assert relabel[i]==j
   else: relabel[i]=j
 assert set(relabel)==set(range(n))==set(relabel.values())
 # Literal same-color propagation, with distinct seed colors:
 color={i:j for j,i in enumerate(rec["seed"])}
 assert len(color)==rec["k"]<=3
 for crossing,new,prior,over in rec["proof"]:
  a,b,c=X[crossing]
  assert b==over and {a,c}=={new,prior}
  assert prior in color and over in color and new not in color
  color[new]=color[prior]
 assert set(color)==set(range(n))
 print(json.dumps({"name":row["name"],"k":rec["k"],"actual_seed_color_proof":True,
                   "final_color":[color[i] for i in range(n)]},separators=(",",":")))
