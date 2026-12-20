// R33: exact bounded depth in one marked chart.
const INITIAL=(()=>{
 const slopes=[[[2,1],[3,1]],[[9,4],[13,4]]],vs=Array.from({length:4},()=>[]);
 let e=0;
 for(const color of slopes){
  const xs=[];
  for(let t=0;t<2;t++){const [m,k]=color[t];for(let j=0;j<m;j++)xs.push({t,y:k*(2*j+1)%(2*m),den:2*m});}
  for(let j=0;j<xs.length;j++){
   const a=xs[j],b=xs[(j+1)%xs.length];
   vs[2*a.t+(a.t?1:0)].push({h:2*e,x:a});
   vs[2*b.t+(b.t?0:1)].push({h:2*e+1,x:b});e++;
  }
 }
 return vs.map((row,v)=>row.sort((a,b)=>(v%2?1:-1)*(a.x.y*b.x.den-b.x.y*a.x.den)).map(x=>x.h));
})();
const invariant=(q,msg)=>{if(!q)throw new Error(msg)};
const fresh=()=> {
 const R=INITIAL.map(row=>row.slice()),N=54,V=[],X=[],E=Array.from({length:N},(_,i)=>i^1),D=E.map((_,i)=>i%2?-1:1);
 R.forEach((row,v)=>row.forEach(i=>V[i]=v));
 for(const [l,r] of [[0,5],[5,27]])for(let k=l;k<r;k++){
  const p=2*k+1,q=2*(k+1===r?l:k+1);X[p]=q;X[q]=p;
 }
 return {R,E,X,V,D};
};
function faces(g){
 const rho=[],fs=[],seen=new Set();for(const row of g.R)row.forEach((h,k)=>rho[h]=row[(k+1)%row.length]);
 for(let h=0;h<g.E.length;h++)if(!seen.has(h)){
  const f=[];let k=h;
  do{invariant(!seen.has(k),'nonclosing face');seen.add(k);f.push(k);k=rho[g.E[k]]}while(k!==h);
  fs.push(f);
 }return fs;
}
function colors(g){
 const cs=[];let n=0;
 for(let h=0;h<g.E.length;h++)if(cs[h]===undefined){
  let k=h;do{invariant(cs[k]===undefined&&cs[g.E[k]]===undefined,'colliding curve');cs[k]=cs[g.E[k]]=n;k=g.X[g.E[k]]}while(k!==h);
  n++;
 }
 invariant(n===2,'not two B curves');return cs;
}
function check(g){
 const N=g.E.length,ss=new Set(g.R.flat());invariant(N%2===0&&ss.size===N&&g.R.flat().length===N,'wrong dart inventory');
 for(let v=0;v<4;v++)for(const h of g.R[v])invariant(Number.isInteger(h)&&h>=0&&h<N&&g.V[h]===v&&(g.D[h]===1||g.D[h]===-1),'wrong labelled pin');
 const rho=[],prev=[];for(const row of g.R)row.forEach((h,k)=>{rho[h]=row[(k+1)%row.length];prev[h]=row[(k-1+row.length)%row.length];});
 for(let h=0;h<N;h++)invariant(g.X[rho[h]]===prev[g.X[h]],'mate rotations do not reverse');
 const reachable=new Set([0]);
 for(let pass=0;pass<4;pass++)g.E.forEach((e,h)=>{
  invariant(g.E[e]===h&&g.X[g.X[h]]===h&&(g.V[h]^1)===g.V[g.X[h]]&&g.D[h]===-g.D[e]&&g.D[h]===-g.D[g.X[h]],'broken pairs');
  if(reachable.has(g.V[h]))reachable.add(g.V[e]);
 });
 invariant(reachable.size===4&&4-N/2+faces(g).length===2,'not connected sphere ribbon graph');
 colors(g);
}
function word(g,h){
 if(g.D[h]<0)h=g.E[h];const start=h;let w='';
 do{const e=g.E[h];w+='AaBb'[g.V[e]];h=g.X[e];}while(h!==start);
 return w;
}
function slide(g,i,j,requiredSign=null){
 const cs=colors(g),F=faces(g).find(f=>f.includes(i));
 invariant(F&&F.includes(j)&&cs[i]!==cs[j],'invalid cofacial different-color feet');
 const s=g.D[i]*g.D[j];invariant(requiredSign===null||s===requiredSign,'wrong bank sign');
 const h={R:g.R.map(row=>row.slice()),E:g.E.slice(),X:g.X.slice(),V:g.V.slice(),D:g.D.slice()},M=[];
 for(let k=0;k<cs.length;k++)if(cs[k]===cs[i])M[k]=h.E.length++;
 for(let k=0;k<M.length;k++)if(M[k]!==undefined){
  const t=M[k];h.E[t]=M[g.E[k]];h.X[t]=M[g.X[k]];h.V[t]=g.V[k];h.D[t]=g.D[k]*s;
  const row=h.R[g.V[k]];row.splice(row.indexOf(k)+(g.D[k]===g.D[i]?0:1),0,t);
 }
 const c=M[i],d=h.E[c],k=h.E[j];h.E[c]=k;h.E[k]=c;h.E[d]=j;h.E[j]=d;
 check(h);return {h,F,s,localOld:[[c,d],[j,k]],localNew:[[c,k],[d,j]]};
}
const inv=x=>({'a':'A','A':'a','b':'B','B':'b'})[x];
const reverse=w=>Array.from(w).reverse().map(inv).join('');
function red(w){
 const s=[];for(const x of w)if(s.at(-1)===inv(x))s.pop();else s.push(x);
 while(s.length>1&&s[0]===inv(s.at(-1))){s.shift();s.pop()}return s.join('');
}
// Rank-two Whitehead descent. Signed permutations preserve length;
// modulo conjugation the length-changing moves are signed Nielsen factors.
function minimum(w){
 w=red(w);
 while(w.length>=2){
  let shorter=null;
  for(const m of 'aAbB')for(const q of [true,false]){
   const x=m.toLowerCase()==='a'?'b':'a',im=q?x+m:inv(m)+x;
   const v=red(Array.from(w).map(t=>t===x?im:t===inv(x)?reverse(im):t).join(''));
   if(v.length<w.length&&(shorter===null||v.length<shorter.length))shorter=v;
  }
  if(shorter===null)break;w=shorter;
 }
 return w;
}
const primitive=w=>minimum(w).length===1;
function steps(g,f){
 const cs=colors(g);
 for(const F of faces(g))for(const i of F)for(const j of F)if(cs[i]!==cs[j])f(i,j,slide(g,i,j));
}
const g=fresh();check(g);
const tally=[0,0,0],depth3=new Set(),groups=new Map(),cache=new Map();let pairs=0,targets=0;
const canon=w=>[red(w),reverse(red(w))].flatMap(x=>Array.from(x,(_,i)=>x.slice(i)+x.slice(0,i))).sort()[0]??'';
function isPrimitive(v){
 const w=canon(v);if(!cache.has(w))cache.set(w,primitive(w));return cache.get(w);
}
function inspect(h,d){
 const c=colors(h);for(const k of [0,1])invariant(!isPrimitive(word(h,c.indexOf(k))),'unexpected shallow primitive');
 tally[d]++;
}
inspect(g,0);
steps(g,(_i,_j,t)=>{
 inspect(t.h,1);
 steps(t.h,(_u,_v,s)=>{
  const h=s.h;inspect(h,2);
  const c=colors(h);const words=Array.from({length:h.E.length},(_,i)=>word(h,i));
  for(const F of faces(h))for(const i of F)for(const j of F)if(c[i]===0&&c[j]===1){
   invariant(tally[1]+tally[2]+(++pairs)<=100000,'representative-pair cap');
   const p=words[i],q=words[j],minus=h.D[i]*h.D[j]===-1;
   const w=canon(p+(minus?reverse(q):q));
   if(pairs<20)invariant(canon(word(slide(h,i,j).h,j))===w&&canon(word(slide(h,j,i).h,i))===w,'terminal rule did not match materialized moves');
   invariant(!isPrimitive(w),'unexpected terminal primitive');depth3.add(w);groups.set(w,(groups.get(w)??0)+1);
  }
 });
});
invariant(tally.join()==='1,28,1792'&&pairs===86704&&depth3.size===34,'unexpected tally');
// Independent finite negative certificate for every terminal class:
// two blocks give a noncyclic free-product quotient, and all mixed classes
// have complete Whitehead graph, so the cut-vertex lemma excludes primitive.
const pure=[...depth3].filter(w=>/^A{2,}b{2,}$/.test(w));
const mixed=[...depth3].filter(w=>!pure.includes(w));
const whiteheadEdges=w=>new Set(Array.from(w,(x,i)=>[inv(x),w[(i+1)%w.length]].sort().join('')));
invariant(pure.length===16&&mixed.length===18&&mixed.every(w=>whiteheadEdges(w).size===6),'wrong finite nonprimitive certificates');
const upper=[];let h=g;
for(const j of [25,21,17,13]){
 const t=slide(h,0,j,-1);h=t.h;
 upper.push({feet:[0,j],face:t.F,edges:h.E.length/2,word:red(word(h,j))});
}
invariant(upper.map(t=>t.edges).join()==='32,37,42,47'&&upper.at(-1).word==='Ba','wrong upper');
console.log(JSON.stringify({minDepth:4,tally,terminalPairs:pairs,representedDirectedTapes:2*pairs,terminalClasses:depth3.size,wordClasses:[...groups],upper},null,2));
