// R628 actual nonplanar reordered n4 row V, B3412, signs +-+-.
// Edges 1..5 and 6..10 are actual A/B returning-band dual edges,
// 11 is the genuine complementary annulus core loop in its dual spine.
// Region vertices C0,C1,E; port orders are the reversed literal cuff walks,
// with the two E cuff lists at opposite sides of its actual core loop.
const rotations=[
 [-6,-4,-8,-2,-10,5,7,3,9,1],
 [8,-5,10,-3,6,-1],
 [11,-9,2,-11,-7,4]
];
const tail={}, seen={};
for(let j=0;j<rotations.length;j++)for(const e of rotations[j]){
 if(e in tail)throw Error("duplicate halfedge"); tail[e]=j
}
const faces=[];
for(let e=1;e<=11;e++)for(const z of [e,-e])if(!(z in seen)){
 let cur=z,F=[];
 do{
   if(cur in seen)throw Error("non-cycle");
   seen[cur]=faces.length;F.push(cur);
   const l=rotations[tail[-cur]],i=l.indexOf(-cur);
   cur=l[(i+l.length-1)%l.length]
 }while(cur!==z);
 faces.push(F)
}
const expected=[[1,6],[-1,9,11,2,-8],[-2,-9,3,10],[-3,7,-11,4,-6],[-4,-7,5,8],[-5,-10]];
if(JSON.stringify(faces)!==JSON.stringify(expected))throw Error("actual faces");
const p=[0,-1,1]; // lower region coefficient C0,C1,E
const chi=e=>Math.abs(e)<=5?p[tail[e]]-p[tail[-e]]:0;
const mon=faces.map(F=>F.reduce((a,e)=>a+chi(e),0));
if(mon.join()!=="1,0,0,0,0,-1")throw Error("branch face characters");
// Exact Eisenstein ring a+b*z, z^2+z+1=0.
const Z=[0,0], I=[1,0], add=(a,b)=>[a[0]+b[0],a[1]+b[1]],
 neg=a=>[-a[0],-a[1]],
 mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1]],
 pow=n=>[[1,0],[0,1],[-1,-1]][(n%3+3)%3],
 eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zero=()=>Array.from({length:11},()=>Z);
const facecol=F=>{
 const V=zero();let t=0;
 for(const e of F){
  if(e>0){V[e-1]=add(V[e-1],pow(t));t+=chi(e)}
  else{t+=chi(e);V[-e-1]=add(V[-e-1],neg(pow(t)))}
 }
 if(t%3)throw Error("ordinary face required");return V
};
const C=faces.slice(1,5).map(facecol);
const col=(es,newChart)=>{
 let V=zero();
 for(const e of es){
  const k=Math.abs(e),t=newChart?1-p[tail[k]]:0;
  V[k-1]=add(V[k-1],e>0?pow(t):neg(pow(t)))
 }
 return V
};
// Actual spanning-tree cycle bases in the two degree-one sheet subgraphs.
// The second is E-label zero; actual first-sheet labels at C0,C1,E are 1,2,0.
const X=[[8,-6],[9,-7],[10,-6],[11]].map(es=>col(es,false));
const Y=[[3,-1],[4,-2],[5,-1],[11]].map(es=>col(es,true));
function cycle(V){
 let R=Array.from({length:3},()=>Z);
 for(let e=1;e<=11;e++){
  R[tail[e]]=add(R[tail[e]],neg(V[e-1]));
  R[tail[-e]]=add(R[tail[-e]],mul(pow(chi(e)),V[e-1]))
 }
 return R.every(x=>eq(x,Z))
}
if(![...X,...Y,...C].every(cycle))throw Error("noncycle");
// Chain identities Y_j = sum_i coordinate[i] X_i + sum_i relation[i] C_i.
const coordinates=[
 [pow(2),Z,neg(pow(2)),neg(pow(1))],
 [Z,I,neg(pow(1)),I],
 [Z,Z,neg(pow(2)),Z],
 [Z,Z,Z,I]
];
const relations=[
 [pow(2),pow(2),Z,Z],
 [Z,pow(1),pow(1),Z],
 [pow(2),pow(2),pow(2),pow(2)],
 [Z,Z,Z,Z]
];
for(let j=0;j<4;j++){
 let V=zero();
 for(let i=0;i<4;i++)for(let k=0;k<11;k++){
  V[k]=add(V[k],mul(X[i][k],coordinates[j][i]));
  V[k]=add(V[k],mul(C[i][k],relations[j][i]))
 }
 if(V.some((v,i)=>!eq(v,Y[j][i])))throw Error("chain identity "+j)
}
// Full basis certificate: append unit edges 1,2,6 to four cycles and four faces.
function determinant(cols){
 const n=cols.length,dp=Array.from({length:1<<n},()=>Z);dp[0]=I;
 for(let mask=0;mask<1<<n;mask++){
  let k=0;for(let j=0;j<n;j++)if(mask>>j&1)k++;
  if(k===n)continue;
  for(let j=0;j<n;j++)if(!(mask>>j&1)){
   const x=cols[k][j];if(eq(x,Z))continue;
   let sign=0;for(let i=j+1;i<n;i++)if(mask>>i&1)sign++;
   const v=mul(dp[mask],x);
   dp[mask|1<<j]=add(dp[mask|1<<j],sign%2?neg(v):v)
  }
 }
 return dp[(1<<n)-1]
}
const Q=[1,2,6].map(e=>Array.from({length:11},(_,j)=>j===e-1?I:Z));
const dX=determinant([...X,...C,...Q]),dY=determinant([...Y,...C,...Q]),dT=determinant(coordinates);
if(!eq(dX,pow(2))||!eq(dY,neg(I))||!eq(dT,neg(pow(1))))throw Error("determinants");
if(!eq(mul(dX,dT),dY))throw Error("ratio");
// Actual common cap C0 cuff walk: the union boundary uses alternating gap
// matchings of the two genuine disk boundary interval orders.
const walk=[1,9,3,7,5,-10,-2,-8,-4,-6];
const gap=(family)=>{
 const max=family?10:5,min=family?6:1,order=[];
 for(let e=min;e<=max;e++)if(walk.includes(e))order.push(walk.indexOf(e));
 for(let e=max;e>=min;e--)if(walk.includes(-e))order.push(walk.indexOf(-e));
 return order.map((i,j)=>[(i+1)%10,order[(j+1)%order.length]])
};
const aGap=gap(false),bGap=gap(true),adj=Array.from({length:10},()=>[]);
for(const [u,v] of [...aGap,...bGap]){adj[u].push(v);adj[v].push(u)}
if(adj.some(x=>x.length!==2))throw Error("boundary graph degree");
const seen2=new Set;let components=0;
for(let i=0;i<10;i++)if(!seen2.has(i)){components++;let Q=[i];while(Q.length){let v=Q.pop();if(seen2.has(v))continue;seen2.add(v);Q.push(...adj[v])}}
if(components!==1)throw Error("one union boundary");
console.log(JSON.stringify({faces,mon,dX,dY,dT,aGap,bGap,components,coordinates,relations}));
