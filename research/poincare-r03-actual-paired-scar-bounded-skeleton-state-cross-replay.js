"use strict";

function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(s=>[x,...s])):[[]];}
const TYPES=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
function faceCycles(R,E){
 let S=new Uint8Array(R.length),L=[];
 for(let i=0;i<R.length;i++)if(!S[i]){let n=0,j=i;while(!S[j]){++n;S[j]=1;j=R[E[j]];}L.push(n);}
 return L;
}
function* comp(total,n){
 if(n===1){yield [total];return;}
 for(let i=0;i<=total;i++)for(const a of comp(total-i,n-1))yield [i,...a];
}
function skeletons(){
 const group=[],counts={e:0,orders:0,planar:0,cores:0};
 for(let n=3;n<=6;n++)for(const G of comp(n,6)){
  const V=[[],[],[],[]],D=[],E=[],types=[],part=[],Q=[0,1,2,3];
  function root(x){return Q[x]===x?x:(Q[x]=root(Q[x]));}
  for(let t=0;t<6;t++){part[t]=[];
   for(let j=0;j<G[t];j++){
    const i=D.length,[a,b]=TYPES[t];D.push(a,b);E.push(i+1,i);V[a].push(i);V[b].push(i+1);types.push(t);part[t].push(i>>1);Q[root(a)]=root(b);
   }
  }
  if(new Set(Q.map((_,i)=>root(i))).size!==1)continue;
  ++counts.e;
  const P=V.map(([a,...u])=>perms(u).map(r=>[a,...r]));
  const lab=part.map(u=>perms(u)),can=new Map(),R=[];
  function normalize(){
   let min=null,minr=null;const s=new Int32Array(n);
   function rec(j){
    if(j===6){const Z=[];for(let i=0;i<n;i++)for(let k=0;k<2;k++){const old=R[2*i+k];Z[2*s[i]+k]=2*s[old>>1]+(old&1);}
     const t=Z.join(",");if(min===null||t<min){min=t;minr=Z;}return;}
    for(const u of lab[j]){for(let i=0;i<u.length;i++)s[part[j][i]]=u[i];rec(j+1);}
   }rec(0);return [min,minr];
  }
  function go(i){
   if(i===4){++counts.orders;const L=faceCycles(R,E);
    if(L.length!==n-2||L.some(x=>x<3))return;
    ++counts.planar;
    const [k,Z]=normalize();
    if(!can.has(k))can.set(k,{V,D,E,types,R:Z,G});return;
   }
   for(const r of P[i]){for(let j=0;j<r.length;j++)R[r[j]]=r[(j+1)%r.length];go(i+1);}
  }go(0);group.push(...can.values());counts.cores+=can.size;
 }
 return {group,counts};
}

