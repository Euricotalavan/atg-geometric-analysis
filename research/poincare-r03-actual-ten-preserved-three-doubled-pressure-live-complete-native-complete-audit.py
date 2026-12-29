from pathlib import Path
import gzip,base64,hashlib,json,collections,sys
H=lambda x:hashlib.sha256(x).hexdigest()
K=Path('/tmp/atg-r682-seat1-p10-allP-prefix/2221111.keys').read_bytes()
assert H(K)=='a28367cac9ce2c94ea974920de1dacbe28672d9c83d476e07495a630c1228326'
keys=K.splitlines(keepends=True);assert len(keys)==len(set(keys))==38400
P=gzip.decompress(base64.b64decode(Path('/tmp/atg-r688-seat1-full-P-region-scout/prefix-common-counts.b64').read_bytes()))
assert H(P)=='62cd16c6462a85215fa3b5550cfffe499ba504862ba743d4c18efe52506d48e8' and len(P)==len(keys)
D=Path('/tmp/atg-r689-seat1-3d-filter-preflight');T=Path('/tmp/atg-r690-seat1-pressure-live-role-preflight')
def exact_rows(raw,idx):
 rows=raw.splitlines(keepends=True);assert len(rows)==len(idx) and all(r.endswith(b'\n') for r in rows)
 c=collections.Counter();vmap={}
 for r,i in zip(rows,idx):
  f=r.decode().split();h=f.index('valid');assert f[:h]==['TOTAL','1',*keys[i].decode().split()]
  v=dict(zip(f[h::2],f[h+1::2]));assert v['full']==v['sphere']=='0' and b'SURVIVE' not in r
  for k,x in v.items():
   if k in ('attempt','keep','gAttempt','gKeep'):
    for j,z in enumerate(x.rstrip(',').split(',')):c[k+str(j)]+=int(z)
   else:c[k]+=int(x)
  vmap[i]=v
 return dict(c),vmap
out={};MM={}
for t,n0,n1,ha,hb,hk,hc,hpack in [
 ('a',652,4729,'a587a918be6b75f71bb60a3e5aab8c2f6c37da68c4ff5e98c35ee20cfe37f127','8951813f3749d611eb67db66b64cafabd56df4ece81a26f50750cb3e2aa6aeb3','e6bee2a0e5795482fa85a8f4c9f7cd1ac24025663001bdfc15bac660b0aafb72','fa5ac3130e27215ecf3df35e77c73b1b79878aa7b336cad20aec12193b048a90','44641e4b6f2d8acd6ea052476cd52786de4f23d0268f8f6689b20a7a4dccbbab'),
 ('b',619,4335,'8140d62c5a503f18133f9d9f0f24c200620e32c36b2aec7f68d3127f2dc47280','10e91239f8cbc4447fa0a6dfc0d0f524001685bdc8c98ec26ee54ff5f5b348aa','878cfc86e4b198e8b700786283b40de5b0cfcc16e44d34955a9cc7b67ae949a8','741bf10719385175cacb7705d9c48de85f91998e6bfdc3ad517468f673263512','506c1a2d0ad9773415580cc1830f9a22cd9532f91f7fd55797064c0f9b190fc4')]:
 off=n0+n1;oldidx=list(range(n0));jointidx=list(range(n0,off))
 z=[i for i in range(off,38400) if P[i]==0];live=[i for i in range(off,38400) if P[i]>0]
 assert sorted(oldidx+jointidx+z+live)==list(range(38400))
 old=(D.parent/'atg-r687-seat1-p10-3d-switch-audit'/f'final-{t}-prefix.out').read_bytes()
 joint=(D/f'final-{t}-joint-complete.out').read_bytes()
 final=(D/f'joint-{t}-pressure-live.out').read_bytes()
 packed=b''.join(p.read_bytes() for p in sorted(T.glob(f'complete-{t}-packed-*.txt')))
 assert (H(old),H(joint),H(final),H(packed))==(ha,hb,hc,hpack) and gzip.decompress(base64.b64decode(packed))==final
 kstream=b''.join(keys[i] for i in live);assert H(kstream)==hk and (D/f'final-{t}-pressure-live.keys').read_bytes()==kstream
 C0,M0=exact_rows(old,oldidx);C1,M1=exact_rows(joint,jointidx);C2,M2=exact_rows(final,live);MM[t]=M2
 out[t]=dict(oldRows=len(oldidx),oldSHA=ha,firstJointRows=len(jointidx),firstJointSHA=hb,pressureEmpty=len(z),pressureEmptySHA=H(b''.join(keys[i] for i in z)),finalRows=len(live),finalBytes=len(final),finalSHA=hc,finalKeySHA=hk,packedBytes=len(packed),packedSHA=hpack,originalTotal=len(oldidx+jointidx+z+live),oldCounters=C0,firstJointCounters=C1,finalCounters=C2)
a,b=MM['a'],MM['b'];common=a.keys()&b.keys();diff=collections.Counter()
for i in common:
 assert a[i].keys()==b[i].keys()
 for k in a[i]:
  if a[i][k]!=b[i][k]:diff[k]+=1
assert len(common)==13318 and not (a.keys()-b.keys()) and len(b.keys()-a.keys())==35
assert set(diff)<=set(['attempt','keep']) and diff['attempt']==diff['keep']==4727
out['commonFinalRows']=len(common);out['finalOnlyA']=len(a.keys()-b.keys());out['finalOnlyB']=len(b.keys()-a.keys());out['commonFinalCounterDifferences']=dict(diff)
print(json.dumps(out,separators=(',',':')))
