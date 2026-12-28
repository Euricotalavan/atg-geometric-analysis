// R660 v16 P12 residual: two true three-dart child face chains and one-direction contradiction.
const rows=[{p:1,w:"230341052145",m:99},{p:1,w:"230421035154",m:166},
            {p:3,w:"231340152045",m:153},{p:3,w:"231420135054",m:92}];
function ok(x){if(!x)throw Error("actual marked face register");}
const X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const D=(a,b)=>a.reduce((n,x,i)=>n+x*b[i],0), minus=x=>x.map(a=>-a);
const frame=s=>[[1,0,0],[0,1,0],[0,0,s]], O=i=>2*i+2,I=i=>2*i+1;
for(const row of rows){
 const w=[...row.w].map(Number),m=row.m;
 const occ=Array.from({length:6},(_,y)=>w.flatMap((x,j)=>x===y?[j]:[]));
 const f=Array(26).fill(-1),from=Array(26).fill(-1),fixed=[];
 for(let i=0;i<12;i++){from[O(i)]=from[I(i)]=i;}
 f[1]=0;f[24]=25;
 for(let y=0;y<2;y++){
  const [a,b]=occ[y],r=m>>(2*y)&1,n=frame(m>>(2*y+1)&1?-1:1);
  const x=minus(X(n[r],n[2])),z=minus(X(n[r^1],n[2]));
  const ray=D(X(x,z),n[2])>0?[O(a),O(b),I(a),I(b)]:[O(a),I(b),I(a),O(b)];
  for(let j=0;j<4;j++)f[ray[j]^1]=ray[(j+1)%4];fixed.push(ray);
 }
 const paths=[];
 for(let d=0;d<26;d++)if(from[d]>=0&&w[from[d]]>=2){
  const q=[d];let j=d;while(f[j]>=0){j=f[j];ok(!q.includes(j));q.push(j);}
  const an=from[d],bn=from[j^1];ok(an>=0&&bn>=0&&w[an]>=2&&w[bn]>=2);
  if(q.length>=3)paths.push({d:q,a:an,b:bn,x:w[an],y:w[bn]});
 }
 ok(paths.length===2&&paths.every(z=>z.d.length===3&&z.x!==z.y));
 let shared=[paths[0].x,paths[0].y].filter(y=>y===paths[1].x||y===paths[1].y);
 ok(shared.length===1);const y=shared[0],both=[];
 // At true q2, root physical point 0 and child points 1,2 in P-visit order.
 // Normal-frame determinant sign follows the recorded genuine root turn since P is negative.
 const n=frame(m>>(y+2)&1?-1:1);
 ok((D(X(minus(X(n[0],n[1])),minus(X(n[0],n[2]))),n[0])>0)===(0===(m>>(y+2)&1)));
 for(let flip=0;flip<2;flip++){
  const actualClosed=X(n[1+flip],n[2-flip]);let occurrence=[];
  for(const chain of paths){
   const start=chain.x===y,po=start?chain.a:chain.b,child=1+occ[y].indexOf(po);
   ok(child===1||child===2);const p0=minus(X(n[0],n[child]));
   const ray=D(X(p0,actualClosed),n[child])>0?[O(po),"+",I(po),"-"]:[O(po),"-",I(po),"+"];
   const bd=start?chain.d[0]:chain.d.at(-1)^1,j=ray.indexOf(bd);ok(j>=0);
   const dir=ray[(j+(start?3:1))%4];ok(dir==="+"||dir==="-");
   occurrence.push({position:po,child,atStart:start,direction:dir});
  }
  ok(occurrence[0].child!==occurrence[1].child&&occurrence[0].direction===occurrence[1].direction);
  both.push(occurrence);
 }
 console.log(JSON.stringify({...row,fixed,paths,commonTarget:y,internalRayDirections:both}));
}
console.log(JSON.stringify({rootStates:rows.length,forcedContradictions:rows.length}));
