import builtins,zlib,base64,hashlib
_orig=builtins.print
def _archive_print(*a,**kw):
    s=kw.get('sep',' ').join(map(str,a))+kw.get('end','\n')
    b=s.encode('ascii');q=zlib.compress(b,9)
    assert zlib.decompress(q)==b
    _orig(len(b),hashlib.sha256(b).hexdigest(),base64.b64encode(q).decode('ascii'),flush=True)
builtins.print=_archive_print
