let out=[];
for (let a of raw.rows.filter(r=>r.ks.join()==="1,1,4")) {
 let edges=[], stars=Array.from({length:6},()=>[]), pos=[], mate=[];
 for(let j=0;j<6;j++){
  let q=a.tr[j],ids=[];
  for(let i=0;i<q.length-1;i++){ids.push(edges.length);edges.push([q[i],q[i+1]]);}
  pos.push(ids);
  for(let i=1;i<q.length-1;i++)stars[q[i]].push([2*ids[i-1]+1,2*ids[i]]);
 }
 for(let j=0;j<6;j++)for(let i=0;i<pos[j].length;i++)mate[pos[j][i]]=pos[j^1][i];
 let rot=stars.map((s,i)=>a.mask>>i&1?[s[0][0],s[1][1],s[0][1],s[1][0]]:[s[0][0],s[1][0],s[0][1],s[1][1]]);
 let v=d=>edges[d>>1][d%2],w=d=>edges[d>>1][1-d%2];
 for(let k of [0,1]) {
  let front=a.sb===2?k===0:k===1;
  let inside=front?new Set([14,15,16]):new Set([9,10,11]);
  let single=a.sb===2?[1,3][k]:[0,4][k];
  let jEdge=edges.findIndex(e=>e.includes(single)&&e.some(x=>x>=12));
  let foot=mate[jEdge];inside.add(foot);
  let r=edges[foot].find(x=>x>=6&&x<12),d=2*foot+(edges[foot][0]===r?0:1);
  let paths=[];
  for(let dir of [-1,1]){
   let seq=[d],x=d;
   while(true){let c=rot[w(x)],i=c.indexOf(x^1),y=c[(i+dir+4)%4];if(!inside.has(y>>1)){paths.push([seq,y]);break}seq.push(y);x=y;if(seq.length>10)throw Error("loop")}
  }
  let chosen=paths.find(([q,z])=>[6,7,8,9].includes(w(z))&&q.length===3);
  if(!chosen)throw Error(JSON.stringify({a,k,paths:paths.map(([q,z])=>[q.map(x=>[v(x),w(x),x>>1]),[v(z),w(z)]])}));
  let [seq,s]=chosen,sr=v(s),sj=a.sb===2?[0,4][k]:[1,3][k];
  let route=seq.map(z=>[v(z),w(z),z>>1]),fix=single,steps=[];
  for(let z of seq.slice(1)){let e=z>>1,m=mate[e],F=v(z)<3?[0,1,2]:[3,4,5],G=w(z)<3?[0,1,2]:[3,4,5],perm=new Map([[v(z),w(z)]]);let u=edges[m].find(x=>F.includes(x)),g=edges[m].find(x=>G.includes(x));perm.set(u,g);perm.set(F.find(x=>!perm.has(x)),G.find(y=>![...perm.values()].includes(y)));let nf=perm.get(fix);steps.push([e,fix,nf]);fix=nf;}
  let other=edges[mate[s>>1]].find(x=>x<6);
  if(sr!==single||other!==sj||fix===sr||fix===sj||!edges[mate[s>>1]].some(x=>x>=12))throw Error("sheet guard");
  out.push({ks:a.ks,bits:a.bits,order:a.order,si:a.si,mask:a.mask,r,sR:sr,sJ:sj,route,initial:single,steps,fix,third:true});
 }
}
return out;