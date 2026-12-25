"use strict";
const T="XXYxxyXYY",B="XyyxYY",SCAR="XXYYxxy";
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function fred(w){const A=[];for(const c of w)if(A.at(-1)===inv(c))A.pop();else A.push(c);return A.join("");}
function make(k){
 const w=fred(T+B.repeat(k)+"y"),n=6*k+8,t=2*n-12,E=[],R=[],pos=[];
 if(w.length!==n)throw Error("wrong expansion length");
 const up=a=>Array.from({length:k},(_,i)=>a+6*i),down=a=>up(a).reverse();
 const lists=[[0,4,...down(9),3,1,...up(12),6],[2,...up(10),...up(8),5,...down(13),7,...down(11)]];
 for(let j=0;j<n;j++){const i=(j+1)%n;E[2*j+1]=2*i;E[2*i]=2*j+1;pos[j]=2*j+Number(w[j]===w[j].toUpperCase());}
 for(const A of lists)for(let j=0;j<A.length;j++){
  const v=pos[A[j]],u=pos[A[(j+1)%A.length]];R[v]=u;R[v^1]=u^1;
 }
 const expected=[[1,25,14],[2,8],[3,21,5],[4,24],[6,20],
  [0,t-1,11],[7,t+3,17],[9,t+11],[10,t+2],[12,t+10],[13,t+7],[16,t+6]];
 for(let j=0;j<k-1;j++){const h=16+12*j;
  expected.push([h-1,h+12],[h+2,h+13],[h+3,h+16],[h+6,h+17],[h+7,h+20],[h+10,h+21]);}
 const F=[];
 for(let j=0;j<expected.length;j++){
  const a=expected[j];for(let i=0;i<a.length;i++){
   const v=a[i];if(F[v]!==undefined||R[E[v]]!==a[(i+1)%a.length])throw Error("wrong face register");
   F[v]=j;
  }
 }
 if(F.filter(x=>x!==undefined).length!==2*n||expected.length!==n-2)throw Error("wrong sphere");
 const path=[6,1,11,2,9,4,n-6],dir=[-1,-1,-1,-1,1,1,1],seen=new Set;
 let start=null,end=null,u="";
 for(let j=0;j<path.length;j++){
  const i=path[j],t=pos[i],r=dir[j],p=F[E[r>0?t:t^1]],q=F[E[r>0?t^1:t]];
  if(start===null)start=p;
  if(j&&end!==p||seen.has(p))throw Error("wrong physical circuit");
  seen.add(p);end=q;
  u+=r>0?w[i].toLowerCase():w[i].toUpperCase();
 }
 if(start!==end||u!==SCAR)throw Error("wrong marked Klein read");
 const vert=[];for(const x of w){const a=2*Number(x.toLowerCase()==='y')+Number(x!==x.toLowerCase());vert.push(a,a^1);}
 return {w,n,faces:expected.length,path,u,st:{rotation:R,edge:E,positive:pos,vert,chi:[1,1]}};
}

