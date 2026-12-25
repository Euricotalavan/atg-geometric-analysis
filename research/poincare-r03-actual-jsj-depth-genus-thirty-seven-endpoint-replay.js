"use strict";

/* Exact endpoint overcount of genuine two-edge splices at actual genus 37.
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
function coherentNear(B,k,h,visit){
  const pay=B.map((c,j)=>[k*j,c]).filter(([j,c])=>j&&c);
  const Ap=[];Ap[0]=1n;
  function df(i,next,outNext){
    if(i>h){
      const A=Ap.concat(Ap.slice(0,h).reverse());const F=splice(A,B,k);
      if(isCoherent(F))visit(A,F);
      return;
    }
    let off=0n;
    for(const [j,c] of pay){if(j>i)break;off+=Ap[i-j]*c;}
    for(const a of (i===1||i===h?[next]:[0n,next])){
      const f=a+off;if(f&&f!==outNext)continue;Ap[i]=a;
      df(i+1,a?-next:next,f?-outNext:outNext);
    }
  }
  df(1,-1n,-1n);
}
function run(){
  const G=37;
  const C=cyclotomics(2*G), H=Math.floor((G-1)/2), R=[[]], S=[[]], stats=[];
  for(let h=1;h<=(H-1)/2;h++){
    R[h]=[];
    for(let m=0;m<1<<Math.max(0,h-2);m++){const f=polynomial(h,m);const z=register(f,C);if(z.r.size)R[h].push({f,...z});}
  }
  for(let h=10;h<=H;h++){
    S[h]=[];
    for(let k=2;k<h;k++)for(let j=1;k*j<h;j++)for(const x of R[j]){
      const hp=h-k*j;
      coherentNear(x.f,k,hp,(A,F)=>{
        const p=register(A,C),f=register(F,C);
        for(const [_,xr] of x.r){const r=scaled(xr,k);if(p.r.has(r)&&f.r.has(r))S[h].push({r,rr:f.r.get(r),f:F,s:f.s,fac:f.fac,inner:{k,nearGenus:hp,awayGenus:j,r:xr[0].toString()+"/"+xr[1].toString(),nearSupport:p.s,nearFactors:p.fac,awaySupport:x.s,awayFactors:x.fac}});}
      });
    }
  }
  for(let h=37;h<=G;h++){
    let coh=0, comp=0;const finals=[];
    for(let k=2;k*10<h;k++)for(let j=10;k*j<h;j++)for(const x of S[j]){
      const hp=h-k*j,r=scaled(x.rr,k);
      coherentNear(x.f,k,hp,(A,F)=>{
        ++coh;const p=register(A,C);if(!p.r.has(r))return;++comp;const f=register(F,C);
        if(f.r.has(r))finals.push({k,j,hp,r,ps:p.s,pf:p.fac,xs:x.s,xf:x.fac,s:f.s,sf:f.fac,inner:x.inner});
      });
    }
    stats.push({h,coh,comp,finals});
    if(finals.length)break;
  }
  if(stats.length!==1||stats[0].coh!==129||stats[0].comp!==4||stats[0].finals.length!==4)throw Error("endpoint regression");
  return {stats,children:S.flatMap((s,i)=>i>=10?[[i,s.length]]:[])};
}
module.exports={run};