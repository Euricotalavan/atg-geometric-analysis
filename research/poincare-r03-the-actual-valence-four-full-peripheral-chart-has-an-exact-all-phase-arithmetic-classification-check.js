"use strict";
function run(max = 100) {
  const mod = (j, m) => ((j % m) + m) % m;
  const gcd = (a, b) => b === 0 ? Math.abs(a) : gcd(b, a % b);
  const assert = (ok, message) => { if (!ok) throw new Error(message); };
  const result = { tested: 0, single: 0, boundingPair: 0, duplicate: [0,0,0], contactRanges: {} };
  for (let n = 2; n <= max; ++n) for (let a = 1; a < n; ++a)
  for (let h = 0; h < 2*n; h += 2) {
    ++result.tested;
    const N = 2*n, ID = Array.from({length:N},(_,i)=>i);
    const ports = [0, a, n, n+a], port = new Set(ports);
    const P = i => mod((mod(i,n)<a?n:0)+a-1-i,N);
    const Q = i => mod(h-1-i,N);
    const pg = j => mod((mod(j,n)<a?n:0)+a-j,N);
    const qg = j => mod(h-j,N);
    function components(neighbors) {
      const found = new Set(), out = [];
      for (const i of ID) {
        if (found.has(i)) continue;
        const row = [i]; found.add(i);
        for (let k = 0; k < row.length; ++k) {
          for (const v of neighbors(row[k]))
            if (!found.has(v)) { found.add(v); row.push(v); }
        }
        out.push(row);
      }
      return out;
    }
    const contacts = components(i=>[P(i),Q(i)]);
    const g = gcd(h-a,n);
    const predictedSingle = g === 1 || (g === 2 && h%4 === 2);
    assert((contacts.length===1)===predictedSingle,`contact n=${n},a=${a},h=${h}`);
    if (!predictedSingle) continue;
    ++result.single;
    const gap = components(j=>[qg(j),...(port.has(j)?ports:[pg(j)])]);
    const root = gap.find(row=>row.some(j=>port.has(j)));
    const Z = gap.find(row=>row.includes(h/2));
    const actual = gap.length===2 && root!==Z && Z.includes(h/2+n);
    const predicted = g===2 && h%4===2;
    assert(actual===predicted,`gap n=${n},a=${a},h=${h}`);
    if (!actual) continue;
    ++result.boundingPair;
    assert(root.length===n && Z.length===n && root.every(j=>j%2===0), "even / odd geometry");
    const e=ports.filter(j=>qg(j)!==j && port.has(qg(j))).length/2;
    assert(e<=1, "no two duplicates");
    ++result.duplicate[e];
    result.contactRanges[N]=(result.contactRanges[N]??0)+1;
  }
  return result;
}
if (typeof module!=="undefined") module.exports=run;

if (typeof require!=="undefined" && require.main===module) console.log(JSON.stringify(run(100)));
