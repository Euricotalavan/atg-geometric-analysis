"use strict";
function red(w){let a=[];for(const x of w)if(a.at(-1)===inv(x))a.pop();else a.push(x);while(a.length>1&&a[0]===inv(a.at(-1)))a=a.slice(1,-1);return a.join("");}
const can=T=>T.map(canonical).sort().join("/");
const sg=(w,x)=>[...w].reduce((s,y)=>s+(y===x?1:y===inv(x)?-1:0),0);
const cnt=(w,x)=>[...w].filter(y=>y.toLowerCase()===x).length;
function gcd(x,y){return y?gcd(y,x%y):Math.abs(x)}
function lift(w,j){let a=[];for(const x of w){if(x.toLowerCase()==="y")a.push(j?(x==="y"?"r":"R"):(x==="y"?"q":"Q"));else{if(j&&x==="x")a.push("p");if(!j&&x==="X")a.push("P");j=1-j;}}return red(a);}
function* words(n,p=""){if(p.length===n){if(p[0]!==inv(p.at(-1)))yield p;return;}for(const a of "xXyY")if(!p||inv(p.at(-1))!==a)yield*words(n,p+a);}
function minimize(T,A){const L=[...A].flatMap(x=>[x,inv(x)]);const idx=Object.fromEntries(L.map((x,j)=>[x,j]));let n=T.reduce((n,w)=>n+w.length,0);
  outer:for(;;){const edge=T.flatMap(w=>[...w].map((x,j)=>[idx[inv(x)],idx[w[(j+1)%w.length]]]));for(const a of L){let i=idx[a],j=idx[inv(a)],d=edge.filter(e=>e.includes(i)).length;for(let m=0;m<(1<<L.length);m++){if(!((m>>i)&1)||((m>>j)&1))continue;const bit=x=>(m>>idx[x])&1;
   const cut=edge.filter(([u,v])=>((m>>u)&1)!==((m>>v)&1)).length;if(cut>=d)continue;
   const S=T.map(w=>red([...w].map(x=>x===a||x===inv(a)?x:(bit(x)?a:"")+x+(bit(inv(x))?inv(a):"")).join("")));
   const q=S.reduce((n,w)=>n+w.length,0);if(q!==n+cut-d)throw Error("length identity");T=S;n=q;continue outer;
  }}return T;}}
const iw=w=>[...w].reverse().map(inv).join("");
function sub(w,D){return red([...w].map(c=>D[c]??iw(D[inv(c)])).join(""))}
function normalize(w){
 let p=sg(w,"y"),q=-sg(w,"x");
 while(q){
  if(!p||Math.abs(p)>Math.abs(q)){w=sub(w,{x:"y",y:"x"});[p,q]=[q,p];continue;}
  const k=Math.trunc(q/p);
  w=sub(w,{x:"x",y:"y"+(k>=0?"x":"X").repeat(Math.abs(k))});q-=k*p;
 }
 if(p===-1)w=sub(w,{x:"X",y:"y"});
 else if(p!==1)throw Error("primitive degree required");
 if(sg(w,"x")!==0||Math.abs(sg(w,"y"))!==1)throw Error("normalization");
 return w;
}
function register(w){
 const H=new Map;let h=0,lo=Infinity,hi=-Infinity,Nlo=0,Nhi=0;
 for(const a of w){
  if(a==="x")++h;else if(a==="X")--h;else {
   H.set(h,(H.get(h)||0)+(a==="y"?1:-1));
   if(h<lo){lo=h;Nlo=1;}else if(h===lo)++Nlo;
   if(h>hi){hi=h;Nhi=1;}else if(h===hi)++Nhi;
  }
 }
 if(h!==0||!H.size)throw Error("bad normalized actual height");
 const nz=[...H].filter(([,v])=>v).map(([i])=>i),m=Math.min(...nz),n=Math.max(...nz);
 const a=Array.from({length:n-m+1},(_,j)=>H.get(m+j)||0);
 const skew=(n-m)%2===0&&a.every((v,j)=>v===a[n-m-j]*((-1)**((n-m)/2+j)));
 const P=a.map(v=>v*a.at(-1));
 const product=Array(2*P.length-1).fill(0);
 for(let i=0;i<P.length;i++)for(let j=0;j<P.length;j++)product[i+j]+=P[i]*P[j]*((-1)**j);
 if(product.some((v,j)=>j%2&&v))throw Error("odd norm coefficient");
 return {skew,fib:Nlo===1&&Nhi===1,genus:(hi-lo)/2,P,up:product.filter((_,j)=>j%2===0)};
}

