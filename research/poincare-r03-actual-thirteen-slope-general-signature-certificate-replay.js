'use strict';

// Exact ascending integer polynomial arithmetic. The primitive rescaling
// in pseudo-division is always positive, so preserves Sturm signs.
function gcd(a,b) {
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while (b) [a,b] = [b,a%b];
  return a;
}
function trim(p) { while (p.length && p.at(-1)===0n) p.pop(); return p; }
function primitive(p) {
  const d=p.reduce(gcd,0n);
  return d>1n ? p.map(x=>x/d) : p;
}
function add(a,b,s=1n) {
  return trim(Array.from({length:Math.max(a.length,b.length)},
    (_,i)=>(a[i]??0n)+s*(b[i]??0n)));
}
function derivative(p) { return p.slice(1).map((x,i)=>x*BigInt(i+1)); }
function remainderPositive(a,b) {
  a=a.slice();
  const u=b.at(-1), eps=u<0n ? -1n : 1n;
  while (a.length>=b.length) {
    const v=a.at(-1)*eps, k=a.length-b.length;
    a=primitive(add(a.map(x=>x*u*eps),Array(k).fill(0n).concat(b),-v));
  }
  return a;
}
function sturm(p) {
  const s=[p,derivative(p)];
  for (;;) {
    const r=remainderPositive(s.at(-2),s.at(-1)).map(x=>-x);
    if (!r.length) return s;
    s.push(r);
  }
}
function value(p,x) { return p.reduceRight((v,a)=>x*v+a,0n); }
function sign(x) { return x<0n ? '-' : x>0n ? '+' : '0'; }
function variations(s) {
  const w=s.split('').filter(x=>x!=='0');
  return w.filter((x,i)=>i && x!==w[i-1]).length;
}


