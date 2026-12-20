import assert from "node:assert/strict";
const e=[0,1,2,3,4];
const a=[1,2,3,4,0]; // (1 2 3 4 5)
const b=[1,3,2,0,4]; // (1 2 4)
const mul=(p,q)=>q.map(j=>p[j]); // right-to-left composition
const inv=p=>e.map(i=>p.indexOf(i));
const g={a,b,A:inv(a),B:inv(b)};
const words=["aaaabAb","BBAbA"];
// First relation is a^4 b a^{-1} b; second is b^{-2} a^{-1} b a^{-1}.
assert.equal(words[0],"aaaabAb");
for(const w of words) assert.deepEqual([...w].reduce((p,c)=>mul(p,g[c]),e),e);
assert.notDeepEqual(a,e);
const ex=(w,l)=>[...w].reduce((s,c)=>s+Number(c===l)-Number(c===l.toUpperCase()),0);
const cols=words.map(w=>["a","b"].map(l=>ex(w,l)));
assert.deepEqual(cols,[[3,2],[-2,-1]]);
const history=[structuredClone(cols)];
for(const [i,j,k] of [[0,1,1],[1,0,1],[1,0,1],[0,1,-1]]){
  cols[i]=cols[i].map((x,row)=>x+k*cols[j][row]);
  history.push(structuredClone(cols));
}
assert.deepEqual(cols,[[1,0],[0,1]]);
console.log(JSON.stringify({relatorValues:[e,e],nontrivialGenerator:a,columns:history}));
