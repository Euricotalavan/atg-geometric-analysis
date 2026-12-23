# Standalone exact rational verifier for the five actual short J,J hyperbolic restorations

This is the executable companion of the [five marked hyperbolic restorations](poincare-r03-all-five-noncoordinate-short-jj-restorations-have-certified-marked-hyperbolic-interiors.md). Paste or run the JavaScript as one file in a BigInt-capable runtime; it requires no inputs, packages or network. It reconstructs every restored face pairing from the actual Gaussian octahedra and real fold or layer, uses only exact integer/rational verification around the fixed decimal shape centres, and checks all actual edge winding and the three true translational holonomies in each row. Floating conversion is used only for reported enclosure bounds, never a certificate comparison.

~~~js
const z=[0,0],o=[1,0],i=[0,1],un=[o,i,[-1,0],[0,-1]],ad=(a,b)=>[a[0]+b[0],a[1]+b[1]],
ng=a=>[-a[0],-a[1]],mu=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],su=(a,b)=>ad(a,ng(b)),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const I=[o,z,z,o],S=[z,[-1,0],o,z],T=w=>[o,w,z,o],iv=a=>[a[3],ng(a[1]),ng(a[2]),a[0]],
mm=(a,b)=>[ad(mu(a[0],b[0]),mu(a[1],b[2])),ad(mu(a[0],b[1]),mu(a[1],b[3])),ad(mu(a[2],b[0]),mu(a[3],b[2])),ad(mu(a[2],b[1]),mu(a[3],b[3]))],
mt=(...a)=>a.reduce(mm,I),mv=(a,v)=>[ad(mu(a[0],v[0]),mu(a[1],v[1])),ad(mu(a[2],v[0]),mu(a[3],v[1]))],
dd=(v,w)=>su(mu(v[0],w[1]),mu(v[1],w[0])),norm=a=>JSON.stringify(a);
const V=[[o,z],[z,o],[o,o],[i,o],[[1,1],o],[o,[1,-1]]];
const id=w=>V.findIndex(v=>eq(dd(v,w),z)),map=(a,v)=>id(mv(a,V[v])),act=a=>V.map((_,v)=>map(a,v));
const F=[[0,1,2],[0,2,4],[0,4,3],[0,3,1],[5,1,2],[5,2,4],[5,4,3],[5,3,1]];
const fkey=f=>[...f].sort((a,b)=>a-b).join(""),fi=f=>F.findIndex(a=>fkey(a)===fkey(f));
const aut=[];
for(let a=0;a<6;a++)for(let b=0;b<6;b++)if(a!==b)for(const u of un)for(const v of un){
 let A=[mu(u,V[a][0]),mu(v,V[b][0]),mu(u,V[a][1]),mu(v,V[b][1])];
 if(!eq(dd([A[0],A[2]],[A[1],A[3]]),o))continue;
 let p=act(A);if(p.includes(-1)||aut.some(a=>norm(a.p)===norm(p)))continue;
 aut.push({A,p});
}
if(aut.length!==12)throw Error("Gaussian rotation group");
const G=[T([0,-1]),T([1,0]),T([0,1]),T([-1,0])];
for(let k=4;k<8;k++)outer:for(const {A,p} of aut)for(let j=0;j<4;j++)if(fi(F[j].map(v=>p[v]))===k){
 G[k]=mt(A,G[j],iv(A));break outer;
}
if(G.length!==8||G.some(v=>!v))throw Error('adjacent cell');
const rr=(a,p)=>((a%p)+p)%p;
function rho(w){return [rr(w[0]+w[1],2),rr(w[0]+3*w[1],5)];}
function co(M){const [a,b]=[rho(M[2]),rho(M[3])];if(a[1]>rr(-a[1],5)||a[1]===0&&b[1]>rr(-b[1],5)){a[1]=rr(-a[1],5);b[1]=rr(-b[1],5);}
 return [a[0],b[0],a[1],b[1]].join("");}
