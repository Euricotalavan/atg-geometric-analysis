import itertools,sys,pathlib,concurrent.futures,subprocess
tag=sys.argv[1]
P=[list(range(c,9,2)) for c in range(2)];D=[list(itertools.combinations(x,2)) for x in P];Q=[[(a,b) for a,b in itertools.combinations(l,2) if not set(a)&set(b)] for l in D];R=[(0,0),(0,1),(1,0),(2,0)]
assert len(Q[0])==15 and len(Q[1])==3
modes=[(*a,*b,*c,*d,r[0],s[0],t[0],u[0],r[1],s[1],t[1],u[1]) for (a,b),(c,d),r,s,t,u in itertools.product(Q[0],Q[1],R,R,R,R)]
assert len(modes)==len(set(modes))==11520
modes.sort(key=lambda m:(m[8:12].count(1),m))
out=pathlib.Path(tag+'-parts');out.mkdir(exist_ok=True)
def f(pair):
 i,m=pair;p=out/('%04d.txt'%i)
 if not p.exists():p.write_bytes(subprocess.run(['./'+tag]+list(map(str,m)),check=True,capture_output=True).stdout)
 return p.read_text()
with concurrent.futures.ThreadPoolExecutor(max_workers=int(sys.argv[2])) as E:
 for l in E.map(f,enumerate(modes)):print(l,end='',flush=True)