function directSkew(w){
 const p=sg(w,"y"),q=-sg(w,"x"),m=Math.abs(p),Y=new Map();
 if(!m||gcd(p,q)!==1)throw Error("need primitive initial adapted row");
 let h=0,lo=0,hi=0;
 for(const c of w){if(c==="x")h+=p;else if(c==="X")h-=p;else{
  let d=1;if(c==="Y"){h-=q;d=-1;}Y.set(h,(Y.get(h)||0)+d);
  if(h<lo)lo=h;if(h>hi)hi=h;if(c==="y")h+=q;
 }}
 if(h)throw Error("nonclosed degree");
 const z=new Map(),A=[];
 for(let i=lo;i<=hi+m+1;i++){
  const a=(z.get(i-m)||0)+(Y.get(i)||0)-(Y.get(i-1)||0);
  if(a){if(i>hi-m+1)throw Error("nonzero Fox division tail");z.set(i,a);}
 }
 const S=[...z.keys()];
 if(!S.length)throw Error("Alexander polynomial zero at one");
 const a=Math.min(...S),b=Math.max(...S),n=b-a;
 if(n%2)return false;
 return Array.from({length:n+1},(_,j)=>(z.get(a+j)||0)===(z.get(b-j)||0)*((-1)**(n/2+j))).every(Boolean);
}
const rev=iw;
const swap=w=>sub(w,{x:"y",y:"x"});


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
     on(w,M,tw);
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
function prior(w){
 const p=sg(w,"y")&1,q=sg(w,"x")&1;
 if(p!==q)return w.length<15?w:null;
 for(const D of [{x:"x",y:"yx"},{x:"x",y:"yX"},{x:"x",y:"xy"},{x:"x",y:"Xy"},{x:"xy",y:"y"},{x:"xY",y:"y"},{x:"yx",y:"y"},{x:"Yx",y:"y"}]){
  const z=sub(w,D);if(z.length<15)return z;
 }
 return null;
}
const cache=new Map();
function closed(w,{rotation:R,edge:E,vert,chi,positive}){
 const n=w.length,X="xy",D=[sg(w,"y"),-sg(w,"x")];
 let nf=0,F=Array(2*n).fill(-1);for(let i=0;i<2*n;i++){if(F[i]>=0)continue;let j=i;while(F[j]<0){F[j]=nf;j=R[E[j]]}++nf}
 const G=Array.from({length:nf},()=>[]),L=[];
 for(let k=0;k<n;k++){
  const a=positive[k],z=vert[a]>>1,i=F[E[a]],m=chi[z]?(a^1):(R[a]^1),j=F[E[m]],c=X[z];
  G[i].push([j,c]);G[j].push([i,inv(c)]);L.push([i,j,c]);
 }
 let V={0:""},Q=[0];for(let k=0;k<Q.length;k++)for(const [i,c] of G[Q[k]])if(!(i in V)){V[i]=V[Q[k]]+c;Q.push(i);}
 const a=L.map(([i,j,c])=>V[i]+c+rev(V[j])).map(w=>({w,d:sg(w,"x")*D[0]+sg(w,"y")*D[1]}));
 a.sort((a,b)=>a.w.length-b.w.length);
 const u=a.find(x=>Math.abs(x.d)===1);
 return {u,a,F,L};
}

