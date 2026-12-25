
function sphereSeed(){
 const E=[],R=[],T=[],type=[],mark=[];
 const D=(i,j,k)=>4*(i+2*j)+k;
 for(let j=0;j<2;j++)for(let i=0;i<2;i++)for(let k=0;k<4;k++){
  const v=D(i,j,k);R[v]=D(i,j,(k+1)%4);T[v]=D(i^1,j^1,(4-k)%4);
  E[v]=D(i^Number(k%2===0),j^Number(k%2===1),(k+2)%4);
  type[v]=k%2?"A":"B";mark[v]=((k%2?i:j)===0)?(k<2?"p":"P"):"";
 }
 for(let j=0;j<2;j++)for(let k=0;k<4;k++){
  const v=16+4*j+k;R[v]=16+4*j+(k+1)%4;T[v]=16+4*(j^1)+(4-k)%4;
  E[v]=16+4*j+(k+2)%4;type[v]=k%2?"A":"B";
  mark[v]= j?(k<2?"r":"R"):(k<2?"q":"Q");
 }
 const e=16,d=0,tm=g=>E[T[g]],de=tm(d),ee=tm(e);
 function subdiv(d){
  const j=E[d],a=E.length,b=a+1,g=a+2;
  E[d]=a;E[a]=d;E[j]=b;E[b]=j;E[g]=-1;R[a]=g;R[g]=b;R[b]=a;
  type[a]=type[b]=type[d];type[g]="+";mark[a]=inv(mark[d]);mark[b]=mark[d];mark[g]="";
  return {a,b,g};
 }
 const a=subdiv(d),b=subdiv(e),c=subdiv(de),h=subdiv(ee);
 for(const [u,v] of [[a,b],[c,h]]){E[u.g]=v.g;E[v.g]=u.g;}
 for(const [u,v] of [[a,c],[b,h]]){T[u.a]=v.b;T[v.b]=u.a;T[u.b]=v.a;T[v.a]=u.b;T[u.g]=v.g;T[v.g]=u.g;}
 if(E.some((v,i)=>E[v]!==i||T[T[i]]!==i||E[T[i]]!==T[v]||R[T[R[i]]]!==T[i]))throw Error("not actual mirrored stabilized graph");
 const FC=[],F=[],p=[];
 for(let t=0;t<E.length;t++)if(F[t]===undefined){
  let j=t,i=FC.length;const A=[];do{p[j]=A.length;F[j]=i;A.push(j);j=R[E[j]];}while(j!==t);FC.push(A);
 }
 if(FC.length!==4)throw Error("unstabilized faces lie in four true disks");
 const TF=FC.map(L=>F[E[T[L[0]]]]),fo=TF.map((f,i)=>Math.min(i,f));
 if(TF.some((f,i)=>f===i||TF[f]!==i)||FC.some((L,i)=>L.some(a=>F[E[T[a]]]!==TF[i])))throw Error("bad actual deck faces");
 const adj=FC.map(()=>[]),edges=[[]];
 for(let i=0;i<E.length;i++){
  const x={k:0,i,a:F[i],b:F[E[i]],j:E[i],ti:E[T[i]],p:p[i],x:type[i]==="A"?mark[i]:"",y:type[i]==="B"?mark[i]:""};
  adj[x.a].push(x);edges[0][i]=x;
 }
 return {E,R,T,FC,F,TF,fo,adj,edges,mark,type};
}

