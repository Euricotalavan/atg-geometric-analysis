// R659: two exact necessary physical side-matching enumerations for t=8,v=8.
const W=[0,1,2,3,2,4,5,1,6,4,5,7,0,7,6,3];
const vertices=Array.from({length:8},(_,a)=>a);
const pos=vertices.map(a=>W.flatMap((b,j)=>a===b?[j]:[]));
const orphan=[[],...vertices.flatMap(j=>vertices.filter(i=>i<j).map(i=>[i,j]))];
const sortEdges=E=>E.map(([a,b])=>a<b?[a,b]:[b,a]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
const key=E=>JSON.stringify(sortEdges(E));
const cross=([a,b],[c,d])=>(a<c&&c<b&&b<d)||(c<a&&a<d&&d<b);
const arm=(u,E)=>u.every(a=>pos[a].some(j=>E.every(([x,y])=>!(x<j&&j<y))));
function target(u){
 const out=[];let raw=0;
 function visit(left,pairs){
  if(left.length){
   const a=left[0];for(const b of left.slice(1))visit(left.filter(z=>z!==a&&z!==b),[...pairs,[a,b]]);
   return;
  }
  for(let m=0;m<(1<<pairs.length);m++){
   raw++;
   const E=sortEdges(pairs.flatMap(([a,b],k)=>{
    const i=m>>k&1;return [[pos[a][0],pos[b][i]],[pos[a][1],pos[b][i^1]]];
   }));
   if(!E.some((a,k)=>E.slice(k+1).some(b=>cross(a,b))))out.push(E);
  }
 }
 visit(vertices.filter(a=>!u.includes(a)),[]);
 return {raw,out};
}
function physical(u){
 const out=[];let raw=0;
 const live=W.flatMap((x,i)=>u.includes(x)?[]:[i]);
 function match(V,emit){
  if(!V.length){emit([]);return;}
  for(let j=1;j<V.length;j+=2){
   const a=V[0],b=V[j];if(W[a]===W[b])continue;
   match(V.slice(1,j),L=>match(V.slice(j+1),R=>emit([[a,b],...L,...R])));
  }
 }
 match(live,E=>{
  raw++;
  const targetNeighbor=Array(8).fill(-1);
  for(const [i,j] of E){
   const a=W[i],b=W[j];
   if((targetNeighbor[a]>=0&&targetNeighbor[a]!==b)||(targetNeighbor[b]>=0&&targetNeighbor[b]!==a))return;
   targetNeighbor[a]=b;targetNeighbor[b]=a;
  }
  out.push(sortEdges(E));
 });
 return {raw,out};
}
function tally(E){
 const h={};for(const a of E){const k=a.filter(([i,j])=>j===i+1).length;h[k]=(h[k]||0)+1;}
 return h;
}
const totals={targetRaw:0,physicalRaw:0,planar:0,armed:0,bad:0};
for(const u of orphan){
 const A=target(u),B=physical(u);
 const a=A.out.map(key).sort(),b=B.out.map(key).sort();
 if(JSON.stringify(a)!==JSON.stringify(b))throw Error("independent matching disagreement");
 const active=A.out.filter(E=>arm(u,E)),hist=tally(active);
 totals.targetRaw+=A.raw;totals.physicalRaw+=B.raw;totals.planar+=a.length;
 totals.armed+=active.length;totals.bad+=hist[0]||0;
 console.log(JSON.stringify({u,targetRaw:A.raw,physicalRaw:B.raw,planar:a.length,armed:active.length,hist,lists:active.map(sortEdges)}));
}
console.log(JSON.stringify({word:W,positions:pos,totals}));
if(totals.bad)throw Error("A necessary side matching has no adjacent pair");
