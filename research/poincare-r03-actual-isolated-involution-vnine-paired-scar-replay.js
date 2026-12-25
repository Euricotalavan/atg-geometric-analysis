"use strict";
// Exhaustive ordinary free-group and ribbon computation for the marked v-length-nine test.
const A = "xXyY";
const B = ["p","P","q","Q","r","R"]; // p=X, q=Y, r=Z; capitals invert
const inv = x => x === x.toLowerCase() ? x.toUpperCase() : x.toLowerCase();
function cyclicReduce(w) {
  let s = [];
  for (const x of w) {
    if (s.at(-1) === inv(x)) s.pop();
    else s.push(x);
  }
  while (s.length > 1 && s[0] === inv(s.at(-1))) s = s.slice(1,-1);
  return s;
}
function schreier(w, start) {
  let sheet = start, letters = [];
  for (const x of w) {
    if (x === "y" || x === "Y") {
      letters.push(sheet === 0 ? (x === "y" ? "q" : "Q")
                               : (x === "y" ? "r" : "R"));
    } else {
      if (sheet === 1 && x === "x") letters.push("p");
      if (sheet === 0 && x === "X") letters.push("P");
      sheet = 1 - sheet;
    }
  }
  if (sheet !== start) throw Error("not an even quotient word: " + w);
  return cyclicReduce(letters);
}
function signed(w, x) {
  return [...w].filter(y => y === x).length -
         [...w].filter(y => y === inv(x)).length;
}
function gcd(a,b) { return b === 0 ? Math.abs(a) : gcd(b,a % b); }
function hasEachTwice(w) {
  return [..."pqr"].every(x => w.filter(a => a.toLowerCase() === x).length >= 2);
}
function whiteheadMinimum(w) {
  const edges = w.map((x,i) => [inv(x),w[(i+1)%w.length]]);
  for (const a of B) {
    const degree = edges.filter(e => e.includes(a)).length; // cyclically tight, so no loops
    for (let mask=0; mask<64; ++mask) {
      const has = x => !!(mask & (1 << B.indexOf(x)));
      if (!has(a) || has(inv(a))) continue;
      if (edges.filter(([x,y]) => has(x) !== has(y)).length < degree) return false;
    }
  }
  return true;
}
function cyclicWords(n) {
  let words = [""];
  for (let i=0; i<n; ++i) {
    words = words.flatMap(w => [...A].filter(a => !w || a !== inv(w.at(-1))).map(a => w+a));
  }
  return words.filter(w => w[0] !== inv(w.at(-1)));
}
function permutations(a) {
  return a.length ? a.flatMap((x,i) =>
    permutations(a.filter((_,j) => i !== j)).map(p => [x,...p])) : [[]];
}
function scanOrders(tuple) {
  const scar = new Map(B.map(x => [x,[]]));
  const mate = [], edge = [], rot = [];
  let k = 0;
  for (const w of tuple) {
    for (let i=0; i<w.length; ++i) {
      const a=w[i];
      // Consecutive integers 2k, 2k+1 are the before/after ends of ONE old crossing.
      scar.get(a).push(2*k);
      scar.get(inv(a)).push(2*k+1);
      mate.push(2*k+1,2*k);
      // The genuine turn connects the after end here to the before end of the next letter.
      const z = k + (i === w.length-1 ? 1-w.length : 1);
      edge[2*k+1] = 2*z;
      edge[2*z] = 2*k+1;
      ++k;
    }
  }
  if (k !== 14) throw Error("expected two actual cyclic length-seven lifts");
  const orders = [..."pqr"].map(x => {
    const [anchor,...rest] = scar.get(x);
    return permutations(rest).map(p => [anchor,...p]);
  });
  let tries=0, maxFaces=0, planar=0;
  const seen = new Int32Array(2*k);
  for (const p of orders[0]) for (const q of orders[1]) for (const r of orders[2]) {
    for (const o of [p,q,r]) {
      for (let i=0; i<o.length; ++i) {
        const a=o[i], b=o[(i+1)%o.length];
        rot[a]=b;
        rot[mate[b]]=mate[a]; // the actual opposite scar must read the paired order backwards
      }
    }
    let faces=0;
    ++tries;
    for (let i=0; i<2*k; ++i) {
      if (seen[i] === tries) continue;
      ++faces;
      let j=i;
      while (seen[j] !== tries) { seen[j]=tries; j=rot[edge[j]]; }
    }
    maxFaces=Math.max(maxFaces,faces);
    // There are six scars and fourteen arcs. Real planarity requires at least ten
    // face walks even if disconnected (and exactly ten in the actual connected case).
    if (faces>=10) ++planar;
  }
  return {tries,maxFaces,planar};
}
function run() {
  const t={all:0,lift:0,anti:0,whitehead:0,primitiveAbelianRow:0,
           rotations:0,maxFaces:0,planarWords:0};
  for (const w of cyclicWords(9)) {
    if ([...w].filter(x => x.toLowerCase() === "x").length !== 4) continue;
    ++t.all;
    const u0=schreier(w,0), u1=schreier(w,1);
    if (!hasEachTwice(u0) || !hasEachTwice(u1)) continue;
    ++t.lift;
    if (Math.abs(signed(u0,"q")-signed(u0,"r")) !== 1) continue;
    ++t.anti;
    if (!whiteheadMinimum(u0) || !whiteheadMinimum(u1)) continue;
    ++t.whitehead;
    if (gcd(signed(w,"x"),signed(w,"y")) !== 1) continue;
    ++t.primitiveAbelianRow;
    const r=scanOrders([u0,u1]);
    t.rotations+=r.tries;
    t.maxFaces=Math.max(t.maxFaces,r.maxFaces);
    if (r.planar) ++t.planarWords;
  }
  return t;
}
module.exports={run};
