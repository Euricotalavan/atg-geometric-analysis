"use strict";

/* Exact overcount of genuine splice register necessities through outer genus ten.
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
function register(f,cs){
  const g=(f.length-1)/2, s=[];
  let D=0n;
  for(let e=g;e>=1;--e)if(f[g+e]){s.push(e);D+=f[g+e]*BigInt(e)**2n;}
  if(D<=0n)throw Error("nonpositive second derivative half");
  const fac=factors(f,cs), L=fac.reduce((a,m)=>lcm(a,BigInt(m)),1n);
  let sums=new Set([0n]);
  for(const m of fac)for(let j=1;2*j<m;++j)if(gcd(BigInt(j),BigInt(m))===1n){
    const H=L-2n*(L/BigInt(m))*BigInt(j), next=new Set();
    for(const a of sums){next.add(a+H);next.add(a-H);}sums=next;
  }
  const N=4n*D*L, threshold=BigInt(Math.max(2,2*g-1)), r=new Map();
  for(const S of sums)if(S>0n&&N>threshold*S){
    const d=gcd(N,S), a=N/d,b=S/d;
    r.set(a.toString()+"/"+b.toString(),[a,b]);
  }
  return {s,fac,r};
}
function splice(A,B,k){
  const f=Array(A.length+k*(B.length-1)).fill(0n);
  for(let i=0;i<A.length;++i)for(let j=0;j<B.length;++j)f[i+k*j]+=A[i]*B[j];
  return f;
}
function run(){
  const maxG=10,cs=cyclotomics(2*maxG),R=[[]];
  for(let g=1;g<=maxG-2;++g){
    R[g]=[];
    for(let mask=0;mask<1<<Math.max(0,g-2);++mask){
      const f=polynomial(g,mask);if(!isCoherent(f))throw Error("noncoherent input");
      const z=register(f,cs);if(z.r.size)R[g].push({f,...z});
    }
  }
  const rows=[];
  for(let g=3;g<=maxG;++g){
    let slope=0,product=0;
    const final=[];
    for(let k=2;k<g;++k)for(let gx=1;k*gx<g;++gx){
      const gp=g-k*gx,w2=BigInt(k*k);
      for(const x of R[gx])for(const p of R[gp])for(const [r,[a,b]] of p.r){
        if(![...x.r.values()].some(([c,d])=>a*d===w2*c*b))continue;
        ++slope;
        const f=splice(p.f,x.f,k);if(!isCoherent(f))continue;
        ++product;
        const z=register(f,cs);if(!z.r.has(r))continue;
        final.push({k,gp,gx,r,p:{support:p.s,factors:p.fac},
          x:{support:x.s,factors:x.fac},outer:{support:z.s,factors:z.fac}});
      }
    }
    rows.push({g,slope,product,final});
  }
  const expected=[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[3,0,0],[3,0,0],[4,1,1]];
  if(rows.some((o,j)=>o.slope!==expected[j][0]||o.product!==expected[j][1]||o.final.length!==expected[j][2]))throw Error("splice roster regression");
  return {maxG,maxExaminedOrder:cs.at(-1)[0],active: R.slice(1).map(x=>x.length),rows};
}
module.exports=Object.freeze({run});
