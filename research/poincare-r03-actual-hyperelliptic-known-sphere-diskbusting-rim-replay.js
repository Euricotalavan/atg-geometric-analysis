"use strict";

// Verify one physical eight-point half-twist certificate.
// The group letters in the bank calculations are involutions until the
// final rewrite in the actual parity double cover's free basis.
const q = [3,2,4,-3,5,5,4,6];
const pairs = [[0,0,1,1,2,2,3,3], [0,1,1,2,2,3,3,0]];
const rr = w => {
  const v = [];
  for (const x of w) if (v.at(-1) === x) v.pop(); else v.push(x);
  return v;
};
const fr = w => {
  const v = [];
  for (const x of w) if (v.at(-1) === -x) v.pop(); else v.push(x);
  while (v.length > 1 && v[0] === -v.at(-1)) { v.shift(); v.pop(); }
  return v;
};
function halfTwist(w, signedIndex) {
  const k = Math.abs(signedIndex)-1, p = signedIndex>0;
  return rr(w.flatMap(x => x===k ? (p?[k,k+1,k]:[k+1])
     : x===k+1 ? (p?[k]:[k+1,k,k+1]) : [x]));
}
function lift(w,labels) {
  const a = rr(w.map(x => labels[x]));
  if (a.length%2!==1) throw Error("The physical connected lift must wrap twice.");
  // s_i s_j = (s_i s_0)(s_j s_0)^{-1}, with x_0=1.
  return fr(a.concat(a).map((x,i)=>i%2?-x:x).filter(Boolean));
}
const spell = w => w.map(x=>x>0?"xyz"[x-1]:"XYZ"[-x-1]).join("");
function cycleWitness(w) {
  const v = [1,2,3,-1,-2,-3], es = new Set();
  const key = (a,b)=> a<b ? a+"/"+b : b+"/"+a;
  for (let i=0;i<w.length;i++) es.add(key(-w[i],w[(i+1)%w.length]));
  if (!v.every((x,i)=>es.has(key(x,v[(i+1)%v.length]))))
      throw Error("The claimed physical six-vertex Whitehead cycle is missing.");
  return spell(v);
}
function run() {
  const w = q.reduce(halfTwist,[0,1,2]);
  const words = pairs.map(t=>lift(w,t));
  const s=words.map(spell);
  if (w.join("")!=="0123456535654323431"
      || s.join("/")!=="zYxYzXyXZyXyZxYx/ZyZxYxzYzXyX")
      throw Error("Marked word regression.");
  return {halfTwists:q, quotient:w, bankWords:s, spanningCycles:words.map(cycleWitness)};
}
module.exports = {run};
