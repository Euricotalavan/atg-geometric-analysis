"use strict";
const inv=x=>x===x.toLowerCase()?x.toUpperCase():x.toLowerCase();
function red(w){let a=[];for(const x of w)if(a.at(-1)===inv(x))a.pop();else a.push(x);while(a.length>1&&a[0]===inv(a.at(-1)))a=a.slice(1,-1);return a.join("");}
function canonical(w){const r=[...w].reverse().map(inv).join("");let c=w;for(const z of [w,r])for(let j=0;j<z.length;j++){const v=z.slice(j)+z.slice(0,j);if(v<c)c=v;}return c;}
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

const cache=new Map();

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

function* necklaces(n){
 const A="xXyY",a=Array(n+1).fill(0);
 function* gen(t,p){
  if(t>n){if(n%p===0&&(a[n]^1)!==a[1])yield [a.slice(1).map(i=>A[i]).join(""),p];return;}
  const v=a[t-p];
  for(let z=v;z<4;z++){if(t>1&&(a[t-1]^1)===z)continue;a[t]=z;yield*gen(t+1,z===v?p:t);}
 }
 yield*gen(1,1);
}
function enumerate(n){
 const stat={all:0,lift:0,anti:0,row:0,skewRaw:0,liftMin:0,keys:0,nodes:0,planar:0,planarStrings:0,prior:0,priorStrings:0,degree:0,degreeStrings:0,band:0,bandStrings:0,residue:0,residueStrings:0};
 const keys=new Map(),down=new Map(),single=new Map(),direct=new Map();
 for(const [w,mult] of necklaces(n)){
  const nx=cnt(w,"x");if(nx<4||nx>n-5||nx%2)continue;stat.all+=mult;
  const W=[lift(w,0),lift(w,1)];
  if(!W.every(v=>[..."pqr"].every(a=>cnt(v,a)>=2)))continue;stat.lift+=mult;
  if(Math.abs(sg(W[0],"q")-sg(W[0],"r"))!==1)continue;stat.anti+=mult;
  if(gcd(sg(w,"x"),sg(w,"y"))!==1)continue;stat.row+=mult;
  const k=canonical(w);if(!direct.has(k)){
   const yes=directSkew(k);
   if(n===13&&yes!==register(normalize(k)).skew)throw Error("front-end old polynomial disagreement");
   direct.set(k,yes);
  }
  if(!direct.get(k))continue;stat.skewRaw+=mult;
  if(!W.every(v=>{const k=canonical(v);if(!single.has(k))single.set(k,minimize([k],"pqr")[0].length);return single.get(k)>=7;}))continue;stat.liftMin+=mult;
  if(!down.has(k))down.set(k,canonical(minimize([k],"xy")[0]));
  const V=down.get(k);keys.set(V,(keys.get(V)||0)+mult);
 }
 stat.keys=keys.size;
 return {stat,keys:Object.fromEntries(keys)};
}

