"use strict";
const abs=a=>a<0n?-a:a;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function rat(n,d=1n) {
  if(d===0n) throw Error("zero denominator");
  if(d<0n){n=-n;d=-d;}
  const g=gcd(n,d);
  return [n/g,d/g];
}
const add=(x,y)=>rat(x[0]*y[1]+y[0]*x[1],x[1]*y[1]);
const mul=(x,y)=>rat(x[0]*y[0],x[1]*y[1]);
const div=(x,y)=>rat(x[0]*y[1],x[1]*y[0]);
const neg=x=>[-x[0],x[1]];
function trim(a){while(a.length&&a.at(-1)[0]===0n)a.pop();return a;}
function rem(a,b){
  a=a.slice();
  while(a.length>=b.length){
    const q=div(a.at(-1),b.at(-1)), k=a.length-b.length;
    for(let i=0;i<b.length;i++) a[i+k]=add(a[i+k],neg(mul(q,b[i])));
    trim(a);
  }
  return a;
}
function sturm(P){
  let a=P.map(z=>rat(z)),b=a.slice(1).map((z,k)=>mul(z,rat(BigInt(k+1))));
  const out=[a,b];
  while(b.length){const c=rem(a,b).map(neg);if(!c.length)break;out.push(c);a=b;b=c;}
  return out;
}
function evalNum(a,x) {return a.reduceRight((s,z)=>add(mul(s,x),z),rat(0n))[0];}
function V(rows,x) {
  const signs=rows.map(p=>evalNum(p,x)).filter(z=>z!==0n).map(z=>z>0n);
  return signs.slice(1).reduce((s,z,i)=>s+(z!==signs[i]?1:0),0);
}
function product(a,b) {
 const c=Array(a.length+b.length-1).fill(0n);
 a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]+=x*y));
 return c;
}
const phi6=[1n,-1n,1n],
      phi10=[1n,-1n,1n,-1n,1n],
      phi12=[1n,0n,-1n,0n,1n],
      phi18=[1n,0n,0n,-1n,0n,0n,1n],
      phi20=[1n,0n,-1n,0n,1n,0n,-1n,0n,1n];
const Y=[[],[0n,1n],[-2n,0n,1n],[0n,-3n,0n,1n],[2n,0n,-4n,0n,1n],[0n,5n,0n,-5n,0n,1n],[-2n,0n,9n,0n,-6n,0n,1n]];
const cuts=[[-2n,1n],[-7n,4n],[-1n,1n],[0n,1n],[1n,1n],[3n,2n],[17n,10n],[19n,10n],[2n,1n]];
const weight30=[5,10,15,20,24,25,27,30];
function run() {
 const rows=[];
 let sturmCount=0,coarseCount=0,cycloCount=0,minSturmMargin30=Infinity;
 for(let mask=0;mask<16;mask++){
   const support=[6,5,...[4,3,2,1].filter((_,i)=>(mask>>i)&1)];
   const multi=Array(13).fill(0n), P=Array(7).fill(0n);
   let D=0, ss=0;
   support.forEach((j,i)=>{
     const s=i%2?-1:1,u=BigInt(s); ss+=s; D+=s*j*j;
     multi[6+j]=u;multi[6-j]=u;
     Y[j].forEach((v,k)=>P[k]+=u*v);
   });
   P[0]+=BigInt(1-2*ss);multi[6]=BigInt(1-2*ss);
   if(multi.reduce((s,v)=>s+v,0n)!==1n || D<11) throw Error("support");
   const row={support:support.join(""),D};
   if(D>=24){
     row.kind="coarse";coarseCount++;
   } else if(D===14||D===15) {
     const f=D===14?product(product(phi6,phi12),phi18):product(phi10,phi20);
     if(f.length!==multi.length||f.some((x,k)=>x!==multi[k]))throw Error("factorization");
     row.kind=D===14?"Phi6 Phi12 Phi18":"Phi10 Phi20";
     row.upper=D===14?"607/45":"67/5";
     cycloCount++;
   } else {
     const seq=sturm(P);
     if(seq.at(-1).length!==1 || evalNum(seq[0],cuts[0])===0n || evalNum(seq[0],cuts.at(-1))===0n)
       throw Error("simple real roots and exterior guards");
     const vs=cuts.map(x=>V(seq,x));
     const bins=weight30.map((_,i)=>vs[i]-vs[i+1]);
     if(bins.some(z=>z<0))throw Error("Sturm nonmonotone");
     const M=bins.reduce((s,z)=>s+z,0), L30=bins.reduce((s,z,i)=>s+z*weight30[i],0);
     const margin30=30*D-4*L30-3*M;
     if(margin30<=0) throw Error("no strict margin");
     Object.assign(row,{kind:"sturm",variations:vs.join(""),M,L30,margin30});
     minSturmMargin30=Math.min(minSturmMargin30,margin30);
     sturmCount++;
   }
   rows.push(row);
 }
 return {coarseCount,cycloCount,sturmCount,minSturmMargin30,rows};
}
module.exports={run};