const M=new Map([[co(I),{g:I,w:""}]]);
for(const {g,w} of M.values())for(const [A,c] of [[T(o),"x"],[T(i),"y"],[S,"S"]]){
 const h=mm(g,A),k=co(h);if(!M.has(k))M.set(k,{g:h,w:w+c});
}
if(M.size!==36)throw Error("exact projected cosets");
const R=[],seen=new Map();
for(const {g,w} of M.values())if(!seen.has(co(g))){
 const k=R.length;R.push({g,w});for(const {A,p} of aut){const q=co(mm(g,A));if(seen.has(q))throw Error("nonfree stab");
 seen.set(q,{k,A,p});}
}
if(R.length!==3||seen.size!==36)throw Error("exact genuine octahedra");
const P=[];for(const [j,{g}] of R.entries()){const v=[];P.push(v);
 for(const [f,B] of G.entries()){
   const h=mm(g,B),{k,A,p}=seen.get(co(h)),D=mt(h,iv(A),iv(R[k].g));
   if(co(D)!==co(I))throw Error("actual deck");
   const dst=F[f].map(v=>map(mt(A,iv(B)),v)),j2=fi(dst);if(j2<0)throw Error("actual face");
   v.push({k,f:j2,dst,D});
 }
}
for(const [j,v] of P.entries())for(const [f,a] of v.entries()){
 const b=P[a.k][a.f];if(b.k!==j||b.f!==f||b.dst.some((v,i)=>a.dst[F[f].indexOf(v)]!==F[a.f][i]))throw Error("inverse face");
 const H=mm(a.D,b.D);if(norm(H)!==norm(I)&&norm(H.map(ng))!==norm(I))throw Error("inverse deck");
}
console.log({R:R.map(x=>x.w),O:P.map(v=>v.map(({k,f,dst})=>[k,f,dst.join("")]))});
const Ic=4,ids=[0,1,2,3],Fset=x=>[...x].sort((a,b)=>a-b).join(","),eqm=(a,b)=>a[0]===b[0]&&a[1]===b[1],ad2=(a,b)=>[a[0]+b[0],a[1]+b[1]],su2=(a,b)=>[a[0]-b[0],a[1]-b[1]],nm2=a=>a[0]*a[0]+a[1]*a[1],
err=(b,s)=>{if(!b)throw Error(s);};
const indexCoords={1:[0,0],2:[1,0],3:[0,1],4:[1,1]};
const diagonals=[[0,5],[1,4],[2,3]];
const eqCycles=[[1,2,4,3],[0,2,5,3],[0,1,5,4]];
const conj=a=>[a[0],-a[1]];
const dot=a=>a[0]**2+a[1]**2;
const div=(a,b)=>mu(a,conj(b)).map(x=>x/dot(b));
const sh=vv=>mu(mu(dd(V[vv[0]],V[vv[2]]),dd(V[vv[1]],V[vv[3]])),conj(mu(dd(V[vv[0]],V[vv[3]]),dd(V[vv[1]],V[vv[2]]))));
function decomposition(ds){
 const node=[],byOct=[],Q=[],DK=[];
 for(let j=0;j<3;j++){
  const k=ds[j],[p,q]=diagonals[k],E=eqCycles[k];let cut=[];
  for(let r=0;r<4;r++){
   let vs=[p,q,E[r],E[(r+1)%4]];if(sh(vs)[1]<0)[vs[0],vs[1]]=[vs[1],vs[0]];
   const id=node.length;node.push({j,vs,id,z:sh(vs)});cut.push(id);Q.push(Array(4).fill(null));DK.push(Array(4).fill(I));
  }
  byOct.push(cut);
 }
 const faces=(j,f)=>ids.filter(t=>t!==f).map(t=>node[j].vs[t]);
 const findFace=(oct,vs,except=-1)=>{
  for(const j of byOct[oct])if(j!==except)for(const f of ids)if(Fset(faces(j,f))===Fset(vs))return [j,f];
  throw Error("physical edge face");
 };
 for(const {j,id} of node)for(const f of ids){
  let vs=faces(id,f),idx=fi(vs),g=-1,h=-1,B;
  if(idx>=0){let L=P[j][idx];DK[id][f]=L.D;B=vs.map(v=>L.dst[F[idx].indexOf(v)]);[g,h]=findFace(L.k,B);}
  else {B=vs;[g,h]=findFace(j,B,id);}
  let p=[],at=0;for(const r of ids)if(r===f)p.push(h);else {let z=node[g].vs.indexOf(B[at++]);err(z>=0,"old physical face permutation");p.push(z);}
  Q[id][f]={j:g,p};
 }
 return {node,Q,byOct,DK};
}
function layerFill(ds,flip,fold){
 const {node,Q}=decomposition(ds),remove=node.filter(o=>o.j===0&&o.vs.includes(0)).map(o=>o.id);
 err(remove.length===2,"two actual physical star tetrahedra");
 let faces=remove.map(j=>{
   const f=node[j].vs.indexOf(0),a=Q[j][f],R=Array(4).fill(null);
   for(let i of ids)if(i!==f)R[a.p[i]]=indexCoords[node[j].vs[i]];
   err(R.filter(x=>x).length===3,"actual attached triangle coordinates");
   return {j:a.j,f:a.p[f],R};
 });
 for(const j of remove)Q[j]=null;
 function pair(a,b,p){const inv=x=>x.map((_,j)=>x.indexOf(j));Q[a.j][a.f]={j:b.j,p};Q[b.j][b.f]={j:a.j,p:inv(p)};}
 function align(faces,S){
   const [a,b]=faces,ia=ids.filter(i=>i!==a.f),ib=ids.filter(i=>i!==b.f);
   for(let x of ia)for(let y of ia)if(x!==y&&eqm(su2(a.R[y],a.R[x]),S))for(let u of ib)for(let v of ib)if(u!==v&&eqm(su2(b.R[v],b.R[u]),S)){
      const L=su2(a.R[x],b.R[u]),R=b.R.map(r=>r?ad2(r,L):null);
      return {a,b:{...b,R},x,y,u,v,z:ia.find(i=>i!==x&&i!==y),w:ib.find(i=>i!==u&&i!==v)};
   }
   throw Error("marked common slope edge is absent");
 }
 if(flip){
  const {a,b,x,y,u,v,z,w}=align(faces,flip), 
    coords=[a.R[x],a.R[y],a.R[z],b.R[w]],id=Q.length;
  err(dot(su2(coords[2],coords[3]))>0,"actual new quadrilateral diagonal");
  Q.push(Array(4).fill(null));node.push({id,j:-1,vs:null,z:[0.5,0.5]});
  const newFace=(f)=>({j:id,f,R:coords.map((v,i)=>i===f?null:v)});
  for(const [bot,f] of [[a,3],[b,2]]){
    const p=bot.R.map(v=>v===null?f:coords.findIndex(w=>eqm(v,w)));
    err(p.every(i=>i>=0)&&new Set(p).size===4,"genuine bottom layer pairing");pair(bot,newFace(f),p);
  }
  faces=[newFace(0),newFace(1)];
 }
 const {a,b,x,y,u,v,z,w}=align(faces,fold),p=Array(4);
 p[a.f]=b.f;p[x]=u;p[y]=v;p[z]=w;
 const oldQ=JSON.parse(JSON.stringify(Q));
 pair(a,b,p);
 const actualSlope=su2(a.R[z],b.R[w]);
 for(const {id} of node)if(Q[id])for(let f of ids){
   const a=Q[id][f],BB=Q[a.j][a.p[f]];
   err(BB.j===id&&a.p.every((k,l)=>BB.p[k]===l),"genuine inverse filled face");
 }
 return {node,Q,remove,actualSlope,faces,foldTypes:[a,b,p],ds};
}


