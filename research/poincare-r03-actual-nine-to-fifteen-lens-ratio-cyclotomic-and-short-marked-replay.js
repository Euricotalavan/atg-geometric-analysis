"use strict";

// Conditional exact arithmetic on genuine marked lens surgery, not occurrence.
// The unbounded portion uses the separate large-order and descaled Franz proofs.
function mod(a,p){a%=p;return a<0?a+p:a}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function inv(a,p){
  let t=0,u=1,r=p,s=a;
  while(s){const h=Math.floor(r/s);[r,s]=[s,r-h*s];[t,u]=[u,t-h*u]}
  return r===1?mod(t,p):0;
}
function divisors(n){const D=[];for(let i=1;i<=n;i++)if(n%i===0)D.push(i);return D}
function nprimes(n){let k=0;for(let p=2;p<=n;p++)if(n%p===0){k++;do n/=p;while(n%p===0)}return k}
function moebius(n){
  let u=1;for(let p=2;p<=n;p++)if(n%p===0){n/=p;if(n%p===0)return 0;u=-u}
  return u;
}
function trim(a){while(a.length>1&&a.at(-1)===0n)a.pop();return a}
function divide(a,b){
  if(b.at(-1)!==1n)throw Error("nonmonic divisor");
  if(a.length<b.length)return null;
  const x=a.slice(), q=Array(x.length-b.length+1).fill(0n);
  for(let i=x.length-1;i>=b.length-1;i--){
    const v=x[i],j=i-b.length+1;q[j]=v;
    for(let k=0;k<b.length;k++)x[j+k]-=v*b[k];
  }
  return x.some(Boolean)?null:trim(q);
}
function cyclotomicCertificate(){
  // phi(n)^2 >= n/2, so every possible cyclotomic divisor has n <= 392.
  const bound=392, phi=[null], possible=[];
  for(let n=1;n<=bound;n++){
    let f=Array(n+1).fill(0n);f[0]=-1n;f[n]=1n;
    for(const j of divisors(n))if(j<n){f=divide(f,phi[j]);if(f===null)throw Error("cyclotomic recurrence")}
    phi.push(f);
    if(f.length<=15)possible.push(n);
  }
  let shapes=0,cyclic=0,allowedG=0,maxDoubleWrappedPacket=0;
  const branches=[];
  for(let mask=1;mask<128;mask++){
    ++shapes;
    const positive=[];for(let i=1;i<=7;i++)if(mask>>(i-1)&1)positive.push(i);
    const W=[...positive.map(x=>-x).reverse(),0,...positive], d=W.at(-1);
    let F=Array(2*d+1).fill(0n);for(const [j,w] of W.entries())F[w+d]=j%2?-1n:1n;
    const orders=[];
    for(const n of possible){
      let Q;while((Q=divide(F,phi[n]))!==null){orders.push(n);F=Q}
    }
    if(F.length!==1||F[0]!==1n)continue;
    cyclic++;
    const L=orders.reduce((a,n)=>(a/gcd(a,n))*n,1), histogram=new Map();
    for(const n of orders)for(const j of divisors(n))
      histogram.set(j,(histogram.get(j)||0)+moebius(n/j));
    const J=[...histogram].filter(([j,e])=>e!==0).map(([j])=>j);
    const G=divisors(L).filter(g=>orders.every(n=>nprimes(n/gcd(n,g))>=2));
    for(const g of G){
      allowedG++;
      const z=2*g*Math.max(...J.map(j=>j/gcd(j,g)));
      maxDoubleWrappedPacket=Math.max(maxDoubleWrappedPacket,z);
      branches.push([positive,orders,g,z]);
    }
  }
  if(shapes!==127||cyclic!==36||allowedG!==51||maxDoubleWrappedPacket!==120)
    throw Error("wrong finite cyclotomic packet certificate");
  return {shapes,cyclic,allowedG,maxDoubleWrappedPacket,branches};
}
function signedRegister(p,q,a,I){
  const b=I[mod(q*a,p)],c=I[b],R=b*c;
  if(!b||!c||R%p!==1)throw Error("nonunit input");
  const h=(R-1)/p,D=a*(b-1)+b*(c-1);
  const s=p%2?mod(D*I[2],p):D/2;
  if(!Number.isInteger(s))throw Error("nonintegral center");
  // Two geometric rectangles: exact cyclic convolution by one progression
  // using one moving window, since b is a unit and bc=1 modulo p.
  const F=new Uint8Array(p),V=new Int32Array(p);
  for(let i=0,r=0;i<b;i++,r=(r+a)%p)F[r]=1;
  let count=0;for(let j=0,r=0;j<c;j++,r=(r-b+p)%p)count+=F[r];
  V[0]=count-h;
  for(let i=1,r=0;i<p;i++){r=(r+b)%p;count+=F[r]-F[(r-1+p)%p];V[r]=count-h}
  const shift=p%2===0&&V[mod(p/2+s,p)]%2!==0?p/2:0;
  const A=Array.from({length:p},(_,i)=>V[mod(i+s+shift,p)]);
  if(A.reduce((r,v)=>r+v,0)!==1||A.some((v,i)=>v!==A[mod(-i,p)])||
      (p%2===0&&A[p/2]%2!==0))throw Error("bad exact normalized coefficient phase");
  const d=Math.floor(Math.ceil(p/q)/2),W=[];
  for(let i=-Math.floor((p-1)/2);i<=Math.floor(p/2);i++){
    const v=A[mod(i,p)];if(!v)continue;
    if(Math.abs(i)>d||v!==(W.length%2?-1:1))return null;
    W.push(i);
  }
  if(W.length%2!==1)throw Error("bad support");
  return W;
}
function boundedMarkedCertificate(){
  const end=270, rows=[], expected=[];
  let orders=0,marks=0;
  for(let p=3;p<=end;p++){
    const I=Array.from({length:p},(_,i)=>inv(i,p));
    for(let q=2;9*q<p;q++){
      if(!(p<15*q)||!I[q])continue;
      orders++;
      for(let a=1;2*a<p;a++){
        if(!I[a])continue;
        marks++;
        const W=signedRegister(p,q,a,I);
        if(W&&W.length>1)rows.push([p,q,a,W]);
      }
    }
  }
  const controls=[
    [2,5,[-2,-1,0,1,2]],
    [3,4,[-3,-2,0,2,3]],
    [2,7,[-3,-2,-1,0,1,2,3]],
    [3,5,[-4,-3,-1,0,1,3,4]]
  ];
  for(const [a,b,W] of controls)for(let q=2;a*b*q-1<=end;q++)
    for(const delta of [-1,1]){
      const p=a*b*q-delta;
      if(p<=end&&9*q<p&&p<15*q)for(const k of [a,b])expected.push([p,q,k,W]);
    }
  for(const k of [4,10])expected.push([27,2,k,[-7,-6,-3,-2,0,2,3,6,7]]);
  expected.sort((u,v)=>u[0]-v[0]||u[1]-v[1]||u[2]-v[2]);
  if(JSON.stringify(rows)!==JSON.stringify(expected))throw Error("unexpected actual necessary marked row");
  return {orders,marks,nonflat:rows.length,isolated:rows.filter(z=>z[0]===27&&z[1]===2&&[4,10].includes(z[2]))};
}
function run(){return {cyclotomic:cyclotomicCertificate(),bounded:boundedMarkedCertificate()}}
module.exports={run,cyclotomicCertificate,boundedMarkedCertificate};