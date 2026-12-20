// Node.js >=18. Enumerate the 12 cross-party Boolean coefficients.
const rank=(a,b)=>!a&&!b?0:!a||!b||a===b?1:2;
const rows=k=>[k&3,k>>2], tr=k=>[k&1|((k>>2&1)<<1),(k>>1&1)|((k>>3&1)<<1)];
const cat=(v,w)=>[v[0]|w[0]<<2,v[1]|w[1]<<2];
let equal=0;const profiles=Object.create(null);
for(let P=0;P<16;P++)for(let Q=0;Q<16;Q++)for(let R=0;R<16;R++){
  const a=rank(...cat(rows(P),rows(Q)));
  const b=rank(...cat(tr(P),rows(R)));
  const c=rank(...cat(tr(Q),tr(R)));
  if(a===2&&b===2&&c===2)equal++;
  const k=[a,b,c].join(",");profiles[k]=(profiles[k]??0)+1;
}
if(equal!==2484||Object.values(profiles).reduce((a,b)=>a+b,0)!==4096)throw Error("rank profile mismatch");
console.log({equal,strictlyBelow:4096-equal,profiles});
