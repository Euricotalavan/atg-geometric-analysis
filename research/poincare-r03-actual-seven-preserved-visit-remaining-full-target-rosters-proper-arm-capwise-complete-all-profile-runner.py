from itertools import combinations,product
from subprocess import check_output
from concurrent.futures import ThreadPoolExecutor
import sys
name,mode=sys.argv[1:3]
workers=int(sys.argv[3]) if len(sys.argv)>3 else 2
roles=[(0,0),(0,1),(1,0),(2,0)]
args=[]
if mode=='3211':
 for A,B in [(a,b) for a in combinations((0,2,4,6),3) for b in combinations((1,3,5),2)]+[((1,3,5),b) for b in combinations((0,2,4,6),2)]:
  for sh in range(6):
   for t,o in roles:args.append((1,1,*A,sh,*B,t,o))
 assert len(args)==432
elif mode=='322':
 for b in (2,4,6):
  c,d=[i for i in (0,2,4,6) if i not in (0,b)]
  for sh,(t,o),(u,v) in product(range(8),roles,roles):
   args.append((1,2,1,3,5,sh,0,b,t,o,c,d,u,v))
 assert len(args)==384
elif mode=='331':
 for A,sh,j in product(combinations((0,2,4,6),3),range(8),range(8)):
  args.append((2,0,*A,sh,1,3,5,j))
 assert len(args)==256
else:raise ValueError(mode)
args.sort();assert len(set(args))==len(args)
def work(arg):return check_output(['./'+name]+list(map(str,arg))).decode()
with ThreadPoolExecutor(max_workers=workers) as pool:
 for r in pool.map(work,args):print(r,end='',flush=True)

