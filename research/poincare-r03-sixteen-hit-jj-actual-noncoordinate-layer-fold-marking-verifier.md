# Exact standalone J,J fold, layer, and surviving original markings

This executable companion replays the physical true-arrow certificates of the [five marked noncoordinate (J,J) restorations](poincare-r03-sixteen-hit-jj-six-normal-forms-and-five-actual-marked-noncoordinate-restorations.md). It reads no external state and uses exact Gaussian integer sign tests and literal integer planar coordinates for each proof comparison. The three original octahedra, their deck faces, the six original surviving cusp paths in each true chart, and the actual degree-two simplification are jointly checked.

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


const cases=[
 [1,null,[1,1],[1,-1],8],
 [1,null,[0,1],[-2,-1],10],
 [1,null,[1,0],[1,2],10],
 [1,[0,1],[1,1],[3,1],11],
 [2,[0,-1],[1,-1],[3,-1],11]
];
const Hmode=[
 [
 [[7,0],[[0,2],[1,0]],["72 41 72 41 73 60 83 110 62","72 42 51 103 91 112 82 91 110 62"]],
 [[8,1],[],["80 63 50 93","80 61 112"]],
 [[4,3],[],["42 50 93 80 62 70","42 50 91 113 100 53"]]
 ],
 [
 [[1,2],[],["10 72 41 72 40 23 11 83 110 62 71","10 72 42 51 103 91 112 81"]],
 [[8,1],[],["80 63 50 93","80 61 112"]],
 [[4,3],[],["42 50 93 80 62 70","40 20 100 53"]]
 ],
 [
 [[1,0],[],["11 72 41 72 40 21 83 110 62 71","11 72 42 51 103 91 112 81 23"]],
 [[8,1],[],["80 63 50 93","80 61 112"]],
 [[4,3],[],["42 50 93 81 20","40 23 11 70"]]
 ]
];
const Lp=w=>[o,z,w,o],eq2=(A,B)=>norm(A)===norm(B)||norm(A.map(ng))===norm(B);
const cps=[[S,[[-1,-3],[3,-1]]],[Lp([2,1]),[[-1,-1],[-1,1]]],[Lp([1,1]),[[1,-2],[-2,-1]]]];
for(const [k,[d,l,f,m,N]] of cases.entries()){
 let ds=[d,0,0],Z=layerFill(ds,l,f);if(k===0)Z=twozero(Z);
 err(eqm(m,Z.actualSlope)&&Z.Q.filter(Boolean).length===N,"exact actual filling branch");
 const {node,Q,byOct,DK}=decomposition(ds),labels=Hmode[k===0?0:d];
 for(let c=0;c<3;c++){
  const [g,ts]=cps[c], {k:A0,A,p}=seen.get(co(g)),E0=mt(g,iv(A),iv(R[A0].g)),
        [bd,pre,ws]=labels[c], j0=byOct[A0].find(j=>node[j].vs.includes(p[0]));
  let j=j0,v=node[j].vs.indexOf(p[0]),E=E0;
  if(!pre.length){j=bd[0];v=bd[1];err(node[j].j===A0&&node[j].vs[v]===p[0],"unmoved real cusp base");}
  for(const [a,f] of pre){err(a===j&&f!==v,"true old cusp registration track");const q=Q[j][f];E=mm(E,DK[j][f]);j=q.j;v=q.p[v];}
  err(norm([j,v])===norm(bd)&&co(E)===co(I),"genuine cusp anchor");
  for(let u=0;u<2;u++){
   let j=bd[0],v=bd[1],H=I;
   for(const z of ws[u].split(" ")){const a=Number(z.slice(0,-1)),f=Number(z.at(-1));const r=Q[j][f];err(j===a&&f!==v&&Z.Q[j]&&norm(Z.Q[j][f])===norm(r),"physical unchanged old cusp arc");
    H=mm(H,DK[j][f]);j=r.j;v=r.p[v];
   }
   err(norm([j,v])===norm(bd)&&eq2(mt(E,H,iv(E)),mt(g,T(ts[u]),iv(g))),"actual surviving original peripheral generator");
  }
 }
 console.log(m,N,"actual sleeve and all six surviving original peripheral paths verified");
}
~~~
