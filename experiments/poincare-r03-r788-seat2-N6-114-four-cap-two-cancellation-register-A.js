let out=[];
for(let r of folded.filter(r=>r.ks.join()==="1,1,4")){
 let f=fixed.filter(q=>q.bits===r.bits&&q.mask===r.mask&&q.si===r.si&&q.order.join()==r.order.join());
 let groups=r.rims.map(q=>{
  let rpos=q.q.map((z,i)=>z[1]<12?i:-1).filter(i=>i>=0);
  if(rpos.length!==2||rpos[1]-rpos[0]!==1)throw Error("not adjacent R events");
  let S=q.q[rpos.find(i=>q.pat[i]==="S")],M=q.q[rpos.find(i=>q.pat[i]==="M")];
  let old=f.find(z=>z.sR===S[0]).r;
  let R=[old,S[1],M[1]],mark=r.order.map(v=>R.includes(v));
  let outside=r.order.filter((v,i)=>mark[i]&&(!mark[(i+5)%6]||!mark[(i+1)%6])).sort((a,b)=>a-b);
  if(outside.join()!==[old,S[1]].sort((a,b)=>a-b).join())throw Error("outer");
  return {old,s:S[1],l:M[1],outer:outside,beta:[S[1],M[1]],rim:q.q.map(z=>z[1])};
 }).sort((a,b)=>a.old-b.old);
 out.push({sb:r.sb,bits:r.bits,mask:r.mask,si:r.si,order:r.order,groups});
}
return out;