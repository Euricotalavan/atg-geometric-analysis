import itertools,sys,pathlib,concurrent.futures,subprocess
tag=sys.argv[1]
P=[list(range(c,9,2)) for c in range(2)];D=[list(itertools.combinations(x,2)) for x in P]
pairs=[(a,b) for a in D[0] for b in D[1]]
pairs += [(a,b) for a,b in itertools.combinations(D[0],2) if not set(a)&set(b)]
assert len(pairs)==75 and len(set(pairs))==75
R=[(0,0),(0,1),(1,0),(2,0)]
modes=[(*a,*b,r[0],s[0],r[1],s[1]) for a,b in pairs for r,s in itertools.product(R,R)]
assert len(modes)==len(set(modes))==1200
out=pathlib.Path(tag+'-parts');out.mkdir(exist_ok=True)
def f(pair):
 i,m=pair;p=out/('%04d.txt'%i)
 if not p.exists():p.write_bytes(subprocess.run(['./'+tag]+list(map(str,m)),check=True,capture_output=True).stdout)
 return p.read_text()
with concurrent.futures.ThreadPoolExecutor(max_workers=int(sys.argv[2])) as E:
 for l in E.map(f,enumerate(modes)):print(l,end='',flush=True)

