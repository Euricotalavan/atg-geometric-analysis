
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

const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const W0=[26,50,36,48,14,42,26,34,24,46,36,42,38,18,46,22,42,60,44,36,16,36,44,20,50,60,50];
const expectA="pRRqqrrPrrQQpRRPqqRRQQprrPrrPqqpRRQQrrPQQpRRpRRPqqrrQQprrPqqRRpRRQQrrPqq";
const expectB="rPqpRRQprPqrQpRRqrPQpRQrrPqRQpRPqrrPQpRq";
const H={red,invert};
function whitehead(w,V){
 const L=[...new Set([...w].map((x,i)=>[x,inv(w[(i+1)%w.length])].sort().join("")))].sort();
 if(new Set(V).size!==6||![...V].every((a,i)=>L.includes([a,V[(i+1)%6]].sort().join(""))))throw Error("missing exact spanning Whitehead cycle");
 return {word:w,cycle:V,edges:L};
}
function run(){
 const P=sphereSeed(),G=sphereTri(P),A=normalTools(G,H),E=G.edges[0];
 if(P.FC.length!==4||E.length!==108||A.reps.length!==27)throw Error("wrong actual equivariant sphere subdivision");
 const W=A.orb.map(i=>W0[A.reps.indexOf(i)]);
 if(W.some((a,i)=>!Number.isInteger(a)||a<0||a%2||a!==W[E[i].j]||a!==W[E[i].ti]))throw Error("wrong actual normal side weights");
 const a=[78,88,76,22,43,28,1].map(i=>E[i]),b=a.map(e=>E[e.ti]),seed={e:a,d:b};
 if(a.some((e,i)=>e.b!==a[(i+1)%a.length].a)||b.some((e,i)=>e.b!==b[(i+1)%b.length].a)
  ||new Set([...a,...b].map(e=>e.a)).size!==14
  ||a.filter(e=>e.i%3===0).length!==1||P.type[26]!=="+"
  ||words(a).some(Boolean)||words(b).some(Boolean))throw Error("wrong actual stabilizing neck circuit");
 const S=A.curves(W).find(s=>s.T[0].i.i===0&&s.T[0].j===6);
 if(!S||S.T.length!==559||S.DT.length!==559)throw Error("wrong actual normal circle");
 const sReads=[S.T.map(x=>x.o.x).join(''),S.T.map(x=>x.o.y).join(''),S.DT.map(x=>x.o.x).join(''),S.DT.map(x=>x.o.y).join('')].map(red);
 if(!same(sReads,["qrrQQpRRPq","qRQprP","rPqqpRRQQr","RqrPQp"]))throw Error("wrong normal circle free reads");
 const Z=A.move(seed,S,W,1);
 if(!same(Z.W,[expectA,expectB])||!same(Z.trace,[[26,1,-1],[26,3,1],[26,5,-1],[26,7,1],[26,9,-1],[26,114,1],[26,116,-1],[26,118,1],[26,120,-1],[26,122,1],[29,1,-1],[29,3,1],[29,5,-1],[29,7,1],[29,9,-1],[29,11,1],[29,13,-1],[29,15,1],[29,17,-1],[29,19,1],[29,21,-1],[29,23,1],[29,25,-1],[29,27,1],[29,29,-1],[29,31,1],[29,33,-1],[29,86,1],[29,88,-1],[29,90,1],[29,92,-1],[29,94,1],[25,1,-1],[25,3,1],[25,5,-1],[25,7,1],[25,116,-1],[25,122,1],[25,124,-1],[25,126,1],[25,128,-1],[7,229,1],[7,231,-1],[7,233,1],[7,235,-1],[14,1,1],[14,3,-1],[14,5,1],[9,235,-1],[9,237,1],[9,239,-1],[0,1,1],[0,3,-1],[0,5,1],[0,7,-1],[0,13,1]]))throw Error("wrong exact signed chord crossings");
 return {realOldFaces:P.FC,deckFacePairs:P.TF,triangles:E.length/3,representatives:A.reps,weights:W0,
    actualCenterNecks:[a.map(x=>x.i),b.map(x=>x.i)],normalComponent:{start:[0,6],length:S.T.length,first:[S.T[0].i.i,S.T[0].j,S.T[0].o.i,S.T[0].k]},
    normalCircleBankReads:sReads,signedCrossingCount:Z.trace.length,signedCrossings:Z.trace,
    actualWords:[whitehead(Z.W[0],"prqQPR"),whitehead(Z.W[1],"prqPQR")]};
}
module.exports={run};