const rat=(n,d)=>{if(d<0n){n=-n;d=-d;}const z=gcd(n,d);return[n/z,d/z];};
const plus=([a,b],[c,d])=>rat(a*d+b*c,b*d);
const mul=([a,b],[c,d])=>rat(a*c,b*d);
const cmp=([a,b],[c,d])=>a*d-c*b;
const piLo=[3141592653589793238n,10n**18n];
const piHi=[3141592653589793239n,10n**18n];
function atn(inv,k){
  let z=[0n,1n];
  for(let j=0;j<=k;j++)z=plus(z,[(-1n)**BigInt(j),
    BigInt(2*j+1)*BigInt(inv)**BigInt(2*j+1)]);
  return z;
}
function certifyPi(){
  const lower=plus(mul([16n,1n],atn(5,15)),mul([-4n,1n],atn(239,14)));
  const upper=plus(mul([16n,1n],atn(5,14)),mul([-4n,1n],atn(239,15)));
  if(!(cmp(piLo,lower)<0n&&cmp(upper,piHi)<0n))throw Error('Machin bracket');
}
const fac=[1n];for(let j=1;j<=26;j++)fac.push(fac.at(-1)*BigInt(j));
function cos2Twice(n,d,k){
  const e=2*k, den=d**BigInt(e)*fac[e];let num=0n;
  for(let j=0;j<=k;j++)num+=(-1n)**BigInt(j)*2n*n**BigInt(2*j)*
        d**BigInt(e-2*j)*(fac[e]/fac[2*j]);
  return rat(num,den);
}
function cosGrid(i,m){
  if(i===0)return [[2n,1n],[2n,1n]];
  if(i*2===m)return [[-2n,1n],[-2n,1n]];
  const lo=mul(piLo,[2n*BigInt(i),BigInt(m)]);
  const hi=mul(piHi,[2n*BigInt(i),BigInt(m)]);
  if(cmp(hi,piLo)>=0n)throw Error('upper angle outside monotone interval');
  return[cos2Twice(...hi,13),cos2Twice(...lo,12)];
}
function valueRat(p,[n,d]){
  let x=p.at(-1),a=1n;
  for(let j=p.length-2;j>=0;j--){a*=d;x=x*n+p[j]*a;}
  return x;
}
function seqs(p){
 const out=[];
 while(p.length>1) {const s=sturm(p);out.push(s);p=s.at(-1);}
 return out;
}
function varRat(s,x){return variations(s.map(t=>sign(valueRat(t,x))).join(''));}
function lowerAngles(p,L=1024){
  const ss=seqs(p);
  const vp=ss.map(s=>varRat(s,[2n,1n]));
  const counts=x=>ss.reduce((z,s,j)=>z+varRat(s,x)-vp[j],0);
  const M=counts([-2n,1n]), pairs=[];
  const cache=new Map();
  const at=i=>{
    if(cache.has(i))return cache.get(i);
    const [lo,hi]=cosGrid(i,L);
    const a=counts(lo),b=counts(hi);
    if(a!==b)throw Error('uncertified angle partition: '+i);
    cache.set(i,a);return a;
  };
  for(let j=1;j<=M;j++){
    let lo=0,hi=L/2;
    while(hi-lo>1){const i=(lo+hi)>>1; if(at(i)<j)lo=i;else hi=i;}
    if(!(at(lo)<j&&j<=at(hi)))throw Error('unindexed root');
    pairs.push([lo,hi]);
  }
  return pairs;
}
function shapes(max){
 const C=[[2n],[0n,1n]];
 for(let j=2;j<=max;j++)C.push(add([0n].concat(C[j-1]),C[j-2],-1n));
 const out=[];
 for(let g=1;g<=max;g++)for(let mask=0;mask<(1<<(g-1));mask++){
   const a=[g,...Array.from({length:g-1},(_,j)=>g-1-j).filter((_,j)=>mask>>j&1)];
   const D=a.reduce((z,k,j)=>z+(-1)**j*k*k,0);
   const p=a.reduce((z,k,j)=>add(z,C[k],(-1n)**BigInt(j)),[(-1n)**BigInt(a.length)]);
   if(value(p,2n)!==1n||value(p,-2n)===0n)throw Error('bad normalization');
   out.push({a,D,p});
 }
 return out;
}
const gg=(a,b)=>Number(gcd(BigInt(a),BigInt(b)));
const floorQ=(a,b)=>Number(BigInt(a)/BigInt(b));
function weights4(n,lo,L){
 const b=gg(n,2),N=n/b;
 return lo.map(k=>b*(N-1-2*floorQ(N*k,L)));
}
function excludeAll(row,B=13,L=1024){
 const angles=lowerAngles(row.p,L),lo=angles.map(x=>x[0]), M=lo.length,S=lo.reduce((z,k)=>z+k,0);
 const margin=4*L*row.D-B*(M*L-2*S);
 if(margin<=0)return {a:row.a,D:row.D,lo,margin,certified:false};
 const qmax=floorQ(2*M*L,margin),cases=[];
 for(let q=1;q<=qmax;q++)for(let n=(B-1)*q;n<B*q;n++){
   if(gg(n,q)!==1)continue;
   const bound=weights4(n,lo,L).reduce((a,b)=>a+b,0);
   if(bound>=4*row.D*q)throw Error('finite quotient not cleared: '+[row.a,n,q,bound]);
   cases.push([n,q,bound]);
 }
 return {a:row.a,D:row.D,lo,margin,qmax,cases,certified:true};
}
const exceptions=new Map([
 ['1',{den:6,u:[1],D:1,qmax:2}],
 ['2,1',{den:10,u:[1,3],D:3,qmax:2}],
 ['3,2',{den:12,u:[1,2,5],D:5,qmax:11}],
 ['4,3',{den:60,u:[5,6,18,25],D:7,qmax:2}]
]);
function exactRep(n,q,e){
 const b=gg(n,2),N=n/b,w=e.u.map(k=>b*(N-1-2*floorQ(k*N,e.den)));
 if(e.u.some(k=>k*N%e.den===0))return null;
 return [w.reduce((x,y)=>x+y,0),w.reduce((x,y)=>x+y,0)-2*w.at(-1)];
}
function run(){
 certifyPi();
 const rows=shapes(6), tested=rows.filter(r=>!exceptions.has(r.a.join())).map(r=>excludeAll(r));
 if(tested.length!==59||tested.some(r=>!r.certified))throw Error('did not certify all 59 rows');
 const finiteMixed=[];
 for(const [a,e] of exceptions){
  if(e.u.length===1)continue;
  const u=e.u;
  const num=u.length*e.den-2*u.reduce((x,y)=>x+y,0)-2*(e.den-2*u.at(-1));
  const gap=4*e.den*e.D-13*num;
  if(gap<=0||gap*(e.qmax+1)<2*u.length*e.den)throw Error('mixed bound');
  for(let q=1;q<=e.qmax;q++)for(let n=12*q;n<13*q;n++){
   if(gg(n,q)!==1)continue;
   const z=exactRep(n,q,e);
   if(!z)continue;
   if(z[1]>=4*e.D*q)throw Error('mixed finite not cleared '+[a,n,q]);
   finiteMixed.push([a,n,q,z[1]]);
  }
 }
 return {total:rows.length,tested,minimumMargin:Math.min(...tested.map(r=>r.margin)),finiteMixed,
    residues:Object.fromEntries([...exceptions].map(([a,e])=>[a,
      Array.from({length:e.den},(_,r)=>e.u.length*(r-1)-
        2*e.u.reduce((z,u)=>z+floorQ(r*u,e.den),0))]))};
}
module.exports={run};
