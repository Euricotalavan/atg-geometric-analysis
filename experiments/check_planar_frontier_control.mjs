import assert from "node:assert/strict";

function partitions(xs){
 if(xs.length===0)return [[]];
 const [x,...tail]=xs;
 return partitions(tail).flatMap(p=>[[[x],...p],...p.map((block,i)=>
  p.map((b,j)=>j===i?[x,...block]:b))]);
}
function realization(N,blocks){
 const named=N.flatMap(x=>x.frontiers);
 if(new Set(named).size!==named.length)throw Error("duplicate frontier");
 const given=blocks.flat();
 if(given.length!==named.length||new Set(given).size!==given.length||!given.every(x=>named.includes(x)))throw Error("not a partition");
 const n=N.length+blocks.length,seen=new Set([0]),es=given.map(f=>[
  N.findIndex(x=>x.frontiers.includes(f)),N.length+blocks.findIndex(b=>b.includes(f))]);
 for(let k=0;k<n;k++)for(const [i,j]of es){if(seen.has(i))seen.add(j);if(seen.has(j))seen.add(i);}
 const connected=seen.size===n, genus=connected?N.reduce((s,x)=>s+x.genus,0)+es.length-n+1:null;
 return {connected,genus,planar:genus===0};
}
const census=N=>partitions(N.flatMap(x=>x.frontiers)).map(p=>({p,...realization(N,p)}));
const returning=census([{genus:0,frontiers:["X","Y"]},{genus:0,frontiers:["I"]}]);
const span=census([{genus:0,frontiers:["X"]}]);
const interleaved=census([{genus:1,frontiers:["X"]}]);
assert.equal(returning.length,5);
assert.deepEqual(returning.filter(x=>x.planar).map(x=>x.p.map(b=>b.slice().sort().join("")).sort().join("|")).sort(),["IX|Y","IY|X"]);
assert.deepEqual(returning.map(x=>x.genus).sort(),[0,0,1,null,null]);
assert.equal(span.filter(x=>x.planar).length,1);
assert.equal(interleaved.filter(x=>x.planar).length,0);
console.log(JSON.stringify({returning,span,interleaved}));