function sphereTri(G){
 const {E,R,T,type,mark}=G,n=E.length,N=E.map(i=>R[i]),I=[];for(let i=0;i<n;i++)I[N[i]]=i;
 const TF=T.map(t=>E[t]),fo=TF.map((f,i)=>Math.min(i,f)),DJ=[[]],adj=E.map(()=>[]);
 for(let i=0;i<n;i++)for(let p=0;p<3;p++){
  const u=3*i+p,b=p===0?E[i]:p===1?N[i]:I[i],j=3*b+(3-p)%3,ti=3*TF[i]+(3-p)%3,
   x={k:0,i:u,a:i,b,j,ti,p,x:p===0&&type[i]==="A"?mark[i]:"",y:p===0&&type[i]==="B"?mark[i]:""};
  DJ[0][u]=x;adj[i].push(x);
 }
 for(const x of DJ[0])if(DJ[0][x.j].j!==x.i||DJ[0][x.ti].ti!==x.i||DJ[0][x.ti].b!==TF[x.b]||DJ[0][x.ti].a!==TF[x.a])throw Error("bad triangular side");
 return {adj,edges:DJ,fo,TF};
}
function inv(a){return a===a.toUpperCase()?a.toLowerCase():a.toUpperCase();}
function invert(w){return [...w].reverse().map(inv).join("");}
function red(w){const a=[];for(const x of w)if(a.at(-1)===inv(x))a.pop();else a.push(x);while(a.length>1&&a[0]===inv(a.at(-1))){a.shift();a.pop();}return a.join("");}
function ck(w){w=red(w);let k=w;for(const r of [w,invert(w)])for(let i=0;i<r.length;i++){const z=r.slice(i)+r.slice(0,i);if(z<k)k=z;}return k;}
function exp(w){return [..."pqr"].map(c=>[...w].reduce((s,a)=>s+(a===c)-(a===inv(c)),0));}
function words(D){return ["x","y"].map(c=>red(D.map(e=>e[c]).join("")));}

function normalTools(G,H){
 const E=G.edges[0],N=E.length,orb=E.map(x=>Math.min(x.i,x.j,x.ti,E[x.j].ti)),reps=[...new Set(orb)];
 const V=Array.from({length:N},(_,i)=>i);function root(i){while(V[i]!==i)i=V[i];return i;}
 function nj(a,b){a=root(a);b=root(b);V[a]=b;}
 for(const x of E){
  const p=x.i%3,q=x.j%3,a=x.i-p,b=x.j-q;
  nj(a+p,b+(q+1)%3);nj(a+(p+1)%3,b+q);
 }
 const vo=V.map((_,i)=>{const p=i%3,Ti=E[i].ti;return Math.min(root(i),root((Ti-Ti%3)+(Ti+1)%3));}),vr=[...new Set(vo)];
 function curves(W){
  const m=1+Math.max(...W),next=[],ac=[],used=new Set(),S=[];
  const id=(i,k)=>i*m+k,side=v=>Math.floor(v/m),r=v=>v%m;
  function at(v){const i=side(v),e=E[i];return id(e.j,W[i]-1-r(v));}
  function dt(v){const i=side(v),e=E[i];return id(e.ti,W[i]-1-r(v));}
  for(let i=0;i<N;i+=3)for(let j=0;j<3;j++){
   const p=i+j,q=i+(j+1)%3,c=i+(j+2)%3,A=(W[p]+W[q]-W[c])/2;
   if(A<0||A%1)throw Error("invalid normal triangle");
   for(let k=0;k<A;k++){const x=id(p,W[p]-1-k),y=id(q,k);if(next[x]!==undefined||next[y]!==undefined)throw Error("nonembedded chords");next[x]=y;next[y]=x;}
  }
  function step(v){const a=next[v];if(a===undefined)throw Error("open physical endpoints");
   const o=E[side(a)],i=E[side(v)];if(o.a!==i.a)throw Error("nonlocal triangle chord");
   return {v,a,i,o,ev:at(a),j:r(v),k:r(a),f:o.a};
  }
  for(let i=0;i<N;i++)for(let j=0;j<W[i];j++){
   const v=id(i,j);if(used.has(v))continue;const T=[];let x=v;
   do{const e=step(x);used.add(e.v);used.add(e.a);T.push(e);x=e.ev;}while(x!==v);
   const list=new Set(T.flatMap(e=>[e.v,e.a]));
   const DT=T.map(e=>step(dt(e.v)));if(DT.some(e=>list.has(e.v)||list.has(e.a)))continue;
   if(DT.some((e,i)=>e.ev!==DT[(i+1)%DT.length].v))throw Error("bad deck normal circuit");
   S.push({T,DT});
  }
  return S;
 }
 function move(d0,S,W,n){
  const zB=2*Math.max(...W)+3,zC=3*zB;const m=new Map(),r=[],trace=[],D=d0.e;
  function set(D,sig){for(let j=0;j<D.length;j++){
   const e=D[j],R=[...D.slice(j),...D.slice(0,j)];if(!m.has(e.f))m.set(e.f,[]);
   m.get(e.f).push({i:e.i,o:e.o,j:e.j,k:e.k,sig,r:[R.map(x=>x.o.x).join(""),R.map(x=>x.o.y).join("")]});
  }}
  set(S.T,1);set(S.DT,-1);
  let x="",y="";
  for(let j=0;j<D.length;j++){
   const e=D[j],e0=D[(j+D.length-1)%D.length],b=E[e0.j],c=e,
    pos=(t,j)=>zB*t.p+(j===-1?(W[t.i]%2===0?W[t.i]:W[t.i]+(t.i<t.j?1:-1)):2*j+1),
    a=pos(b,-1),d=pos(c,-1),D0=a<d?d-a:zC+d-a,J=[];
   for(const z of m.get(e.a)??[]){
    const p=pos(z.i,z.j),q=pos(z.o,z.k),u=(zC+p-a)%zC,v=(zC+q-a)%zC;
    if((u<D0)===(v<D0))continue;
    J.push({o:Math.min(u,v),sig:z.sig*(u<D0?1:-1),z});
   }
   J.sort((a,b)=>a.o-b.o);for(const j0 of J){const {sig,z}=j0;trace.push([e.a,j0.o,sig]);
    x+=(sig>0?z.r[0]:H.invert(z.r[0])).repeat(n);y+=(sig>0?z.r[1]:H.invert(z.r[1])).repeat(n);}
   x+=e.x;y+=e.y;
  }
  return {W:[H.red(x),H.red(y)],trace};
 }
 return {curves,move,reps,orb};
}



