// R641 actual t=4 paired disk paths over the four accepted auxiliary ribbon rows.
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


function tracks(H,sh,r){
 const sourceKey=d=>d.join("");
 const tau=([v,i,q,k])=>{
  const [w,b]=q?H[v][mapShift(sh,v,k)]:L[v][k];
  const kw=q?mapShift(sh,w,b):b;
  return [w,M(kw-M(i-k)),q,kw];
 };
 const edgeKey=d=>[sourceKey(d),sourceKey(tau(d))].sort().join("/");
 const arcKey=d=>{const [v,i,q,k]=d;return [[v,k],L[v][k]].map(x=>x.join("")).sort().join("/")};
 const ends={},pieces=[];
 function add(face,kind,detail,eds){const p=pieces.length;pieces.push({face,kind,detail,eds});for(const d of eds)(ends[edgeKey(d)]??=[]).push(p);}
 r.faces.forEach(([l,n,c,d],f)=>{
  if(l==="h")return;
  if(l==="l"&&n===1){add(f,"monogon",d[0].slice(0,2),d);return;}
  if(l==="l"){if(n!==4)throw Error("low nonquad");add(f,"low0",null,[d[0],d[2]]);add(f,"low1",null,[d[1],d[3]]);return;}
  if(n!==4)throw Error("middle nonquad");
  add(f,"middle",null,d.filter(x=>x[2]===0));
 });
 const adj=pieces.map(()=>[]);
 for(const [e,p] of Object.entries(ends)){if(p.length!==2||p[0]===p[1])throw Error("true beta seam");adj[p[0]].push([e,p[1]]);adj[p[1]].push([e,p[0]]);}
 if(pieces.length!==14||Object.keys(ends).length!==12)throw Error("piece roster");
 const seen=new Map,comp=[];
 for(let p=0;p<pieces.length;p++)if(!seen.has(p)){
  const Q=[p],vs=[];while(Q.length){const q=Q.pop();if(seen.has(q))continue;vs.push(q);seen.set(q,comp.length);for(const [_,w] of adj[q])Q.push(w);}
  const monos=vs.filter(q=>pieces[q].kind==="monogon").sort((q,w)=>pieces[q].detail[0]-pieces[w].detail[0]);
  const marks=monos.map(q=>pieces[q].detail),name=marks.length?"D"+marks.map(x=>x[0]).join(""):"A";
  let path=[];
  if(monos.length){
   let q=monos[0],prev=null;
   while(q>=0){
    const next=adj[q].find(([e,w])=>e!==prev);
    path.push({piece:pieces[q].kind,face:pieces[q].face,beta:pieces[q].eds.map(x=>[arcKey(x),edgeKey(x)]).sort(),next:next?.[0]??null});
    prev=next?.[0]??null;q=next?.[1]??-1;
   }
   if(path.length!==vs.length)throw Error("path");
  }
  comp.push({name,count:vs.length,monogons:marks,path});
 }
 const arcs={};
 for(const p of pieces)for(const d of p.eds){const e=edgeKey(d),a=arcKey(d);(arcs[a]??={})[e]=comp[seen.get(ends[e][0])].name;}
 const collisions=Object.fromEntries(Object.entries(arcs).sort().map(([a,R])=>[a,Object.fromEntries(Object.entries(R).sort())]));
 for(const [a,R] of Object.entries(collisions))if(Object.keys(R).length!==2)throw Error("target arc roster");
 comp.sort((a,b)=>a.name.localeCompare(b.name));
 if(comp.map(x=>x.name+":"+x.count).join()!=="A:4,D01:5,D23:5")throw Error("named topology");
 if(comp[1].path[2].beta.map(x=>x[0]).join()!=="21/31,21/31"||comp[2].path[2].beta.map(x=>x[0]).join()!=="01/11,01/11")throw Error("central piece");
 return {comp,collisions};
}
let split=0;
for(const [type,marking,H] of graphs) if(type==="squareDisks")for(let digits=0;digits<81;digits++){
 const sh=[0,1,2,3].map(i=>Math.floor(digits/3**i)%3),r=check(H,sh,type);
 if(r.lo==="1,1,1,1,4,4"&&r.mid==="4,4,4,4,4,4"&&r.comps===1){
  if(r.hi!=="6,6")throw Error("high rim roster");
  split++;console.log(JSON.stringify({marking,sh,...tracks(H,sh,r)}));
 }
}
if(split!==4)throw Error("row count");
