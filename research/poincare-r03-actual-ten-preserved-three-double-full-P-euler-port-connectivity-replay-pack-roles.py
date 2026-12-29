from pathlib import Path
import json,gzip,base64,hashlib,struct
K=Path('/tmp/atg-r682-seat1-p10-allP-prefix/2221111.keys').read_text().splitlines();A=Path('role-A.out').read_bytes();B=Path('role-B.out').read_bytes();assert A==B
R=[json.loads(x) for x in A.splitlines()];assert [x['key'] for x in R]==K and len(R)==38400
counts=gzip.decompress(base64.b64decode(Path('/tmp/atg-r688-seat1-full-P-region-scout/prefix-common-counts.b64').read_bytes()));assert list(counts)==[x['pressure'] for x in R]
assert all(x['connectedModes']<=x['parityModes']<=x['pressure'] and x['connectedRoles']<=x['parityRoles'] for x in R)
raw=b''.join(struct.pack('<BBHH',x['parityModes'],x['connectedModes'],x['parityRoles'],x['connectedRoles']) for x in R);z=gzip.compress(raw,mtime=0);b=base64.b64encode(z)+b'\n';Path('role-counts.b64').write_bytes(b)
P=gzip.decompress(base64.b64decode(Path('role-counts.b64').read_bytes()));Q=struct.iter_unpack('<BBHH',P);out=''.join(json.dumps(dict(key=k,pressure=n,parityModes=a,connectedModes=b,parityRoles=c,connectedRoles=d),separators=(',',':'))+'\n' for k,n,(a,b,c,d) in zip(K,counts,Q,strict=True)).encode();assert out==A
for n,v in [('raw counts',raw),('gzip',z),('base64',b),('native',out)]:print(n,len(v),hashlib.sha256(v).hexdigest())
