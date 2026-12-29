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
const match6=matchings(6).map(t=>({t,l:cycles(t.map(x=>(x+1)%6)).map(c=>c.length).sort((a,b)=>a-b)})).filter(({l})=>JSON.stringify(l)==="[2,4]"||JSON.stringify(l)==="[3,3]");
const summary={},registry=[],matchingRecords=[],loopHist={};
for(let k of [2,3]){
 let S={allMatrices:0,connectedMatrices:0,rotations:0,cellularEven4:0,rosters:{},eligibleCapChoices:0,pairedCases:0,allLoops:0};
 for(let [mi,M] of matrices(k).entries()){
  S.allMatrices++;
  const e=[];M.forEach((row,i)=>row.forEach((n,j)=>{for(let x=0;x<n;x++)e.push([i,j+k])}));
  if(!connected(2*k,e))continue;
  S.connectedMatrices++;
  const v=e.flat(),ds=Array.from({length:2*k},()=>[]);
  v.forEach((x,d)=>ds[x].push(d));
  if(ds.some(x=>x.length!==3))throw Error("degree");
  for(let mask=0;mask<(1<<(2*k));mask++){
   S.rotations++;
   const rot=Array(v.length);
   ds.forEach((xs,i)=>xs.forEach((x,j)=>rot[x]=xs[(j+((mask>>i)&1?2:1))%3]));
   const F=cycles(rot.map((_,d)=>rot[d^1]));
   const valid=F.length===k&&F.every(c=>c.length>=4&&c.length%2===0);
   registry.push([k,mi,mask,valid?1:0,F.map(c=>c.length).sort((a,b)=>a-b).join(",")]);
   if(!valid)continue;
   S.cellularEven4++;
   const ft=F.map(c=>c.length).sort((a,b)=>a-b).join(",");
   S.rosters[ft]=(S.rosters[ft]||0)+1;
   if(k!==3||ft!=="6,6,6")continue;
   for(let a=0;a<3;a++){
    S.eligibleCapChoices++;
    const A=F[a].map(d=>v[d]),[B,C]=F.filter((_,i)=>i!==a).map(c=>c.map(d=>v[d]));
    for(let [j,{t,l}] of match6.entries())for(let sign of [-1,1])for(let shift=0;shift<6;shift++){
     S.pairedCases++;
     const h=[];
     for(let i=0;i<6;i++)if(i<t[i])h.push([A[i],A[t[i]]]);
     for(let i=0;i<6;i++)h.push([B[i],C[(sign*i+shift+6)%6]]);
     const loops=Array(6).fill(0);
     h.forEach(([x,y])=>{if(x===y)loops[x]++});
     const n=loops.filter(x=>x===1).length;
     loopHist[n]=(loopHist[n]||0)+1;
     matchingRecords.push([mi,mask,a,j,sign,shift,n]);
     if(n===6)S.allLoops++;
    }
   }
  }
 }
 summary[k]=S;
}
return {summary,match6,loopHist,registry,matchingRecords};