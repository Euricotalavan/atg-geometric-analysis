from itertools import combinations, product
from subprocess import check_output
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import sys
name=sys.argv[1]
pairs=[(a,b,c,d) for a,b in combinations(range(0,7,2),2) for c,d in combinations(range(1,7,2),2)]
for b in (2,4,6):
 c,d=[x for x in (0,2,4,6) if x not in (0,b)]
 pairs.append((0,b,c,d))
pairs.sort()
args=[]
for pair in pairs:
 for ta,tb in product(range(3),repeat=2):
  for oa in range(2 if ta==0 else 1):
   for ob in range(2 if tb==0 else 1):
    args.append((*pair,ta,tb,oa,ob))
assert len(args)==336 and len(set(args))==336
def work(arg):
 return check_output(['./'+name]+list(map(str,arg))).decode()
with ThreadPoolExecutor(max_workers=3) as pool:
 for i,r in enumerate(pool.map(work,args)):
  print(r,end='',flush=True)