function twozero(ZZ){
 const Q=ZZ.Q;
 const J=[1,2],p=[0,1,3,2],chosen=J.map(j=>Q[j]);
 err(chosen.every((A,k)=>A[2].j===J[1-k]&&A[3].j===J[1-k]&&norm(A[2].p)===norm(p)&&norm(A[3].p)===norm(p)),"real degree-two pillow");
 const vrs=new Map(),E0=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
 for(let j=0;j<Q.length;j++)if(Q[j])for(let e=0;e<6;e++)vrs.set(j*6+e,j*6+e);
 const F=i=>vrs.get(i)===i?i:(vrs.set(i,F(vrs.get(i))),vrs.get(i));
 for(let j=0;j<Q.length;j++)if(Q[j])for(let f=0;f<4;f++){
  const q=Q[j][f];for(let e=0;e<6;e++)if(!E0[e].includes(f)){
   const [r,s]=E0[e].map(k=>q.p[k]);const h=E0.findIndex(t=>t.includes(r)&&t.includes(s));vrs.set(F(j*6+e),F(q.j*6+h));
  }
 }
 const kl=[F(6*J[0]+5),F(6*J[1]+5)],kt=J.flatMap(j=>[0,1].map(f=>Q[j][f].j));
 console.log({kl,kt,degree:[...vrs.keys()].filter(i=>F(i)===F(6*J[0])).map(i=>[Math.floor(i/6),i%6])});
 err(kl[0]!==kl[1]&&new Set(kt).size===4&&kt.every(j=>!J.includes(j)),"2-0 physical safety");
 for(let f=0;f<=1;f++){
  const [a,b]=J.map(j=>Q[j][f]),inv=p=>p.map((_,j)=>p.indexOf(j)),m=inv(a.p).map(x=>b.p[p[x]]);
  Q[a.j][a.p[f]]={j:b.j,p:m};Q[b.j][b.p[f]]={j:a.j,p:inv(m)};
 }
 for(const j of J)Q[j]=null;
 return ZZ;
}

