from itertools import combinations,product
from subprocess import check_output
from concurrent.futures import ThreadPoolExecutor
from math import comb
import sys
name=sys.argv[1];workers=int(sys.argv[2]) if len(sys.argv)>2 else 2
args=[]
for p,xi in product((1,3),range(2)):
 for a,b in sorted(list(combinations(range(0,8,2),2))+list(combinations(range(1,8,2),2))):
  for mj in (a,b):
   H=comb(8,3 if (a+xi)%2==0 else 4)
   args.append((p,xi,a,b,mj,0,H))
assert len(args)==96 and len(set(args))==96
def work(arg):return check_output(['./'+name]+list(map(str,arg))).decode()
with ThreadPoolExecutor(max_workers=workers) as pool:
 for r in pool.map(work,args):print(r,end='',flush=True)

