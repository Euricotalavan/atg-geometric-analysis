let out=[];
for(let r of raw.rows.filter(x=>x.ks.join()==="0,1,5")){
 let edges=[],vis=Array.from({length:6},()=>[]),rot={},at={},pair=[],ids=[];
 for(let k=0;k<6;k++){
  let t=r.tr[k],d=[];
  for(let i=1;i<t.length;i++){d.push(2*edges.length);edges.push([t[i-1],t[i]])}
  ids.push(d);at[t[0]]=d[0];at[t.at(-1)]=d.at(-1)^1;
  for(let i=1;i<t.length-1;i++)vis[t[i]].push([d[i-1]^1,d[i]]);
 }
 for(let k=0;k<6;k++)for(let i=0;i<ids[k].length;i++)pair[ids[k][i]>>1]=ids[k^1][i]>>1;
 let c=q=>q.forEach((v,i)=>rot[v]=q[(i+1)%q.length]);
 for(let i=0;i<6;i++){let [a,b]=vis[i];c(r.mask>>i&1?[a[0],b[1],a[1],b[0]]:[a[0],b[0],a[1],b[1]])}
 let rim=r.order.map((v,i)=>{let d=2*edges.length;edges.push([v,r.order[(i+1)%6]]);return d});
 for(let i=0;i<6;i++)c([rim[(i+5)%6]^1,rim[i],at[r.order[i]]]);
 for(let i=12;i<18;i++)c([at[i]]);
 let v=d=>edges[d>>1][d&1],w=d=>edges[d>>1][1-(d&1)],seen=new Set(),F=[],slits=[];
 for(let d=0;d<2*edges.length;d++)if(!seen.has(d)){
  let f=[],x=d; do{seen.add(x);f.push(x);x=rot[x^1]}while(x!==d);
  if(f.every(x=>v(x)<6||v(x)>=12)&&f.some(x=>v(x)>=12)){
   let j=f.filter(x=>v(x)>=12).map(v).sort((a,b)=>a-b);
   F.push({j,v:[...new Set(f.filter(x=>v(x)<6).map(v))].sort((a,b)=>a-b),rim:f.filter(x=>v(x)<6&&w(x)<6).map(x=>x>>1).sort((a,b)=>a-b)});
   for(let x of f.filter(x=>v(x)>=12))slits.push(x>>1);
  }
 }
 F.sort((a,b)=>a.j[0]-b.j[0]);let R=new Set(F.flatMap(f=>f.rim));
 let leafset=new Set(slits),seenEdges=new Set();
 let join=[],feet=[];
 for(let k=2;k<6;k+=2)for(let i=0;i<ids[k].length;i++){
  let a=ids[k][i]>>1,b=ids[k+1][i]>>1;
  if(R.has(a)&&R.has(b)){}
  else if(R.has(a)||R.has(b)){let e=R.has(a)?b:a;join.push(e);if(edges[e].some(x=>x>=6))throw Error("nonordinary");}
  else if(leafset.has(a)||leafset.has(b)){let e=leafset.has(a)?b:a;feet.push(e);if(!edges[e].some(x=>x>=8&&x<12))throw Error("foot");}
  else throw Error("uncovered pair");
  seenEdges.add(a);seenEdges.add(b);
 }
 join.sort((a,b)=>a-b);feet.sort((a,b)=>a-b);
 let g=join.map(e=>edges[e].map(v=>F.findIndex(f=>f.v.includes(v))).sort((a,b)=>a-b)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 let Rs=feet.map(e=>edges[e].find(v=>v>=6&&v<12)).sort((a,b)=>a-b);
 let caps=[],connectors=[];
 for(let i=0;i<6;i++){let v=r.order[i],w=r.order[(i+1)%6],u=r.order[(i+5)%6];if(v>=8&&w>=8)caps.push([v,w]);if(v<8)connectors.push([u,v,w])}
 if(seenEdges.size!==16||join.length!==2||JSON.stringify(g)!=="[[0,2],[1,2]]"||Rs.join()!=="8,9,10,11"||caps.length!==2||connectors.length!==2||connectors.some(e=>e[0]<8||e[2]<8))throw Error("actual guard");
 out.push({sb:r.sb,bits:r.bits,si:r.si,mask:r.mask,order:r.order,F,join,feet,Rs,caps,connectors});
}
return out;