const zz=[0,0],coz=a=>[a[0],-a[1]],ln=a=>[Math.log(Math.hypot(...a)),Math.atan2(a[1],a[0])], sc=(a,d)=>a.map(x=>x*d),abz=a=>a[0]**2+a[1]**2;
const eta=(a,b)=>ad(a,b),ez=a=>a[0]===0&&a[1]===0;
const detperm=p=>p.reduce((s,a,i)=>s+p.slice(i+1).filter(b=>b<a).length,0)%2;
const epair=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],em=[[0,1,0],[0,0,-1],[1,-1,1],[1,-1,1],[0,0,-1],[0,1,0]],ef=(i,j)=>epair.findIndex(e=>e.includes(i)&&e.includes(j));
function rels(ZZ){
 const IX=ZZ.node.filter(s=>ZZ.Q[s.id]).map(s=>s.id),Y=IX.length, NX=IX.map(j=>ZZ.node[j].z.slice()),Q=IX.map(j=>ZZ.Q[j].map(x=>({j:IX.indexOf(x.j),p:x.p})));
 let sg=Array(Y).fill(-1);sg[0]=0;
 for(let z=0;z<Y;z++)for(let j=0;j<Y;j++)if(sg[j]>=0)for(let f=0;f<4;f++){
  let a=Q[j][f],s=sg[j]^detperm(a.p)^1;
  if(sg[a.j]===-1)sg[a.j]=s;else err(sg[a.j]===s,"orientation cycle");
 }
 err(!sg.includes(-1),"connected");
 const flip=[1,0,2,3],per=sg.map(a=>a?flip:ids);
 let Q0=Q.map((row,j)=>per[j].map(f=>{let a=row[f];
   return {j:a.j,p:per[j].map(v=>per[a.j][a.p[v]])};
 }));
 const conf={old:IX,sg,Q:Q0};
 const joiner=n=>{let u=Array.from({length:n},(_,i)=>i);const F=i=>u[i]===i?i:u[i]=F(u[i]);return {F,J:(i,j)=>u[F(i)]=F(j)};};
 let {F,J}=joiner(Y*6);
 for(let j=0;j<Y;j++)for(let f=0;f<4;f++){
  let {j:k,p}=Q0[j][f];for(let e=0;e<6;e++)if(!epair[e].includes(f))J(6*j+e,6*k+ef(...epair[e].map(v=>p[v])));
 }
 const rows=new Map(),slots=new Map(),zero=()=>[Array(Y).fill(0),Array(Y).fill(0),0];
 function term(row,j,[s,g,h],sg=1){row[0][j]+=sg*g;row[1][j]+=sg*h;row[2]+=sg*s;}
 const pp=(a,b)=>a.map((x,i)=>x+b[i]),nn=a=>a.map(x=>-x),I=[0,0,0],M=[1,0,0],Z=[0,1,0],OZ=[0,0,1];
 const d=(a,b)=>a>b?pp(d(b,a),M):a===1?(b===2?I:Z):pp(M,OZ);
 const side=(v,a,b)=>v===0?d(a,b):a===0?nn(d(v,b)):b===0?pp(M,nn(d(v,a))):
      pp(pp(M,d(a,b)),nn(pp(d(v,b),d(v,a))));
 for(let j=0;j<Y;j++)for(let e=0;e<6;e++){let r=F(6*j+e);if(!rows.has(r)){rows.set(r,zero());slots.set(r,[]);}term(rows.get(r),j,em[e]);slots.get(r).push([j,[0,1,2,2,1,0][e]]);}
 const out=[...rows].map(([r,a])=>({type:"edge",a,slots:slots.get(r)}));
 const cu=joiner(Y*4);
 for(let j=0;j<Y;j++)for(let v=0;v<4;v++)for(let f=0;f<4;f++)if(v!==f){let {j:k,p}=Q0[j][f];cu.J(4*j+v,4*k+p[v]);}
 const roots=new Set(Array.from({length:Y*4},(_,i)=>cu.F(i)));
 const lists=!ZZ.Q[1]?[
  [[7,0],[[7,2],[4,1],[7,2],[4,1],[7,3],[6,0],[8,3],[11,0],[6,2]]],
  [[8,1],[[8,0],[6,3],[5,0],[9,3]]],
  [[4,3],[[4,2],[5,0],[9,3],[8,0],[6,2],[7,0]]]
 ]:ZZ.ds[0]===1?[
  [[1,2],[[1,0],[7,2],[4,1],[7,2],[4,0],[2,3],[1,1],[8,3],[11,0],[6,2],[7,1]]],
  [[8,1],[[8,0],[6,3],[5,0],[9,3]]],
  [[4,3],[[4,2],[5,0],[9,3],[8,0],[6,2],[7,0]]]
 ]:[
  [[1,0],[[1,1],[7,2],[4,1],[7,2],[4,0],[2,1],[8,3],[11,0],[6,2],[7,1]]],
  [[8,1],[[8,0],[6,3],[5,0],[9,3]]],
  [[4,3],[[4,2],[5,0],[9,3],[8,1],[2,0]]]
 ];
 const cuspRoots=new Set(),path=[];
 for(const [[t,v0],who] of lists){
  const t0=IX.indexOf(t),w0=per[t0][v0],w=zero(),steps=[];
  let j=t0,v=w0;cuspRoots.add(cu.F(4*j+v));
  for(const [T,f0] of who){const f=per[j][f0];err(IX[j]===T&&v!==f,"actual original complete peripheral path");
   const {j:k,p}=Q0[j][f],[a,b]=ids.filter(i=>i!==v&&i!==f);
   term(w,j,side(v,a,b),1);term(w,k,side(p[v],p[a],p[b]),-1);
   steps.push([j,v,f,k,p[v],a,b,p[a],p[b]]);
   j=k;v=p[v];
  }
  err(j===t0&&v===w0,"original cusp path closure");
  out.push({type:"cusp",a:w});path.push(steps);
 }
 err(roots.size===3&&cuspRoots.size===3,"one true path per remaining physical cusp");
 return {out,Y,NX,conf,cu:roots.size,path};
}

