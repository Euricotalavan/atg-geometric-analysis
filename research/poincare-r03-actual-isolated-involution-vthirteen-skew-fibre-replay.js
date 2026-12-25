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
function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(z=>[x,...z])):[[]]}
function geom(T,A,tw){const scar=Object.fromEntries([...A].flatMap(x=>[[x,[]],[inv(x),[]]]));const mate=[],edge=[],rot=[];let k=0;
 for(const w of T)for(let i=0;i<w.length;i++){const x=w[i];scar[x].push(2*k);scar[inv(x)].push(2*k+1);mate.push(2*k+1,2*k);const j=k+(i===w.length-1?1-w.length:1);edge[2*k+1]=2*j;edge[2*j]=2*k+1;++k}
 const P=[...A].map(x=>{const[a,...zz]=scar[x];if(a===undefined)throw Error("empty scar");return perms(zz).map(p=>[a,...p]);});let tries=0,F=0,ok=false,vis=new Int32Array(2*k);
 function f(d){if(ok)return;if(d===A.length){let n=0;++tries;for(let i=0;i<2*k;i++){if(vis[i]===tries)continue;++n;let j=i;while(vis[j]!==tries){vis[j]=tries;j=rot[edge[j]]}}F=Math.max(F,n);if(n>=k-2*A.length+2)ok=true;return;}
 for(const o of P[d]){for(let i=0;i<o.length;i++){const a=o[i],b=o[(i+1)%o.length];rot[a]=b;if(tw[d])rot[mate[a]]=mate[b];else rot[mate[b]]=mate[a];}f(d+1);if(ok)return;}}
 f(0);return {tries,F,ok};}

// Choose a primitive degree (up to sign) from the signed relator row, then normalize
// by explicit elementary Nielsen substitutions. Capital letters denote inverses.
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
function priorExcluded(w){
 const oddX=sg(w,"y")&1,oddY=sg(w,"x")&1;
 if(oddX!==oddY)return w.length<13 ? w : null;
 if(w.length!==10)return null;
 for(const D of [{x:"x",y:"yx"},{x:"x",y:"yX"},{x:"x",y:"xy"},{x:"x",y:"Xy"}]){
  const z=sub(w,D); // both old letters are odd, so the new x is odd and new y even.
  if(z.length<13)return z;
 }
 return null;
}
function run(){
 const stat={all:0,lift:0,anti:0,row:0,upIndiv:0,minimumKeys:0,skew:0,geom:0,
  geomStrings:0,rotations:0,priorExcluded:0,priorExcludedStrings:0,survivors:0,survivorStrings:0};
 const single=new Map(),down=new Map(),keys=new Map(),excluded={},out={};
 for(const w of words(13)){
  const nx=cnt(w,"x");if(nx!==4&&nx!==6&&nx!==8)continue;++stat.all;
  const W=[lift(w,0),lift(w,1)];
  if(!W.every(v=>[..."pqr"].every(a=>cnt(v,a)>=2)))continue;++stat.lift;
  if(Math.abs(sg(W[0],"q")-sg(W[0],"r"))!==1)continue;++stat.anti;
  if(gcd(sg(w,"x"),sg(w,"y"))!==1)continue;++stat.row;
  if(!W.every(v=>{const k=canonical(v);if(!single.has(k))single.set(k,minimize([k],"pqr")[0].length);
   return single.get(k)>=7;}))continue;++stat.upIndiv;
  const k=canonical(w);if(!down.has(k))down.set(k,canonical(minimize([k],"xy")[0]));
  const V=down.get(k);keys.set(V,(keys.get(V)||0)+1);
 }
 stat.minimumKeys=keys.size;
 for(const [w,n] of keys){
  const W=normalize(w),reg=register(W);if(!reg.skew)continue;++stat.skew;
  const g=geom([w],"xy",[sg(w,"y")&1,sg(w,"x")&1]);stat.rotations+=g.tries;
  if(!g.ok)continue;++stat.geom;stat.geomStrings+=n;
  const exc=priorExcluded(w);
  if(exc!==null){++stat.priorExcluded;stat.priorExcludedStrings+=n;excluded[w]=[n,exc];continue;}
  ++stat.survivors;stat.survivorStrings+=n;out[w]={n,normalized:W,...reg};
 }
 return {stat,excluded,out};
}
module.exports={run};
