import assert from "node:assert/strict";
const invert=c=>c===c.toLowerCase()?c.toUpperCase():c.toLowerCase();
const reduce=w=>[...w].reduce((s,c)=>s.at(-1)===invert(c)?s.slice(0,-1):s+c,"");
const inv=w=>[...w].reverse().map(invert).join("");
const subst=(w,d)=>reduce([...w].map(c=>c===c.toLowerCase()?d[c]:inv(d[c.toLowerCase()])).join(""));
const abTurns=w=>[...w].reduce((s,c,i)=>s+Number(c.toLowerCase()!==w[(i+1)%w.length].toLowerCase()),0);
function run(k){
 const w=["ab","ab".repeat(k)+"a"],trace=[w];
 assert.equal(abTurns(w[1]),2*k);
 let z=w.map(w=>subst(w,{a:"a",b:"Ab"}));assert.deepEqual(z,["b","b".repeat(k)+"a"]);trace.push(z);
 for(let j=k-1;j>=0;j--){z=z.map(w=>subst(w,{a:"Ba",b:"b"}));assert.deepEqual(z,["b","b".repeat(j)+"a"]);trace.push(z);}
 z=z.map(w=>subst(w,{a:"b",b:"a"}));assert.deepEqual(z,["a","b"]);trace.push(z);
 return trace;
}
for(let k=2;k<=200;k++)run(k);
console.log(JSON.stringify({cases:199,k2:run(2),maxSlides:201}));
