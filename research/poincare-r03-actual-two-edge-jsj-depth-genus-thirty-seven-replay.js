"use strict";

/* Exact overcount of genuine two-edge splice register necessities through outer genus 36.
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
function scaled(pair,k){
  const a=BigInt(k*k)*pair[0],b=pair[1],d=gcd(a,b);
  return (a/d).toString()+"/"+(b/d).toString();
}
function run(){
  const G=36, maxChild=(G-1)>>1, maxLocal=G-20, cs=cyclotomics(2*G), R=[[]];
  for(let g=1;g<=maxLocal;++g){
    R[g]=[];
    for(let m=0;m<1<<Math.max(0,g-2);++m){
      const f=polynomial(g,m);if(!isCoherent(f))throw Error("noncoherent input");
      const z=register(f,cs);if(z.r.size)R[g].push({f,...z});
    }
  }

  const children=[];
  for(let g=10;g<=maxChild;++g){
    const cell={g,slope:0,coherent:0,limit:0,candidates:[]};
    for(let k=2;k<g;++k)for(let gx=1;k*gx<g;++gx){
      const gp=g-k*gx;
      for(const x of R[gx])for(const [_,rr] of x.r){
        const r=scaled(rr,k);
        for(const p of R[gp]){
          if(!p.r.has(r))continue;++cell.slope;
          const f=splice(p.f,x.f,k);if(!isCoherent(f))continue;
          ++cell.coherent;
          const z=register(f,cs);if(!z.r.has(r))continue;
          ++cell.limit;
          cell.candidates.push({g,f,s:z.s,r,rr:z.r.get(r)});
        }
      }
    }
    children.push(cell);
  }

  const rows=[];
  for(let g=21;g<=G;++g){
    const row={g,slope:0,coherent:0,limit:0};
    for(const c of children)for(let k=2;k*c.g<g;++k){
      const gp=g-k*c.g;
      for(const x of c.candidates){
        const r=scaled(x.rr,k);
        for(const p of R[gp]){
          if(!p.r.has(r))continue;++row.slope;
          const f=splice(p.f,x.f,k);if(!isCoherent(f))continue;
          ++row.coherent;if(register(f,cs).r.has(r))++row.limit;
        }
      }
    }
    rows.push(row);
  }
  const canonical=children[0].candidates;
  if(canonical.length!==1 || canonical[0].r!=="120/1" ||
     canonical[0].s.toString()!=="10,9,5,4,2,1")throw Error("genus-ten control"); 
  const data=rows.map(x=>x.slope).join(",");
  if(data!=="0,0,0,0,0,0,0,0,1,0,7,7,11,13,73,74")throw Error("outer count regression");
  if(children.map(x=>x.limit).join(",")!=="1,1,2,6,6,21,14,17")throw Error("child count regression");
  if(rows.some(x=>x.coherent!==0||x.limit!==0))throw Error("surviving outer row");
  return {G,maxChild,maxLocal,maxExaminedOrder:cs.at(-1)[0],
          local:R.slice(1).map(x=>x.length),
          children:children.map(({g,slope,coherent,limit})=>({g,slope,coherent,limit})),
          rows};
}
module.exports=Object.freeze({run});
