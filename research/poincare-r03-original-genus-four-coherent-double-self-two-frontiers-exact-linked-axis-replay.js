// Exact cyclic word and oriented-lift axis utilities. No geometric numerical sampling.
const mod=(x,n)=>(x%n+n)%n;
const inv=w=>[...w].reverse().map(x=>-x);
function red(w){const v=[];for(const x of w)if(v.at(-1)===-x)v.pop();else v.push(x);return v;}
function cyc(w){const v=red(w);while(v.length>1&&v[0]===-v.at(-1)){v.pop();v.shift();}return v;}
function whitehead(boundary,odd,n){
 const G=Array.from({length:n},(_,i)=>i+1), L=G.flatMap(i=>[i,-i]),ops=[];
 let B=boundary.map(cyc),J=cyc(odd);
 while(true){
  let best=B.reduce((s,w)=>s+w.length,0),op=null;
  for(const a of L)for(let s=0;s<(1<<L.length);s++){
   const inS=x=>s>>L.indexOf(x)&1;if(!inS(a)||inS(-a))continue;
   const f=x=>Math.abs(x)===Math.abs(a)?[x]:[...(inS(-x)?[-a]:[]),x,...(inS(x)?[a]:[])];
   const C=B.map(w=>cyc(w.flatMap(f))),z=C.reduce((s,w)=>s+w.length,0);
   if(z<best){best=z;op={a,s,f,C};}
  }
  if(!op)break;B=op.C;J=cyc(J.flatMap(op.f));ops.push([op.a,op.s]);
 }
 return {B,J,ops};
}
function marked(B,n){
 const L=Array.from({length:n},(_,i)=>[i+1,-i-1]).flat(), A=new Map(L.map(x=>[x,[]]));
 for(const w of B)for(let i=0;i<w.length;i++){const a=-w[i],b=w[(i+1)%w.length];A.get(a).push(b);A.get(b).push(a);}
 if(L.some(x=>A.get(x).length!==2))return null;
 const rho=[];let p=0,q=L[0];do{rho.push(q);const [a,b]=A.get(q);[q,p]=[a===p?b:a,q];if(rho.length>L.length)return null;}while(q!==rho[0]);
 if(rho.length!==L.length)return null;
 const fa=(a,b)=>mod(rho.indexOf(b)-rho.indexOf(a),rho.length)===1?0:1;
 const t=Array(n+1).fill(-1);
 for(const w of B)for(let i=0;i<w.length;i++){
  const g=w[i],x=fa(g,-w[mod(i-1,w.length)]),y=fa(-g,w[(i+1)%w.length]),a=Math.abs(g),u=+(x===y);
  if(t[a]!==-1&&u!==t[a])throw Error("inconsistent twist");t[a]=u;
 }
 return {rho,t};
}
function axes(w,rho,t){
 const n=w.length, W=i=>w[mod(i,n)], sheet=[0];for(const x of w)sheet.push(sheet.at(-1)^t[Math.abs(x)]);
 if(sheet.at(-1))throw Error("odd word in orientation cover");
 const S=i=>sheet[mod(i,n)];
 const dirs=(h,i)=>h===1?W(i):-W(i-1);
 const order=u=>u?[...rho].reverse():rho;
 const before=(s,from,a,b,ccw=true)=>{
  const R=order(s),r=R.length, ix=x=>R.indexOf(x);
  return mod((ix(a)-ix(from))*(ccw?1:-1),r)<mod((ix(b)-ix(from))*(ccw?1:-1),r);
 };
 const left=(s,back,fwd,x)=>before(s,fwd,x,back);
 const events=[];
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  if(S(i)===S(j))continue; // A starts at sheet 0, B at sheet 1.
  const old=-W(i-1),fresh=W(i),bp=W(j),bm=-W(j-1);
  if(old===bp||old===bm)continue; // not the first vertex along A.
  const o=fresh===bp?1:fresh===bm?-1:0;
  let k=0,bLeft,isCross,outdir;
  if(!o){
   const p=left(S(i),old,fresh,bp),m=left(S(i),old,fresh,bm);
   if(p===m)continue;
   bLeft=p;outdir=p?1:-1;
  }else{
   while(k<=2*n&&W(i+k)===dirs(o,j+o*k))k++;
   if(k>2*n)continue; // identical periodic forward axis.
   const tail0=dirs(-o,j),tail1=dirs(o,j+o*k);
   const L0=left(S(i),old,fresh,tail0),L1=left(S(i+k),-W(i+k-1),W(i+k),tail1);
   if(L0===L1)continue;
   bLeft=o===1?L1:L0;outdir=L1?o:-o;
  }
  const end=!!o&&outdir===o;
  const ai=i+(end?k:0),bj=j+(end?o*k:0);
  events.push({i,j,k,o,kLeft:mod(ai,n),offA:i-ai,jLeft:bj,dir:outdir,sign:bLeft?1:-1});
 }
 // Sort the left endpoints of the disjoint B axes around the (oriented) ideal boundary.
 function comp(a,b){
  if(a.kLeft!==b.kLeft)return a.kLeft-b.kLeft;
  let s=S(a.kLeft),v=a.jLeft,u=b.jLeft,anchor=-W(a.kLeft-1);
  for(let k=0;k<=2*n;k++){
   const x=dirs(a.dir,v),y=dirs(b.dir,u);
   if(x!==y)return before(s,anchor,x,y,false)?-1:1;
   v+=a.dir;u+=b.dir;s^=t[Math.abs(x)];anchor=-x;
  }
  throw Error("coincident left B end");
 }
 events.sort(comp);
 const K=new Map(events.map((r,i)=>[r.i+","+r.j,i]));
 for(const r of events){
  const u=r.o<0?mod(r.j-r.k,n):r.j,v=r.o<0?mod(r.i+r.k,n):r.i;
  r.mate=K.get(u+","+v);if(r.mate===undefined)throw Error("absent deck mate "+JSON.stringify(r));
 }
 for(let i=0;i<events.length;i++){
  const a=events[i],j=a.mate,b=events[j];
  if(j===i||b.mate!==i||b.sign!==a.sign)throw Error("bad deck pairing");
  a.projectedAnchor=a.kLeft+a.offA+(j<i&&a.o<0?a.k:0);
 }
 return events;
}
function contours(w,events){
 const n=events.length,V=[],w0=i=>w[mod(i,w.length)];
 const W=(s,t)=>s<=t?Array.from({length:t-s},(_,i)=>w0(s+i)):inv(Array.from({length:s-t},(_,i)=>w0(t+i)));
 const EW=events.map((v,i)=>W(v.projectedAnchor,events[(i+1)%n].projectedAnchor+(i===n-1?w.length:0)));
 const Z=i=>i<=events[i].mate?0:1;
 for(let i=0;i<n;i++){
  const e=events[i],j=e.mate;if(j<i)continue;
  const a=[-mod(i-1,n)-1,i+1],b=[-mod(j-1,n)-1,j+1];
  V.push(e.sign>0?[a[0],b[0],a[1],b[1]]:[a[0],b[1],a[1],b[0]]);
 }
 const A={},B={};const join=(J,a,b)=>{J[a]=b;J[b]=a;};
 for(const v of V)for(let i=0;i<v.length;i++)join(A,v[i]+":L",v[(i+1)%v.length]+":R");
 for(let i=0;i<n;i++){const z=Z(i)^Z((i+1)%n),a=i+1,b=-a;join(B,a+":L",b+(z?":L":":R"));join(B,a+":R",b+(z?":R":":L"));}
 const rem=new Set(Object.keys(A)),C=[],idx={};
 while(rem.size){const o=rem.values().next().value;let k=o,c=[];
  do{c.push(Number(k.split(":")[0]));idx[k]=idx[B[k]]=C.length;rem.delete(k);rem.delete(B[k]);k=A[B[k]];}while(k!==o);
  C.push({path:c,word:cyc(c.flatMap(x=>x>0?EW[x-1]:inv(EW[-x-1]))),adj:[]});
 }
 for(let i=1;i<=n;i++){const a=idx[i+":L"],b=idx[i+":R"];C[a].adj.push(b);if(a!==b)C[b].adj.push(a);}
 return C;
}
function cyclicEq(a,b){if(a.length!==b.length)return false;if(!a.length)return true;for(const z of [b,inv(b)])for(let i=0;i<a.length;i++)if(a.every((x,j)=>x===z[(i+j)%a.length]))return true;return false;}

