let out=[];
for(let r of raw.rows.filter(r=>r.ks.join()==="0,2,4")){
 let e=[],st=Array.from({length:18},()=>[]),line=Array.from({length:6},()=>[]),ids=[],mate=[],tip={};
 for(let k=0;k<6;k++){
  let t=r.tr[k],d=[];for(let i=1;i<t.length;i++){d.push(2*e.length);e.push([t[i-1],t[i]])}ids.push(d);
  tip[t[0]]=d[0];tip[t.at(-1)]=d.at(-1)^1;for(let i=1;i<t.length-1;i++)line[t[i]].push([d[i-1]^1,d[i]]);
 }
 for(let k=0;k<6;k++)for(let i=0;i<ids[k].length;i++)mate[ids[k][i]>>1]=ids[k^1][i]>>1;
 for(let i=0;i<6;i++){let [a,b]=line[i];st[i]=r.mask>>i&1?[a[0],b[1],a[1],b[0]]:[a[0],b[0],a[1],b[1]]}
 for(let i=6;i<18;i++)st[i]=[tip[i]];
 let v=d=>e[d>>1][d&1],w=d=>e[d>>1][1-(d&1)],pairs=[];
 for(let J of [14,15]){
  let j=e.findIndex(x=>x.includes(J)),single=e[j].find(v=>v<6),foot=mate[j],old=e[foot].find(v=>v>=6&&v<12);
  let face=r.bits===40?(J===14?[14,15]:[10,11]):(J===14?[10,11]:[14,15]),other=face[0]===14?[10,11]:[14,15];
  let arm=other.map(x=>mate[x]).find(x=>!face.includes(x)),keep=new Set([j,foot,...face,arm]);
  let d=2*foot+(e[foot][0]===old?0:1),start=d,q=[];
  do{let R=st[w(d)],x=R[(R.indexOf(d^1)+1)%R.length];while(!keep.has(x>>1)){q.push(x);x=R[(R.indexOf(x)+1)%R.length]}d=x;}while(d!==start);
  let p=q.map(d=>d>>1===3||d>>1===6?"S":"M").join("");if(!["SMSM","MSMS"].includes(p))throw Error("rim "+JSON.stringify({r:r.order,old,p,q}));
  let m=q.find(d=>w(d)>=10&&w(d)<12),j2=q.find(d=>w(d)>=16);if(m===undefined||j2===undefined)throw Error("long");
  let i=q.indexOf(j2),s0=p.indexOf("S"),s1=p.lastIndexOf("S");if(!(s0<i&&i<s1))throw Error("between");
  pairs.push([old,w(m)].sort((a,b)=>a-b));
 }
 pairs.sort((a,b)=>a[0]-b[0]);let gaps=r.order.map((v,i)=>[r.order[(i+5)%6],v,r.order[(i+1)%6]]).filter(q=>q[1]<8).map(q=>[q[0],q[2]].sort((a,b)=>a-b)).sort((a,b)=>a[0]-b[0]);
 let eq=JSON.stringify(pairs)===JSON.stringify(gaps);if(!eq)throw Error("gap");
 let caps=[];for(let i=0;i<6;i++){let a=r.order[i],b=r.order[(i+1)%6];if(a>=8&&b>=8){if(pairs.some(p=>p.includes(a)&&p.includes(b))||(a>=10)===(b>=10))throw Error("outer");caps.push({old:a<10?a:b,long:a>=10?a:b})}}caps.sort((a,b)=>a.long-b.long);if(caps.length!==2)throw Error("count");out.push({sb:r.sb,bits:r.bits,si:r.si,mask:r.mask,order:r.order,caps});
}
return out;