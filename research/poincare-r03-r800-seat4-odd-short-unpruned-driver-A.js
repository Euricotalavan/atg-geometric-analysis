let o=Function("VALID",OUTER)(null),map=new Map;for(let q of o.regs)map.set(q.row.row.rim.join()+":"+q.row.row.m,q.row.row);
function perm(a){return a.length?a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(y=>[x,...y])):[[]]}
let Sss=perm([0,1,2,3]).filter(S=>S.every((i,j)=>!j||i!==j)),rec=[];
for(let {rim,m} of map.values()){let gaps=[];for(let i=0;i<rim.length;i++)if(rim[i]>=4){let k=i;while(rim[k]>=4)k=(k+7)%8;gaps[rim[i]-4]=rim[k]}let masks=[0,1,2,3].map(j=>(m>>(4*j))&15);for(let S of Sss)rec.push({rim,gaps,S,masks})}
let l=Function("REC","ROUTES",LOWER)(rec,null),keys=new Set(l.out.map(x=>x.row.rim.join()+":"+x.row.masks.reduce((s,v,j)=>s|(v<<(4*j)),0))),geo={counts:{outer:o.all,keys:map.size,rows:rec.length,lowerChecks:l.k,lowerStats:l.stats,lowerSurvivors:l.out.length,lowerDiagrams:l.out.reduce((a,x)=>a+x.lower.length,0)},lower:l.out,outer:o.regs.filter(q=>keys.has(q.row.row.rim.join()+":"+q.row.row.m))};
let g=Function("GEO",GROUP)(geo);return {geo,g}