const name=["x","X","y","Y"],num=Object.fromEntries(name.map((s,i)=>[s,i]));
const pairId=Array.from({length:4},()=>[]);for(let i=0;i<TYPES.length;i++){const [a,b]=TYPES[i];pairId[a][b]=pairId[b][a]=i;}
function profile(w){
 const n=w.length,d=new Uint8Array(6);
 for(let i=0;i<n;i++){const a=num[w[i]]^1,b=num[w[(i+1)%n]];if(a===b)throw Error("loops excluded");++d[pairId[a][b]];}
 return [...d].join(",");
}
function isMin(P,D){
 for(let x=0;x<4;x++)for(let m=0;m<16;m++)if(((m>>x)&1)&&!((m>>(x^1))&1)){
  let c=0;for(let i=0;i<6;i++){const [a,b]=TYPES[i];if(((m>>a)&1)!==((m>>b)&1))c+=P[i];}
  if(c<D[x])return false;
 }
 return true;
}
const inv=x=>x===x.toLowerCase()?x.toUpperCase():x.toLowerCase();
const inverse=w=>[...w].reverse().map(inv).join("");
function canonical(w){let t=w;for(const s of [w,inverse(w)])for(let j=1;j<s.length;j++){const b=s.slice(j)+s.slice(0,j);if(b<t)t=b;}const s=inverse(w);return s<t?s:t;}
function canonState(w,R){
 const n=w.length,b=canonical(w);let t=null;
 for(let j=0;j<n;j++)for(let f=0;f<2;f++){
  let s="";for(let i=0;i<n;i++){const z=w[(j+(f?-i:i)+n)%n];s+=f?inv(z):z;}
  if(s!==b)continue;
  const P=[],T=[];
  for(let k=0;k<n;k++){const l=(f?j-k:k-j)+n,i=l%n;P[2*k]=2*i+f;P[2*k+1]=2*i+(f^1);}
  for(let i=0;i<R.length;i++)T[P[i]]=P[R[i]];
  const q=T.join(",");if(t===null||q<t)t=q;
 }return [b,t];
}
function generate(cores,lengths,targets,on){
 const stat={sizes:0,possible:0,primitiveMin:0,matchAttempts:0,cycles:0,found:0};
 const wanted=new Map();if(targets)for(const w of targets){let P=profile(w);if(!wanted.has(w.length))wanted.set(w.length,new Set());wanted.get(w.length).add(P);}
 for(const n of lengths)for(const {D:old,R:S,types} of cores){
  const e=types.length;if(n<e)continue;
  for(const L of comp(n-e,e)){
   ++stat.sizes;
   const D=[0,0,0,0],P=[0,0,0,0,0,0];
   for(let k=0;k<e;k++){D[old[k<<1]]+=L[k]+1;D[old[(k<<1)^1]]+=L[k]+1;P[types[k]]+=L[k]+1;}
   if(D[0]!==D[1]||D[2]!==D[3])continue;++stat.possible;
   if(targets&&!wanted.get(n)?.has(P.join(",")))continue;
   if(!isMin(P,D))continue;++stat.primitiveMin;
   const V=[],R=[],B=[],start=Array(4).fill(-1);
   let t=0;
   for(let j=0;j<e;j++){
    const a=2*j,b=a^1,p=L[j]+1,U=[],W=[];
    for(let k=0;k<p;k++){U.push(t);W.push(t+1);V.push(old[a],old[b]);start[old[a]]=t;start[old[b]]=t+1;t+=2;}
    B[a]=U;B[b]=W.reverse();
   }
   for(let j=0;j<2*e;j++){const A=B[j];for(let i=0;i<A.length-1;i++)R[A[i]]=A[i+1];R[A.at(-1)]=B[S[j]][0];}
   const P4=[];
   for(let i=0;i<4;i++){const T=[];let j=start[i];do{T.push(j);j=R[j];}while(j!==start[i]);P4.push(T);}
   function scar(g,a,tw,J){
    const P=P4[2*g],Q=P4[2*g+1],d=P.length;
    for(let k=0;k<d;k++){const j=(a+(tw?k:-k)+d)%d;J[P[k]]=Q[j];J[Q[j]]=P[k];}
   }
   const J=new Uint16Array(2*n),mark=new Uint32Array(2*n);let stamp=0;
   for(let a=0;a<D[0];a++){
    scar(0,a,1,J);
    for(let b=0;b<D[2];b++)for(let tw=0;tw<2;tw++){
     ++stat.matchAttempts;scar(1,b,tw,J);++stamp;
     let d=0,j=0,w="";
     while(mark[d]!==stamp){mark[d]=stamp;mark[J[d]]=stamp;w+=name[V[d]];d=J[d]^1;++j;}
     if(j!==n||d!==0)continue;
     ++stat.cycles;
     const k=canonical(w);
     if(targets&&!targets.has(k))continue;
     ++stat.found;
     const I=[],M=[];d=0;
     for(let i=0;i<n;i++){I[d]=2*i;I[J[d]]=2*i+1;d=J[d]^1;}
     for(let i=0;i<2*n;i++)M[I[i]]=I[R[i]];
     on(w,M);
    }
   }
  }
 }
 return stat;
}

