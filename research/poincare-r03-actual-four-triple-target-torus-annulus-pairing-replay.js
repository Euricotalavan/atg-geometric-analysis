// R641 actual embedded four-piece annulus, its spanning seams, and the marked two-disk/annulus old-sphere sides.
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
 const faceThings=new Map();r.faces.forEach(([l,n,c,d],f)=>{faceThings.set(f,{l,n,d});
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
  let path=[],cycle=[]; if(!monos.length){let q=vs[0],first=q,prev=null;do{const next=adj[q].find(([e,w])=>e!==prev);const edge=pieces[q].eds.find(x=>edgeKey(x)===next[0]);cycle.push([pieces[q].kind,pieces[q].face,arcKey(edge),next[0]]);prev=next[0];q=next[1];}while(q!==first);if(cycle.length!==vs.length)throw Error("cycle");}
  if(monos.length){
   let q=monos[0],prev=null;
   while(q>=0){
    const next=adj[q].find(([e,w])=>e!==prev);
    path.push({piece:pieces[q].kind,face:pieces[q].face,beta:pieces[q].eds.map(x=>[arcKey(x),edgeKey(x)]).sort(),next:next?.[0]??null});
    prev=next?.[0]??null;q=next?.[1]??-1;
   }
   if(path.length!==vs.length)throw Error("path");
  }
  comp.push({name,count:vs.length,monogons:marks,path,cycle});
 }
 const arcs={};
 for(const p of pieces)for(const d of p.eds){const e=edgeKey(d),a=arcKey(d);(arcs[a]??={})[e]=comp[seen.get(ends[e][0])].name;}
 const collisions=Object.fromEntries(Object.entries(arcs).sort().map(([a,R])=>[a,Object.fromEntries(Object.entries(R).sort())]));
 for(const [a,R] of Object.entries(collisions))if(Object.keys(R).length!==2)throw Error("target arc roster");
 comp.sort((a,b)=>a.name.localeCompare(b.name));
 if(comp.map(x=>x.name+":"+x.count).join()!=="A:4,D01:5,D23:5")throw Error("named topology");
 if(comp[1].path[2].beta.map(x=>x[0]).join()!=="21/31,21/31"||comp[2].path[2].beta.map(x=>x[0]).join()!=="01/11,01/11")throw Error("central piece");

 const edgeFaces=new Map, dartFace=new Map;
 const other=([v,i,q,k])=>[v,M(2*k-i),q,k];
 for(const [f,{d}] of faceThings)for(const D of d){const e=edgeKey(D);(edgeFaces.get(e)??edgeFaces.set(e,[]).get(e)).push(f);dartFace.set(key(D),f);}
 if([...edgeFaces.values()].some(F=>F.length!==2))throw Error("geometric source whole face incidence");
 const cutEdges=new Map;
 for(let n=0;n<pieces.length;n++) {
  const p=pieces[n],name=seenName(n);
  if(name!=="A")continue;
  const {d}=faceThings.get(p.face);
  for(const D of d)if(p.kind==="monogon"||!p.eds.some(e=>key(e)===key(D))){
   const E=edgeKey(other(D));
   if(cutEdges.has(E))throw Error("ordinary old physical boundary edge uniqueness");
   cutEdges.set(E,name);
  }
 }
 function seenName(n){const id=seen.get(n); const mono=pieces.filter((p,i)=>seen.get(i)===id&&p.kind==="monogon").map(p=>p.detail[0]).sort();return mono.length?"D"+mono.join(""):"A";}
 const gadj=Array.from({length:r.faces.length},()=>[]);
 const link=(a,b)=>{gadj[a].push(b);gadj[b].push(a);};
 for(const [e,[a,b]] of edgeFaces)if(!cutEdges.has(e))link(a,b);
 const corners=[],boundGraph=new Map();
 for(let v=0;v<4;v++)for(let i=0;i<3;i++){
  const j=M(i+1),k=M(i+2);
  const rays=[[v,i,0,j],[v,i,0,k],[v,i,1,j],[v,i,1,k]];
  const marked=rays.map(d=>cutEdges.get(edgeKey(d))??"");
  const count=marked.filter(Boolean).length;
  if(count===2){const E=rays.filter(d=>cutEdges.has(edgeKey(d))).map(edgeKey);for(let z=0;z<2;z++){if(!boundGraph.has(E[z]))boundGraph.set(E[z],[]);boundGraph.get(E[z]).push(E[1-z]);}}
  if(count!==0&&count!==2)throw Error("old boundary proper curve "+[v,i,...marked]);
  if(new Set(marked.filter(Boolean)).size>1)throw Error("mutual old boundary crossing");
  if(count===4){
   let low=dartFace.get(key(rays[1])),hi=dartFace.get(key(rays[3]));
   if(r.faces[low][0]!=="l"||r.faces[hi][0]!=="h")throw Error("local quadrant labels");
   link(low,hi);corners.push([v,i,marked[0],low,hi]);
  }
 }
 const boundaryMap=new Map();let boundaryCount=0;for(const e of cutEdges.keys())if(!boundaryMap.has(e)){const todo=[e];while(todo.length){const a=todo.pop();if(boundaryMap.has(a))continue;boundaryMap.set(a,boundaryCount);for(const z of boundGraph.get(a)??[])todo.push(z);}boundaryCount++;}if(boundaryCount!==2)throw Error('A actual boundary circles');
 const markedFaces=r.faces.map(([l,n,c,d],f)=>l!=="l"?"":n===1?"E"+(d[0][0]<2?"01":"23"):"V"+(d[0][0]<2?"01":"23"));
 const banks=[],closed=new Set();
 for(let f=0;f<r.faces.length;f++)if(!closed.has(f)){
  const stack=[f],X=[];while(stack.length){const x=stack.pop();if(closed.has(x))continue;closed.add(x);X.push(x);for(const Y of gadj[x])stack.push(Y);}
  const circles=[...new Set(X.flatMap(f=>faceThings.get(f).d.map(edgeKey).filter(e=>boundaryMap.has(e)).map(e=>boundaryMap.get(e))))].sort();
  banks.push({faces:X.sort((a,b)=>a-b),marks:X.map(x=>markedFaces[x]).filter(Boolean).sort(),circles});
 }

 const main=banks.find(x=>x.circles.length===2);
 const ref=pieces.filter((p,n)=>seenName(n)==='A').map(p=>p.face).sort((a,b)=>a-b);
 if(ref.join()!==main.faces.join())throw Error('real first side');
 const vertexSource=[...new Set(main.faces.flatMap(f=>faceThings.get(f).d.map(([v,i])=>''+v+i)))].sort();
 const beta=comp[0].cycle.map(z=>z[2]).sort();
 const allTarget=main.faces.flatMap(f=>faceThings.get(f).d).filter(d=>cutEdges.has(edgeKey(d))).map(d=>{const [v,i,q,k]=d;const [w,b]=q?H[v][mapShift(sh,v,k)]:L[v][k];const kw=q?mapShift(sh,w,b):b;return q+':'+[[v,k],[w,kw]].map(x=>x.join('')).sort().join('/');}).sort();
 if(vertexSource.length!==8||vertexSource.some(([v,i])=>i==='1'))throw Error('two actual reference corners per triple');
 const counts={};for(const a of allTarget)counts[a]=(counts[a]??0)+1;
 if(Object.keys(counts).length!==4||Object.entries(counts).some(([a,n])=>n!==2||(a[0]==='0'&&beta.includes(a.slice(2)))))throw Error('only paired target boundary');
 const centerDarts=main.faces.flatMap(f=>faceThings.get(f).d).filter(d=>cutEdges.has(edgeKey(d)));
 const dirCmp=centerDarts.map(d=>{
  const e=edgeKey(other(d));
  const D=centerDarts.find(E=>edgeKey(E)===e);
  if(!D)throw Error("other old boundary");
  return [key(d),key(D),key(other(d))===key(D)?"same":"opp",boundaryMap.get(edgeKey(d)),boundaryMap.get(e)];
 });
 return {comp,collisions,banks,corners,dirCmp,vertexSource,beta,boundaryTarget:counts};
}
let split=0;
for(const [type,marking,H] of graphs) if(type==="squareDisks")for(let digits=0;digits<81;digits++){
 const sh=[0,1,2,3].map(i=>Math.floor(digits/3**i)%3),r=check(H,sh,type);
 if(r.lo==="1,1,1,1,4,4"&&r.mid==="4,4,4,4,4,4"&&r.comps===1){
  if(r.hi!=="6,6")throw Error("high rim roster");
  split++;const {dirCmp,vertexSource,beta,boundaryTarget}=tracks(H,sh,r);console.log(JSON.stringify({marking,sh,dirCmp,vertexSource,beta,boundaryTarget}));
 }
}
if(split!==4)throw Error("row count");
