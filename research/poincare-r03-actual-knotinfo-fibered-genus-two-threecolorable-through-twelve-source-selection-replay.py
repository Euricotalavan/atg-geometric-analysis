# R663 scientific data selection replay, not a redistribution of the workbook.
# Source: KnotInfo official bulk download. Copyright (c) 2025 knotinfo-org (MIT).
# https://knotinfo.org/homelinks/database_download.php
# https://github.com/knotinfo-org/assets/blob/main/LICENSE
# Workbook bytes checked before parsing. Run: python extractor.py [optional local ZIP path]
import sys,urllib.request,io,zipfile,hashlib,json,collections
from openpyxl import load_workbook
url="https://raw.githubusercontent.com/knotinfo-org/assets/main/knotinfo_data_complete.xlsx.zip"
b=open(sys.argv[1],"rb").read() if len(sys.argv)>1 else urllib.request.urlopen(url,timeout=60).read()
assert hashlib.sha256(b).hexdigest()=="b69dcf6afe5e48c32fe20508ec530253d855387ffb60e41a7c7a915c1c791d93"
x=zipfile.ZipFile(io.BytesIO(b)).read("knotinfo_data_complete.xlsx")
assert hashlib.sha256(x).hexdigest()=="fd0d3a520226a02305bf3a7f077ccfef0c1daff35dbe67033e6f13daf4b93b48"
sh=load_workbook(io.BytesIO(x),read_only=True,data_only=True)["sample_dat"]
hdr=next(sh.iter_rows(min_row=1,max_row=1,values_only=True))
fields={k:hdr.index(k) for k in ("name","crossing_number","fibered","three_genus","determinant","pd_notation","alexander_polynomial","monodromy","symmetry_type","full_symmetry_group","small_large")}
def get(r,k):return r[fields[k]]
counts=collections.Counter()
for r in sh.iter_rows(min_row=3,max_col=max(fields.values())+1,values_only=True):
 if not get(r,"name") or get(r,"crossing_number") is None:continue
 c=int(get(r,"crossing_number"))
 if not 3<=c<=12:continue
 counts[("all",c)]+=1
 g=str(get(r,"three_genus"));f=str(get(r,"fibered"))
 assert g.isdigit() and f in ("Y","N")
 if g!="2" or f!="Y":continue
 counts[("g2_fibered",c)]+=1
 de=int(get(r,"determinant"))
 if de%3:continue
 counts[("colored",c)]+=1
 row={"name":get(r,"name"),"crossing":c,"det":de,"pd":get(r,"pd_notation"),
      "alex":get(r,"alexander_polynomial"),"monodromy":get(r,"monodromy"),
      "symmetry":get(r,"symmetry_type"),"fullsymmetry":get(r,"full_symmetry_group"),
      "geometry":get(r,"small_large")}
 assert len(json.loads(row["pd"]))==c
 print(json.dumps(row,separators=(",",":")))
assert [counts[("all",c)] for c in range(3,13)]==[1,1,2,3,7,21,49,165,552,2176]
assert [counts[("g2_fibered",c)] for c in range(3,13)]==[0,0,1,2,2,3,4,6,11,10]
assert [counts[("colored",c)] for c in range(3,13)]==[0,0,0,0,1,2,1,3,6,3]
print("COUNTS",sorted(counts.items()),file=sys.stderr)