function pantsTools(){
 function mk(R,E,flip,V){
  const n=R.length,C=[],Vmap={},contacts=[];
  for(let i=0;i<n;i++)if(C[i]===undefined){
   let j=i,p=0,c=contacts.length;
   do{if(C[j]!==undefined||C[flip[j]]!==undefined)throw Error('bad crossing mates');
      C[j]=C[flip[j]]=c;j=E[flip[j]];++p;
   }while(j!==i);contacts.push(p);
  }
  const F=[],FC=[],P=[],S={};
  for(let t=0;t<n;t++)if(P[t]===undefined){
   const c=Object.keys(S).length,Q=[t],T=new Set();P[t]=c;
   for(let l=0;l<Q.length;l++){const x=Q[l];T.add(V[x]);for(const y of [R[x],E[x]])if(P[y]===undefined){P[y]=c;Q.push(y);}}
   S[c]={c,verts:[...T],n:Q.length,faces:0};
  }
  for(let t=0;t<n;t++)if(F[t]===undefined){
   const i=FC.length,A=[];let j=t;do{F[j]=i;A.push(j);j=R[E[j]];}while(j!==t);
   FC.push(A);S[P[t]].faces++;
  }
  for(const s of Object.values(S)){
   if(s.verts.length-s.n/2+s.faces!==2)return null;
   for(const v of s.verts){
    if(Vmap[v]!==undefined)return null;
    Vmap[v]=s.c;
   }
  }
  return {R,E,flip,V,components:C,contacts,F,FC,P,S};
 }
 function swap(G){
  const {R,E,flip,V,components:C,contacts}=G,n=R.length,incoming=[],S=[];
  const r=[],e=[],v=[],Q=[];
  for(let c=0;c<contacts.length;c++){
   const d=C.indexOf(c),A=[];let j=d;
   do{A.push(j);incoming[j]=true;incoming[flip[j]]=false;j=E[flip[j]];}while(j!==d);
   for(let i=0;i<A.length;i++){
    const j=A[i],k=A[(i+1)%A.length];r[j]=k;r[flip[k]]=flip[j];v[j]=2*c;v[flip[j]]=2*c+1;
   }
  }
  for(let i=0;i<n;i++){const j=flip[R[i]];e[i]=j;e[j]=i;}
  for(let i=0;i<n;i++)if(e[e[i]]!==i)throw Error("wrong general role swap");
  return mk(r,e,flip,v);
 }

 return {mk,swap};
}
function modelDiagram(w,st,seq,ns=2){
 const {rotation:R,edge:E,positive,vert,chi}=st,n=w.length,nd=2*n;
 const F=Array(nd).fill(-1);let nf=0;for(let i=0;i<nd;i++)if(F[i]<0){let j=i;while(F[j]<0){F[j]=nf;j=R[E[j]];}++nf;}
 const map=new Map(),A=E.slice(),J=Array.from({length:nd},(_,i)=>i^1),V=vert.slice(),V2=Array.from({length:nf},()=>[]);
 const D=[];
 function add(k,site){const v=V.length;if(map.has(site))throw Error("duplicated scar interval");
  const pair=Array.from({length:ns},(_,i)=>v+i);V.push(...pair.map(()=>vert[site]));map.set(site,pair);
  V2[F[E[site]]].push(pair);return pair;
 }
 for(const k of seq){
  const a=positive[k],g=vert[a]>>1,b=chi[g]?(a^1):(R[a]^1),U=add(k,a),N=add(k,b);
  for(let i=0;i<ns;i++){const j=chi[g]?i:ns-i-1;J[U[i]]=N[j];J[N[j]]=U[i];}
  D.push({k,a,b,U,N,faces:[F[E[a]],F[E[b]]]});
 }
 for(const ports of V2){if(ports.length===0)continue;if(ports.length!==2)throw Error("not actual simple face circuit");
  const [a,b]=ports;for(let i=0;i<ns;i++){A[a[i]]=b[ns-i-1];A[b[ns-i-1]]=a[i];}
 }
 const RR=R.slice();for(const [a,L] of map){RR[a]=L[0];for(let i=0;i<ns;i++)RR[L[i]]=i+1<ns?L[i+1]:R[a];}
 const nr=V.length,RRinv=Array(nr);for(let i=0;i<nr;i++)RRinv[RR[i]]=i;
 function liftI(s,i){return s*nr+i;}
 const AL=[],JL=[],RL=[],VL=[],cls=[];
 for(let s=0;s<2;s++)for(let i=0;i<nr;i++){
  const x=liftI(s,i);AL[x]=liftI(s,A[i]);JL[x]=liftI(s^chi[V[i]>>1],J[i]);RL[x]=liftI(s,s?RRinv[i]:RR[i]);VL[x]=s*4+V[i];
 }
 function flood(start,c){
  if(cls[start]!==undefined)throw Error('lift component repeated');const Q=[start];cls[start]=c;
  for(let i=0;i<Q.length;i++)for(const y of [AL[Q[i]],JL[Q[i]]])if(cls[y]===undefined){cls[y]=c;Q.push(y);}
  return Q;
 }
 const components=[flood(0,0),flood(nr,1),flood(nd,2),flood(nr+nd,3)];
 if(components.slice(0,2).some(x=>x.length!==2*n)||components.slice(2).some(x=>x.length!==2*ns*seq.length)||cls.filter(x=>x!==undefined).length!==2*nr)throw Error("wrong genuine lift components");
 return {R:RL,E:AL,flip:JL,V:VL,cls,nr};

}

