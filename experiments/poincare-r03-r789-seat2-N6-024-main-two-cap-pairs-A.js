let out=[];
for(let z of G){
 let caps=z.order.map((v,i)=>[v,z.order[(i+1)%6]]).filter(q=>q.every(v=>v>=8));
 if(caps.length!==2||caps.some(q=>q.filter(v=>v>=10).length!==1||z.pairs.some(p=>p.includes(q[0])&&p.includes(q[1]))))throw Error("cap pairs");
 let r=caps.map(q=>({old:q.find(v=>v<10),long:q.find(v=>v>=10)})).sort((a,b)=>a.long-b.long);
 out.push({sb:z.sb,bits:z.bits,si:z.si,mask:z.mask,order:z.order,caps:r});
}
return out;