function cutRegion(G,a,b){
 const N=G.adj.length,E=G.edges[0],Q=[];
 for(const D of [a,b])for(let i=0;i<D.length;i++){
  const now=D[i],prev=D[(i+D.length-1)%D.length],inSide=E[prev.j];
  if(inSide.a!==now.a||Q[now.a])throw Error("multiple neck arcs in triangle");
  Q[now.a]=[10*inSide.p+5,10*now.p+5];
 }
 const pos=(d,f)=>10*d.p+f;
 function fr(d,f){
  const x=pos(d,f),a=Q[d.a];if(!a)return 2*d.a;
  const [s,t]=a;if(x===s||x===t)throw Error("side feet on neck");
  return 2*d.a+Number(s<t?s<x&&x<t:s<x||x<t);
 }
 const adj=Array.from({length:2*N},()=>[]);
 for(const e of E){
  const u=E[e.j],q=Q[e.a]??[],Q1=Q[u.a]??[],cut=q.includes(pos(e,5));
  if(cut!==Q1.includes(pos(u,5)))throw Error("unmatched actual subinterval");
  for(const f of cut?[2,8]:[5]){
   const a=fr(e,f),b=fr(u,10-f);
   adj[a].push({...e,f,from:a,to:b,id:10*e.i+f});
  }
 }
 const R=adj.flat(),ref=new Map(R.map(x=>[x.id,x])),components=[],seen=new Set();
 for(const v of R)if(!seen.has(v.from)){
  const S=[v.from],T=new Set(),paths=new Map([[v.from,[]]]),trees=new Set();seen.add(v.from);
  for(let i=0;i<S.length;i++)for(const e of adj[S[i]]){
   T.add(e.id);
   if(!seen.has(e.to)){
    seen.add(e.to);S.push(e.to);
    trees.add(e.id);trees.add(10*e.j+10-e.f);
    paths.set(e.to,[...paths.get(e.from),e]);
   }
  }
  const loops=[];
  for(const id of T){
   const e=ref.get(id),r=10*e.j+10-e.f;if(trees.has(id)||id>=r)continue;
   const back=[...paths.get(e.to)].reverse().map(x=>ref.get(10*x.j+10-x.f));
   const L=[...paths.get(e.from),e,...back];if(L.some((e,i)=>e.to!==L[(i+1)%L.length].from))throw Error("old region loop not closed");
   loops.push(L);
  }
  components.push({fragments:S,loops});
 }
 return {components,ref};
}
function partialRegionMoves(G,CR,S,W,n=1){
 const E=G.edges[0],M=new Map();
 function un(w){const a=[];for(const x of w)if(a.at(-1)===inv(x))a.pop();else a.push(x);return a.join("");}
 function add(D,sign){for(let i=0;i<D.length;i++){const d=D[i],r=[...D.slice(i),...D.slice(0,i)];
  const C=[r.map(x=>x.o.x).join(""),r.map(x=>x.o.y).join("")];if(!M.has(d.f))M.set(d.f,[]);
  M.get(d.f).push({...d,sign,C});
 }}
 add(S.T,1);add(S.DT,-1);
 const pos=(s,f)=>[10*s.p+f,10],posN=(s,j)=>[2*W[s.i]*s.p+2*j+1,2*W[s.i]],
  dif=(a,b)=>[a[0]*b[1]-a[1]*b[0],a[1]*b[1]],rot=(a,b)=>{const [x,d]=dif(a,b);return [x<0?x+3*d:x,d];},
  lt=(p,q)=>p[0]*q[1]<p[1]*q[0];
 function read(L){
  const trace=[],Z=["",""];
  for(let i=0;i<L.length;i++){
   const e=L[i],prev=L[(i+L.length-1)%L.length],a=pos(E[prev.j],10-prev.f),b=pos(e,e.f),b0=rot(b,a),T=[];
   for(const C of M.get(e.a)??[]){
    const u=rot(posN(C.i,C.j),a),v=rot(posN(C.o,C.k),a);
    if(lt(u,b0)===lt(v,b0))continue;
    const one=lt(u,b0),sig=(one?1:-1)*C.sign*n;
    T.push({u:one?u:v,sig,C});
   }
   T.sort((a,b)=>lt(a.u,b.u)?-1:lt(b.u,a.u)?1:0);
   for(const t of T){trace.push([e.a,t.u,t.sig]);for(let j=0;j<2;j++)Z[j]+=(t.sig>0?t.C.C[j]:invert(t.C.C[j])).repeat(Math.abs(t.sig));}
   Z[0]+=e.x;Z[1]+=e.y;
  }
  return {w:Z.map(un),trace};
 }
 return CR.components.map(c=>({...c,results:c.loops.map(read)}));
}
function stallings(words){
 const parent=[0],edges=[];
 function root(i){while(parent[i]!==i){parent[i]=parent[parent[i]];i=parent[i];}return i;}
 for(const w of words)if(w.length){
  let i=0;for(let j=0;j<w.length;j++){
   let d=j+1===w.length?0:parent.length;if(d)parent.push(d);
   edges.push([i,w[j],d],[d,inv(w[j]),i]);i=d;
  }
 }
 for(;;){let change=false;const R=new Map();for(const [x,l,y] of edges){
  const a=root(x),b=root(y),k=a+":"+l;
  if(R.has(k)){const u=root(R.get(k));if(u!==b){parent[u]=b;change=true;}}
  else R.set(k,b);
 }if(!change)break;}
 let E=[],R=new Set();for(const [x,l,y] of edges){const a=root(x),b=root(y),k=a+":"+l;if(!R.has(k)){R.add(k);E.push({a,b,l});}}
 for(;;){
  const m=new Map();for(const x of E)m.set(x.a,(m.get(x.a)??0)+1);
  const Z=E.filter(x=>m.get(x.a)>1&&m.get(x.b)>1);if(Z.length===E.length)break;E=Z;
 }
 const A=new Map();for(const [i,x] of E.entries()){if(!A.has(x.a))A.set(x.a,[]);A.get(x.a).push(i);}
 const T=E.map(x=>A.get(x.b).filter(j=>E[j].l!==inv(x.l)));
 return {E,T,v:A.size,e:E.length/2,rank:E.length/2-A.size+Number(A.size>0)};
}
function allAtomic(X){
 const v="pPqQrR",N=X.E.length,A=X.E.map(e=>v.indexOf(e.l)),B=X.E.map(e=>v.indexOf(inv(e.l))),T=X.T,
  bad=[];
 function test(m,n){
  const flags=new Uint8Array(N),seen=[];
  function go(i){
   flags[i]=1;seen.push(i);
   for(const j of T[i]){
    if((m>>A[i]&1)&&(n>>B[j]&1)||(n>>A[i]&1)&&(m>>B[j]&1))continue;
    if(flags[j]===1)return seen.slice(seen.indexOf(j)).map(x=>X.E[x].l).join("");
    if(flags[j]===0){const x=go(j);if(x!==null)return x;}
   }
   flags[i]=2;seen.pop();return null;
  }
  for(let i=0;i<N;i++)if(flags[i]===0){const s=go(i);if(s!==null)return s;}
  return null;
 }
 let count=0;
 for(let omit=-1;omit<6;omit++)for(let m=1;m<64;m++){
  const S=omit<0?63:63^(1<<omit),n=S^m;if((m&S)!==m||m>=n)continue;++count;
  const w=test(m,n);if(w!==null)bad.push({omit,m,n,w});
 }
 return {count,bad};
}