function TI(M,P,z){
 const X=M.modelDiagram(z.w,z.st,z.path),{nr}=X,t=i=>(i+nr)%(2*nr),
  G=P.mk(X.R,X.E,X.flip,X.V),B=P.swap(G),{R,E,flip,V,F,FC}=G;
 const TF=FC.map(L=>F[E[t(L[0])]]),fo=TF.map((f,i)=>Math.min(i,f));
 if(TF.some((f,i)=>f===i||TF[f]!==i)||FC.some((L,i)=>L.some(a=>F[E[t(a)]]!==TF[i])))throw Error("wrong equivariant disk faces");
 function bank(W){
  const M=new Map(),T=new Map(),labels="pqr";let tree=null,k=0;
  for(let i=0;i<W.R.length;i++){
   const j=W.flip[i],a=W.V[i],b=W.V[j],l=W.P[i],r=W.P[j];
   if(T.has(a)&&T.get(a)!==b)throw Error("bad actual inverse scar");
   T.set(a,b);if(l!==r&&tree===null)tree=Math.min(a,b);
  }
  if(Object.keys(W.S).length!==2||T.size!==8||tree===null)throw Error("bad real tree");
  for(const [a,b] of [...T.entries()].sort((x,y)=>x[0]-y[0])){
   if(a>b)continue;const c=a===tree?"":labels[k++];M.set(a,c);M.set(b,inv(c));
  }
  if(k!==3)throw Error("wrong rank");return {mark:i=>M.get(W.V[i]),tree,marks:[...M.entries()]};
 }
 const A=bank(G),C=bank(B),edges=[[],[]],adj=FC.map(()=>[]),aPos=[],bPos=[];
 for(const L of FC)for(let j=0;j<L.length;j++){bPos[L[j]]=2*j;aPos[E[L[j]]]=2*j+1;}
 for(let i=0;i<R.length;i++){
  const j=E[i],q=flip[R[i]],ta=F[E[i]],tb=F[E[q]],s=E[t(i)],h=t(R[i]);
  if(F[E[h]]!==TF[ta]||F[s]!==TF[F[i]]||B.R[flip[j]]!==i||flip[R[q]]!==i)throw Error("wrong actual side tags");
  edges[0][i]={k:0,i,a:ta,b:tb,j:q,ti:h,p:aPos[i],x:A.mark(i),y:""};
  edges[1][i]={k:1,i,a:F[i],b:F[j],j,ti:s,p:bPos[i],x:"",y:C.mark(i)};
  adj[ta].push(edges[0][i]);adj[F[i]].push(edges[1][i]);
 }
 for(const L of edges)for(const e of L)if(L[e.j].j!==e.i||L[e.ti].ti!==e.i||inv(e.x)!==L[e.j].x||inv(e.y)!==L[e.j].y)throw Error("wrong actual interval reversal");
 return {adj,edges,fo,TF,A:{tree:A.tree,marks:A.marks},B:{tree:C.tree,marks:C.marks}};
}
function inv(a){return a===a.toUpperCase()?a.toLowerCase():a.toUpperCase();}
function invert(w){return [...w].reverse().map(inv).join("");}
function red(w){const a=[];for(const x of w)if(a.at(-1)===inv(x))a.pop();else a.push(x);while(a.length>1&&a[0]===inv(a.at(-1))){a.shift();a.pop();}return a.join("");}
function ck(w){w=red(w);let k=w;for(const r of [w,invert(w)])for(let i=0;i<r.length;i++){const z=r.slice(i)+r.slice(0,i);if(z<k)k=z;}return k;}
function exp(w){return [..."pqr"].map(c=>[...w].reduce((s,a)=>s+(a===c)-(a===inv(c)),0));}
function words(D){return ["x","y"].map(c=>red(D.map(e=>e[c]).join("")));}
function move(X,c,s,n){
 const edge=X.edges,trace=[],m=new Map(),W=["",""];
 function add(S,neg){for(let i=0;i<S.length;i++){
  const x=S[i],back=S[(i+S.length-1)%S.length],cut=[edge[back.k][back.j],x],
    r=[...S.slice(i),...S.slice(0,i)];
  if(m.has(x.a)||cut[0].a!==x.a)throw Error("not a simple actual quotient circle");
  m.set(x.a,{cut,neg,i,r:r.map(e=>[e.x,e.y])});
 }}
 add(s.e,1);add(s.d,-1);
 function offset(e,j){return 3*e.p+(e.i<=e.j?j:1-j);}
 for(let i=0;i<c.e.length;i++){
  const x=c.e[i],prev=c.e[(i+c.e.length-1)%c.e.length],U=m.get(x.a);
  if(U){
   const [a,b]=[offset(edge[prev.k][prev.j],0),offset(x,0)],p=U.cut.map(e=>offset(e,1)),inside=z=>a<b?a<z&&z<b:a<z||z<b;
   if(inside(p[0])!==inside(p[1])){
    const E=U.neg*n*(inside(p[0])?1:-1);
    trace.push([x.a,i,U.i,U.neg,E,[a,b],p]);
    for(let j=0;j<2;j++){const Z=U.r.map(w=>w[j]).join("");W[j]+=(E>0?Z:invert(Z)).repeat(Math.abs(E));}
   }
  }
  W[0]+=x.x;W[1]+=x.y;
 }
 return {W:W.map(red),trace};
}