// Independent integer interval arithmetic; all endpoints denote integer / D.
const D=10n**22n,fac=10n**12n,rN=10n**14n,eps=[rN,rN];
const absb=a=>a<0n?-a:a,minb=a=>a.reduce((a,b)=>a<b?a:b),maxb=a=>a.reduce((a,b)=>a>b?a:b);
function flo(a,b){if(b<0n){a=-a;b=-b;}let x=a/b;return a<0n&&a%b?x-1n:x;}
const cei=(a,b)=>-flo(-a,b),Ai=(a,b)=>[a[0]+b[0],a[1]+b[1]],Ni=a=>[-a[1],-a[0]],Si=(a,b)=>Ai(a,Ni(b));
function Mi(a,b){let w=a.flatMap(x=>b.map(y=>x*y));return [flo(minb(w),D),cei(maxb(w),D)];}
function Sq(a){let u=a[0]*a[0],v=a[1]*a[1];return [a[0]<=0n&&a[1]>=0n?0n:flo(minb([u,v]),D),cei(maxb([u,v]),D)];}
const II=a=>{if(a[0]*a[1]<=0n)throw Error("interval contains zero");return [flo(D*D,a[1]),cei(D*D,a[0])];};
const X0=[0n,0n],X1=[D,D],Y0=[X0,X0],Y1=[X1,X0],Zi=(a,b)=>[Ai(a[0],b[0]),Ai(a[1],b[1])],Zn=a=>[Ni(a[0]),Ni(a[1])],Zs=(a,b)=>Zi(a,Zn(b));
const Zm=(a,b)=>[Si(Mi(a[0],b[0]),Mi(a[1],b[1])),Ai(Mi(a[0],b[1]),Mi(a[1],b[0]))];
const Zv=a=>{let d=II(Ai(Sq(a[0]),Sq(a[1])));return [Mi(a[0],d),Mi(Ni(a[1]),d)];};
const pwr=(a,k)=>{if(k<0)return pwr(Zv(a),-k);let r=Y1;for(let i=0;i<k;i++)r=Zm(r,a);return r;};
const norm1=a=>a.map(x=>maxb(x.map(absb))).reduce((a,b)=>a+b,0n),
      normI=a=>maxb(a.map(x=>maxb(x.map(absb))));
