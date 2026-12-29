let out=[];
for(let [i,r] of records.filter(r=>r[6]).entries()){
 let g=Array.from({length:16},()=>[]);for(let [x,y]of r[1]){g[x/3|0].push(y/3|0);g[y/3|0].push(x/3|0)}
 let seen=new Set(),comp=[];for(let v=0;v<16;v++)if(!seen.has(v)){let q=[v];seen.add(v);for(let x of q)for(let y of g[x])if(!seen.has(y)){seen.add(y);q.push(y)}comp.push([q.sort((a,b)=>a-b),q.reduce((s,x)=>s+g[x].length,0)/2])}
 out.push({key:i+1,comp});
}
return out;