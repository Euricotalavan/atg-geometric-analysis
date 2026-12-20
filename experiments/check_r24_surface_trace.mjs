// R24. Dependency-free, deterministic k=2 2D surface trace.
// node R24-k2-surface-trace.mjs [--full]
// Full certificates are indexed into the deterministically generated stage meshes.

const key=(a,b)=>a<b?a+","+b:b+","+a;
function init(n=6){
let ids=new Map(),face=[],end=0;
const ring=[[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1],[1,0]], mod=x=>(x+n)%n;
let p=(s,x,y)=>{x=mod(x);y=mod(y);
if(s) {let i=ring.findIndex(([u,v])=>mod(u)==x&&mod(v)==y);if(i>=0){s=0;[x,y]=ring[(5-i+8)%8].map(mod)}}
let k=[s,x,y].join(",");if(!ids.has(k))ids.set(k,end++);return ids.get(k)};
for(let s=0;s<2;s++) for(let x=0;x<n;x++)for(let y=0;y<n;y++){if([0,n-1].includes(x)&&[0,n-1].includes(y))continue;let [a,b,c,d]=[[x,y],[x+1,y],[x+1,y+1],[x,y+1]].map(([x,y])=>p(s,x,y));face.push([a,b,c],[a,c,d]);}
const path=(s,d)=>Array.from({length:n-1},(_,i)=>p(s,d?i+1:0,i+1));
const B=k=>path(0,k).slice(0,-1).concat(path(1,!k).slice(0,-1));
const A=s=>Array.from({length:n},(_,i)=>p(s,n/2,-i));
return {face,C:{a:A(1),b:A(0),one:B(true),two:B(false),seam:ring.map(([x,y])=>p(0,x,y))},n:end}; }
function eds(face){let E=new Map();face.forEach((t,i)=>t.forEach((a,j)=>{let b=t[(j+1)%3],k=key(a,b);if(!E.has(k))E.set(k,[]);E.get(k).push({i,j,a,b});}));return E;}
function patch(face){
let E=eds(face), verts=new Set(face.flat()), G=new Map(), B=new Map();
let add=(m,x,y)=>{if(!m.has(x))m.set(x,[]);m.get(x).push(y)};
for(let e of E.values()){if(e.length===1){let [{a,b}]=e;add(B,a,b);add(B,b,a)}
else if(e.length===2){let [u,v]=e;add(G,u.i,v.i);add(G,v.i,u.i);}
else throw Error("nonmanifold")}
function cc(g,all){let vis=new Set(),cnt=0;for(let v of all){if(vis.has(v))continue;cnt++;let q=[v];vis.add(v);for(let x of q)for(let y of g.get(x)??[])if(!vis.has(y)){vis.add(y);q.push(y)}}return cnt;}
if([...B.values()].some(x=>x.length!==2))throw Error("boundary");
return [verts.size-E.size+face.length,cc(G,face.keys()),cc(B,B.keys())];}
function cycRed(w){let z=[];for(let c of w){if(z.at(-1)?.toLowerCase()===c.toLowerCase()&&z.at(-1)!==c)z.pop();else z.push(c)}while(z.length>1&&z.at(-1).toLowerCase()===z[0].toLowerCase()&&z.at(-1)!==z[0]){z.shift();z.pop()}return z.join("");}
function hits(S,mover,ref){
let L=new Map();for(let [a,b,c] of S.face){for(let [u,j,k] of [[a,b,c],[b,c,a],[c,a,b]]){if(!L.has(u))L.set(u,new Map());L.get(u).set(j,k);}}
let A=S.C[ref],B=S.C[mover], I=new Map(A.map((v,j)=>[v,j])),out=[];
B.forEach((v,i)=>{if(!I.has(v))return;let j=I.get(v),prev=A[(j+A.length-1)%A.length],next=A[(j+1)%A.length],p=B[(i+B.length-1)%B.length],q=B[(i+1)%B.length],left=new Set();if([p,q].includes(prev)||[p,q].includes(next))throw Error("shared edge");
let x=next;for(let j=0;x!==prev&&j<1000;j++){x=L.get(v).get(x);if(x===undefined)throw Error("broken link");if(x!==prev)left.add(x);}
if(left.has(p)!==left.has(q))out.push([i,v,left.has(q)?"+":"-"]);});return out;}
function words(S){return ["one","two"].map(b=>{let a=hits(S,b,"a").map(([i,v,s])=>[i,s==="+"?"a":"A"]),c=hits(S,b,"b").map(([i,v,s])=>[i,s==="+"?"b":"B"]);return cycRed([...a,...c].sort((x,y)=>x[0]-y[0]).map(x=>x[1]).join(""));});}
function slide(S,v,u){
const {face,C}=S;const E=eds(face), A=new Map();
for(let k of ["a","b"]){let c=C[k];c.forEach((p,i)=>{let q=c[(i+1)%c.length];A.set(key(p,q),{k,p,q});});}
let d=Array.from({length:3*face.length},(_,i)=>i), root=x=>{while(d[x]!==x){d[x]=d[d[x]];x=d[x]}return x},join=(a,b)=>{a=root(a);b=root(b);d[a]=b};
let N=Array.from({length:face.length},()=>[]), boundary=[];
for(let [k,e] of E.entries()){
if(e.length!==2||e[0].a!==e[1].b)throw Error("bad oriented edge");
let [p,q]=e;
if(A.has(k)){let info=A.get(k);for(let t of e) boundary.push({...t,label:info.k+(t.a===info.p?"+":"-")});}
else {join(3*p.i+p.j,3*q.i+(q.j+1)%3);join(3*p.i+(p.j+1)%3,3*q.i+q.j);N[p.i].push([q.i,p.j]);N[q.i].push([p.i,q.j]);}}
let H=face.map((t,i)=>t.map((_,j)=>root(3*i+j)));
if(String(patch(H))!=="-2,1,4")throw Error("A cuts do not yield four-holed sphere");
const boundaryTrace=boundary.map(e=>[e.label,e.i,e.j,H[e.i][e.j],H[e.i][(e.j+1)%3]]);
const bandFaceChoices=[];
let G=new Map();for(let i=0;i<face.length;i++) H[i].forEach((h,j)=>G.set(h,face[i][j]));
let LV=3*face.length,GV=S.n, midL=new Map(),midG=new Map();
const MID=(l,r)=>{let k=key(l,r);if(!midL.has(k)){let x=LV++;midL.set(k,x);let j=key(G.get(l),G.get(r));if(!midG.has(j))midG.set(j,GV++);G.set(x,midG.get(j));}return midL.get(k);};
let F=face.map((_,i)=>{let c=LV++;G.set(c,GV++);return c;});
let T=H.flatMap((t,i)=>t.flatMap((a,j)=>{let prev=t[(j+2)%3],next=t[(j+1)%3];return [[a,MID(a,next),F[i]],[a,F[i],MID(prev,a)]];}));
let sel=boundary.filter(x=>[v+"-",u+"-"].includes(x.label)), s=sel.find(x=>x.label===v+"-"),t=sel.find(x=>x.label===u+"-");
let prev=new Map([[s.i,null]]),q=[s.i];for(let i of q){if(i===t.i)break;for(let [j,k] of N[i])if(!prev.has(j)){prev.set(j,[i,k]);q.push(j);}}
if(!prev.has(t.i))throw Error("missing band");
let marked=new Set(),band=[MID(H[t.i][t.j],H[t.i][(t.j+1)%3])], x=t.i;
while(x!==s.i){bandFaceChoices.push(x);let [i,j]=prev.get(x);band.push(F[x],MID(H[i][j],H[i][(j+1)%3]));x=i;} band.push(F[s.i],MID(H[s.i][s.j],H[s.i][(s.j+1)%3]));band.reverse();bandFaceChoices.push(s.i);bandFaceChoices.reverse();for(let l of band)marked.add(l);
for(let e of sel){let l=H[e.i][e.j],r=H[e.i][(e.j+1)%3];marked.add(l);marked.add(r);marked.add(MID(l,r));}
let I=new Map(),Iglob=new Map();
const cross=(a,b)=>{let k=key(a,b);if(!I.has(k)){let c=LV++;I.set(k,c);let h=key(G.get(a),G.get(b));if(Iglob.has(h))throw Error("clip on seam");Iglob.set(h,GV);G.set(c,GV++);}return I.get(k);};
let clip=(t,m)=>{let p=[];t.forEach((a,j)=>{let b=t[(j+1)%3];if(marked.has(a)===m)p.push(a);if(marked.has(a)!==marked.has(b))p.push(cross(a,b));});return p;};
let inner=[],outer=[],ce=[];
for(let t of T){for(let m of [true,false]){let p=clip(t,m);if(m&&p.length>0&&p.length<5){for(let j=0;j<p.length;j++){let a=p[j],b=p[(j+1)%p.length];if(!marked.has(a)&&!marked.has(b))ce.push([a,b]);}}
for(let j=1;j+1<p.length;j++)(m?inner:outer).push([p[0],p[j],p[j+1]]);}}
let assert3=p=>{if(String(p)!=="-1,1,3")throw Error("not pants: "+p);};
assert3(patch(inner));assert3(patch(outer));
let cm=new Map(ce);if(cm.size!==ce.length)throw Error("not simple");
let c=[],w=ce[0][0];while(!c.includes(w)){if(w===undefined)throw Error("not closed");c.push(w);w=cm.get(w);}if(w!==c[0]||c.length!==ce.length)throw Error("not single");
let C2={};for(let [k,p] of Object.entries(C)){let label=k===v?"retired"+S.n:k;C2[label]=[];p.forEach((a,j)=>{let b=p[(j+1)%p.length],m=midG.get(key(a,b));if(m===undefined)throw Error("marker not in mesh");for(let [x,y] of [[a,m],[m,b]]){C2[label].push(x);let l=Iglob.get(key(x,y));if(l!==undefined)C2[label].push(l);}});}

let YE=eds(inner), GD=inner.map(()=>[]);
let cutKey=key(...ce[0]), tKey=key(H[t.i][t.j],MID(H[t.i][t.j],H[t.i][(t.j+1)%3]));
for(let ee of YE.values())if(ee.length===2){let [p,q]=ee;GD[p.i].push(q.i);GD[q.i].push(p.i);}
let ii=YE.get(cutKey)[0].i,ee=YE.get(tKey)[0].i,Rv=new Map([[ii,null]]),QQ=[ii];for(let i of QQ){if(i===ee)break;for(let j of GD[i])if(!Rv.has(j)){Rv.set(j,i);QQ.push(j);}}
if(!Rv.has(ee)||YE.get(cutKey).length!==1||YE.get(tKey).length!==1)throw Error("forward band");
let fwd=[];for(let i=ee;i!==null;i=Rv.get(i))fwd.push(inner[i].map(j=>G.get(j)));fwd.reverse();
const edgeGlobal=k=>k.split(",").map(Number).map(x=>G.get(x));
const forward={selected:[v+"+",u+"-"],faces:fwd,from:edgeGlobal(cutKey),to:edgeGlobal(tKey),recover:"retired"+S.n};

C2[v]=c.map(x=>G.get(x));let S2={C:C2,face:[...inner,...outer].map(t=>t.map(x=>G.get(x))),n:GV};
for(let [p,g] of eds(S2.face))if(g.length!==2||g[0].a!==g[1].b)throw Error("bad re-gluing");
return [S2,{selected:[s.label,t.label],band:band.map(x=>G.get(x)),newCycle:C2[v],forward,boundaryTrace,bandFaceChoices,curveLengths:Object.fromEntries(Object.entries(C2).map(([k,x])=>[k,x.length])),F:S2.face.length,words:words(S2),seamHits:["one","two"].map(k=>hits(S2,k,"seam").length)}];
}