function neighbours(w) {
 const out=[],L=[..."xXyY"],ix=Object.fromEntries(L.map((x,j)=>[x,j]));
 for(const a of L){let i=ix[a],j=ix[inv(a)];for(let m=0;m<16;m++){
  if(!((m>>i)&1)||((m>>j)&1))continue;const bit=x=>(m>>ix[x])&1;
  const z=red([...w].map(x=>x===a||x===inv(a)?x:(bit(x)?a:"")+x+(bit(inv(x))?inv(a):"")).join(""));
  if(z.length===w.length)out.push(canonical(z));
  if(z.length<w.length)throw Error("not minimum: "+w);
 }}
 for(const x of "xXyY")for(const y of "xXyY")if(x.toLowerCase()!==y.toLowerCase())out.push(canonical(sub(w,{x,y})));
 return [...new Set(out)];
}
function plateau(w){const Q=[canonical(w)],S=new Set(Q);for(let i=0;i<Q.length;i++)for(const z of neighbours(Q[i]))if(!S.has(z)){Q.push(z);S.add(z);}return Q.sort();}

function bands(w,{rotation:R,edge:E,vert,chi,positive}){
 const n=w.length,pre=[0];if(!chi[0])throw Error("odd tree");
 for(const x of w)pre.push((pre.at(-1)+chi[Number(x.toLowerCase()==="y")])%2);
 if(pre[n])throw Error("odd rim");
 function lift(k,j){let a=[];j^=pre[k];for(let i=0;i<n;i++){const x=w[(k+i)%n],g=Number(x.toLowerCase()==="y");
 if(x==="y")a.push(j?"r":"q");else if(x==="Y")a.push((j^chi[1])?"R":"Q");else if(j&&x==="x")a.push("p");else if(!j&&x==="X")a.push("P");
 j^=chi[g];}return a.join("");}
 let nf=0,F=Array(2*n).fill(-1);for(let i=0;i<2*n;i++){if(F[i]>=0)continue;let j=i;while(F[j]<0){F[j]=nf;j=R[E[j]]}++nf}
 if(nf!==n-2)throw Error("disconnected minimum planar graph");
 const P=Array.from({length:2*nf},(_,i)=>i);
 function find(x){if(P[x]===x)return x;return P[x]=find(P[x]);}
 function join(x,y){x=find(x);y=find(y);if(x!==y)P[x]=y}
 const Ds=[sg(w,"y"),-sg(w,"x")],G=Array.from({length:nf},()=>[]);
 for(let k=0;k<n;k++){
  const a=positive[k],z=vert[a]>>1,i=F[E[a]],m=chi[z]?(a^1):(R[a]^1),j=F[E[m]];
  G[i].push([j,Ds[z]]);G[j].push([i,-Ds[z]]);
  if(z===0)join(i,nf+j);
 }
 const dist=new Map([[0,0]]),Q=[0];let e=0;
 for(let j=0;j<Q.length;j++){const x=Q[j];for(const [y,d] of G[x]){if(!dist.has(y)){dist.set(y,dist.get(x)+d);Q.push(y);}else e=gcd(e,dist.get(x)+d-dist.get(y));}}
 function endpoint(j,k,l){const s=(j^pre[k]),d=k<<1;return find(s*nf+F[(l^s)?d:E[d]]);}
 let hits=0,witness=null;
 for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let i=0;i<2;i++)for(let j=0;j<2;j++){
  if(endpoint(0,a,i)!==endpoint(1,b,j))continue;
  const U=lift(a,0),V=lift(b,1),W=red(U+(i===j?V:rev(V)));
  let yes=[]; if(gcd(gcd(sg(W,"p"),sg(W,"q")),sg(W,"r"))===1){const key=canonical(W);if(!cache.has(key))cache.set(key,minimize([key],"pqr")[0]);if(cache.get(key).length===1)yes=[cache.get(key)];}
  if(yes.length){++hits;witness??={a,b,i,j,U,V,W,yes};}
 }
 return {e,connected:Q.length===nf,hits,witness};
}

function simpleCycles({F,L}){
 const N=1+Math.max(...F),A=Array.from({length:N},()=>[]),out=new Map();
 for(let k=0;k<L.length;k++){const [i,j,c]=L[k];A[i].push([j,c,k]);A[j].push([i,inv(c),k]);}
 for(let s=0;s<N;s++) {
  const seen=new Set([s]);function walk(i,w,path,firstEdge){
   for(const [j,c,k] of A[i]){
    if(j===s){if(path.length===1&&k===firstEdge)continue;const z=w+c,key=canonical(red(z));if(!out.has(key))out.set(key,{w:z,seq:path.concat(k)});continue;}
    if(j<s||seen.has(j))continue;seen.add(j);walk(j,w+c,path.concat(k),firstEdge??k);seen.delete(j);
   }
  }walk(s,"",[],null);
 }
 return [...out.values()];
}

