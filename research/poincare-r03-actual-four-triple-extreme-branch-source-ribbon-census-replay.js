// R641 genuine t=4 source ribbon replay over the three audited target rows.
// Labels v=0..3, source sheet i=0..2, q=0 low / q=1 high, missing sheet k.
// The geometric sign transport and scope are proved separately; no targets are constructed here.

const L=Array.from({length:4},(_,v)=>[[v,2],[v^1,1],[v,0]]);
const partitions=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]];
const graphs=[];
for(const P of partitions){
 const Th=Array.from({length:4},()=>[]); for(const [a,b] of P)for(let k=0;k<3;k++){Th[a][k]=[b,k];Th[b][k]=[a,k];}
 graphs.push(["theta",P,Th]);
 for(let bflip=0;bflip<2;bflip++){
  const [a,d]=P[0],[b,c]=bflip?[P[1][1],P[1][0]]:P[1],edge=[[a,b],[a,b],[a,c],[d,b],[d,c],[d,c]];
  for(let A=0;A<=1;A++){
   const rotate=Array.from({length:4},(_,v)=>edge.flatMap((e,i)=>e.includes(v)?[i]:[]));
   if(A)for(const x of [b,c])rotate[x].reverse();
   const H=rotate.map((es,v)=>es.map(e=>{const w=edge[e].find(y=>y!==v);return [w,rotate[w].indexOf(e)]}));
   graphs.push([A?"squareAnn":"squareDisks",[[a,d],[b,c]],H]);
  }
 }
}
const M=(n)=>((n%3)+3)%3;
const darts=Array.from({length:4},(_,v)=>Array.from({length:3},(_,i)=>Array.from({length:2},(_,q)=>Array.from({length:3},(_,k)=>[v,i,q,k]).filter(x=>x[3]!==i)).flat()).flat()).flat();
const key=x=>x.join("");
const mapShift=(sh,v,k)=>M(sh[v]-k);
function check(H,sh,type){
 const sigma=([v,i,q,k])=>{
 const j=M(i+1),p=M(i+2),r=[[0,j],[0,p],[1,j],[1,p]],n=r.findIndex(x=>x[0]===q&&x[1]===k);
 return [[v,i,...r[(n+1)%4]],['l','m','h','m'][n]];};
 const tau=([v,i,q,k])=>{
 let [w,b]=q?H[v][mapShift(sh,v,k)]:L[v][k]; let kw=q?mapShift(sh,w,b):b;
 let iw=M(kw-M(i-k)); return [w,iw,q,kw];};
 const cc=new Map();let comps=0;
 for(const d of darts)if(!cc.has(key(d))){const todo=[d];while(todo.length){let z=todo.pop(),k=key(z);if(cc.has(k))continue;cc.set(k,comps);todo.push(tau(z),sigma(z)[0]);}comps++;}
 const seen=new Set(),faces=[];for(const d of darts)if(!seen.has(key(d))){let z=d,Ls=[],D=[];while(!seen.has(key(z))){seen.add(key(z));D.push(z);let [zz,l]=sigma(tau(z));Ls.push(l);z=zz;} if(new Set(Ls).size>1)return {invalid:"mixed"};faces.push([Ls[0],D.length,cc.get(key(d)),D]);}
 const lo=faces.filter(x=>x[0]==="l").map(x=>x[1]).sort((a,b)=>a-b).join(), mid=faces.filter(x=>x[0]==="m").map(x=>x[1]).sort((a,b)=>a-b).join(), hi=faces.filter(x=>x[0]==="h").map(x=>x[1]).sort((a,b)=>a-b).join();
 return {lo,mid,hi,comps,faces};}

const attempts={}, qualified={}, classifications={};
const expectedLow="1,1,1,1,4,4", expectedMid="4,4,4,4,4,4";
for(const [type,marking,H] of graphs) for(let digits=0;digits<81;digits++){
  const shifts=[0,1,2,3].map(i=>Math.floor(digits/3**i)%3);
  const r=check(H,shifts,type);
  attempts[type]=(attempts[type]??0)+1;
  if(r.invalid)throw Error("Reference face labels must be constant");
  if(r.lo!==expectedLow || r.mid!==expectedMid) continue;
  const expectedHigh=type==="squareAnn"?"2,2,4,4":"6,6";
  if(r.hi!==expectedHigh) throw Error("High ribbon marking changed");
  (qualified[type]??=[]).push({marking,shifts,sourceGraphComponents:r.comps,
    sourceFaces:r.faces.map(([label,length,component,darts])=>({label,length,component,darts}))});
  const wantedComponents=type==="squareAnn"?2:1;
  if(r.comps===wantedComponents)(classifications[type]??=[]).push({marking,shifts});
}
const vt=Object.values(attempts).reduce((x,y)=>x+y,0);
if(vt!==1215 || (qualified.theta??[]).length!==0 ||
   (qualified.squareDisks??[]).length!==4 || (qualified.squareAnn??[]).length!==4 ||
   !qualified.squareDisks.every(r=>r.sourceGraphComponents===1) ||
   !qualified.squareAnn.every(r=>r.sourceGraphComponents===3))
   throw Error("Unexpected exact marked roster");
console.log(JSON.stringify({attempts,qualified,classifications}));