function summary(S){
const events=["one","two"].flatMap(k=>hits(S,"seam",k).map(([i,v])=>[i,k,v])).sort((a,b)=>a[0]-b[0]);
return {F:S.face.length,words:words(S),seam:events.map(x=>x[1]),seamHitsA:["a","b"].map(k=>hits(S,"seam",k).length)};
}
let S=init(),start=summary(S),R=[];
for(let [v,u] of [["b","a"],["b","a"],["a","b"]]){
  let [W,T]=slide(S,v,u);S=W;R.push({...T,summary:summary(S),moving:v});
}
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);const claim=(p,s)=>{if(!p)throw Error(s)};
claim(same(R.map(t=>t.summary.words),[["b","ba"],["b","bba"],["ab","ababa"]]),"inverse words");
claim([start,...R.map(t=>t.summary)].every(r=>same(r.seam,["one","two","one","two"])||same(r.seam,["two","one","two","one"])),"seam order");
let forward=[];
for(let T of [...R].reverse()){
  // A verified forward band runs inside the stored pair of pants. Replacing
  // its slid boundary by the other boundary represents the reverse band move;
  // this is not an isotopy of the two distinct boundary circles in the pants.
  S.C[T.moving]=S.C[T.forward.recover];forward.push(summary(S));
}
claim(same(forward.map(t=>t.words),[["b","bba"],["b","ba"],["b","a"]]),"forward marking");
[S.C.a,S.C.b]=[S.C.b,S.C.a];claim(same(words(S),["a","b"]),"relabel");
const wrong=["one","one","two","two"];
const weakOrder=w=>w.filter(i=>i==="one").length===2&&w.filter(i=>i==="two").length===2;
const alternating=w=>weakOrder(w)&&w.every((x,i)=>x!==w[(i+1)%w.length]);
claim(weakOrder(wrong)&&!alternating(wrong),"negative order control");
const reducedOutput={start,inverse:R.map(x=>({...x.summary,band:x.band.length,newCycle:x.newCycle.length,forwardFaces:x.forward.faces.length,selected:x.selected,forwardSelected:x.forward.selected,forwardEndpoints:[x.forward.from,x.forward.to]})),forward,final:summary(S),negativeOrder:{sequence:wrong,countsOnly:"PASS",embeddedOrder:"REJECT"}};
if(process.argv.includes("--full"))reducedOutput.certificate=R.map(r=>({moving:r.moving,sourceSpots:r.selected,sourceSpotBoundaryDarts:r.boundaryTrace,sourceBandFaces:r.bandFaceChoices,sourceBandVertexRoute:r.band,outputNewCycle:r.newCycle,undo:r.forward}));
console.log(JSON.stringify(reducedOutput,null,process.argv.includes("--full")?0:2));

