// Seven peripheral labels 0,...,6; fixed center label 7.
function matchings(xs) {
  if (!xs.length) return [[]];
  const a=xs[0];
  return xs.slice(1).flatMap(b =>
    matchings(xs.slice(1).filter(x=>x!==b)).map(M=>[[a,b],...M]));
}
function key(M) {
  return M.map(([a,b])=>[Math.min(a,b),Math.max(a,b)].join("")).sort().join(",");
}
const D7=[-1,1].flatMap(s=>Array.from({length:7},(_,b)=>[s,b]));
function move(M,s,b) {
  const g=i=>i===7 ? 7 : (s*i+b+7)%7;
  return M.map(p=>p.map(g));
}
const all=matchings([...Array(8).keys()]);
if (all.length!==105 || new Set(all.map(key)).size!==105)
  throw Error("match enumeration");
const counts=Object.create(null), reps=new Set();
for(const M of all) {
  const orb=D7.map(([s,b])=>key(move(M,s,b))).sort();
  const z=orb.filter(x=>x===key(M)).length;
  counts[z]=(counts[z]||0)+1;
  if(z===1) reps.add(orb[0]);
}
const expected=["01,24,35,67","01,24,36,57","01,25,34,67","02,14,36,57"];
if(JSON.stringify([...reps].sort())!==JSON.stringify(expected))
  throw Error("free orbit classification");
for (const [rep,a,b,k] of [
  [expected[0],"01","35",1], [expected[2],"01","34",4],
  [expected[3],"02","36",2]
]) {
  if (!rep.split(",").includes(a)||!rep.split(",").includes(b))
    throw Error("quartet actual page union");
  const U=new Set([...a+b].map(Number));
  if (![...U].every(i=>(k-i+7)%7!==i&&U.has((k-i+7)%7)))
    throw Error("two genuine mirror pairs");
}
console.log(JSON.stringify({total:all.length,stabilizerCounts:counts,
  freeOrbitRepresentatives:expected}));
