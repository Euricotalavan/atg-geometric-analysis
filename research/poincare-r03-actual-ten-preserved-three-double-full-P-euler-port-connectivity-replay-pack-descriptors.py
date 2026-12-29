from pathlib import Path
import gzip,base64,hashlib,collections
p=Path('descriptors-A.bin').read_bytes();assert p==Path('descriptors-B.bin').read_bytes();rows=[];i=0
while i<len(p):
 m=p[i];j=i+1+18*m;assert j<=len(p);x=[p[k:k+18] for k in range(i+1,j,18)];assert x==sorted(x);rows.append(x);i=j
assert len(rows)==38400 and sum(map(len,rows))==164720
old=Path('/tmp/atg-r688-seat1-full-P-region-scout/prefix-common-counts.b64').read_bytes();counts=gzip.decompress(base64.b64decode(old));assert list(counts)==list(map(len,rows))
D=sorted(set(x for r in rows for x in r));T={x:i for i,x in enumerate(D)};d=b''.join(D);idx=bytearray()
def var(n):
 assert n>=0
 while n>=128:idx.append(128|n%128);n//=128
 idx.append(n)
for r in rows:
 last=0
 for x in r:
  i=T[x];var(i-last);last=i
assert len(D)==40160
for n,a in [('dictionary',d),('indices-delta',bytes(idx))]:
 z=gzip.compress(a,mtime=0);b=base64.b64encode(z)+b'\n';Path(n+'.b64').write_bytes(b);assert gzip.decompress(base64.b64decode(b))==a
 for t,x in [('raw',a),('gzip',z),('base64',b)]:print(n,t,len(x),hashlib.sha256(x).hexdigest())
def unpack(n):return gzip.decompress(base64.b64decode(Path(n+'.b64').read_bytes()))
def devar(a):
 x=sh=0
 for c in a:
  x|=(c&127)<<sh
  if c<128:yield x;x=sh=0
  else:sh+=7
 assert sh==0
D=unpack('dictionary');assert len(D)%18==0;Q=[D[i:i+18] for i in range(0,len(D),18)];Delt=iter(devar(unpack('indices-delta')));out=bytearray()
for n in counts:
 out.append(n);j=0
 for _ in range(n):j+=next(Delt);out.extend(Q[j])
assert next(Delt,None) is None and out==p;print('reconstructed',len(out),hashlib.sha256(out).hexdigest())
