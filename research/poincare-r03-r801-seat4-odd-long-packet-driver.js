let R=Function("VALID",OUTER)(null),rows=R.regs.map(v=>v.row),outerRaw=R.regs.map(v=>v.row.rim.join("")+":"+v.row.m.toString(16)+":"+v.n).sort();
function perm(a){return a.length?a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(y=>[x,...y])):[[]]}
let Sss=perm([0,1,2,3]).filter(S=>S.every((i,j)=>!j||i!==j)),rec=[];
for(let {rim,m} of rows){let gaps=[];for(let i=0;i<rim.length;i++)if(rim[i]>=4){let k=i;while(rim[k]>=4)k=(k+7)%8;gaps[rim[i]-4]=rim[k]}let masks=[0,1,2,3].map(j=>(m>>(4*j))&15);for(let S of Sss)rec.push({rim,gaps,S,masks})}
let z=MODE==="A"?Function("REC","ROUTES",LOWER)(rec,null):Function("REC",LOWER)(rec);
return {outer:R.all,keys:rows.length,rows:rec.length,outerRaw,lower:z}