// Exact necessary-domain driver for actual connected loopless cubic bipartite lowest cellular tori and H-type M1 exceptional cap.
function matrices(n){
 const out=[];
 function row(i,cols,a){
  if(i===n){if(cols.every(x=>x===0))out.push(a);return}
  function gen(j,rem,v){
   if(j===n){if(rem===0)row(i+1,cols.map((x,k)=>x-v[k]),[...a,v]);return}
   for(let x=0;x<=Math.min(rem,cols[j]);x++)gen(j+1,rem-x,[...v,x]);
  }
  gen(0,3,[]);
 }
 row(0,Array(n).fill(3),[]);return out;
}
function cycles(p){
 const seen=new Set(),out=[];
 for(let i=0;i<p.length;i++)if(!seen.has(i)){
  let c=[],j=i;while(!seen.has(j)){seen.add(j);c.push(j);j=p[j]}
  if(j!==i)throw Error("not a permutation");out.push(c);
 }
 return out;
}
function connected(n,edges){
 const a=[0];
 for(let i=0;i<a.length;i++)for(let [x,y] of edges){
  if(x===a[i]&&!a.includes(y))a.push(y);
  else if(y===a[i]&&!a.includes(x))a.push(x);
 }
 return a.length===n;
}
function matchings(n){
 const out=[];
 function rec(p){
  let i=p.indexOf(-1);
  if(i<0){out.push(p);return}
  for(let j=i+1;j<n;j++)if(p[j]===-1){let q=p.slice();q[i]=j;q[j]=i;rec(q)}
 }
 rec(Array(n).fill(-1));return out;
}
// True pants theta (3,3,3) side turns, all dihedral origins independently.
const T=[[0,2,3,1,5,4],[0,4,5,1,7,6],[0,6,7,1,3,2]];
let E=new Map;
for(let i=0;i<3;i++)for(let j=0;j<6;j++){
 let a=T[i][(j+5)%6],b=T[i][j],k=a<b?a+","+b:b+","+a;
 if(!E.has(k))E.set(k,[]);E.get(k).push(6*i+j)
}
const edges=[...E.values()];
if(edges.length!==9||edges.some(x=>x.length!==2))throw Error("band roster");
let rows=[],registry=[],hist={},survivors=[];
for(let [mi,M] of matrices(3).entries()){
 let e=[];M.forEach((row,i)=>row.forEach((n,j)=>{for(let x=0;x<n;x++)e.push([i,j+3])}));
 if(!connected(6,e))continue;
 let v=e.flat(),ds=Array.from({length:6},()=>[]);
 v.forEach((x,d)=>ds[x].push(d));
 for(let mask=0;mask<64;mask++){
  const rot=Array(18);
  ds.forEach((xs,i)=>xs.forEach((x,j)=>rot[x]=xs[(j+((mask>>i)&1?2:1))%3]));
  const F=cycles(rot.map((_,d)=>rot[d^1]));
  if(F.length!==3||F.some(c=>c.length!==6))continue;
  registry.push({mi,mask,v,rot,F});
  // all 6 bijections of true rims to three abstract theta rim lists
  for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(a!==b){
   let c=3-a-b;
   let phases=[a,b,c].map(f=>Array.from({length:12},(_,p)=>F[f].map((_,j)=>F[f][((p<6?j:-j)+p%6+6)%6])));
   let digits="";
   for(let p=0;p<12;p++)for(let q=0;q<12;q++)for(let r=0;r<12;r++){
    let W=[phases[0][p],phases[1][q],phases[2][r]].flat();
    let h=edges.map(([x,y])=>[v[W[x]],v[W[y]]]);
    let loops=[0,0,0,0,0,0];
    h.forEach(([x,y])=>{if(x===y)loops[x]++});
    let n=loops.filter(x=>x===1).length;
    digits+=n;hist[n]=(hist[n]||0)+1;
    if(n===6){survivors.push({mi,mask,a,b,c,p,q,r,W,h,rot,v,F});}
   }
   rows.push({mi,mask,a,b,c,digits});
  }
 }
}
// Deterministic lossless registry: dictionary of successive 12-digit blocks, then unique full rows, then all explicit row keys.
const blocks=[],blockId=new Map(),rowWords=[],rowId=new Map(),keys=[];
for(const {mi,mask,a,b,c,digits} of rows){
 let word="";
 for(const block of digits.match(/.{12}/g)){
  if(!blockId.has(block)){blockId.set(block,blocks.length);blocks.push(block)}
  word+=blockId.get(block).toString(36).padStart(2,"0");
 }
 if(!rowId.has(word)){rowId.set(word,rowWords.length);rowWords.push(word)}
 keys.push([mi,mask,a,b,c,rowId.get(word)]);
}
const packed={blocks:blocks.join(""),rowWords:rowWords.join(""),keys,blockLength:12,rowWordLength:288};
return {packed,counts:{rotations:registry.length,pairs:rows.length,total:Object.values(hist).reduce((a,b)=>a+b,0),hist,survivors:survivors.length},edges,T,registry,rows,survivors};
