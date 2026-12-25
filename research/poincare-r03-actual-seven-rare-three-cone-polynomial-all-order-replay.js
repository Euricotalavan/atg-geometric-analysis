"use strict";

/* All-order targeted necessary arithmetic for seven fixed rare polynomial
   shapes. The accompanying proof gives an explicit finite p bound from
   clearing the true three cone denominators; this is not a scan truncation.
   It tests actual support, unit torsion, and a real fibre-link congruence. */
const cases=[
{f:[14,20],u:[1,14,20],v:[7,10,4],d:7, want:[[41,3,19,-1]]},
{f:[12,22],u:[1,12,22],v:[6,4,11],d:7, want:[[43,2,19,1],[67,3,31,1]]},
{f:[12,26],u:[1,12,26],v:[6,4,13],d:8, want:[[53,2,24,-1],[77,3,36,-1]]},
{f:[20,38],u:[1,20,38],v:[10,4,19],d:13, want:[[77,2,37,1]]},
{f:[6,14,20,42],u:[1,20,42],v:[10,4,21],d:14, want:[[83,2,40,-1]]},
{f:[18,51],u:[1,18,51],v:[9,6,17],d:19, want:[[103,2,36,1]]},
{f:[18,57],u:[1,18,57],v:[9,6,19],d:21, want:[[113,2,36,-1]]}
];
function mod(a,p){return (a%p+p)%p;}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
function inv(a,p){
  a=mod(a,p);let r=p,s=a,u=0,v=1;
  while(s){const q=Math.floor(r/s);[r,s]=[s,r-q*s];[u,v]=[v,u-q*v];}
  if(r!==1)throw Error("nonunit");
  return mod(u,p);
}
function cls(x,p){return Math.min(mod(x,p),p-mod(x,p));}
function eq(a,b){return JSON.stringify(a.slice().sort((x,y)=>x-y))===
                         JSON.stringify(b.slice().sort((x,y)=>x-y));}
function binomialProduct(exps){
  let a=[1n];
  for(const e of exps){let b=Array(a.length+e).fill(0n);
    for(let i=0;i<a.length;i++){b[i]+=a[i];b[i+e]-=a[i];}a=b;}
  return a;
}
function div(a,b){
  const r=a.slice(), n=a.length-b.length;
  if(n<0)return null;
  let q=Array(n+1).fill(0n);
  for(let k=n;k>=0;k--){
    const v=r[k+b.length-1];
    if(v%b[b.length-1]!==0n)return null;
    q[k]=v/b[b.length-1];
    for(let j=0;j<b.length;j++)r[k+j]-=q[k]*b[j];
  }
  return r.every(v=>v===0n)?q:null;
}
const cache=new Map();
function cyclo(n){
  if(cache.has(n))return cache.get(n);
  let a=Array(n+1).fill(0n);a[0]=-1n;a[n]=1n;
  for(let d=1;d<n;d++)if(n%d===0){a=div(a,cyclo(d));if(!a)throw Error("cyclo division");}
  cache.set(n,a);return a;
}
function mul(a,b){let c=Array(a.length+b.length-1).fill(0n);
  for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c;}
function run(){
  const result=[];
  for(const e of cases){
    const P=div(binomialProduct(e.u),binomialProduct(e.v));
    const cycl=e.f.reduce((a,n)=>mul(a,cyclo(n)),[1n]);
    if(!P||P.length!==2*e.d+1||P.some((v,i)=>v!==cycl[i])||
      P.length!==cycl.length||P.reduce((a,b)=>a+b,0n)!==1n||
      P.some((v,i)=>v!==P[P.length-1-i]))throw Error("polynomial identity");
    const support=[];let sign=1n;
    for(let i=0;i<P.length;i++)if(P[i]!==0n){
      if(P[i]!==sign)throw Error("not alternating");
      support.push([i-e.d,Number(P[i])]);sign=-sign;
    }
    const L=[30,...e.v.map(v=>30*v)],rows=new Set();
    let raw=0,bound=0;
    for(const u of e.u){
      const R=[15*u,10*u,6*u,...e.u.filter(v=>v!==u).map(v=>v*30)];
      const max=Math.max(...L)+Math.max(...R);
      bound=Math.max(bound,max);
      // The accompanying argument proves this for every shape/u:
      for(let j=0;j<R.length;j++)
        if(eq(L,R.filter((_,i)=>i!==j)))throw Error("unexpected infinite branch");
      for(let p=7;p<=max;p++){
        if(gcd(p,30)!==1||[...e.u,...e.v].some(x=>gcd(x,p)!==1))continue;
        for(let j=0;j<R.length;j++){
          if(!eq(L.map(x=>cls(x,p)),
                 R.filter((_,i)=>i!==j).map(x=>cls(x,p))))continue;
          raw++;
          const q0=inv(mod(R[j]*inv(30,p),p),p);
          for(const q of [q0,p-q0]){
            if(q<=1||p<=(2*e.d-1)*q)continue;
            const h=cls(u*q,p),delta=mod(h*h*inv(mod(30*q,p),p),p);
            if(delta!==1&&delta!==p-1)continue;
            rows.add(JSON.stringify([p,q,h,delta===1?1:-1]));
          }
        }
      }
    }
    const found=[...rows].map(JSON.parse).sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]);
    if(JSON.stringify(found)!==JSON.stringify(e.want))throw Error("unexpected targeted row");
    result.push({factors:e.f,degree:e.d,bound,raw,rows:found,support});
  }
  return result;
}
module.exports={run};