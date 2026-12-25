"use strict";

// Exact verification of one actual antipodally paired 8-point certificate.
// The quotient common point labels and each bank's meridians are involutions.
// The lifted bank words are in the ordinary parity double cover's true basis.
const turns = [1,-2,1,4,-3];
const A = [0,0,1,1,2,2,3,3], B = [0,1,1,2,2,3,3,0];
function cancel(w) {
  const a = [];
  for (const x of w) if (a.at(-1) === x) a.pop(); else a.push(x);
  return a;
}
function freeCyclic(w) {
  const a = [];
  for (const x of w) if (a.at(-1) === -x) a.pop(); else a.push(x);
  while (a.length>1 && a[0]===-a.at(-1)) {a.shift();a.pop();}
  return a;
}
function turn(w,i,sign) {
  const j=(i+1)%8;
  return cancel(w.flatMap(x=>x===i ? (sign>0?[i,j,i]:[j])
    : x===j ? (sign>0?[i]:[j,i,j]) : [x]));
}
function pairTurn(w,s) {
  const i=Math.abs(s)-1, sign=Math.sign(s);
  return turn(turn(w,i,sign),i+4,-sign);
}
function realLift(w,pocket) {
  const a=cancel(w.map(x=>pocket[x]));
  if(a.length%2!==1) throw Error("Odd quotient-circle parity required.");
  // Read w squared, since the true one-component lift goes twice around w.
  return freeCyclic(a.concat(a).map((x,i)=>i%2?-x:x).filter(Boolean));
}
const spell=w=>w.map(x=>x>0?"xyz"[x-1]:"XYZ"[-x-1]).join("");
function cycle(w) {
  const vertices=[1,2,3,-1,-2,-3], es=new Set();
  const key=(a,b)=>a<b?a+"/"+b:b+"/"+a;
  for(let k=0;k<w.length;k++) es.add(key(-w[k],w[(k+1)%w.length]));
  for(let k=0;k<vertices.length;k++)
    if(!es.has(key(vertices[k],vertices[(k+1)%vertices.length])))
      throw Error("Expected full Whitehead cycle.");
  return spell(vertices);
}
function run() {
  const w=turns.reduce(pairTurn,[2,3,4]);
  const a=realLift(w,A), b=realLift(w,B);
  const words=[spell(a),spell(b)];
  if (w.join("")!=="30602343235323567653235"
    || words.join("/")!=="xzyXyXyZyXyXZYxYxYzYxY/yzxYxYzYxYYxYzYZXyXyZyXyyXyZ")
    throw Error("Actual marked cycle regression.");
  return {turns,pointWord:w.join(""),bankWords:words,spanningCycles:[cycle(a),cycle(b)]};
}
module.exports={run};