function tlift(w,j,e=sg(w,"x")&1){const s=j;let a=[];for(const x of w){
 if(x==="y")a.push(j?"r":"q");else if(x==="Y")a.push((j^e)?"R":"Q");else if(j&&x==="x")a.push("p");else if(!j&&x==="X")a.push("P");
 j^=(x.toLowerCase()==="x")?1:e;
 }if(j!==s)throw Error("lift");return red(a.join(""));}

function simpleGate(w,state){
 const G=closed(w,state),P=sg(w,"y"),Q=-sg(w,"x"),e=Q&1, C=simpleCycles(G).map(a=>({...a,d:sg(a.w,"x")*P+sg(a.w,"y")*Q}));
 if(C.length>7)throw Error("unexpected simple graph circuits");
 if(!C.some(a=>a.d&1))return {reason:"degree",C};
 if(C.some(a=>Math.abs(a.d)>2))return {reason:"magnitude",C};
 for(const c of C){
  if(!c.d)continue;const U=Math.abs(c.d)===1?c.w+c.w:c.w;
  for(let j=0;j<2;j++){const W=tlift(U,j,e);if(gcd(gcd(sg(W,"p"),sg(W,"q")),sg(W,"r"))!==1)continue;
   const k=canonical(W);
   if(!cache.has(k))cache.set(k,minimize([k],"pqr")[0]);
   if(cache.get(k).length===1)return {reason:"scar",C,witness:{...c,W,min:cache.get(k),j}};
  }
 }
 return {reason:"open",C};
}
function byFloor(w,B){
 const p=sg(w,"y")&1,q=sg(w,"x")&1;
 if(p!==q)return w.length<B?w:null;
 for(const D of [{x:"x",y:"yx"},{x:"x",y:"yX"},{x:"x",y:"xy"},{x:"x",y:"Xy"},{x:"xy",y:"y"},{x:"xY",y:"y"},{x:"yx",y:"y"},{x:"Yx",y:"y"}]){
  const z=sub(w,D);if(z.length<B)return z;
 }
 return null;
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
 const retained=Array.from({length:2*nr},(_,i)=>i).filter(i=>cls[i]!==3&&VL[i]!==0&&VL[i]!==5),idx=new Map(retained.map((i,j)=>[i,j])),ret=new Set(retained);
 const vertices=[1,2,3,4,6,7],A2=[],R2=[],I2=[],L2=[],C2=[],V3=[],S=[];
 for(const i of retained){
  const k=idx.get(i);let j=AL[i],l=0;
  while(!ret.has(j)){if(cls[j]===3||++l>2*nr)throw Error("tree restoration went off chart");j=AL[JL[j]];}
  A2[k]=idx.get(j);
  j=RL[i];while(!ret.has(j))j=RL[j];R2[k]=idx.get(j);
  I2[k]=idx.get(JL[i]);if(I2[k]===undefined)throw Error("retained disk lost its true inverse scar");
  V3[k]=vertices.indexOf(VL[i]);C2[k]=cls[i];L2[k]=[Math.floor(i/nr),i%nr];S[k]=VL[i];
 }
 let nf2=0,F2=Array(retained.length).fill(-1);
 for(let i=0;i<retained.length;i++)if(F2[i]<0){let j=i;while(F2[j]<0){F2[j]=nf2;j=R2[A2[j]];}++nf2;}
 const sizes=[0,1,2].map(z=>C2.filter(x=>x===z).length/2);
 if(nf2!==retained.length/2-6+2)throw Error("wrong true six-scar sphere faces");
 return {n,oldFaceCount:nf,oldR:R,edgeTrace:D,compSizes:components.map(x=>x.length),R:R2,E:A2,flip:I2,V:V3,components:C2,oldDarts:L2,physicalScars:S,faceCount:nf2,contacts:sizes};
}

