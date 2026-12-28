import itertools,json,sys,pathlib,concurrent.futures,subprocess
tag=sys.argv[1];types=sys.argv[3:] or ['3311','32111','3221']
P=[list(range(c,8,2)) for c in range(2)]
C=[list(itertools.combinations(x,3)) for x in P];D=[list(itertools.combinations(x,2)) for x in P]
Q=[[(a,b) for a,b in itertools.combinations(l,2) if not set(a)&set(b)] for l in D]
R=[(0,0),(0,1),(1,0),(2,0)]
def make(key):
 for xi in range(2):
  if key=='3311':
   for a,b,m,n in itertools.product(C[0],C[1],range(8),range(8)):yield (1,xi,2,0,*a,m,*b,n)
  elif key=='32111':
   for c in range(2):
    for a,b,m,r in itertools.product(C[c],D[1-c],range(6),R):yield (1,xi,1,1,*a,m,*b,*r)
  elif key=='3221':
   for c in range(2):
    for a,(b,d),m,r,s in itertools.product(C[c],Q[1-c],range(8),R,R):yield (1,xi,1,2,*a,m,*b,*r,*d,*s)
for key in types:
 modes=list(make(key));assert len(modes)==len(set(modes))=={'3311':2048,'32111':2304,'3221':6144}[key]
 out=pathlib.Path(tag+'-'+key+'-parts');out.mkdir(exist_ok=True)
 def f(pair):
  i,m=pair;p=out/('%04d.txt'%i)
  if not p.exists():p.write_bytes(subprocess.run(['./'+tag]+list(map(str,m)),check=True,capture_output=True).stdout)
  return p.read_text()
 with open(tag+'-'+key+'.out','w') as fp,concurrent.futures.ThreadPoolExecutor(max_workers=int(sys.argv[2])) as E:
  for l in E.map(f,enumerate(modes)):fp.write(l);fp.flush()
