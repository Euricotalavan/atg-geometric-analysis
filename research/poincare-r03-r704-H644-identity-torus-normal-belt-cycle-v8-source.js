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
// All genuine lower torus labelled rotations with each of its three length-six rims vertex-simple.
const counts={validAllHex:0,simpleRims:0,keys:0,sigs:{},cubeDumbbellPermutations:0},lower=[],rows=[];
for(let [mi,M] of matrices(3).entries()){
 let e=[];M.forEach((r,i)=>r.forEach((n,j)=>{for(let z=0;z<n;z++)e.push([i,j+3])}));
 if(!connected(6,e))continue;
 let v=e.flat(),ds=Array.from({length:6},()=>[]);
 v.forEach((x,d)=>ds[x].push(d));
 for(let mask=0;mask<64;mask++){
  let rot=Array(18);
  ds.forEach((xs,i)=>xs.forEach((x,j)=>rot[x]=xs[(j+((mask>>i)&1?2:1))%3]));
  let F=cycles(rot.map((_,d)=>rot[d^1]));
  if(F.length!==3||F.some(f=>f.length!==6))continue;
  counts.validAllHex++;
  if(F.some(f=>new Set(f.map(d=>v[d])).size!==6))continue;
  counts.simpleRims++;
  lower.push({mi,mask,v,rot,F});
  for(let a=0;a<3;a++){
   let [B,C]=F.filter((_,i)=>a!==i);
   for(let p=0;p<12;p++){
    const perm=Array(6);
    B.forEach((d,i)=>perm[v[d]]=v[C[((p<6?i:-i)+p%6+6)%6]]);
    let sig=cycles(perm).map(c=>c.length).sort((a,b)=>a-b);
    let k=sig.join(",");
    counts.keys++;
    counts.sigs[k]=(counts.sigs[k]||0)+1;
    // A 1-cycle is h1 loop; a 2-cycle is actual two distinct h1 parallel edges, 3-cycle odd upper graph.
    let necessary=sig.every(s=>s===1||s===4||s===6);
    if(necessary)counts.cubeDumbbellPermutations++;
    rows.push({mi,mask,a,p,perm,sig,necessary});
   }
  }
 }
}
return {counts,lower,rows};