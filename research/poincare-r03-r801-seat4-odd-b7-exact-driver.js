function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(y=>[x,...y])):[[]]}
let O=Function("VALID",OUTER)(null),rows=[],Sss=perms([0,1,2,3]).filter(S=>S.every((i,j)=>!j||i!==j));
for(let q of O.regs){let {rim,m}=q.row,gaps=[],masks=[0,1,2,3].map(j=>(m>>(4*j))&15);for(let i=0;i<rim.length;i++)if(rim[i]>=4){let k=i;while(rim[k]>=4)k=(k+7)%8;gaps[rim[i]-4]=rim[k]}for(let S of Sss)rows.push({rim,gaps,S,masks})}
let L=MODE==="A"?Function("REC","ROUTES",LOWER)(rows,null):Function("REC",LOWER)(rows);
return{counts:{outer:O.all,keys:O.regs.length,rows:rows.length,checks:L.k??L.checks,lowerStats:L.stats,lowerRows:L.out.length,lowerDiagrams:L.out.reduce((s,x)=>s+x.lower.length,0)},lower:L.out,outer:O.full.filter(F=>L.out.some(x=>x.row.rim.join()===F.key.rim.join()&&x.row.masks.reduce((m,z,j)=>m|(z<<(4*j)),0)===F.key.m))}