function prepareAndCheck(G,CR,S,W){
 const E=G.edges[0],seen=new Set(),V=[];
 for(const e of E){if(seen.has(e.i))continue;let d=e,X=[];
  do{
    seen.add(d.i);
    const f=[2,5,8].find(f=>CR.ref.has(10*d.i+f)),x=CR.ref.get(10*d.i+f);
    if(!x)throw Error("actual corner side missing");X.push(x);
    const y=E[d.j];d=E[3*y.a+(y.p+1)%3];
  }while(d.i!==e.i);
  if(X.some((x,i)=>x.to!==X[(i+1)%X.length].from))throw Error("actual corner does not close");
  V.push(X);
 }
 if(V.length!==14)throw Error("wrong number of original primal vertices");
 let ci=0;
 for(const C of CR.components){
  const v=C.fragments[0],e=[...CR.ref.values()].find(x=>x.from===v),s=CR.ref.get(10*e.j+10-e.f);
  if(!s||s.to!==v||s.from!==e.to)throw Error("missing common access spur");
  C.loops=C.loops.map(L=>[s,...L,e]);
  const N=V.filter(L=>C.fragments.includes(L[0].from)).length;
  if(N!==[3,8,3][ci++])throw Error("wrong actual filled vertex count");
 }
 for(const C of partialRegionMoves(G,{components:V.map(X=>({loops:[X]}))},S,W,1))
  if(C.results[0].w.some(Boolean))throw Error("nontrivial real local vertex loop");
}
function whiteheadBiconnected(w){
 const v="pPqQrR",E=Array.from({length:6},()=>new Set());
 if(!w)return false;
 for(let i=0;i<w.length;i++){
  const a=v.indexOf(w[i]),b=v.indexOf(inv(w[(i+1)%w.length]));
  if(a===b||a<0||b<0)throw Error("not a cyclically reduced three-generator loop");
  E[a].add(b);E[b].add(a);
 }
 for(let omit=-1;omit<6;omit++){
  const s=[omit===0?1:0],t=new Set(s);
  for(let i=0;i<s.length;i++)for(const v of E[s[i]])if(v!==omit&&!t.has(v)){t.add(v);s.push(v);}
  if(t.size!==6-Number(omit>=0))return false;
 }
 return true;
}
function run(){
 const H={red,invert},P=sphereSeed(),G=sphereTri(P),A=normalTools(G,H),E=G.edges[0],
  W0=[28,50,40,52,12,42,28,30,22,46,36,40,42,22,50,24,42,64,44,40,20,32,42,24,50,58,46];
 if(P.FC.length!==4||E.length!==108||A.reps.length!==27||W0.length!==A.reps.length)throw Error("wrong actual old surface");
 const W=A.orb.map(i=>W0[A.reps.indexOf(i)]);
 if(W.some((w,i)=>!Number.isInteger(w)||w<0||w%2||w!==W[E[i].j]||w!==W[E[i].ti]))throw Error("wrong actual normal side weights");
 const a=[78,88,76,22,43,28,1].map(i=>E[i]),b=a.map(x=>E[x.ti]);
 if(a.some((e,i)=>e.b!==a[(i+1)%a.length].a)||b.some((e,i)=>e.b!==b[(i+1)%b.length].a)
  ||new Set([...a,...b].map(e=>e.a)).size!==14||a.filter(e=>e.i%3===0).length!==1||P.type[26]!=="+"
  ||words(a).some(Boolean)||words(b).some(Boolean))throw Error("wrong actual old separating necks");
 const S=A.curves(W).find(s=>s.T[0].i.i===0&&s.T[0].j===6);
 if(!S||S.T.length!==519||S.DT.length!==519)throw Error("wrong actual normal circle or deck mate");
 const mv=A.move({e:a},S,W,1);
 if(mv.trace.length!==50||mv.W[0].length!==226||mv.W[1].length!==104||!mv.W.every(whiteheadBiconnected))
   throw Error("missing actual diskbusting test");
 const CR=cutRegion(G,a,b);prepareAndCheck(G,CR,S,W);
 const pos=(e,f)=>[10*e.p+f,10];
 for(const C of CR.components)for(const L of C.loops)for(const x of L){
   const [a,b]=pos(x,x.f);
   for(let j=0;j<W[x.i];j++)
    if(a*(2*W[x.i])===(2*W[x.i]*x.p+2*j+1)*b)throw Error("coincident actual transverse foot");
 }
 const signatures=partialRegionMoves(G,CR,S,W,1).map(C=>{
   const F=stallings(C.results.map(z=>z.w[0])),S=allAtomic(F);
   return {fragments:C.fragments.length,loops:C.loops.length,folded:[F.v,F.e,F.rank],
     partitions:S.count,bad:S.bad.length,wordLengths:C.results.map(z=>z.w[0].length)};
 });
 const expected=[
 {fragments:13,loops:5,folded:[112,113,2],partitions:121,bad:0,wordLengths:[0,182,310,352,438]},
 {fragments:24,loops:11,folded:[220,222,3],partitions:121,bad:0,wordLengths:[144,0,0,144,79,270,0,197,197,108,224]},
 {fragments:13,loops:5,folded:[108,109,2],partitions:121,bad:0,wordLengths:[312,0,180,272,438]}];
 if(JSON.stringify(signatures)!==JSON.stringify(expected))throw Error("wrong genuine complement subgroup summary: "+JSON.stringify(signatures));
 const redLoop=w=>{const Z=[];for(const c of w){if(Z.at(-1)===inv(c))Z.pop();else Z.push(c);}return Z.join("");};
 const necks=partialRegionMoves(G,{components:[{loops:[a.map(e=>({...e,f:5}))]}]},S,W,1)[0].results[0].w.map(red);
 if(JSON.stringify(necks)!==JSON.stringify(mv.W))throw Error("inconsistent genuine old-neck read");
 return {realFaces:P.FC,oldNecks:[a.map(e=>e.i),b.map(e=>e.i)],W0,
  normalComponent:{start:[0,6],length:S.T.length},whiteheadWords:mv.W,signedNeckCrossings:mv.trace,signatures};
}
module.exports={run};
