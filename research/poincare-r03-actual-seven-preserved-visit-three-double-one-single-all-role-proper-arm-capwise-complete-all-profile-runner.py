from itertools import combinations,product
from subprocess import check_output
from concurrent.futures import ThreadPoolExecutor
import sys
name=sys.argv[1]
workers=int(sys.argv[2]) if len(sys.argv)>2 else 2
pairs=[]
for b in (2,4,6):
 c,d=[x for x in (0,2,4,6) if x not in (0,b)]
 for e,f in combinations((1,3,5),2):pairs.append((0,b,c,d,e,f))
pairs.sort();args=[]
for pair in pairs:
 for ts in product(range(3),repeat=3):
  for os in product(*(range(2 if t==0 else 1) for t in ts)):
   args.append((*pair,*ts,*os))
assert len(args)==576 and len(set(args))==576
def work(arg):return check_output(['./'+name]+list(map(str,arg))).decode()
with ThreadPoolExecutor(max_workers=workers) as pool:
 for r in pool.map(work,args):print(r,end='',flush=True)

