from pathlib import Path
import base64,gzip,hashlib,json,sys,collections
H=lambda b:hashlib.sha256(b).hexdigest()
K=Path('full.keys').read_bytes();assert H(K)=='512f3884e1db84f63f8d380709a5b28cca82448c460411b6d5493fe6a735aadb'
keys=K.splitlines(keepends=True);assert len(keys)==len(set(keys))==28800
P=gzip.decompress(base64.b64decode(Path('common-counts.b64').read_bytes()));assert len(P)==len(keys) and H(P)=='4d466eb51beb970a018ee4a793b7375decfe644fde470577c1b0602c451bf6f9'
D=Path('/tmp/atg-r687-seat1-joint-tree');name=sys.argv[1];out={}
for t in ('a','b'):
 current=(D/f'{t}-22211111.out').read_bytes();last=current.rfind(b'\n')+1;prefix,tail=current[:last],current[last:];rows=prefix.splitlines(keepends=True);n=len(rows);assert n<=len(keys) and b'SURVIVE' not in tail
 C=collections.Counter()
 for i,line in enumerate(rows):
  f=line.decode().split();j=f.index('valid');assert f[:j]==['TOTAL','2',*keys[i].decode().split()] and line.endswith(b'\n')
  v=dict(zip(f[j::2],f[j+1::2]));assert v['full']==v['sphere']=='0' and b'SURVIVE' not in line
  for k,x in v.items():
   if k in ('attempt','keep','gAttempt','gKeep'):
    for r,z in enumerate(x.rstrip(',').split(',')):C[k+str(r)]+=int(z)
   else:C[k]+=int(x)
 z=[i for i in range(n,28800) if P[i]==0];l=[i for i in range(n,28800) if P[i]>0]
 assert sorted(list(range(n))+z+l)==list(range(28800))
 Path(f'{name}-{t}-complete-prefix.out').write_bytes(prefix);Path(f'{name}-{t}-tail.bin').write_bytes(tail)
 for a,idx in [('pressure-zero',z),('pressure-live',l)]:Path(f'{name}-{t}-{a}.keys').write_bytes(b''.join(keys[i] for i in idx))
 out[t]=dict(prefixRows=n,prefixBytes=len(prefix),prefixSHA=H(prefix),prefixKeySHA=H(b''.join(keys[:n])),tailBytes=len(tail),tailSHA=H(tail),remaining=len(keys)-n,remainingZero=len(z),remainingZeroSHA=H(b''.join(keys[i] for i in z)),remainingLive=len(l),remainingLiveSHA=H(b''.join(keys[i] for i in l)),alreadyPressureEmpty=sum(x==0 for x in P[:n]),commonOriginalTotal=28800,counters=dict(C))
print(json.dumps(out,separators=(',',':')))