function planarPaired(w,on){
 const n=w.length,nd=2*n,types=[],vert=[],positive=[],E=[],chi=[0,0];
 for(let k=0;k<n;k++){const c=w[k],g=Number(c.toLowerCase()==="y"),neg=Number(c!==c.toLowerCase());types[k]=g;vert.push(2*g+neg,2*g+(neg^1));positive[k]=2*k+neg;chi[1-g]^=1;const z=2*((k+1)%n);E[2*k+1]=z;E[z]=2*k+1;}
 // Start near a cyclic boundary of long blocks, insert sequentially.
 let start=0;for(let i=0;i<n;i++)if(types[i]!==types[(i+n-1)%n]&&types[(i+1)%n]===types[i]){start=i;break;}
 const perm=Array.from({length:n},(_,k)=>(k+start)%n);
 const present=new Uint8Array(n),states=[];
 for(let d=0;d<n;d++){
  present[perm[d]]=1;const use=new Uint8Array(nd),active=[],D=[0,0,0,0],P=[0,1,2,3];let C=4;
  function root(x){while(P[x]!==x)x=P[x];return x}
  for(let j=0;j<nd;j++)if(present[j>>1]&&present[E[j]>>1]){use[j]=1;active.push(j);D[vert[j]]=1;if(j<E[j]){const x=root(vert[j]),y=root(vert[E[j]]);if(x!==y){--C;P[x]=y;}}}
  const free=D.reduce((a,b)=>a+(1-b),0);states.push({use,active,expect:2*C-4+active.length/2-free});
 }
 const list=[[],[]],R=new Int32Array(nd),M=new Int32Array(nd),visited=new Int32Array(nd),sr=Array(8).fill(0);let steps=0,leaves=0,stop=false;
 function genusZero({use,active,expect}){
  const starts=sr.fill(-1);
  for(let g=0;g<2;g++){
   const P=list[g];for(let i=0;i<P.length;i++){
    const a=P[i],b=a^1;
    if(use[a]){const c=2*g;if(starts[c]<0){starts[c]=a;starts[c+4]=a;}else{R[starts[c+4]]=a;starts[c+4]=a;}}
    if(use[b]){const c=2*g+1;if(starts[c]<0){starts[c]=b;starts[c+4]=b;}else{if(chi[g])R[starts[c+4]]=b;else R[b]=starts[c+4];starts[c+4]=b;}}
   }
   const a=2*g,b=a+1;if(starts[a]>=0)R[starts[a+4]]=starts[a];if(starts[b]>=0){if(chi[g])R[starts[b+4]]=starts[b];else R[starts[b]]=starts[b+4];}
  }
  let F=0;
  for(const a of active){if(visited[a]===steps)continue;++F;let j=a;while(visited[j]!==steps){visited[j]=steps;j=R[E[j]]}}
  return F===expect;
 }
 function rec(d){
  if(d===n){++leaves;stop=!!on({rotation:Array.from(R),edge:E,vert,chi,positive});return;}
  const k=perm[d],L=list[types[k]],a=positive[k],len=L.length;
  if(!len){L.push(a);++steps;if(genusZero(states[d]))rec(d+1);L.pop();return;}
  for(let i=1;i<=len&&!stop;i++){L.splice(i,0,a);++steps;if(genusZero(states[d]))rec(d+1);L.splice(i,1);}
 }
 rec(0);return {steps,leaves};
}