function swapped(G){
 const {R,E,flip,V,components:C}=G,n=R.length;
 const incoming=[],Bseq=[],S=[];
 for(let c=0;c<3;c++){
  const d=C.indexOf(c),Q=[];let j=d;
  do{Q.push(j);incoming[j]=true;incoming[flip[j]]=false;j=E[flip[j]];}while(j!==d);
  Bseq[c]=Q;
 }
 const mate=flip.slice(),R2=[],E2=[],V2=[],Cp=[];
 for(let c=0;c<3;c++){const Q=Bseq[c],m=Q.length;for(let i=0;i<m;i++){
  const j=Q[i],k=Q[(i+1)%m];
  R2[j]=k;R2[flip[k]]=flip[j];V2[j]=2*c;V2[flip[j]]=2*c+1;
 }}
 const seen=[false,false,false,false,false,false],Aseq=[];
 for(let i=0;i<n;i++)if(!seen[V[i]]){
  const a=V[i],b=V[flip[i]],c=Aseq.length;
  seen[a]=seen[b]=true;Aseq.push([]);
  let d=i;do{const z=R[d],d1=d,z1=flip[z];
   if(E2[d1]!==undefined||E2[z1]!==undefined)throw Error("duplicate swapped edge");
   E2[d1]=z1;E2[z1]=d1;Cp[d1]=Cp[z1]=c;Aseq[c].push(d1);d=z;
  }while(d!==i);
 }
 const F=Array(n).fill(-1);let nf=0;for(let i=0;i<n;i++)if(F[i]<0){let j=i;while(F[j]<0){F[j]=nf;j=R2[E2[j]];}++nf;}
 if(nf!==n/2-4)throw Error("wrong B orientation swap: "+nf);
 return {R:R2,E:E2,flip:mate,V:V2,components:Cp,faceCount:nf,Aseq,Bseq,incoming};
}

function bodyGate(w,st,res){
 for(const c of res.C){
  if(!c.d||Math.abs(c.d)>2)continue;
  let G,B;
  try{G=modelDiagram(w,st,c.seq,Math.abs(c.d)===1?2:1);B=swapped(G);}catch(e){continue;}
  const words=B.Aseq.map(r=>r.map(i=>{const c="pqr"[B.V[i]>>1];return B.V[i]&1?inv(c):c;}).join(""));
  for(let j=0;j<3;j++){
   const w=canonical(red(words[j]));if(gcd(gcd(sg(w,"p"),sg(w,"q")),sg(w,"r"))!==1)continue;
   if(!cache.has(w))cache.set(w,minimize([w],"pqr")[0]);
   if(cache.get(w).length===1)return {c,word:words[j],min:cache.get(w),j,words,contacts:G.contacts};
  }
 }
 return null;
}
function stage(keys,B){
 let stat={nodes:0,planar:0,prior:0,geomEx:0,open:0},found={},orbits={},checks={},detail=[],bandDetail=[],degree={};
 for(const [old,k] of Object.entries(keys)){
  const w=(sg(old,"y")&1)?old:swap(old),states=[];
  stat.nodes+=planarPaired(w,r=>{states.push(r);return false;}).steps;
  if(!states.length)continue;++stat.planar;
  if(byFloor(w,B)!==null){++stat.prior;continue;}
  const A=states.map(r=>{const q=simpleGate(w,r);if(q.reason==="open"){const d=bands(w,r);if(d.hits)return {...q,reason:"band",band:d.witness};const c=bodyGate(w,r,q);if(c)return {...q,reason:"opposite",full:c};}return q;});
  for(const q of A){checks[q.reason]=(checks[q.reason]??0)+1;if(q.reason==="scar"){const d=Math.abs(q.witness.d);degree[d]=(degree[d]??0)+1;}if(q.reason==="opposite")detail.push({w,...q.full});if(q.reason==="band")bandDetail.push({w,...q.band});}
  if(A.every(q=>q.reason!=="open")){++stat.geomEx;continue;}
  ++stat.open;found[w]={w,k,A};const P=plateau(w);orbits[P[0]]??={P,w};
 }
 for(const [k,o] of Object.entries(orbits)){
  o.alts=[];for(let w of o.P){if(!(sg(w,"y")&1))w=swap(w);if(o.alts.some(t=>t.w===w))continue;
   let A=[];planarPaired(w,r=>{let t=simpleGate(w,r);if(t.reason==="open"){const d=bands(w,r);if(d.hits)t={...t,reason:"band",band:d.witness};else{const c=bodyGate(w,r,t);if(c)t={...t,reason:"opposite",full:c};}}A.push(t);return false;});o.alts.push({w,A});
  }
 }
 return {stat,found,orbits,checks,degree,detail,bandDetail};
}


