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
function run() {
  const C=[[2n],[0n,1n]];
  for(let j=2;j<=5;j++) C.push(add([0n].concat(C[j-1]),C[j-2],-1n));
  return Array.from({length:8},(_,mask)=>{
    const a=[5,4,...[3,2,1].filter((_,i)=>mask&(1<<i))];
    const D=a.reduce((v,m,j)=>v+(-1)**j*m*m,0);
    const p=a.reduce((v,m,j)=>add(v,C[m],(-1n)**BigInt(j)),
      [(-1n)**BigInt(a.length)]);
    const s=sturm(p);
    const marks=[-2,-1,1,2].map(x=>{
      const signs=s.map(q=>sign(value(q,BigInt(x)))).join('');
      return [x,signs,variations(signs)];
    });
    return {a,D,p:p.map(String),sturm:s.map(q=>q.map(String)),marks};
  });
}
module.exports={run};