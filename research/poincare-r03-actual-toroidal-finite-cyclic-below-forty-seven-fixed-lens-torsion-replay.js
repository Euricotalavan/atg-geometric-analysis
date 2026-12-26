// R599: actual finite-cyclic toroidal lower orders, fixed last lens L(p,4).
"use strict";
function assert(ok,msg){if(!ok)throw Error(msg);}
function safe(x){assert(Number.isSafeInteger(x),"exact integer arithmetic");return x;}
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a);}
function divMonic(a,b){
  const z=a.slice(),n=b.length-1,q=Array(Math.max(0,z.length-n)).fill(0);
  assert(b[n]===1,"monic divisor");
  for(let i=z.length-1;i>=n;--i){const m=z[i];q[i-n]=m;if(m)for(let j=0;j<=n;j++)z[i-n+j]=safe(z[i-n+j]-m*b[j]);}
  return {q,remainder:z.slice(0,n)};
}
const memo=new Map();
function cyclotomic(p){
  if(memo.has(p))return memo.get(p);
  let P=Array(p+1).fill(0);P[p]=1;P[0]=-1;
  for(let d=1;d<p;d++)if(p%d===0){const R=divMonic(P,cyclotomic(d));assert(R.remainder.every(x=>x===0),"cyclotomic exact division");P=R.q;}
  memo.set(p,P);return P;
}
function cwNum(p,q){
  let z=0;for(let r=1;r<p;r++)z=safe(z-(2*r-p)*(2*((q*r)%p)-p));return z;
}
const actualOrders=new Set();
for(let r=2;r*r*6<=47;++r){
  for(let u=2;r*r*u*u<=47;++u)for(let v=u+1;r*r*u*v<=47;++v)if(gcd(u,v)===1)
    for(const e of [-1,1])if(r*r*u*v+e<47)actualOrders.add(r*r*u*v+e);
}
const orders=[...actualOrders].sort((a,b)=>a-b);
assert(JSON.stringify(orders)===JSON.stringify([23,25,39,41]),"all arithmetic p<47");
const expected=[[1,0,1,0],[2,1,1,0],[6,8,7,7,5,5,3,3],[11,15,14,14,12,11,8,7]];
const out=[];let total=0;
for(const [idx,p] of orders.entries()){
  const U=Array.from({length:p-1},(_,i)=>i+1).filter(u=>gcd(u,p)===1);
  const qInv=U.find(u=>(4*u)%p===1),phi=cyclotomic(p);
  assert(qInv!==undefined,"actual lens denominator is a unit");
  const cw1=cwNum(p,1),cw4=cwNum(p,4),a2=safe((cw4-cw1)/(8*p));
  const lo=Math.ceil((p+1)/4),hi=Math.floor(p/2)-2;
  let tests=0,hits=0;
  const rows=[];
  for(let g=lo;g<=hi;++g){
    let count=0,rt=0,rh=0;
    for(let mask=0;mask<2**(g-2);++mask){
      const n=[];for(let j=1;j<=g-2;++j)if(mask&(1<<(j-1)))n.push(j);n.push(g-1,g);
      let actualA2=0;for(let i=0;i<n.length;i++)actualA2=safe(actualA2+(-1)**(n.length-1-i)*n[i]**2);
      if(actualA2!==a2)continue;
      ++count;
      const P=Array(2*g+1).fill(0);P[g]=(-1)**n.length;
      n.forEach((a,i)=>{P[g+a]=P[g-a]=(-1)**(n.length-1-i);});
      assert(P[0]===1&&P[1]===-1&&P.reduce((s,z)=>s+z,0)===1,"normalized next-to-top staircase");
      for(const u of U){
        const v=(qInv*u)%p,z=Array(p).fill(0);
        P.forEach((a,i)=>{z[(i+u+v)%p]+=a;z[(i+u)%p]-=a;z[(i+v)%p]-=a;z[i%p]+=a;});
        for(let j=0;j<p;++j)for(const s of [-1,1]){
          const w=z.slice();w[(j+2)%p]-=s;w[(j+1)%p]+=2*s;w[j]-=s;
          ++rt;if(divMonic(w,phi).remainder.every(z=>z===0))++rh;
        }
      }
    }
    assert(rt===count*2*p*U.length,"exhaustive primitive-character test count");
    rows.push({g,supports:2**(g-2),casson:count,tests:rt,hits:rh});tests+=rt;hits+=rh;
  }
  assert(JSON.stringify(rows.map(x=>x.casson))===JSON.stringify(expected[idx]),"exhaustive Casson row counts");
  assert(hits===0,"no primitive-character torsion matches fixed lens");
  total+=tests;out.push({p,qInv,cw1,cw4,a2,tests,hits,rows});
}
assert(total===390152,"exact total");
console.log({out,total});
