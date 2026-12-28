import itertools,sys,pathlib,concurrent.futures,subprocess
from itertools import combinations as comb
P=[list(range(c,9,2)) for c in range(2)]; C=[list(comb(x,3)) for x in P]; R=[(0,0),(0,1),(1,0),(2,0)]
key=sys.argv[3];nf,nd={'3222':(1,3),'33111':(2,0),'3321':(2,1)}[key];tag=sys.argv[1]
def Fsets():
 if nf==1:
  for c in range(2):
   for a in C[c]:yield (a,)
 else:
  for a,b in itertools.product(C[0],C[1]):yield (a,b)
def make():
 for fs in Fsets():
  used={x for a in fs for x in a}; assert len(used)==3*nf
  rem=[x for x in range(9) if x not in used];pairs=[p for p in comb(rem,2) if p[0]%2==p[1]%2]
  for ds in comb(pairs,nd):
   if len({x for d in ds for x in d})!=2*nd:continue
   for sh in itertools.product(range(8),repeat=nf):
    for r in itertools.product(R,repeat=nd):
     yield (2,1,nf,nd,*[x for a,m in zip(fs,sh) for x in (*a,m)],*[x for d,v in zip(ds,r) for x in (*d,*v)])
modes=list(make());assert len(modes)==len(set(modes))=={'3222':15360,'33111':2560,'3321':10240}[key]
modes.sort(key=lambda m:(sum(m[7+4*j]<6 for j in range(nf))+sum(m[6+4*nf+4*j]==1 for j in range(nd)),m))
out=pathlib.Path(tag+'-'+key+'-parts');out.mkdir(exist_ok=True)
def f(pair):
 i,m=pair;p=out/('%05d.txt'%i)
 if not p.exists():p.write_bytes(subprocess.run(['./'+tag]+list(map(str,m)),check=True,capture_output=True).stdout)
 return p.read_text()
with open(tag+'-'+key+'.out','w') as fp,concurrent.futures.ThreadPoolExecutor(max_workers=int(sys.argv[2])) as E:
 for l in E.map(f,enumerate(modes)):fp.write(l);fp.flush()