function eq(a,b){return JSON.stringify(a)===JSON.stringify(b);}
const minCache=new Map();
function minUp(w){let k=canonical(w);if(!minCache.has(k))minCache.set(k,minimize([k],"pqr")[0].length);return minCache.get(k);}
function front(B){
 const {group,counts}=skeletons(),names=new Set(),keys={};
 const C={curves:0,distinct:0,even:0,primitiveRow:0,coverRow:0,skew:0,up:0,prior:0};
 const lengths=Array.from({length:B-5},(_,j)=>6+j);
 const S=generate(group,lengths,null,(w,_rotation,tw)=>{
  ++C.curves;
  const p=sg(w,"y"),q=-sg(w,"x");
  if(!(p&1)||(q&1)!==tw)return;
  ++C.even;
  const k=canonical(w);
  if(names.has(k))return;
  names.add(k);++C.distinct;
  if(gcd(p,q)!==1)return;
  ++C.primitiveRow;
  const U=(sg(k,"y")&1)?k:swap(k),e=sg(U,"x")&1;
  const T=[tlift(U,0,e),tlift(U,1,e)],R=T.map(a=>[sg(a,"p"),sg(a,"q"),sg(a,"r")]);
  let g=0;
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)g=gcd(g,R[0][i]*R[1][j]-R[0][j]*R[1][i]);
  if(g!==1)return;
  ++C.coverRow;
  if(!directSkew(U))return;
  ++C.skew;
  if(!T.every(w=>[..."pqr"].every(x=>cnt(w,x)>=2)&&minUp(w)>=7))return;
  ++C.up;
  if(byFloor(U,B)!==null)return;
  ++C.prior;keys[k]=1;
 });
 return {counts,S,C,keys};
}

