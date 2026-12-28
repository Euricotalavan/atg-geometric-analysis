// R660 physical short-side matching for six marked paired port names and one real three-sheet crossing.
const W=[0,1,2,3,0,3,4,5,4,1,2,5];
const P=Array.from({length:6},(_,i)=>W.flatMap((x,p)=>x===i?[p+1]:[]));
const ordered=a=>a[0]<a[1]?a:[a[1],a[0]];
const canonical=es=>es.map(ordered).sort((a,b)=>a[0]-b[0]);
const code=es=>JSON.stringify(canonical(es));
function* match(L){
 if(L.length===0){yield [];return;}
 for(let j=1;j<L.length;j++)for(const rest of match(L.filter((_,k)=>k!==0&&k!==j)))
    yield [[L[0],L[j]],...rest];
}
const A=[], B=[];
for(const t of match([0,1,2,3,4,5]))for(let b=0;b<8;b++){
  const es=t.flatMap(([x,y],i)=>P[x].map((p,j)=>[p,P[y][j^(b>>i&1)]]));
  A.push(canonical(es));
}
let rawPhysical=0;
for(const es of match(Array.from({length:12},(_,j)=>j+1))){
 rawPhysical++;
 const n=Array(6).fill(-1);
 function keeps(a,b){if(a===b||n[a]!==-1&&n[a]!==b)return false;n[a]=b;return true;}
 if(es.every(([p,q])=>keeps(W[p-1],W[q-1])&&keeps(W[q-1],W[p-1]))) B.push(canonical(es));
}
const u=A.map(code).sort(),v=B.map(code).sort();
if(JSON.stringify(u)!==JSON.stringify(v)||new Set(u).size!==120||rawPhysical!==10395)throw Error("necessary pairing coverage");
const inter=(a,b,c,d)=>a<c&&c<b&&b<d||c<a&&a<d&&d<b;
let n3=0, nMatching=0, nTriangle=0, same=0;
for(const es of A){
  let adj=[], dg=Array(6).fill(0);
  const blocks=es.map(([a,b])=>ordered([W[a-1],W[b-1]]).join(""));
  for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(inter(...es[i],...es[j])){
     adj.push([i,j]);dg[i]++;dg[j]++;
  }
  if(adj.length!==3)continue;n3++;
  const type=adj.map(([i,j])=>[blocks[i],blocks[j]].sort().join("/"));
  if(type.some(s=>s.split("/")[0]===s.split("/")[1]))same++;
  if(dg.every(d=>d===1))nMatching++;
  const trueLocal=dg.every(d=>d===1)&&type.every(s=>s.split("/")[0]!==s.split("/")[1])&&new Set(type).size===3;
  if(trueLocal)nTriangle++;
  console.log(JSON.stringify({es,blocks,adj,dg,type,trueLocal}));
}
console.log(JSON.stringify({W,targetPairings:A.length,rawPhysical,physicalAfterDoubledMatch:B.length,threeInterlacements:n3,threeWithSameBlock:same,degreeOne:nMatching,trueLocal:nTriangle}));
if(nTriangle)throw Error("short-side actual pattern not excluded");
