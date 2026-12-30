let out=[];
for(let h of rim){
 let r=raw.rows.find(x=>x.ks.join()==="0,2,4"&&x.sb===h.sb&&x.bits===h.bits&&x.mask===h.mask&&x.si===h.si&&x.order.join()===h.order.join());
 let pairs=[];
 for(let q of h.rims){
  let a=q.pat==="SMSM"?0:3,b=q.pat==="SMSM"?2:1;
  if(q.pat[a]!=="S"||q.pat[b]!=="S")throw Error("S order");
  let j=h.disks.find(d=>d.v.includes(q.q[a][0])).j[0],k=r.tr.findIndex(x=>x[0]===j||x.at(-1)===j),old=r.tr[k^1][r.tr[k][0]===j?0:r.tr[k^1].length-1];
  let m=q.q.find((z,i)=>q.pat[i]==="M"&&z[1]>=10&&z[1]<12);
  let jj=q.q.findIndex((z,i)=>q.pat[i]==="M"&&z[1]>=16);
  if(!(jj>Math.min(a,b)&&jj<Math.max(a,b)))throw Error("J between");
  pairs.push([old,m[1]].sort((a,b)=>a-b));
 }
 pairs.sort((a,b)=>a[0]-b[0]);
 let gaps=r.order.map((v,i)=>[r.order[(i+5)%6],v,r.order[(i+1)%6]]).filter(q=>q[1]<8).map(q=>[q[0],q[2]].sort((a,b)=>a-b)).sort((a,b)=>a[0]-b[0]);
 let eq=JSON.stringify(pairs)===JSON.stringify(gaps);if(!eq)throw Error("gap");
 out.push({sb:r.sb,bits:r.bits,si:r.si,mask:r.mask,order:r.order,pairs,gaps,eq});
}
return out;