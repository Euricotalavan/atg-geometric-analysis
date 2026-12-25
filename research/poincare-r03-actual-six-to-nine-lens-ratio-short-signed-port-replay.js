"use strict";

// Exact cyclic integer coefficient test for 6q < p < 9q and p <= 162.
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
  for(let i=0;i<b;i++){
    let j0=mod(a*i-center,p);
    for(let j=0;j<c;j++){ coeff[j0]++; j0+=b; if(j0>=p) j0-=p; }
  }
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
  for(let p=3;p<=162;p++){
    const I=units(p);
    for(let q=2;6*q<p;q++){
      if(p>=9*q||!I[q]) continue;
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
  for(let q=2;q<=26;q++) for(const a of [2,3]) expected.push([6*q+1,q,a,[-1,0,1]]);
  for(let q=3;q<=21;q+=2) for(const delta of [1,-1]) for(const a of [3,5])
    expected.push([(15*q-delta)/2,q,a,[-4,-3,-1,0,1,3,4]]);
  expected.sort((x,y)=>x[0]-y[0]||x[1]-y[1]||x[2]-y[2]);
  if(coprimeOrders!==442||signedUnits!==16829||JSON.stringify(nonflat)!==JSON.stringify(expected))
    throw Error("wrong exact short order-window ledger");
  return {coprimeOrders,signedUnits,nonflat};
}
module.exports={run};