const pt=x=>[x,x],toZI=a=>a.map(x=>pt(x*(D/fac))),mag=a=>Number(a)/Number(D);
function evalmono(a,X){
 let h=a[2]%2?Zn(Y1):Y1;
 for(let j=0;j<X.length;j++)h=Zm(h,Zm(pwr(X[j],a[0][j]),pwr(Zs(Y1,X[j]),a[1][j])));
 return h;
}
const scalar=(a,k)=>Zm(a,[[BigInt(k)*D,BigInt(k)*D],X0]);
const matrix=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,a,k)=>Zi(s,Zm(a,B[k][j])),Y0)));
function gcb(a,b){a=absb(a);b=absb(b);while(b){let t=a%b;a=b;b=t;}return a;}
function rt(a,b=1n){if(!b)throw Error("denominator");if(b<0n){a=-a;b=-b;}let g=gcb(a,b);return [a/g,b/g];}
const ra=(a,b)=>rt(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),rn=a=>[-a[0],a[1]],rs=(a,b)=>ra(a,rn(b)),rm=(a,b)=>rt(a[0]*b[0],a[1]*b[1]),rrat=(a,b)=>rt(a[0]*b[1],a[1]*b[0]);
const qa=(a,b)=>[ra(a[0],b[0]),ra(a[1],b[1])],qm=(a,b)=>[rs(rm(a[0],b[0]),rm(a[1],b[1])),ra(rm(a[0],b[1]),rm(a[1],b[0]))],
qs=(a,b)=>[rs(a[0],b[0]),rs(a[1],b[1])],qv=a=>{let d=ra(rm(a[0],a[0]),rm(a[1],a[1]));return [rrat(a[0],d),rrat(rn(a[1]),d)];};
const q0=[rt(0n),rt(0n)],q1=[rt(1n),rt(0n)];
function inverse(A){
 const n=A.length,H=A.map((a,i)=>a.concat(Array.from({length:n},(_,j)=>i===j?q1:q0)));
 for(let j=0;j<n;j++){
  let k=H.findIndex((a,i)=>i>=j&&(a[j][0][0]||a[j][1][0]));if(k<0)throw Error("exact singular jacobian");
  [H[j],H[k]]=[H[k],H[j]];let u=qv(H[j][j]);for(let l=j;l<2*n;l++)H[j][l]=qm(u,H[j][l]);
  for(let k=0;k<n;k++)if(k!==j){let a=H[k][j];for(let l=j;l<2*n;l++)H[k][l]=qs(H[k][l],qm(a,H[j][l]));}
 }
 return H.map(a=>a.slice(n));
}
function rankRows(out){
 const all=out.map(x=>x.a[0].concat(x.a[1]).map(BigInt)),basis=[];
 for(let j=0;j<all.length;j++){
   let r=all[j].map(a=>rt(a));
   for(const b of basis){let c=r[b.p];if(c[0])r=r.map((a,i)=>rs(a,rm(c,b.r[i])));}
   let p=r.findIndex(x=>x[0]);if(p<0)continue;let m=r[p];r=r.map(x=>rrat(x,m));
   basis.push({j,p,r});basis.sort((a,b)=>a.p-b.p);
 }
 let Q=basis.map(({j})=>basis.map(({p})=>rt(all[j][p]))),det=rt(1n);
 for(let j=0;j<Q.length;j++){
   let p=Q.findIndex((r,k)=>k>=j&&r[j][0]);if(p<0)throw Error("pivot minor zero");
   if(p!==j){[Q[p],Q[j]]=[Q[j],Q[p]];det=rn(det);}
   let z=Q[j][j];det=rm(det,z);
   for(let k=j+1;k<Q.length;k++){let v=rrat(Q[k][j],z);for(let i=j;i<Q.length;i++)Q[k][i]=rs(Q[k][i],rm(v,Q[j][i]));}
 }
 if(det[1]!==1n)throw Error("not integer pivot minor");
 return {idx:basis.map(a=>a.j),det:absb(det[0])};
}
function winda(edge,X){
 const [p,q,s]=edge.a;
 // Recover the actual three named types from the actual edge slot occurrences, not just signed aggregate.
 let facts=edge.slots.map(([j,e])=>{let z=X[j],w=Zs(Y1,z);return e===0?z:e===1?Zv(w):Zm(Zn(w),Zv(z));});
 if(facts.some(a=>a[1][0]<=0n))throw Error("nonpositive edge angle");
 let B=[Y1];for(let f of facts)B.push(Zm(B.at(-1),f));let winding=null;
 for(let z=-24;z<=24;z++)if(z){
  let side=B.map(([u,v])=>Si(v,Mi(u,pt(BigInt(z)*D))));
  if(side.some(a=>a[0]*a[1]<=0n))continue;
  winding=side.slice(1).filter((a,k)=>side[k][1]<0n&&a[0]>0n).length;break;
 }
 if(winding!==1)throw Error("actual edge winding "+winding);
}

