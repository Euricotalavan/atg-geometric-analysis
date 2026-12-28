// Independent raw necessary side-parity check for repeated ABA, shared A mutual.
for(let N of [3,9,15,21,27,33]){
 let K=Array.from({length:3},()=>({radial:0,qSide:0,fullParityBad:0,pass:0}));
 for(let a=1;a<N;a+=2)for(let b=0;b<N;b+=2)for(let c=b+2;c<N;c+=2)
 for(let rb=0;rb<2;rb++)for(let sharePj of [0,2])
 for(let ar=0;ar<2;ar++)for(let br=0;br<2;br++)for(let pstart=0;pstart<2;pstart++){
  let r=rb?c:b,other=rb?b:c,k=+(ar===0)+ +(br===0),D=K[k];D.radial++;
  let u=pstart; // nonshared A P_J point and B P_J are on the same side, before/after the sole mutual crossing.
  if(sharePj===0)u^=1;
  let S=[0,1-(k&1)],d=S[0]^S[1],U=-1,V=-1,otherSide=null,O=[0,0];
  for(let i=0;i<N;i++){
   if(i===a){U=S[1-ar];S[ar]^=1;}
   else if(i===r){V=S[1-br];S[br]^=1;}
   else if(i===other)otherSide=S.slice();
   else O[i%2]+=+(S[0]!==S[1]);
  }
  if(U!==u||!otherSide.some((x,z)=>x===u&&otherSide[1-z]===V))continue;
  D.qSide++;
  if((U^V)!==(1^d))throw Error("actual mixed contrast");
  if(!(Math.min(a,r)<other&&other<Math.max(a,r)))throw Error("not middle");
  if((O[0]-O[1])!==2*d-1)throw Error("actual parity difference");
  if(O[0]%2||O[1]%2)D.fullParityBad++;else D.pass++;
 }
 let total=K.reduce((a,b)=>Object.fromEntries(Object.keys(b).map(k=>[k,(a[k]||0)+b[k]])),{});
 console.log(JSON.stringify({N,K,total}));
}
