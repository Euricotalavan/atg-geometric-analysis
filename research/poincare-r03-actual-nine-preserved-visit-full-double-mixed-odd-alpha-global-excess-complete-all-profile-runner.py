import itertools,sys,pathlib,concurrent.futures,subprocess
from itertools import combinations as comb
P=[list(range(c,9,2)) for c in range(2)]; C=[list(comb(x,3)) for x in P]; D=[list(comb(x,2)) for x in P]; R=[(0,0),(0,1),(1,0),(2,0)]
key=sys.argv[3];nd={'321111':1,'32211':2}[key];tag=sys.argv[1]
def make():
 for c in range(2):
  for a in C[c]:
   rem=[x for x in range(9) if x not in a];pairs=[p for p in comb(rem,2) if p[0]%2==p[1]%2]
   for ds in comb(pairs,nd):
    if len({x for d in ds for x in d})!=2*nd:continue
    for sh,*r in itertools.product(range(8),*([R]*nd)):
     yield (2,1,1,nd,*a,sh,*[x for d,v in zip(ds,r) for x in (*d,*v)])
modes=list(make());assert len(modes)==len(set(modes))=={'321111':3520,'32211':19200}[key]
modes.sort(key=lambda m:(int(m[7]<6)+sum(m[10+4*j]==1 for j in range(nd)),m))
out=pathlib.Path(tag+'-'+key+'-parts');out.mkdir(exist_ok=True)
def f(pair):
 i,m=pair;p=out/('%05d.txt'%i)
 if not p.exists():p.write_bytes(subprocess.run(['./'+tag]+list(map(str,m)),check=True,capture_output=True).stdout)
 return p.read_text()
with open(tag+'-'+key+'.out','w') as fp,concurrent.futures.ThreadPoolExecutor(max_workers=int(sys.argv[2])) as E:
 for l in E.map(f,enumerate(modes)):fp.write(l);fp.flush()
