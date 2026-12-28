import itertools,sys,pathlib,concurrent.futures,subprocess
tag=sys.argv[1]
P=[list(range(c,9,2)) for c in range(2)];D=[list(itertools.combinations(x,2)) for x in P];Q=[[(a,b) for a,b in itertools.combinations(l,2) if not set(a)&set(b)] for l in D];R=[(0,0),(0,1),(1,0),(2,0)]
modes=[]
for c in range(2):
 for (a,b),d,r,s,t in itertools.product(Q[c],D[1-c],R,R,R):
  modes.append((2,1,*a,*b,*d,r[0],s[0],t[0],r[1],s[1],t[1]))
assert len(modes)==len(set(modes))==7680
# Deterministic complete domain: order by radial-own count before lexicographic key.
modes.sort(key=lambda m:(m[8:11].count(1),m))
out=pathlib.Path(tag+'-parts');out.mkdir(exist_ok=True)
def f(pair):
 i,m=pair;p=out/('%04d.txt'%i)
 if not p.exists():p.write_bytes(subprocess.run(['./'+tag]+list(map(str,m)),check=True,capture_output=True).stdout)
 return p.read_text()
with concurrent.futures.ThreadPoolExecutor(max_workers=int(sys.argv[2])) as E:
 for l in E.map(f,enumerate(modes)):print(l,end='',flush=True)

