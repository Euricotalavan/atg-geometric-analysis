# Independent fixed-point-count envelope enumeration, no orientation or realization search.
import json
for S in ["0220|0220","0220|0301","0220|1030","0220|1111","0220|2002","0301|1030","0301|1111","1030|1111","1111|1111"]:
 a,b=map(lambda s:list(map(int,s)),S.split("|"));n=[x+y for x,y in zip(a,b)];out=[]
 for R in range(1,5):
  for J in range(0,5,2):
   for M in range(2,9,2):
    if 2*R+M>8 or 2*J+M>8 or R+J+M!=3*n[0]+n[1]:continue
    # For some number of transitive full-P targets T, their baseline self and mutual contributions must fit.
    if any(T<=min(R,J) and 3*n[0]-2*T<=M for T in range(n[0]+1)):out.append([R,J,M])
 print(json.dumps({"S":S,"n":n,"modes":out},separators=(",",":")))
