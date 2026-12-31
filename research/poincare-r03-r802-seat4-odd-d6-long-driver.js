let keys=RAW.map(s=>{let [rim,m,n]=s.split(":");return{rim:[...rim].map(Number),m:parseInt(m,16),n:+n}});
function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(y=>[x,...y])):[[]]}let Sss=perms([0,1,2,3]).filter(S=>S.every((i,j)=>!j||i!==j)),rows=[];
for(let {rim,m} of keys){let gaps=[],masks=[0,1,2,3].map(j=>(m>>(4*j))&15);for(let i=0;i<rim.length;i++)if(rim[i]>=4){let k=i;while(rim[k]>=4)k=(k+7)%8;gaps[rim[i]-4]=rim[k]}for(let S of Sss)rows.push({rim,gaps,S,masks})}
return MODE==="A"?Function("REC","ROUTES",LOWER)(rows,null):Function("REC",LOWER)(rows)
