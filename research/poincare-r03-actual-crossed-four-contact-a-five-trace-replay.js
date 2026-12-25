"use strict";

// Standalone exact control for the two odd-root cases in the marked trace.
const id = [0, 1, 2, 3, 4];
const key = p => p.join("");
const mul = (a,b) => b.map(i => a[i]);
const inv = a => id.map(i => a.indexOf(i));
const conjugate = (g,a) => mul(g,mul(a,inv(g)));
const power = (a,n) => {
  let q = id;
  for (let i=0; i<n; i++) q=mul(q,a);
  return q;
};
function order(a) {
  for (let n=1; n<=60; n++) if (key(power(a,n))===key(id)) return n;
  throw new Error("nonpermutation");
}
function permutations(xs) {
  if (!xs.length) return [[]];
  return xs.flatMap((a,i) => permutations(xs.filter((_,j)=>j!==i)).map(q=>[a,...q]));
}
function even(p) {
  let invCount=0;
  for(let i=0;i<5;i++) for(let j=i+1;j<5;j++) if(p[i]>p[j]) invCount++;
  return invCount%2===0;
}
const mod = n => (n%5+5)%5;
const assert = (condition,msg) => { if(!condition) throw new Error(msg); };
function run() {
  const A=permutations(id).filter(even);
  const J=A.filter(z=>order(z)===2);
  assert(A.length===60&&J.length===15,"A5 and involution counts");
  const x5=[1,2,3,4,0], x3=[1,2,0,3,4];
  const class5=new Set(A.map(g=>key(conjugate(g,x5))));
  const class52=new Set(A.map(g=>key(conjugate(g,power(x5,2)))));
  assert(class5.size===12&&class52.size===12&&[...class5].every(k=>!class52.has(k)),"distinct 5 classes");
  const counts5=[0,0,0,0,0,0], counts3=[0,0,0,0,0,0];
  for(const z of J){
    const V=mul(power(x5,3),z), Vrev=mul(z,power(x5,3)), n=order(V);
    counts5[n]++;
    if(n===5) for(const h of [V,Vrev]) assert(class5.has(key(h))&&!class52.has(key(h)),"failure 5-class");
    const W=mul(x3,z), m=order(W);
    counts3[m]++;
    if(m===3) assert(id.some(i=>z[i]===i&&x3[i]===i),"failure common fixed point");
  }
  assert(String(counts5)==="0,0,5,5,0,5"&&String(counts3)==="0,0,3,6,0,6","unexpected products");
  const representatives=J.filter(z=>z[0]===0).map(z=>[key(z),key(mul(power(x5,3),z)),order(mul(power(x5,3),z))]);
  const first={plus:[],minus:[]}, second={plus:[],minus:[]};
  for(let a=0;a<5;a++) for(let b=0;b<5;b++) for(let c=0;c<5;c++) for(let d=0;d<5;d++){
    if(mod(a*d-b*c)!==4) continue;
    const D=mod(8+4*c+2*(d-a)+3*b);
    if(D!==1&&D!==4) continue;
    const slot=D===1?"plus":"minus", F=mod(2*a+b), E=mod(2*c+d);
    if(F===0) { assert(D===1&&a===2&&E===2,"failure first mark"); first[slot].push([a,b,c,d]); }
    if(mod(b-2*d)===0) { assert(D===1&&d===3&&mod(a-2*c)===3,"failure second mark"); second[slot].push([a,b,c,d]); }
  }
  assert(first.plus.length===5&&second.plus.length===5&&!first.minus.length&&!second.minus.length,"modular branch sizes");
  return {permutationCount:A.length,involutionCount:J.length,counts3,counts5,representatives,first,second};
}
module.exports={run};
