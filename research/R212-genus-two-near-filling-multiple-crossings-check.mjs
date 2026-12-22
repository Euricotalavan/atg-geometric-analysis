// Finite integer/string witness for true genus-two six-pair multiple crossings.
// Use Node 20+ (Array.toReversed) or any ES2023 JavaScript runtime.

const A=[[0,-1,0,-2,1,2], [1,2,3,-2,-3,-1]],
B=[[1,-1,2,-2,3,-3], [1,2,3,-1,-2,-3]];
function permutations(a){return a.length?a.flatMap((x,i)=>permutations(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];}
const ordered=(a)=>permutations(a.slice(1)).map(p=>[a[0],...p]);
function sets(n,k,a=[]){return !k?[a]:Array.from({length:n-(a.at(-1)??-1)-k},(_,i)=>i+(a.at(-1)??-1)+1).flatMap(x=>sets(n,k-1,[...a,x]));}
function invert(w){return w.toReversed().map(x=>-x);}
function reduce(w){let r=[];for(const x of w){if(!x)continue;if(r.at(-1)==-x)r.pop();else r.push(x);}return r;}
function solve(word,s=3){const p=word.findIndex(x=>Math.abs(x)===s);if(p<0||word.filter(x=>Math.abs(x)===s).length!==1)return null;const result=invert([...word.slice(p+1),...word.slice(0,p)]).filter(x=>x);return word[p]>0?result:invert(result);}
function sub(w,d){return w.flatMap(x=>Math.abs(x)!==3?[x]:x>0?d:invert(d));}
function mul(a,b){return b.map(x=>a[x]);}
function inv(a){return a.map((_,i)=>a.indexOf(i));}
function cycle(w){let p=[];w.forEach((x,i)=>p[x]=w[(i+1)%w.length]);return p;}
function cycles(a){let s=new Set(),r=0;for(let i of a)if(!s.has(i)){r++;do{s.add(i);i=a[i];}while(!s.has(i));}return r;}
function run(){return [0,1].map(kind=>{const out=[];for(const T of sets(6,3))for(const t of ordered(T)) {
let ts=t.map(i=>A[kind][i]),us=t.map(i=>B[kind][i]);
if(kind&&new Set(ts.map(Math.abs)).size!==3||new Set(us.map(Math.abs)).size!==3)continue;
const da=kind?solve(ts):[],db=solve(us); if(!kind&&reduce(ts).length)continue;
const Z=[0,1,2,3,4,5].filter(i=>!T.includes(i));
for(const h of ordered(Z)){
 if(reduce(sub(h.map(i=>A[kind][i]),da)).length||reduce(sub(h.map(i=>B[kind][i]),db)).length)continue;
 const high=Object.assign(cycle(t),Object.fromEntries(h.map((x,i)=>[x,h[(i+1)%h.length]])));
 for(const l of ordered([0,1,2,3,4,5])){
   if(reduce(sub(l.toReversed().map(i=>A[kind][i]),da)).length||reduce(sub(l.toReversed().map(i=>B[kind][i]),db)).length)continue;
   const lo=cycle(l);
   if(cycles(mul(lo,high))!==1||cycles(mul(lo,inv(high)))!==1)continue;
   out.push({t,h,l,da,db});
 }
}
}return out});}

function add(x,y){return reduce([...x,...y]);}
function computeTags(K,f){
 const list=f===0?A[K.kind]:B[K.kind];
 const subF=f===0?K.da:K.db;
 const G=list.map(x=>sub([x],subF));
 let u=[],v=[],tag=[];
 for(const S of [K.t,K.h]){u[S[0]]=[];for(let i=1;i<S.length;i++)u[S[i]]=add(invert(G[S[i-1]]),u[S[i-1]]);}
 v[K.l[0]]=[];for(let i=1;i<K.l.length;i++)v[K.l[i]]=add(G[K.l[i]],v[K.l[i-1]]);
 for(let i=0;i<6;i++)tag[i]=add(invert(u[i]),v[i]);
 return tag;
}
function comes(a,b,c,P){const n=P.length;return (P.indexOf(b)-P.indexOf(a)+n)%n < (P.indexOf(c)-P.indexOf(a)+n)%n;}
function cross(a,b,P){if(a.some(x=>b.includes(x)))return 0;return comes(a[0],b[0],a[1],P)!==comes(a[0],b[1],a[1],P)?1:0;}
function path(K){
 const out=[];for(const F of ["t","h"])for(let i of K[F])for(let j of K[F])if(i<j)out.push({[F]:[[i,j]],lo:[[j,i]],upper:[[i,j]]});
 for(let i of K.t)for(let j of K.t)if(i<j)for(let k of K.h)for(let m of K.h)if(k!==m){
 const lo=[[j,k],[m,i]];if(!cross(...lo,K.l))out.push({t:[[i,j]],h:[[k,m]],lo,upper:[[i,j],[k,m]]});
 }
 return out;
}
function compute(K){const paths=path(K),T=[computeTags(K,0),computeTags(K,1)];const P=paths.map(S=>({...S,kill:T.map(t=>!reduce(S.upper.flatMap(([i,j])=>[...invert(t[i]),...t[j]])).length)}));
let hits=[], all=0,best=100;
for(const p of P)if(p.kill[0])for(const q of P)if(q.kill[1]){
 all++;
 let n=0;
 for(const F of ["t","h","lo"])for(const a of p[F]??[])for(const b of q[F]??[])n+=cross(a,b,F==="lo"?K.l:K[F]);
 if(n>1)continue;
 for(let v=0;v<6;v++){
   const u=p.upper.find(a=>a.includes(v)),w=q.upper.find(a=>a.includes(v)),s=p.lo.find(a=>a.includes(v)),t=q.lo.find(a=>a.includes(v));
   if(!u||!w)continue;
   const U=u.find(x=>x!==v),V=w.find(x=>x!==v),S=s.find(x=>x!==v),W=t.find(x=>x!==v);
   if(U===V||S===W){n++;continue;}
   if(comes(v,U,V,K.t.includes(v)?K.t:K.h)!==comes(v,S,W,K.l))n++;
 }
 best=Math.min(best,n);if(n<=1)hits.push({p,q,n});
}
return {cap:K,paths:P.length,counts:[P.filter(S=>S.kill[0]).length,P.filter(S=>S.kill[1]).length],all,best,hits:hits.slice(0,2)};
}

const totals=run().map((rows,kind)=>rows.map(x=>compute({...x,kind})));
if(JSON.stringify(totals.map(group=>group.length))!=="[8,8]") throw Error("unexpected face counts");
for(const [kind,group] of totals.entries()) for(const v of group){
  const w=v.hits.find(x=>x.n===(kind===0?0:1));
  if(!w)throw Error("missing actual opposite chord witness");
  const repeatedArc=(a,b)=>a[0]===b[0]&&a[1]===b[1]||a[0]===b[1]&&a[1]===b[0];
  if(["t","h","lo"].some(f=>(w.p[f]||[]).some(a=>(w.q[f]||[]).some(b=>repeatedArc(a,b)))))throw Error("shared lane");
  console.log(JSON.stringify({kind,t:v.cap.t,h:v.cap.h,l:v.cap.l,p:w.p.upper,q:w.q.upper,intersections:w.n}));
}
