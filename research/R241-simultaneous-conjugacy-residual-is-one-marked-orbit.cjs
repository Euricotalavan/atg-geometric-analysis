"use strict";
// V8: new Function("source", "console", note)(baseRunner, {log: text});
// Node: node this-file.js research/R221-free-inverse-hexagons-exact-ribbon-closure.js
const assert=(ok,msg)=>{if(!ok)throw Error(msg);};
function getBase(){
  // In a hosted evaluation, source is a parameter of the enclosing Function.
  if(typeof source==="string")return source;
  return require("fs").readFileSync(process.argv[2],"utf8");
}
function edit(s,before,after){
  assert(s.split(before).length===2,"exact predecessor marker: "+before);return s.replace(before,after);
}
let base=getBase();
base=edit(base,"const cuffClauses={};","const cuffClauses={}, residual=[];");
base=edit(base,"if(pureCuffs(fs)){count.oppositeCuffs++;continue;}","if(pureCuffs(fs)){residual.push(word.slice());count.oppositeCuffs++;continue;}");
base=edit(base,"console.log(JSON.stringify({count,cuffClauses}));","return {residual, EDGES, POS, count, cuffClauses};");
const {residual,EDGES,POS,count,cuffClauses}=new Function(base)();
assert(count.oppositeCuffs===12&&residual.length===12,"complete 12-word cuff residual");
const id=(a,b)=>EDGES.findIndex(([u,v])=>u===a&&v===b);
const sub=(a,i)=>Math.sign(i)*a[Math.abs(i)-1];
const transform=(swap,a,b)=>EDGES.map((x,i)=>{
  const j=id(sub(a,x[swap]),sub(b,x[1-swap]));
  assert(j>=0&&(i<6)===(j<6),"actual signed roster symmetry");return j;
});
// R: simultaneous cyclic permutation of factor letters; S: swap sides and
// simultaneously interchange letters 2 and 3 on both new sides.
const R=transform(0,[2,3,1],[2,3,1]),S=transform(1,[1,3,2],[1,3,2]);
const move=(w,M)=>w.map(i=>M[i]);
const rot=w=>w.map((_,i)=>w.slice(i).concat(w.slice(0,i)).join(",")).sort()[0];
const sym=i=>i<6?i+1:5-i;
const model=[1,-6,4,-1,3,-4,5,-3,2,-5,6,-2];
const w0=model.map(s=>EDGES.findIndex((_,i)=>sym(i)===s));
const v=[w0,move(w0,R),move(move(w0,R),R)];
const forward=v.concat(v.map(w=>move(w,S)));
const orbit=new Set(forward.flatMap(w=>[rot(w),rot(w.slice().reverse())]));
const found=new Set(residual.map(rot));
assert(forward.length===6&&new Set(forward.map(rot)).size===6,"six forward cyclic classes");
assert(orbit.size===12&&found.size===12&&[...orbit].every(x=>found.has(x)),"exact residual orbit equality");
console.log(JSON.stringify({cuffResidual:residual.length,forward:forward.length,
                            orbit:orbit.size,cuffClauses,prototype:model,
                            R:R.slice(0,6).map(sym),S:S.slice(0,6).map(sym)}));