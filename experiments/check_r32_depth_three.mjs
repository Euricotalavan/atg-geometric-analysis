// R32: three moves are necessary and sufficient on this one marked chart.
const INITIAL=(()=>{
 const slopes=[[[2,1],[3,1]],[[7,3],[10,3]]],vs=Array.from({length:4},()=>[]);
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
 const R=INITIAL.map(row=>row.slice()),N=44,V=[],X=[],E=Array.from({length:N},(_,i)=>i^1),D=E.map((_,i)=>i%2?-1:1);
 R.forEach((row,v)=>row.forEach(i=>V[i]=v));
 for(const [l,r] of [[0,5],[5,22]])for(let k=l;k<r;k++){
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
const canonical=w=>[red(w),reverse(red(w))].flatMap(x=>Array.from(x,(_,i)=>x.slice(i)+x.slice(0,i))).sort()[0]??'';
const pure=[[2,3],[3,4],[5,7],[7,10],[9,13],[11,16],[12,17],[16,23]];
const modes=new Set(pure.map(([p,q])=>canonical('A'.repeat(p)+'b'.repeat(q))));
const mixed=[
 ['AAAAABBBAAAAAbbbbbbbbbbAAbbbbbbbbbb',[0,2,3,4,1],[1,3,2,0,4],24],
 ['AAAAAAAbbbAAAAAAAbbbbbbbaabbbbbbb',[0,2,3,1],[1,0,3,2],40]
];
const compose=(a,b)=>b.map(i=>a[i]), pinv=a=>a.map((_,i)=>a.indexOf(i));
const mixedSeen=new Map();
for(const [w,a,b,count] of mixed){
 const id=a.map((_,i)=>i),A=pinv(a),B=pinv(b),image={a,b,A,B};
 invariant(JSON.stringify(compose(a,A))===JSON.stringify(id)&&JSON.stringify(compose(b,B))===JSON.stringify(id),'nonpermutation');
 const z=Array.from(w).reduce((p,l)=>compose(p,image[l]),id);
 invariant(JSON.stringify(z)===JSON.stringify(id)&&JSON.stringify(compose(a,b))!==JSON.stringify(compose(b,a)),'invalid mixed quotient');
 mixedSeen.set(canonical(w),{count,seen:0});
}
const tally=[0,0,0],words=new Set();
function inspect(h,depth){
 const seen=new Set(),c=colors(h);
 for(let d=0;d<c.length;d++)if(!seen.has(c[d])){
  seen.add(c[d]);const w=word(h,d),m=canonical(w);
  invariant(!primitive(w),'unexpected shallow primitive');words.add(m);
  invariant(modes.has(m)||mixedSeen.has(m),'unverified primitive class');
  if(depth===2&&mixedSeen.has(m))mixedSeen.get(m).seen++;
 }
 tally[depth]++;
}
inspect(g,0);steps(g,(_i,_j,t)=>{inspect(t.h,1);steps(t.h,(_u,_v,s)=>inspect(s.h,2))});
invariant(tally.join() === '1,28,1512'&&words.size===10&&[...mixedSeen.values()].every(x=>x.count===x.seen),'incorrect replay tally');
const witness=[];
let h=g;
for(const j of [21,17,13]){
 const t=slide(h,0,j,-1);h=t.h;
 witness.push({feet:[0,j],face:t.F,edges:h.E.length/2,word:red(word(h,j))});
}
invariant(witness.at(-1).word==='Ba'&&witness.map(x=>x.edges).join()==='27,32,37','incorrect upper witness');
console.log(JSON.stringify({minimumDepth:3,tally,classes:words.size,mixed:[...mixedSeen.values()],witness},null,2));
