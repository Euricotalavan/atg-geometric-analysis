import pathlib,json,sys,subprocess,concurrent.futures
tag=sys.argv[1]
m=json.loads(pathlib.Path('modes.json').read_text())
assert len(m)==756 and len(set(map(tuple,m)))==756
def f(x):return subprocess.run(['./'+tag]+list(map(str,x)),check=True,capture_output=True).stdout.decode()
with concurrent.futures.ThreadPoolExecutor(max_workers=int(sys.argv[2])) as ex:
 for l in ex.map(f,m):print(l,end='',flush=True)
