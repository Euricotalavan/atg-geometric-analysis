import json,hashlib,gzip,base64,struct,collections
from pathlib import Path
H=lambda a:hashlib.sha256(a).hexdigest()
A=Path('grid-a.bin').read_bytes();assert A==Path('grid-b.bin').read_bytes() and H(A)=='1304b7fd2923ccfc47790393ed418632524bc60e684a391acdd6d7eed767132d'
P0=gzip.decompress(base64.b64decode(Path('common-counts.b64').read_bytes()));assert len(P0)==115200 and H(P0)=='82b3526cd667be51589a3e51ca4c3e9d09a10285dc04250e4fc52995b6a573dc'
K0=Path('full.keys').read_text().splitlines();K=[k for k,n in zip(K0,P0,strict=True) if n];P=[n for n in P0 if n];assert len(K)==14880 and sum(P)==123984 and K==Path('pressure-live.keys').read_text().splitlines()
R=[];i=0
for n in P:
 assert int.from_bytes(A[i:i+2],'little')==n;i+=2;r=[]
 for _ in range(n):
  l=int.from_bytes(A[i:i+2],'little');i+=2;d=A[i:i+l];i+=l;assert len(d)==l and l>=17;r.append(d)
 assert r==sorted(r);R.append(r)
assert i==len(A)
D=sorted(set(x for r in R for x in r));T={x:i for i,x in enumerate(D)};raw=b''.join(len(x).to_bytes(2,'little')+x for x in D);assert len(D)==45845;I=bytearray()
def var(n):
 assert n>=0
 while n>=128:I.append(128|n%128);n//=128
 I.append(n)
for r in R:
 j=0
 for x in r:i=T[x];var(i-j);j=i
E=Path('role-a.out').read_bytes();assert E==Path('role-b.out').read_bytes() and H(E)=='0238ad829de81438cde5ad89ab05649149e9c6256121c13bd19c15673040de1d';L=list(map(json.loads,E.splitlines()));assert [x['key'] for x in L]==K and [x['pressure'] for x in L]==P
gidx=(2,5,9);sidx=tuple(j for j in range(16) if j not in gidx);S=[]
order=((1,0),(3,0),(3,2),(4,1),(4,3),(6,0),(6,5),(7,1),(7,6),(8,4),(8,7),(9,5),(10,6),(10,9),(11,7),(11,10),(12,11),(13,12),(13,4),(14,4),(15,14),(15,8))
for x in L:
 m=x['modes'];s=x['sums'];assert len(m)==len(s)==16 and all(s[j]==m[j] for j in gidx) and all(m[j]<=x['pressure'] for j in range(16))
 for a,b in order:assert m[a]<=m[b]
 S.append(struct.pack('<16B13H',*m,*(s[j] for j in sidx)))
C=b''.join(S)
for n,a in [('grid-dict',raw),('grid-index',bytes(I)),('grid-counts',C)]:
 z=gzip.compress(a,mtime=0);b=base64.b64encode(z);Path(n+'.b64').write_bytes(b);assert gzip.decompress(base64.b64decode(b))==a
 for t,v in [('raw',a),('gzip',z),('base64',b)]:print(n,t,len(v),H(v))
def unpack(n):return gzip.decompress(base64.b64decode(Path(n+'.b64').read_bytes()))
def devar(a):
 x=sh=0
 for k in a:
  x|=(k&127)<<sh
  if k<128:yield x;x=sh=0
  else:sh+=7
 assert sh==0
B=unpack('grid-dict');Q=[];j=0
while j<len(B):n=int.from_bytes(B[j:j+2],'little');j+=2;Q.append(B[j:j+n]);j+=n
assert j==len(B) and len(Q)==45845;d=iter(devar(unpack('grid-index')));O=bytearray()
for n in P:
 O.extend(n.to_bytes(2,'little'));j=0
 for _ in range(n):j+=next(d);v=Q[j];O.extend(len(v).to_bytes(2,'little'));O.extend(v)
assert next(d,None) is None and O==A;print('descriptor exact rebuilt',len(O),H(O))
Y=unpack('grid-counts');new=[]
for k,n,c in zip(K,P,struct.iter_unpack('<16B13H',Y),strict=True):
 m=list(c[:16]);s=m.copy()
 for j,w in zip(sidx,c[16:]):s[j]=w
 new.append(json.dumps(dict(key=k,pressure=n,modes=m,sums=s),separators=(',',':'))+'\n')
assert ''.join(new).encode()==E;print('role exact rebuilt',len(E),H(E))
for i in range(16):
 w=b''.join((k+'\n').encode() for k,x in zip(K,L) if x['modes'][i]);print('stage',i,sum(bool(x['modes'][i]) for x in L),sum(x['modes'][i] for x in L),sum(x['sums'][i] for x in L),H(w));Path(f'stage-{i}-live.keys').write_bytes(w)
assert sum(bool(x['modes'][7]) for x in L)==1726
