"use strict";
// Ordinary free words and marked sphere rotations, with no topological identification assumed.
// A word is cyclically reduced before testing its true contact lower bounds.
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
 function f(d){if(d===A.length){let n=0;++tries;for(let i=0;i<2*k;i++){if(vis[i]===tries)continue;++n;let j=i;while(vis[j]!==tries){vis[j]=tries;j=rot[edge[j]]}}F=Math.max(F,n);if(n>=k-2*A.length+2)ok=true;return;}
 for(const o of P[d]){for(let i=0;i<o.length;i++){const a=o[i],b=o[(i+1)%o.length];rot[a]=b;if(tw[d])rot[mate[a]]=mate[b];else rot[mate[b]]=mate[a];}f(d+1);}}
 f(0);return {tries,F,ok};}
function run(){const stat={all:0,lift:0,anti:0,row:0,upIndiv:0,geomDown:0,oldV9:0,upTot:0,upMissing:0,geomUp:0},single=new Map(),down=new Map(),up=new Map(),keys={},out={};
 for(const w of words(11)){const Nx=cnt(w,"x");if(Nx!==4&&Nx!==6)continue;++stat.all;
 const W=[lift(w,0),lift(w,1)];if(!W.every(v=>[..."pqr"].every(a=>cnt(v,a)>=2)))continue;++stat.lift;
 if(Math.abs(sg(W[0],"q")-sg(W[0],"r"))!==1)continue;++stat.anti;
 if(gcd(sg(w,"x"),sg(w,"y"))!==1)continue;++stat.row;
 if(!W.every(v=>{const k=canonical(v);if(!single.has(k))single.set(k,minimize([k],"pqr")[0].length);return single.get(k)>=7;}))continue;++stat.upIndiv;
 const V=canonical(minimize([canonical(w)],"xy")[0]);if(!down.has(V))down.set(V,geom([V],"xy",[sg(V,"y")&1,sg(V,"x")&1]));
 if(!down.get(V).ok)continue;++stat.geomDown;
 keys[V]=(keys[V]||0)+1;if(V.length===9){++stat.oldV9;continue;}
 const T=can(minimize(can(W).split("/"),"pqr"));if(!up.has(T)){
  const S=T.split("/");
  if(S.some(v=>[..."pqr"].some(a=>cnt(v,a)<2)))up.set(T,null);
  else up.set(T,geom(S,"pqr",[0,0,0]));
 }
 ++stat.upTot;if(!up.get(T)){++stat.upMissing;continue;}if(up.get(T).ok){++stat.geomUp;out[V]??={sample:[w,W,T],count:0};++out[V].count;}
 }
 return {stat,keys,out,downCache:down.size,downRot:[...down.values()].reduce((s,v)=>s+v.tries,0),upCache:up.size,upRot:[...up.values()].reduce((s,v)=>s+(v?.tries||0),0)};}
module.exports={run};