const reps=[
  [
    "XXYYxyyXYYxyyXYYXyxxyXXYxxyy",
    [
      "XXYYxyyXYYxyy",
      "XXYxxyy"
    ]
  ],
  [
    "XXYYxyyXYYxyyXYYXyyxxYXXyxxy",
    [
      "YYXXyyxxy",
      "YXXYxxyXXYxxy"
    ]
  ],
  [
    "XXYxyXYxxyXYxyXYYXyxYXyyxYXyxY",
    [
      "XXYxyXYYxyXYxxyXYxy",
      "XXyxYXyxxYXyxYXXyxYXyxx"
    ]
  ],
  [
    "XXYxxyXXYxyyXYYxyyXYYxyyXYYxyy",
    [
      "XYYXyxxYXXyxx",
      "XXYxxyy"
    ]
  ],
  [
    "XXYYxxyXYYXyyxYXXYxxyXYYxyXYXY",
    [
      "XXYYxxyXYXY",
      "yXYYxxyXYXYXY"
    ]
  ],
  [
    "XXYxyyXYYxyXXYxyyXYxxyXXYxyyxY",
    [
      "XXYxyyXYYxy",
      "XXyxYYXyxxYXyxx"
    ]
  ],
  [
    "XXYxxyXYYXyxxYXyyxYYXyxxyXYYxy",
    [
      "XXYxxyXYYxy",
      "YXyyxYXXYxyyxYXXyxx"
    ]
  ],
  [
    "XXYxxyXYYXXyyxYYXXyxxyXYYXyyxY",
    [
      "XXYYxxyyx",
      "yXYYXyyxYYXXyxx"
    ]
  ],
  [
    "XXYxxyXXYxxyXXYxyyXYYxyyXYYxyy",
    [
      "XXYYxyyXYYxyy",
      "YYXXyxxYXXyxx"
    ]
  ],
  [
    "XXYYxyyXYYXyyxxYYXXyxxYXXYxxyy",
    [
      "YYXyyxx",
      "XXYYxyyXYYxyyXYYXyyxx"
    ]
  ],
  [
    "XXYYxxyyXXYYxyyXYYXyyxxYXXYxxy",
    [
      "YXXYxxyXXYxxy",
      "YXXyyxx"
    ]
  ],
  [
    "XXyyxyxYYXYYxyyXyXYYxYYXyyxyxYY",
    [
      "XyyXyyxyxYxYY",
      "XYYxyyXyXYXYYxx"
    ]
  ],
  [
    "XXyxYXYXyxYYYYYxYXYXXyxYYYYYYxY",
    [
      "yxyXyyyyyyXYxx",
      "yXyyyyyyXYxxyx"
    ]
  ],
  [
    "XXyxYYYYxYXYXXyxYYYxYXYXyxyXYxY",
    [
      "yxyXyyyyXYxx",
      "yXyyyyXYxxyx"
    ]
  ],
  [
    "XXyxYXYxyxyXyXYxyxyXYxYXXyxYYxY",
    [
      "yXyyXYxxyxyXyyXYxx",
      "yXyXYxyxyXyXYxxyx"
    ]
  ],
  [
    "XXyxYXYXyxYxYXYXyxYxYXYXXyxYYxY",
    [
      "yxyXyyXYxx",
      "XYXXyxYYxY"
    ]
  ],
  [
    "XXyXYYxxyyXYXYYxyyXyXYXYYxxyyXY",
    [
      "yxYYXXyyxyxYY",
      "yxYYXXyyxyxYxx"
    ]
  ],
  [
    "XXYXyyXYXXYXyyXYXXyyxYYxyxYYxyy",
    [
      "YYxyxYYxyyyxYYxyxx",
      "YYXyyXYXXyyXYXyyXY"
    ]
  ],
  [
    "XXyXyxyxYXyXYXYxYxxyXYYXYxxyyxY",
    [
      "XXyXyxyxY",
      "yXYYXXyxyyxYXXyxyyxY"
    ]
  ],
  [
    "XXYXyxxyXYXXyyyXXYXyxxyXYXXyyyy",
    [
      "YXXYxyxx",
      "YYYYxxyxYXXyyy"
    ]
  ]
];
function run(){
 const f=front(31), z=stage(f.keys,31);
 const S=f.S,C=f.C,T=z.stat;
 if(!eq(Object.values(f.counts),[582,45519,169,115]))throw Error("wrong core census");
 if(!eq(Object.values(S),[13701168,45136,13324,3690952,149558,149558]))throw Error("wrong sphere expansion front");
 if(!eq(Object.values(C),[149558,22704,49696,17992,3386,3386,2816,912]))throw Error("wrong exact necessary marking front: "+JSON.stringify(C));
 if(!eq(Object.values(T),[552180,912,0,812,100])||!eq([z.checks.scar,z.checks.band,z.checks.opposite,z.checks.open],[1420,8,196,200]))throw Error("wrong primitive-only geometry front: "+JSON.stringify({T,checks:z.checks})+"");
 const R=Object.values(z.orbits);
 if(!eq(R.map(o=>o.P.length).sort((a,b)=>a-b),[4,4,4,4,4,4,4,4,8,8,8,8,8,8,8,8,8,8,8,16]))throw Error("wrong equal-length orbits");
 const W=reps.map(([w,u])=>{
  if(!R.some(o=>o.P.includes(w)))throw Error("missing literal representative");
  const D=[];
  const P=planarPaired(w,s=>{D.push(s);return false;});
  if(P.leaves!==2)throw Error("wrong literal representative state count");
  return {w,states:D.map((state,j)=>{
   const q=closed(w,state), c=q.u;
   if(!c||c.w!==u[j]||Math.abs(c.d)!==1)throw Error("wrong literal native degree-one word");
   return {u:c,rotation:state.rotation,faces:q.F};
  })};
 });
 return {core:f.counts,expansion:S,front:C,physical:T,cancellations:z.checks,scarDegree:z.degree,opposite:z.detail,bands:z.bandDetail,orbits:R.map(o=>o.P).sort((a,b)=>a.length-b.length),residual:W};
}
module.exports={run,front};
