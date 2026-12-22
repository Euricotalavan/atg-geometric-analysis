// Enumerate perfect matchings of 0,...,7, and their exact D8 stabilizers.
function matchings(xs) {
  if (xs.length === 0) return [[]];
  const a = xs[0];
  return xs.slice(1).flatMap(b =>
    matchings(xs.slice(1).filter(x => x !== b)).map(M => [[a,b], ...M]));
}
function key(M) {
  return M.map(([a,b]) => [Math.min(a,b),Math.max(a,b)].join(""))
          .sort().join(",");
}
function move(M, sign, shift) {
  const g = i => (sign*i+shift+8)%8;
  return M.map(([a,b]) => [g(a),g(b)]);
}
const marks = Array.from({length:8}, (_,i)=>i);
const D8 = [-1,1].flatMap(sign => marks.map(shift => [sign,shift]));
const all = matchings(marks);
const counts = Object.create(null);
const free = new Set();
for (const M of all) {
  const k = key(M);
  const stabilizer = D8.filter(([s,b]) => key(move(M,s,b))===k).length;
  counts[stabilizer] = (counts[stabilizer] || 0)+1;
  if (stabilizer===1) free.add(k);
}
const representative = [[0,7],[1,5],[2,4],[3,6]];
const orbit = new Set(D8.map(([s,b]) => key(move(representative,s,b))));
if (all.length!==105 || new Set(all.map(key)).size!==105)
  throw Error("match enumeration");
if (free.size!==16 || orbit.size!==16 || [...orbit].some(k=>!free.has(k)))
  throw Error("free orbit classification");
console.log(JSON.stringify({total:all.length,stabilizerCounts:counts,
  freeOrbitSize:free.size,representative:key(representative)}));
