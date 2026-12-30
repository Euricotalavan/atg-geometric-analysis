let out=[];
for(let r of raw.rows.filter(x=>x.ks.join()==="0,1,5")){
 let q=folded.find(z=>z.sb===r.sb&&z.bits===r.bits&&z.mask===r.mask&&z.si===r.si&&z.order.join()===r.order.join());
 let edges=[],ps=[],pair=[];for(let t of r.tr){let row=[];for(let j=1;j<t.length;j++){row.push(edges.length);edges.push([t[j-1],t[j]])}ps.push(row)}
 for(let j=0;j<6;j++)for(let i=0;i<ps[j].length;i++)pair[ps[j][i]]=ps[j^1][i];
 let F=q.disks.map(d=>({j:d.j.slice().sort((a,b)=>a-b),v:d.v.slice().sort((a,b)=>a-b),rim:d.rim.slice().sort((a,b)=>a-b)}));
 let rim=new Set(F.flatMap(f=>f.rim)),leaf=new Set(F.flatMap(f=>f.j.map(j=>edges.findIndex(e=>e.includes(j)))));
 let all=new Set([...rim,...leaf]),join=[...rim].map(e=>pair[e]).filter(e=>!rim.has(e)).sort((a,b)=>a-b),feet=[...leaf].map(e=>pair[e]).sort((a,b)=>a-b);
 for(let e of [...join,...feet])all.add(e);
 let g=join.map(e=>edges[e].map(v=>F.findIndex(f=>f.v.includes(v))).sort((a,b)=>a-b)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 let Rs=feet.map(e=>edges[e].find(v=>v>=6&&v<12)).sort((a,b)=>a-b);
 let caps=r.order.map((v,i)=>[v,r.order[(i+1)%6]]).filter(e=>e.every(v=>Rs.includes(v)));
 let connectors=r.order.map((v,i)=>[r.order[(i+5)%6],v,r.order[(i+1)%6]]).filter(e=>e[1]<8);
 if(all.size!==16||join.length!==2||JSON.stringify(g)!=="[[0,2],[1,2]]"||Rs.join()!=="8,9,10,11"||caps.length!==2||connectors.length!==2||connectors.some(e=>e[0]<8||e[2]<8))throw Error("actual guard");
 out.push({sb:r.sb,bits:r.bits,si:r.si,mask:r.mask,order:r.order,F,join,feet,Rs,caps,connectors});
}
return out;