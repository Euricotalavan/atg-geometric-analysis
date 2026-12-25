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

// Replays the integer root certificates in the [11,12) Alexander-degree
// screen. All signs are exact; no complex or trigonometric approximations.
function valueAtRational(p,n,d) {
  return p.reduce((v,a,i)=>v+a*n**BigInt(i)*d**BigInt(p.length-1-i),0n);
}
function run() {
  const C=[[2n],[0n,1n]];
  for(let j=2;j<=6;j++) C.push(add([0n].concat(C[j-1]),C[j-2],-1n));
  const registers={};
  for(let g=4;g<=6;g++){
    const opt=Array.from({length:g-2},(_,j)=>g-2-j);
    registers[g]=Array.from({length:1<<opt.length},(_,mask)=>{
      const a=[g,g-1,...opt.filter((_,j)=>mask&(1<<j))];
      const D=a.reduce((v,m,j)=>v+(-1)**j*m*m,0);
      const p=a.reduce((v,m,j)=>add(v,C[m],(-1n)**BigInt(j)),
        [(-1n)**BigInt(a.length)]);
      return {a,D,p};
    });
  }
  const sturmRows=[[4,11],[5,9],[5,12],[5,13],[5,14],[6,11],[6,12],[6,17]];
  const signRows=[
    [5,10,[[-2,1],[-3,2],[-1,1],[1,2],[7,4],[15,8]]],
    [6,14,[[-2,1],[-13,8],[-1,1],[0,1]]],
    [6,15,[[-2,1],[-13,8],[-1,1]]],
    [6,16,[[-2,1],[-13,8],[-1,1]]],
    [6,11,[[-2,1],[-13,8],[-1,1]]]
  ];
  function get(g,D){
    const rows=registers[g].filter(r=>r.D===D);
    if(rows.length!==1) throw Error('Nonunique requested support');
    return rows[0].p;
  }
  function residues(base){
    return Array.from({length:12},(_,r)=>r).filter(r=>base===2||r%2)
      .map(r=>{
        const x=[1,2,5].map(a=>r-1-2*Number(BigInt(r*a)/12n));
        return [r,base*x.reduce((a,b)=>a+b,0),base*(x[0]+x[1]-x[2])];
      }); // values scaled by four
  }
  return {
    D:Object.fromEntries(Object.entries(registers).map(([g,rs])=>[g,rs.map(r=>r.D)])),
    sturm:sturmRows.map(([g,D])=>{
      const p=get(g,D),s=sturm(p);
      return {g,D,p:p.map(String),sequence:s.map(q=>q.map(String)),
        ends:[-2,-1,2].map(x=>{const ss=s.map(q=>sign(value(q,BigInt(x)))).join('');
          return [x,ss,variations(ss)];})};
    }),
    rational:signRows.map(([g,D,xs])=>{
      const p=get(g,D);
      return {g,D,p:p.map(String),values:xs.map(([n,d])=>[n,d,String(valueAtRational(p,BigInt(n),BigInt(d)))])};
    }),
    residues:{odd:residues(1),even:residues(2)}
  };
}
module.exports={run};
