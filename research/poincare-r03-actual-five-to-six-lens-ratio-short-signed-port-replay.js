"use strict";

// Exact cyclic integer coefficient test for 5q < p < 6q and p <= 126.
// It tests the algebra of a supplied genuine marked larger lens, not occurrence.
function mod(a,p){ const r=a%p; return r<0?r+p:r; }
function units(p){
  const I=Array(p).fill(0);
  for(let a=1;a<p;a++) for(let b=1;b<p;b++) if(a*b%p===1){ I[a]=b; break; }
  return I;
}
function signedRegister(p,q,a,I){
  const b=I[mod(q*a,p)], c=I[b];
  if(!b||!c||(b*c-1)%p!==0) throw Error("nonunit input");
  const h=(b*c-1)/p, degree=a*(b-1)+b*(c-1);
  if(p%2===0&&degree%2!==0) throw Error("bad even center");
  const center=p%2===1?mod(degree*I[2],p):degree/2;
  const coeff=Array(p).fill(-h);
  for(let i=0;i<b;i++) for(let j=0;j<c;j++) coeff[mod(a*i+b*j-center,p)]++;
  const shift=p%2===0&&coeff[p/2]%2!==0?p/2:0;
  const A=Array.from({length:p},(_,i)=>coeff[mod(i+shift,p)]);
  if(A.reduce((s,v)=>s+v,0)!==1 || A.some((v,i)=>v!==A[mod(-i,p)]) ||
     (p%2===0&&A[p/2]%2!==0)) throw Error("bad centered cyclic normalization");
  const d=Math.floor(Math.ceil(p/q)/2), w=[];
  for(let i=-Math.floor((p-1)/2);i<=Math.floor(p/2);i++){
    const v=A[mod(i,p)];
    if(v===0) continue;
    if(Math.abs(i)>d||v!==(w.length%2?-1:1)) return null;
    w.push(i);
  }
  if(w.length%2!==1) throw Error("bad augmentation");
  return w;
}
function run(){
  let coprimeOrders=0, signedUnits=0;
  const nonflat=[];
  for(let p=3;p<=126;p++){
    const I=units(p);
    for(let q=2;5*q<p;q++){
      if(p>=6*q||!I[q]) continue;
      coprimeOrders++;
      for(let a=1;2*a<p;a++){
        if(!I[a]) continue;
        signedUnits++;
        const w=signedRegister(p,q,a,I);
        if(w&&w.length>1) nonflat.push([p,q,a,w]);
      }
    }
  }
  const expected=[];
  for(let q=2;q<=21;q++) for(const a of [2,3]) expected.push([6*q-1,q,a,[-1,0,1]]);
  if(coprimeOrders!==160||signedUnits!==4700||JSON.stringify(nonflat)!==JSON.stringify(expected))
    throw Error("wrong exact short order-window ledger");
  return {coprimeOrders,signedUnits,nonflat};
}
module.exports={run};