const assert=(x,m)=>{if(!x)throw Error(m);};
const all=new Function(source.split("const totals=")[0]+"return rows.filter(r=>r.ranks.includes(5-r.b));")();
let receipt;
new Function("source","console",phaseSource)(source,{log:x=>again(JSON.parse(x))});
function again(x){receipt=x;}
const out=[];
for(const q of receipt.rows){
 const r=all[q.i];
 if(!r.coh||r.b!==1||!(r.x.length===4||r.y.length===4))continue;
 const [w]=r.rel,k=w.findIndex(x=>Math.abs(x)>1&&w.filter(y=>Math.abs(x)===Math.abs(y)).length===1),x=w[k];
 assert(k>=0,"no literal disk cap elimination");
 const Z=[...inv(w.slice(0,k)),...inv(w.slice(k+1))],f=y=>y===x?Z:y===-x?inv(Z):[y];
 const F=[1,2,3,4,5].filter(y=>y!==Math.abs(x)),ff=y=>Math.sign(y)*(1+F.indexOf(Math.abs(y)));
 const J=cyc(r.j.flatMap(f).map(ff));
 assert(q.phases.length===2,"missing integral phase");
 for(const u of q.phases){
  const pow=(g,n)=>Array(Math.abs(n)).fill(n<0?-g:g);
  const D=cyc([...r.one,...pow(1,u),...r.two,...pow(1,u+r.del)].flatMap(f).map(ff));
  const V=whitehead([D],J,4),g=marked(V.B,4);
  assert(g&&V.B[0].length===8&&g.t.some(x=>x===1),"not a genuine N4 paired polygon");
  const ev=axes(V.J,g.rho,g.t),cs=contours(V.J,ev);
  const old=cs.flatMap((z,i)=>cyclicEq(z.word,V.B[0])?[i]:[]);
  assert(ev.length===10&&cs.length===3&&old.length===1,"unexpected original orbit count");
  const O=old[0],counts={};
  for(const v of cs[O].adj)counts[v]=(counts[v]??0)+1;
  assert(!(O in counts)&&Object.values(counts).sort((a,b)=>a-b).join(",")==="2,6","unexpected old star");
  assert(cs.filter((_,i)=>i!==O).every(z=>z.word.length===0),"nontrivial other boundary word");
  out.push({i:q.i,u,D:V.B[0],J:V.J,ops:V.ops,rho:g.rho,theta:g.t.slice(1),
      eventOrder:ev.map(e=>[e.i,e.j,e.k,e.o,e.sign,e.mate]),oldDoors:Object.values(counts).sort((a,b)=>a-b)});
 }
}
assert(out.length===16,"bad exact phase count");
console.log(JSON.stringify(out));