const SEED=[[0,88],[0,218],[1,17],[0,30],[0,160],[0,34],[0,164],[1,26],[1,14],[0,96],[1,225],[0,214]],
      TWIST=[[1,87],[1,75],[0,75],[0,201],[1,59],[1,47],[1,35],[1,23],[1,110],[0,104],[0,229],[1,103]];
function literalCycle(X,D){
 const e=D.map(([s,i])=>X.edges[s][i]),d=e.map(x=>X.edges[x.k][x.ti]);
 if(e.some((x,i)=>x.b!==e[(i+1)%e.length].a)||
    d.some((x,i)=>x.b!==d[(i+1)%d.length].a)||
    new Set(e.map(x=>X.fo[x.a])).size!==e.length||
    new Set([...e,...d].map(x=>x.a)).size!==2*e.length)throw Error("not a real simple even quotient circuit with two disjoint lifts");
 return {e,d,w:words(e),u:words(d)};
}
function hamiltonian(w,C){
 if(!same(red(w),w)||new Set(C).size!==6)throw Error("nonreduced or incompletely labelled Whitehead graph");
 const E=new Set([...w].map((x,i)=>[x,inv(w[(i+1)%w.length])].sort().join("")));
 if(![...C].every((a,i)=>E.has([a,C[(i+1)%6]].sort().join(""))))throw Error("missing exact Whitehead Hamiltonian edge");
 return {w,C,edges:[...E].sort()};
}
function run(){
 const z=make(7),P=pantsTools(),M={modelDiagram},X=TI(M,P,z);
 const c=literalCycle(X,SEED),s=literalCycle(X,TWIST);
 if(!same(c.w,["rPRqpQ","QP"])||!same(c.u,["QPqRpr","PQ"])||
  !same(s.w,["q","PPPPPPR"])||!same(s.u,["Rp","QQQQQQr"])||
  !same(c.w.flatMap(exp),[0,0,0,-1,-1,0])||!same(c.w.flatMap(exp),c.u.flatMap(exp))||
  ck(c.w[0])===ck(c.u[0]))throw Error("wrong original marked curve or line");
 const U=move(X,c,s,2);
 if(!same(U.trace,[[0,0,0,1,-2,[3,9],[12,7]],[83,6,7,-1,-2,[4,10],[7,0]]])||
  !same(U.W,["QQrPRqrPrQ","rpppppprppppppqqqqqqRqqqqqqRQP"]))throw Error("wrong actual signed twist insertion");
 const a=red([...U.W[0]].map(x=>x.toLowerCase()==="q"?"r"+x+"R":x).join(""));
 if(a!=="QQPqPrrQ"||X.fo.length!==124)throw Error("wrong simple partial conjugation or full face count");
 return {w:z.w,k:7,faces:X.fo.length,quotientFaces:X.fo.length/2,
  trueDiskTrees:[X.A,X.B],seed:{sides:SEED,faces:c.e.map(x=>x.a),deckFaces:c.d.map(x=>x.a),reads:c.w,deckReads:c.u},
  twist:{sides:TWIST,faces:s.e.map(x=>x.a),deckFaces:s.d.map(x=>x.a),reads:s.w,deckReads:s.u},
  actualInsertions:U.trace,twistedReads:U.W,
  checkedWhitehead:[hamiltonian(a,"pqrRPQ"),hamiltonian(U.W[1],"pRQqrP")]};
}
module.exports={run};