function cuspTranslation(steps,X){
 const coord=(j,v,a)=>{
  if(v===0)return [null,Y0,Y1,X[j]][a];
  if(a===0)return Y0;
  let r=[null,Y0,Y1,X[j]];return Zv(Zs(r[a],r[v]));
 };
 let A=Y1,B=Y0;
 for(const [j,v,f,k,w,a,b,ap,bp] of steps){
  const u=coord(j,v,a),d=Zs(coord(j,v,b),u),l=coord(k,w,ap),e=Zs(coord(k,w,bp),l);
  let C=Zm(d,Zv(e)),D0=Zs(u,Zm(C,l));
  B=Zi(B,Zm(A,D0));A=Zm(A,C);
 }
 if(B.every(a=>a[0]*a[1]<=0n)||maxb(B.map(a=>a[0]*a[1]>0n?minb(a.map(absb)):0n))<=D)throw Error("true cusp translation lower bound");
 return mag(maxb(B.map(a=>a[0]*a[1]>0n?minb(a.map(absb)):0n)));
}

function certify(M,cn){
 const N=cn.length,Yc=cn.map(toZI),box=Yc.map(a=>a.map(x=>[x[0]-rN,x[1]+rN]));
 if(box.some(a=>a[1][0]<=0n))throw Error("negative shape box");
 const {idx,det}=rankRows(M.out);if(idx.length!==N)throw Error("rank not shape dimension");
 const R=idx.map(i=>M.out[i].a),D0=Yc.map(a=>a.map(x=>rt(x[0],D))),one=D0.map(a=>qs(q1,a));
 const lg=R.map(([p,q])=>D0.map((a,k)=>qs(qm([rt(BigInt(p[k])),rt(0n)],qv(a)),qm([rt(BigInt(q[k])),rt(0n)],qv(one[k])))));
 const in0=inverse(lg);
 // Round the exact inverse of the logarithmic Jacobian; actual root contraction is checked with the derivative of the unlogged monomial equations.
 const Y=in0.map(a=>a.map(z=>toZI(z.map(([n,d])=>flo(n*fac,d)))));
 const dfs=(b)=>{
  const f0=R.map(a=>evalmono(a,b));
  return R.map(([p,q],j)=>b.map((v,k)=>Zm(f0[j],Zs(scalar(Zv(v),p[k]),scalar(Zv(Zs(Y1,v)),q[k])))));
 };
 const P=matrix(Y,dfs(box)),F0=R.map(a=>[Zs(evalmono(a,Yc),Y1)]);
 const Q=maxb(P.map((r,i)=>r.reduce((s,a,j)=>s+norm1(Zs(i===j?Y1:Y0,a)),0n)));
 const res=maxb(matrix(Y,F0).map(r=>normI(r[0])));
 if(Q*15000n>=D||res*50000000000n>=D)throw Error("displayed sharp bounds");
 if(Q>=D||res+cei(Q*rN,D)>=rN)throw Error("failed contraction "+mag(Q)+"/"+mag(res));
 // Exact rational dependence implies each remaining Laurent monomial is a 2*det-root of unity.
 // A box wholly within 1/det of 1 distinguishes it from every other such root.
 let ren=0n;for(let a of M.out){
  let u=norm1(Zs(evalmono(a.a,box),Y1));if(u*det>=D)throw Error("dependent product margin");
  if(u>ren)ren=u;if(u*400000n>=D)throw Error("displayed dependence bound");if(a.type==="edge")winda(a,box);
 }
 const trans=M.path.map(a=>cuspTranslation(a,box));
 return {det:String(det),rank:idx.length,rows:M.out.length,Q:mag(Q),res:mag(res),depend:mag(ren),cusp:M.cu,translations:trans};
}
const tasks=[[1,null,[1,1]],[1,null,[0,1]],[1,null,[1,0]],[1,[0,1],[1,1]],[2,[0,-1],[1,-1]]];
const centers=[[[-191487883952,508851778832],[647798871262,1721433237247],[647798871262,1721433237247],[-191487883952,508851778832],[-771844506346,1115142508041],[419643377606,606290729207],[-771844506346,1115142508041],[419643377606,606290729207]],[[879027936239,1386697752530],[879027936239,1386697752530],[-120972063761,1386697752530],[62435102919,715690996786],[62435102919,715690996786],[-120972063761,1386697752530],[347810384780,1028852254137],[-294877256151,872271625461],[347810384780,1028852254137],[-294877256151,872271625461]],[[395705721779,622637082170],[395705721779,622637082170],[272947203589,1144006787939],[-197322874967,827041660109],[-197322874967,827041660109],[272947203589,1144006787939],[130840761056,781119646085],[-208588556443,1245274164340],[130840761056,781119646085],[-208588556443,1245274164340]],[[243847853011,1357468488437],[243847853011,1357468488437],[-107145802214,1140137072209],[81703822808,869409303953],[81703822808,869409303953],[-107145802214,1140137072209],[148487241346,1087345801821],[-123290451475,902834166768],[148487241346,1087345801821],[-123290451475,902834166768],[1243847853011,1357468488437]],[[191510858793,770167566279],[191510858793,770167566279],[-133344627567,940894702789],[147658064088,1041891922159],[147658064088,1041891922159],[-133344627567,940894702789],[-59238503100,1149974866893],[44676225188,867282821571],[-59238503100,1149974866893],[44676225188,867282821571],[408049688396,382624234996]]];
for(let k=0;k<tasks.length;k++){
 const [q,f,o]=tasks[k],Z0=layerFill([q,0,0],f,o),Z=k===0?twozero(Z0):Z0,M=rels(Z);
 const ans=certify(M,centers[k].map(x=>x.map(BigInt)));console.log({meridian:Z.actualSlope,certificate:ans});
}
~~~
