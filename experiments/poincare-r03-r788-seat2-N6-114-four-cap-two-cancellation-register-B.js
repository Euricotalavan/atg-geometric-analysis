let out=[];
for(let r of raw.rows.filter(r=>r.ks.join()==="1,1,4")){
 let edges=[],rot=Array.from({length:18},()=>[]),lines=Array.from({length:6},()=>[]),ids=[],pair=[],ends={};
 for(let k=0;k<6;k++){
  let t=r.tr[k],d=[];
  for(let i=1;i<t.length;i++){let e=edges.length;d.push(2*e);edges.push([t[i-1],t[i]])}
  ends[t[0]]=d[0]; ends[t.at(-1)]=d.at(-1)^1; ids.push(d);
  for(let i=1;i<t.length-1;i++)lines[t[i]].push([d[i-1]^1,d[i]]);
 }
 for(let k=0;k<6;k++)for(let i=0;i<ids[k].length;i++)pair[ids[k][i]>>1]=ids[k^1][i]>>1;
 for(let i=0;i<6;i++){let [x,y]=lines[i];rot[i]=r.mask>>i&1?[x[0],y[1],x[1],y[0]]:[x[0],y[0],x[1],y[1]]}
 let rim=r.order.map((v,i)=>{let e=edges.length;edges.push([v,r.order[(i+1)%6]]);return 2*e});
 for(let i=0;i<6;i++)rot[r.order[i]]=[rim[(i+5)%6]^1,rim[i],ends[r.order[i]]];
 for(let i=12;i<18;i++)rot[i]=[ends[i]];
 let v=d=>edges[d>>1][d&1],w=d=>edges[d>>1][1-(d&1)];
 let groups=[];
 for(let [single,base] of r.sb===2?[[1,14],[3,9]]:[[0,9],[4,14]]){
  let arm=pair[edges.findIndex(e=>e.includes(single)&&e.some(v=>v>=12))];
  let old=edges[arm].find(v=>v>=6&&v<12),keep=new Set([base,base+1,base+2,arm,edges.findIndex(e=>e.includes(single)&&e.some(v=>v>=12))]);
  // Follow the exterior boundary of the actual retained face and arm, starting after its R interval.
  let start=2*arm+(edges[arm][0]===old?0:1),x=start,q=[];
  do{
   let a=rot[w(x)],y=a[(a.indexOf(x^1)+1)%a.length];
   while(!keep.has(y>>1)){q.push(y);y=a[(a.indexOf(y)+1)%a.length]}
   x=y;
  }while(x!==start);
  let crossings=q.filter(d=>d>>1<18);
  if(crossings.length!==4)throw Error("boundary "+JSON.stringify({r,single,crossings,q}));
  let rds=crossings.map((d,i)=>w(d)<12?i:-1).filter(i=>i>=0);
  if(rds.length!==2||rds[1]!==rds[0]+1)throw Error("adjacent");
  let ss=crossings[rds.find(i=>crossings.some(d=>d>>1===pair[crossings[i]>>1]))],ll=crossings[rds.find(i=>crossings[i]!==ss)];
  let s=w(ss),l=w(ll),mark=r.order.map(v=>v===old||v===s||v===l);
  let outside=r.order.filter((v,i)=>mark[i]&&(!mark[(i+5)%6]||!mark[(i+1)%6])).sort((a,b)=>a-b);
  if(outside.join()!==[old,s].sort((a,b)=>a-b).join())throw Error("outer");
  groups.push({old,s,l,outer:outside,beta:[s,l],rim:crossings.map(w)});
 }
 groups.sort((a,b)=>a.old-b.old);out.push({sb:r.sb,bits:r.bits,mask:r.mask,si:r.si,order:r.order,groups});
}
return out;