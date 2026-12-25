"use strict";

/* Exhaust all actual coherent support candidates through companion genus seven.
   Coefficients, cyclotomic division, rational weights, slopes and genera are exact.
   Number-valued variables are bounded loop indices and polynomial exponents only. */

function abs(x) { return x < 0n ? -x : x; }
function gcd(a,b) {
  a=abs(a); b=abs(b);
  while (b !== 0n) [a,b]=[b,a%b];
  return a;
}
function lcm(a,b) { return a/gcd(a,b)*b; }

function quotientMonic(a,b) {
  if (b[b.length-1] !== 1n) throw new Error("nonmonic divisor");
  const e = a.length-b.length;
  if (e<0) return null;
  const r=a.slice(), q=Array(e+1).fill(0n);
  for (let k=e;k>=0;--k) {
    const v=r[k+b.length-1];
    q[k]=v;
    for (let j=0;j<b.length;++j) r[k+j]-=v*b[j];
  }
  return r.every(v=>v===0n) ? q : null;
}

function allCyclotomic(nmax) {
  const fs=[null];
  for(let n=1;n<=nmax;++n) {
    let f=Array(n+1).fill(0n);
    f[0]=-1n; f[n]=1n;
    for(let d=1;d<n;++d) if(n%d===0) {
      const reduced=quotientMonic(f,fs[d]);
      if(reduced===null) throw new Error("nonexact cyclotomic generation");
      f=reduced;
    }
    fs.push(f);
  }
  return fs;
}

function positiveExponents(g,mask) {
  const s=[g,g-1];
  for(let e=g-2;e>0;--e) if(mask & (1<<(e-1))) s.push(e);
  return s;
}

function polynomial(s) {
  const g=s[0];
  const f=Array(2*g+1).fill(0n);
  let sign=1n, d=0n;
  for(const e of s) {
    f[g-e]=sign; f[g+e]=sign;
    d+=sign*BigInt(e)*BigInt(e);
    sign=-sign;
  }
  f[g]=sign;
  if(f.reduce((a,b)=>a+b,0n)!==1n || d<=0n) throw new Error("bad actual normalization");
  return {f,d};
}

function cyclotomicPart(f,fs) {
  const factors=[];
  let remaining=f.slice();
  for(let n=1;n<fs.length;++n) {
    while(fs[n].length<=remaining.length) {
      const q=quotientMonic(remaining,fs[n]);
      if(q===null) break;
      factors.push(n);
      remaining=q;
    }
  }
  if(factors.some(n=>n<3)) throw new Error("bad endpoint root");
  return {factors,remaining};
}

function signedWeightSums(factors) {
  const L=factors.reduce((z,n)=>lcm(z,BigInt(n)),1n);
  let sums=new Set([0n]);
  for(const n of factors) for(let j=1;2*j<n;++j) {
    if(gcd(BigInt(j),BigInt(n))!==1n) continue;
    const weight=L-2n*(L/BigInt(n))*BigInt(j);
    const next=new Set();
    for(const v of sums) {
      next.add(v+weight); next.add(v-weight);
    }
    sums=next;
  }
  return {L,positive:[...new Set([...sums].map(abs))].filter(v=>v>0n)};
}

function run() {
  const maxG=7;
  const nmax=2*(2*maxG)**2; // phi(n) >= sqrt(n/2)
  const fs=allCyclotomic(nmax);
  const report=[];
  for(let g=4;g<=maxG;++g) {
    const G=BigInt(g); let active=0;
    let minimum=null, mins=[];
    const count=1<<(g-2);
    for(let mask=0;mask<count;++mask) {
      const s=positiveExponents(g,mask), {f,d}=polynomial(s);
      const {factors,remaining}=cyclotomicPart(f,fs);
      if(!factors.length) continue;
      ++active;
      const {L,positive}=signedWeightSums(factors);
      for(const S of positive) {
        const B=4n*d*L, z=gcd(B,S), p=B/z, w=S/z;
        if(w<2n || p<=w*(2n*G-1n)) continue;
        const term=(w-1n)*(p-1n);
        if(term%2n!==0n) throw new Error("nonintegral genus");
        const result=w*G+term/2n;
        const row={s,factors,remaining:remaining.map(String),D:String(d),L:String(L),S:String(S),p:String(p),w:String(w)};
        if(minimum===null || result<minimum) { minimum=result;mins=[row]; }
        else if(result===minimum) mins.push(row);
      }
    }
    report.push({g,count,active,minimum:minimum===null?null:String(minimum),mins});
  }
  const expected=["30","29","44","39"];
  if(report.some((row,i)=>row.minimum!==expected[i])) throw new Error("genus-minimum regression");
  return {nmax,report,forHigherGenusAtLeast:String(4n*BigInt(maxG+1)-1n)};
}

module.exports=Object.freeze({run});