const TARGETS={"15":["XXYXXYXXyyy","XXYXXYXyyxxYYXy","XXYXXyXYYxxyyXY","XXYXXyxYxxyy","XXYXXyyxxYxy","XXYXYxYxyxxYXyy","XXYXyxYYXyxxYY","XXYXyxxYxxyy","XXYXyxxyXYXXyyy","XXYXyyXXYYxyy","XXYXyyxxYYXyXXy","XXYXyyyxxYYYXyy","XXYYXXYYXXyyy","XXYYXXYYxyyxxy","XXYYXXyxxyyxYY","XXYYXXyyy","XXYYXYxyXXYxyy","XXYYXyXXYYxyy","XXYYXyxxYxyxyXy","XXYYXyyxxy","XXYYXyyyXXYYxyy","XXYYXyyyxxYYYXy","XXYYYXXyXXy","XXYYYXXyXYxxYXy","XXYYYXXyy","XXYYYXXyyXXyy","XXYYYXXyyyy","XXYYYXyyXXYYxyy","XXYYYYXXyyy","XXYYYYXXyyyyy","XXYYYYYXXyyyy","XXYYxYXyyxyy","XXYYxYYXYXyyxyy","XXYYxYYXyXyyxyy","XXYYxYYXyxyy","XXYYxxYxyXYYxy","XXYYxxyXYYxyXY","XXYYxxyxYXXy","XXYYxyXXYxyXyy","XXYxxYXyyxYYxy","XXYxxYYXyy","XXYxxYYxyyXXyy","XXYxxyXYYXyyxY","XXYxxyyxYY","XXYxyXYYxyXYxy","XXYxyXYxyyXYxy","XXYxyyXYYXyxxY","XXyXXyXYYxxyyXY","XXyXYXYxYxxyyxY","XXyXYYXXyyxYY","XXyXYYYxxyyyXYY","XXyXYxyyXYxxyy","XXyxYXYYXXyyxY","XXyxYXyxYYXyxY","XXyxYXyyxYXyxY","XXyxYYXXyyXyxY","XXyxYYXyyXYxxy","XXyxYYxxyxyXyXY","XXyyXXyyxYYxxY","XXyyXYXXyyxYY","XXyyXYYYXXyyxYY","XXyyXYYYxxyyyXY","XXyyXYYxxY","XXyyxYYXXyyyXYY","XXyyxyXYYxYY","XXyyxyyXYXYYxYY","XXyyxyyXYxYY","XXyyxyyXyXYYxYY"],"17":["XXYXXYXXYXXyyyy","XXYXXYXyyxxYYXy","XXYXXyXXYXXyy","XXYXXyXXYYXXy","XXYXXyXYYxxyyXY","XXYXXyxYxxyy","XXYXXyxYxxyyxxYxy","XXYXXyxxYYxxy","XXYXXyyxxYxy","XXYXYxYYxyxxYXyyy","XXYXYxYxyxxYXyy","XXYXyxYYXyxxYY","XXYXyxxYxxyXYXXyy","XXYXyxxYxxyy","XXYXyxxyXYXXyyy","XXYXyxxyXYXXyyyyy","XXYXyyXXYYxyy","XXYXyyXYXXyyXYXyy","XXYXyyxxYYXyXXy","XXYXyyxxYYxYxyxyy","XXYXyyyXYXXyyXXyy","XXYXyyyxxYYYXyy","XXYYXXYYXXyXYYYXy","XXYYXXYYXXyyy","XXYYXXYYXXyyyyy","XXYYXXYYxyyxxy","XXYYXXyxxYxxy","XXYYXXyxxyyxYY","XXYYXXyyy","XXYYXYXyXyyxxYxyy","XXYYXYxyXXYxyy","XXYYXyXXYYxyy","XXYYXyXYYXXyXYYXy","XXYYXyxxYxyxyXy","XXYYXyxxyXXYxxyy","XXYYXyyxxYXXyxxy","XXYYXyyxxy","XXYYXyyyXXYYYxyyy","XXYYXyyyXXYYxyy","XXYYXyyyxxYYYXy","XXYYYXXyXYxxYXy","XXYYYXXyy","XXYYYXXyyXXyy","XXYYYXXyyyy","XXYYYXyxxYxyyxyXy","XXYYYXyyXXYYYxyyy","XXYYYXyyXXYYxyy","XXYYYYXXyXXyXXy","XXYYYYXXyyy","XXYYYYXXyyyyy","XXYYYYYXXyXYxxYXy","XXYYYYYXXyyXXyy","XXYYYYYXXyyxYYxyy","XXYYYYYXXyyyy","XXYYYYYXXyyyyyy","XXYYYYYYXXyyyyy","XXYYxYXyyxyy","XXYYxYYXYXyyxyy","XXYYxYYXyXyyxyy","XXYYxYYXyxyy","XXYYxxYxyXYYxy","XXYYxxyXXYxxYXyy","XXYYxxyXYYxyXY","XXYYxxyxYXXy","XXYYxxyyxYXXYxxy","XXYYxyXXYxyXyy","XXYYxyyxYYXXyyyyy","XXYxxYXXyxxYYXyy","XXYxxYXXyyXYYxxy","XXYxxYXyyxYYxy","XXYxxYYXyy","XXYxxYYxyyXXyy","XXYxxyXXyxYYxxyy","XXYxxyXYYXyyxY","XXYxxyyXYYXXyxxy","XXYxxyyxYY","XXYxyXYYxyXYxy","XXYxyXYxyyXYxy","XXYxyyXYYXyxxY","XXyXXyXYYxxyyXY","XXyXYXYxYxxyyxY","XXyXYYXXyyxYY","XXyXYYXYxYxxyyyxY","XXyXYYYxxyyyXYY","XXyXYYxxyyxyxYxYY","XXyXYxyyXYxxyy","XXyxYXYYXXyyxY","XXyxYXyxYYXyxY","XXyxYXyyxYXyxY","XXyxYYXXyyXyxY","XXyxYYXyyXYxxy","XXyxYYYxxyxyXyyXY","XXyxYYxxyxyXyXY","XXyyXXyyxYYxxY","XXyyXYXXyyxYY","XXyyXYYYXXyyxYY","XXyyXYYYXXyyyxYYY","XXyyXYYYxxyyyXY","XXyyXYYxxY","XXyyXyXYXYYxxyxYY","XXyyxYYXXyyyXYY","XXyyxyXYYxYY","XXyyxyyXYXYYxYY","XXyyxyyXYxYY","XXyyxyyXyXYYxYY","XXyyyXYYXXyyyxYYY"],"19":["XXYXXYXXYXXyyyy","XXYXXYXXYXyyXXYYxyy","XXYXXYXXyyxYYXXyyXY","XXYXXYXXyyy","XXYXXYXyyxxYYXy","XXYXXYXyyyXXYYYxyyy","XXYXXyXXYXXyy","XXYXXyXXYXyyXXYYxyy","XXYXXyXXYYXXy","XXYXXyXXYYxxyxxYxy","XXYXXyXXYYxyyXXYYXy","XXYXXyXXYxyxxYxxyy","XXYXXyXYYXXyyxYYXXy","XXYXXyXYYxxyyXY","XXYXXyXYxxyxxYxxyy","XXYXXyxYxxyy","XXYXXyxYxxyyxxYxy","XXYXXyxxYYXXyxYxxy","XXYXXyxxYYxxy","XXYXXyxxYxyXXYYxxy","XXYXXyyxYYXXyyXYXXy","XXYXXyyxxYYxxyy","XXYXXyyxxYxxyxYXXy","XXYXXyyxxYxy","XXYXXyyyxYYYXXyyyXY","XXYXYxYYYxyxxYXyyyy","XXYXYxYYxyxxYXyyy","XXYXYxYxyxxYXyy","XXYXYxyXXYXyyyXXYxy","XXYXyXYxyyXYxyxxyy","XXYXyXyxxYYxyXXYXyy","XXYXyxYYXyxxYY","XXYXyxxYYXXYxyyxYY","XXYXyxxYYXXyxxYxxy","XXYXyxxYYxxyXYXXyyy","XXYXyxxYxxyXYXXyy","XXYXyxxYxxyy","XXYXyxxyXYXXyyy","XXYXyxxyXYXXyyyyy","XXYXyyXXYYxyy","XXYXyyXXYxyXXYxYYxy","XXYXyyXYXXyyXYXyy","XXYXyyxxYYXyXXy","XXYXyyxxYYxYxyxyy","XXYXyyyXXYxyXYXyxxy","XXYXyyyXYXXyyXXyy","XXYXyyyxxYYYXyy","XXYYXXYYXXyXYYYXy","XXYYXXYYXXyyyyy","XXYYXXYYXyyxxyyxxy","XXYYXXYYxyyxxy","XXYYXXYxxyyxxyyxYY","XXYYXXyxYxxyyyxxYxy","XXYYXXyxxYxxy","XXYYXXyxxyyxYY","XXYYXXyyxxYxxyy","XXYYXXyyy","XXYYXYXyXyyxxYxyy","XXYYXYYxyyXXYYxyxyy","XXYYXYxyXXYxyXyxyy","XXYYXYxyyXXYYXyxxy","XXYYXyXXYYxyy","XXYYXyXXYxyyxxYXYXy","XXYYXyXXYxyyxyXXYxy","XXYYXyXXyXXyXXYYxyy","XXYYXyXYYXXyXYYXy","XXYYXyXYxyXXYxyXYxy","XXYYXyxxYxyxyXy","XXYYXyxxyXXYxxyy","XXYYXyyxxYXXyxxy","XXYYXyyxxy","XXYYXyyyXXYYYxyyy","XXYYXyyyXXYYxyy","XXYYXyyyxxYYYXy","XXYYYXXYYYXXyyyyy","XXYYYXXyXXy","XXYYYXXyXYxxYXy","XXYYYXXyy","XXYYYXXyyyy","XXYYYXyXXYxxYXyXYxy","XXYYYXyXXYxyXyXXYxy","XXYYYXyXXyXXYYYxyyy","XXYYYXyxxYxyyxyXy","XXYYYXyyXXYYYxyyy","XXYYYXyyXXYYxyy","XXYYYXyyyyXXYYYxyyy","XXYYYYXXyXXyXXy","XXYYYYXXyyy","XXYYYYXXyyyyy","XXYYYYXyxxYxyyyxyXy","XXYYYYXyyyXXYYYxyyy","XXYYYYYXXyXYxxYXy","XXYYYYYXXyyXXyy","XXYYYYYXXyyxYYxyy","XXYYYYYXXyyyXXyyy","XXYYYYYXXyyyy","XXYYYYYXXyyyyyy","XXYYYYYYXXyyyyy","XXYYYYYYXXyyyyyyy","XXYYYYYYYXXyyxYYxyy","XXYYYYYYYXXyyyyyy","XXYYYxYYYXYXyyyxyyy","XXYYYxYYYXyXyyyxyyy","XXYYxYXYxyXXYxyXyy","XXYYxYXyyxyy","XXYYxYYXYXyyxyy","XXYYxYYXyXyyxyy","XXYYxYYXyxyy","XXYYxYxyxyyXYYxYxyy","XXYYxYxyyXXYYxyyXyy","XXYYxxYXyyXYYxxYxy","XXYYxxYXyyXYYxyy","XXYYxxYxyXYYxy","XXYYxxYxyXYYxyXYXy","XXYYxxyXXYxxYXyy","XXYYxxyXYXXYYxyyxY","XXYYxxyXYXXyxxYxxy","XXYYxxyXYYxyXY","XXYYxxyxYXXy","XXYYxxyxYxyXYYxyXY","XXYYxxyyXYYxyyxY","XXYYxxyyxYXXYxxy","XXYYxyXyyXXYxxYXyy","XXYYxyxyyXYYxYxyxyy","XXYYxyyXYYXyxxyy","XXYYxyyXYYXyyxxy","XXYYxyyxYYXXyyyyy","XXYYxyyxYYXXyyyyyyy","XXYxxYXXyxxYYXyy","XXYxxYXXyyXYYxxy","XXYxxYXyyxYYxy","XXYxxYYXyy","XXYxxYYXyyXYYxyy","XXYxxYYxxYYXyyXXyy","XXYxxYYxyyXXyy","XXYxxyXXyxYYxxyy","XXYxxyXYYXyyxY","XXYxxyxYYYxxyXYxyxY","XXYxxyyXYYXXyxxy","XXYxxyyXYYxyyxYY","XXYxxyyxYY","XXYxxyyxyXYYxxyyxY","XXYxyXXYxyyXYxyyxY","XXYxyXXYxyyxYXyyxY","XXYxyXXyxYYXyxYYxy","XXYxyXXyxYYxyXYYxy","XXYxyXYXyyXXYxyXYxy","XXYxyXYYxyXYxy","XXYxyXYxyyXYxy","XXYxyyXYYXyxxY","XXYxyyXYxyyxYXXyxY","XXYxyyxYXyyxYXXyxY","XXyXXyXXyXYYXXyyxYY","XXyXXyXYYYXXyyyxYYY","XXyXXyXYYxxyyXY","XXyXYXYxYxxyyxY","XXyXYXYxxyyxYXXyXYY","XXyXYXyxYYXyxYxxYY","XXyXYYXXyxYXXyxyyxY","XXyXYYXXyyxYY","XXyXYYXYxYxxyyyxY","XXyXYYYXXyxYXXyXyxY","XXyXYYYXXyxYXyXYxxY","XXyXYYYXYxYxxyyyyxY","XXyXYYYxxyyyXYY","XXyXYYxxyyxyxYxYY","XXyXYxxyyXXyxYYxyy","XXyXYxyyXYxxyy","XXyxYXXyxYYXyxYYxy","XXyxYXXyxYYxyXYYxy","XXyxYXXyyXYXXyxYYxY","XXyxYXXyyyXYXXyxYXY","XXyxYXYYXXyyxyXyxY","XXyxYXYxYYXXyyXyxY","XXyxYXyXYYXXyxYXyxY","XXyxYXyxYXXyyXYXyxY","XXyxYXyxYYXyxY","XXyxYXyyxYXyxY","XXyxYYXyyXYxxy","XXyxYYYYxxyxyXyyyXY","XXyxYYYxxyxyXyyXY","XXyxYYxxyXyXYXXyyXY","XXyxYYxxyxyXyXY","XXyxYYxxyyXYxYYxxy","XXyxYYxyyXYYxxyy","XXyyXXyyXYYxxYYxxY","XXyyXXyyxYYxxY","XXyyXYXXyyxYY","XXyyXYYYXXyyxYY","XXyyXYYYXXyyyxYYY","XXyyXYYYxxyyyXY","XXyyXYYxxY","XXyyXyXYXYYxxyxYY","XXyyXyyxYYXXyyxYxYY","XXyyxYYXXyyyXYY","XXyyxYYXYYXXyyxyxYY","XXyyxYYXyyXYYxxY","XXyyxYxYYXyyxyxYxYY","XXyyxyXYYxYY","XXyyxyxYxYYXyyxyxYY","XXyyxyyXYXYYxYY","XXyyxyyXYxYY","XXyyxyyXyXYYxYY","XXyyyXYYXXyyyxYYY","XXyyyXYYYYXXyyyxYYY","XXyyyxYYYXXyyyyXYYY","XXyyyxyyyXYXYYYxYYY","XXyyyxyyyXyXYYYxYYY"]};
function run(){
 const C=skeletons(),expect={15:[68,136],17:[106,212],19:[208,416]},out={};
 if(C.counts.cores!==115)throw Error("unexpected named spherical cores");
 for(const n of [15,17,19]){
  const T=new Set(TARGETS[n]),before={},after={};
  function add(Z,w,r){const [k,v]=canonState(w,r);(Z[k]??=new Set()).add(v);}
  for(const w of T)planarPaired(w,s=>{add(before,w,s.rotation);return false;});
  const len=[...new Set([...T].map(w=>w.length))].sort((a,b)=>a-b);
  const state=generate(C.group,len,T,(w,r)=>add(after,w,r));
  for(const w of T){
   const A=[...(before[w]??[])].sort(),B=[...(after[w]??[])].sort();
   if(JSON.stringify(A)!==JSON.stringify(B))throw Error("exact canonical state mismatch: "+w);
  }
  const count=Object.values(after).reduce((n,z)=>n+z.size,0);
  if(Object.keys(after).length!==expect[n][0]||count!==expect[n][1])throw Error("unexpected exact paired-state census");
  out[n]={keys:Object.keys(after).length,count,len,state};
 }
 return {cores:C.counts,coreEdgeSizes:C.group.reduce((s,x)=>(s[x.types.length]=(s[x.types.length]??0)+1,s),{}),out};
}
module.exports={run};
