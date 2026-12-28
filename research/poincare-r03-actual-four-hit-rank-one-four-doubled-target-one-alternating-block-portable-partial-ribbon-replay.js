// R661: one true xyxy block in a four-doubled-target rank-one zero-row two-interval projection.
// Assign four actual mixed targets; all positive A-only gaps left as genuine open ports.
const sg=(a,b)=>b===(a+1)%3?1:-1;
const pop=x=>{let n=0;while(x){x&=x-1;n++;}return n};
function one(A,p,Mword,b,aseq,g){
 const M=1-A, af=aseq[0], edges=[],where=[],w=[],label=[],rm=[],om=[],jm=[],end=[],bo=[],bi=[],occ=[[],[],[],[]], lists=[[],[]];
 const add=(a,b)=>{
  const d=where.length;edges.push([a,b]);where.push(a,b);
  for(let v of [a,b]){const port=v.startsWith("t")||v.startsWith("z");w.push(+port+(v.startsWith("J")?1:0));label.push(port?+v[1]:-1);rm.push(0);om.push(0);jm.push(+(v.startsWith("J")))}
  return d;
 };
 for(let c=0;c<2;c++){
  const seq=c===M?Mword:aseq;
  for(let j=0;j<seq.length;j++){const v={c,j,y:seq[j],in:[-1,-1],out:[-1,-1]};lists[c].push(v);occ[v.y].push(v)}
 }
 const free=[1,2,3].filter(i=>i!==p);
 for(let c=0;c<2;c++)for(let r=0;r<2;r++){
  const begin=c===0?(r?"J0":"R0"):(r?"J"+free[0]:"R"+free[0]);
  const finish=c===0?(r?"J"+p:"R"+p):(r?"R"+free[1]:"J"+free[1]);
  const L=lists[c],tag=j=>"t"+L[j].y,mark=d=>{const v=where[d];end[(v[0]==="J"?4:0)+ +v[1]]=d};
  let d=add(begin,tag(0));mark(d);L[0].in[r]=d^1;
  for(let j=0;j<L.length-1;j++){
   if(c===M||!(g>>j&1)){d=add(tag(j),tag(j+1));L[j].out[r]=d;L[j+1].in[r]=d^1}
   else {d=add(tag(j),"z"+(4+2*j));L[j].out[r]=d;d=add("z"+(5+2*j),tag(j+1));L[j+1].in[r]=d^1;}
  }
  d=add(tag(L.length-1),finish);L[L.length-1].out[r]=d;mark(d^1);
 }
 for(let i=0;i<4;i++){const d=add("R"+i,"R"+((i+1)%4));bo[i]=d;bi[(i+1)%4]=d^1;rm[d^1]=1<<i;om[d]=1}
 const D=where.length,base=Array(D).fill(-1);
 for(let i=0;i<4;i++){base[bo[i]^1]=end[i];base[end[i]^1]=bi[i];base[bi[i]^1]=bo[i];base[end[4+i]^1]=end[4+i]}
 function make(y){
  const ret=[];
  // Alternative physical naming gauge: first ORDERED pair 01; second 02 or 12.
  for(let swap=0;swap<2;swap++)for(let mask=0;mask<4;mask++)for(let tau of [-1,1]){
   const pairs=[[0,1],swap?[1,2]:[0,2],swap?[0,2]:[1,2]],a=[[],[],[]];
   let BM=0,shared=-1;
   for(let j=0;j<3;j++){
    let [u,v]=pairs[j];if(j&&((mask>>(j-1))&1))[u,v]=[v,u];
    const q=occ[y][j],h=3-u-v,eps=(q.c===0?-1:1)*sg(u,v);
    if(q.c===M)BM+=sg(u,v);
    a[u].push({q,r:0,h,eps});a[v].push({q,r:1,h,eps});
   }
   const F=[];
   for(let z=0;z<3;z++){
    const [u,v]=a[z];
    if(u.q.c===M&&v.q.c===M)shared=u.r===v.r?u.r:2;
    const dir=sg(u.h,v.h)*u.eps*v.eps*tau;
    const R=[u.q.out[u.r],v.q.out[v.r],u.q.in[u.r],v.q.in[v.r]];
    if(dir<0)[R[1],R[3]]=[R[3],R[1]];
    for(let j=0;j<4;j++)F.push([R[j]^1,R[(j+1)%4]]);
   }
   ret.push({BM,shared,F,code:[swap,mask,tau]});
  }
  return ret;
 }
 const state=[0,1,2,3].map(y=>make(y)),cnt={tested:0,signed:0,opposite:0,lobes:0,faces:0,budget:0,kept:0,cap:{},failure:[]};
 const x=Mword[b],y=Mword[b+1],rest=[0,1,2,3].filter(i=>i!==x&&i!==y),good=state.map(v=>v.filter(s=>!s.BM));
 for(const s of good[x])for(const t of good[y]){
  cnt.tested++;
  if(s.shared===t.shared||s.shared>1||t.shared>1||s.shared<0||t.shared<0)continue;cnt.opposite++;
  const partial=base.slice();for(const [a,b] of [...s.F,...t.F]){if(partial[a]>=0)throw Error("overlap");partial[a]=b}
  let ok=true;
  for(let i=0;i<2;i++){
   const r=i?t.shared:s.shared,d=lists[M][b+i].out[r],e=lists[M][b+i+1].out[r],mid=lists[M][b+i+1].y,j=mid===af?0:3;
   if(aseq[j]!==mid)throw Error("bad terminal label");
   const ar=A===0?1:(j===0?1:0),h=j===0?lists[A][0].in[ar]:lists[A][3].out[ar];
   if(!where[h^1].startsWith("J")||partial[h]!== (h^1))throw Error("bad pendant");
   const cyc=(d,e)=>partial[d]===h&&partial[h^1]===e&&partial[e]===d;
   if(!cyc(d,e)&&!cyc(e^1,d^1))ok=false;
  }
  if(!ok)continue;cnt.lobes++;
  for(const u of good[rest[0]])for(const v of good[rest[1]]){
   cnt.signed++; const F=partial.slice();
   for(const [a,b] of [...u.F,...v.F]){if(F[a]>=0)throw Error("overlap");F[a]=b}
   ok=true;
  const pred=Array(D).fill(-1);for(let d=0;d<D;d++)if(F[d]>=0){if(pred[F[d]]>=0)throw Error("not injective");pred[F[d]]=d}
  const visited=new Set(),closed=[],open=[];
  function track(d,closedGuess){
   const path=[];let x=d,wt=0,r=0,o=0,j=0,tt=0;
   while(x>=0&&!visited.has(x)){visited.add(x);path.push(x);wt+=w[x];r|=rm[x];o|=om[x];j|=jm[x];if(label[x]>=0)tt|=1<<label[x];x=F[x]}
   if(closedGuess&&x!==d)throw Error("bad orbit");if(!closedGuess&&x>=0)throw Error("bad tail");
   return {path,wt,r,o,j,tt};
  }
  for(let d=0;d<D;d++)if(pred[d]<0)open.push(track(d,false));
  for(let d=0;d<D;d++)if(!visited.has(d))closed.push(track(d,true));
  if(visited.size!==D)throw Error("dart omission");
  let c2=0,ex=0;
  for(let a of closed){
   if(a.o){if(a.path.length!==4||a.wt||a.r||a.j)ok=false;continue}
   if(a.wt<2||a.wt%2)ok=false;
   if(a.wt===2){
    if(a.j||pop(a.tt)!==2||!((pop(a.r)===1&&a.path.length===4)||((a.r===5||a.r===10)&&a.path.length===6)))ok=false;
    else c2++;
   }
   ex+=Math.max(0,a.wt-4);
  }
  // Every actual possible weight-two face at completion uses two actual R-near targets only.
  // All R-near triple points are among the four assigned M-doubled targets, with complete assigned successors; so c2 is exact.
  for(let a of open)ex+=Math.max(0,a.wt-4);
  cnt.cap[c2]=(cnt.cap[c2]||0)+1;
  const f={s:s.code,t:t.code,u:u.code,v:v.code,c2,ex,closed:closed.map(a=>a.wt),open:open.map(a=>a.wt)};
  if(!ok){continue}
  cnt.faces++;
  if(ex>2*c2){continue}
  cnt.budget++;cnt.kept++;cnt.failure.push(f);
  }
 }
 return {A:A===0?"P":"E",p,Mword,b,aseq,g,...cnt};
}

for(let A=0;A<2;A++)for(let p of [1,3])for(const [word,b] of [["02031312",3],["02121303",1],["02131302",2]]){
 const M=[...word].map(Number),x=M[b],y=M[b+1],rest=[0,1,2,3].filter(i=>i!==x&&i!==y);
 const rows=[];
 for(let a of [x,y])for(let i of [0,1])for(let g=1;g<8;g++){
  const q=[a,rest[i],rest[i^1],a===x?y:x];
  // Empty actual A gap requires unlike true M parity (homogeneous colors).
  if(q.slice(0,3).some((z,j)=>!(g>>j&1)&&((z<2)===(q[j+1]<2))))continue;
  rows.push(one(A,p,M,b,q,g));
 }
 let total={A,p,word,cases:rows.length,tested:0,opposite:0,lobes:0,signed:0,faces:0,budget:0,kept:0,cap:{}};
 for(let r of rows){for(let k of ["tested","opposite","lobes","signed","faces","budget","kept"])total[k]+=r[k];for(let k in r.cap)total.cap[k]=(total.cap[k]||0)+r.cap[k];if(r.kept)console.log(JSON.stringify(r))}
 console.log(JSON.stringify(total));
}