function simpleCycles({F,L}){
 const N=1+Math.max(...F),A=Array.from({length:N},()=>[]),out=new Map();
 for(let k=0;k<L.length;k++){const [i,j,c]=L[k];A[i].push([j,c,k]);A[j].push([i,inv(c),k]);}
 for(let s=0;s<N;s++) {
  const seen=new Set([s]);function walk(i,w,path,firstEdge){
   for(const [j,c,k] of A[i]){
    if(j===s){if(path.length===1&&k===firstEdge)continue;const z=w+c,seq=path.concat(k),key=seq.slice().sort((a,b)=>a-b).join(",");if(!out.has(key))out.set(key,{w:z,seq});continue;}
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
 const z=bands(w,state);
 if(!z.connected||z.e!==1)return {reason:"degree",C};
 if(z.hits)return {reason:"band",C,band:z.witness};
 return {reason:"open",C,band:z.witness};
}
function byFloor(w,B){
 const p=sg(w,"y")&1,q=sg(w,"x")&1;
 if(p!==q)return w.length<B?w:null;
 for(const D of [{x:"x",y:"yx"},{x:"x",y:"yX"},{x:"x",y:"xy"},{x:"x",y:"Xy"},{x:"xy",y:"y"},{x:"xY",y:"y"},{x:"yx",y:"y"},{x:"Yx",y:"y"}]){
  const z=sub(w,D);if(z.length<B)return z;
 }
 return null;
}
function geomFinish(keys,B){
 const stat={nodes:0,planar:0,prior:0,geomEx:0,keysOpen:0};
 let found={},out={},orbits={},reason={};
 for(const [old,n] of Object.entries(keys)){
  const w=(sg(old,"y")&1)?old:swap(old);const states=[];
  stat.nodes+=planarPaired(w,a=>{states.push(a);return false;}).steps;
  if(!states.length)continue;
  ++stat.planar;
  const p=byFloor(w,B);
  if(p!==null){++stat.prior;continue;}
  const r=states.map(a=>simpleGate(w,a));for(const a of r)reason[a.reason]=(reason[a.reason]??0)+1;
  if(r.every(a=>a.reason!=="open")){++stat.geomEx;continue;}
  ++stat.keysOpen;found[w]={n,states:r};
  const P=plateau(w),k=P[0];orbits[k]??={P,old,w};
 }
 for(const [k,o] of Object.entries(orbits)){
  const tests=[];
  for(let w of o.P){if(!(sg(w,"y")&1))w=swap(w);if(tests.some(t=>t.w===w))continue;const S=[];
   planarPaired(w,a=>{S.push(simpleGate(w,a));return false;});
   tests.push({w,S});
  }
  out[k]={...o,possible:!tests.some(t=>t.S.length&&t.S.every(s=>s.reason!=="open")),tests};
 }
 return {stat,found,out,reason};
}

function crossCheck(n){
 const a=enumerate(n),expect={13:[784108,563056,236496,192660,11596,8320,238],15:[7152592,6006880,2345580,1929000,76380,63660,1834]}[n];
 if(!expect)throw Error("only frozen cross-check lengths 13 and 15");
 const stats=[a.stat.all,a.stat.lift,a.stat.anti,a.stat.row,a.stat.skewRaw,a.stat.liftMin,a.stat.keys];
 if(JSON.stringify(stats)!==JSON.stringify(expect))throw Error("old counter mismatch");
 return a.stat;
}
function run(){
 const a=enumerate(17),b=geomFinish(a.keys,17);
 const V="XXYYxyyxYYXXyyyyy",S=[];
 planarPaired(V,s=>{const r=closed(V,s),g=simpleGate(V,s);S.push({u:r.u,gates:g.reason,circuits:g.C});return false;});
 const base=normalize(V),M=register(base),hiCount={};let h=0;
 for(const c of base){if(c==="x")++h;else if(c==="X")--h;else hiCount[h]=(hiCount[h]??0)+1;}
 const zz=Object.keys(hiCount).map(Number).sort((x,y)=>x-y);
 const out={stat:a.stat,geometry:b.stat,reason:b.reason,openKeys:Object.entries(b.found).map(([w,x])=>[w,x.n]),
    orbits:Object.entries(b.out).map(([k,x])=>({key:k,states:x.tests.map(y=>[y.w,y.S.length]),possible:x.possible})),
    representative:V,states:S,normalized:base,extrema:[zz[0],hiCount[zz[0]],zz.at(-1),hiCount[zz.at(-1)]],shift:M.P,alex:M.up,fib:M.fib};
 const counts=[a.stat.all,a.stat.lift,a.stat.anti,a.stat.row,a.stat.skewRaw,a.stat.liftMin,a.stat.keys,b.stat.nodes,b.stat.planar,b.stat.prior,b.stat.geomEx,b.stat.keysOpen];
 if(JSON.stringify(counts)!==JSON.stringify([64536148,58869776,21555048,17751672,490688,448868,11488,760011,112,82,28,2]))throw Error("unexpected v17 census");
 if(b.reason.scar!==56||b.reason.open!==4||Object.keys(b.reason).length!==2)throw Error("unexpected geometric gate roster");
 if(Object.keys(b.out).length!==1||Object.keys(b.found).length!==2||S.length!==2||S.some(x=>x.gates!=="open"))throw Error("unexpected open marked class");
 if(S[0].u.w!=="XXYYXyyxxyy"||S[0].u.d!==1||S[1].u.w!=="XXYYxxyyxYY"||S[1].u.d!==-1)throw Error("unexpected literal marked meridian square reads");
 if(M.fib||M.P.length!==1||M.P[0]!==1)throw Error("unexpected actual shift");
 return out;
}
module.exports={run,crossCheck};
