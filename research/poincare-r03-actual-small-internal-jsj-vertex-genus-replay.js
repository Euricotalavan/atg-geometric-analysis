"use strict";

/* Exact upper-cyclotomic total weights for actual small internal-vertex exclusions.
   Number-valued arithmetic is confined to bounded exponents/loop indices.
   All polynomial coefficients, signature weights, and slope comparisons are BigInt. */
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
const lcm=(a,b)=>a/gcd(a,b)*b;
function Q(a,b){
  if(b.at(-1)!==1n)throw Error("nonmonic");
  const e=a.length-b.length;if(e<0)return null;
  const r=a.slice(), q=Array(e+1).fill(0n);
  for(let k=e;k>=0;--k){q[k]=r[k+b.length-1];for(let j=0;j<b.length;++j)r[k+j]-=q[k]*b[j];}
  return r.every(x=>x===0n)?q:null;
}
function cyclotomics(degree){
  const nmax=2*degree*degree;
  const phi=Array.from({length:nmax+1},(_,n)=>n);
  for(let p=2;p<=nmax;++p)if(phi[p]===p)for(let j=p;j<=nmax;j+=p)phi[j]=phi[j]/p*(p-1);
  const ns=[];for(let n=1;n<=nmax;++n)if(phi[n]<=degree)ns.push(n);
  const needed=new Map();
  function C(n){
    if(needed.has(n))return needed.get(n);
    let f=Array(n+1).fill(0n);f[0]=-1n;f[n]=1n;
    for(let d=1;d<n;++d)if(n%d===0){f=Q(f,C(d));if(f===null)throw Error("bad divisor");}
    if(f.length!==phi[n]+1)throw Error("wrong Euler degree");
    needed.set(n,f);return f;
  }
  return ns.map(n=>[n,C(n)]);
}
function factors(f,cs){
  let z=f.slice(), out=[];
  for(const [m,P] of cs)while(P.length<=z.length){
    const q=Q(z,P);if(q===null)break;z=q;out.push(m);
  }
  if(out.some(m=>m<3))throw Error("unexpected endpoint root");
  return out;
}
function polynomial(g,mask){
  const s=g===1?[1]:[g,g-1];
  for(let e=g-2;e>=1;--e)if(mask&(1<<(e-1)))s.push(e);
  const f=Array(2*g+1).fill(0n);
  let a=1n;for(const e of s){f[g+e]=f[g-e]=a;a=-a;}f[g]=a;
  return f;
}
function isCoherent(f){
  const g=(f.length-1)/2;
  if(f.at(-1)!==1n||f.at(-2)!==-1n||!f.every((v,j)=>v===f[2*g-j]))return false;
  if(f.reduce((a,b)=>a+b,0n)!==1n)return false;
  let a=1n;for(let j=2*g;j>=0;--j)if(f[j]!==0n){if(f[j]!==a)return false;a=-a;}
  return true;
}
function run(){
  const cs=cyclotomics(10), rows=[];
  for(let g=4;g<=5;++g)for(let m=0;m<1<<Math.max(0,g-2);++m){
    const f=polynomial(g,m), s=[], fac=factors(f,cs);
    let D=0n;
    for(let j=g;j>0;--j)if(f[g+j]){s.push(j);D+=f[g+j]*BigInt(j)**2n;}
    const L=fac.reduce((a,m)=>lcm(a,BigInt(m)),1n);
    let S=0n;
    for(const M of fac)for(let j=1;2*j<M;++j)if(gcd(BigInt(j),BigInt(M))===1n)
      S+=L-2n*(L/BigInt(M))*BigInt(j);
    const N=4n*D*L,t=gcd(N,S);
    const lower=S?(N/t).toString()+"/"+(S/t).toString():null;
    if(S&&2n*N<=21n*S)throw Error("sign-independent bound too small");
    rows.push({g,s,fac,D:D.toString(),lower});
  }
  if(rows.map(x=>x.lower||"-").join(",")!=="140/11,15/1,-,18/1,-,280/19,39/2,-,-,51/2,-,22/1")
    throw Error("coherent genus-four/five register regression");
  return {maxExaminedOrder:cs.at(-1)[0],rows};
}
module.exports=Object.freeze({run});
