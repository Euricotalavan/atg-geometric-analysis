// R661: two true doubled-target local ribbon, all k=2 rank-one t>2 two-interval rows.
// Uses direct partial successor chains. No complete interior A word or other target assigned.
const sg=(a,b)=>b===(a+1)%3?1:-1;
const pop=x=>{let n=0;while(x){x&=x-1;n++;}return n};
function one(A,p,af){
 const M=1-A, al=af^1, edges=[],where=[],w=[],label=[],rm=[],om=[],jm=[],end=[],bo=[],bi=[],occ=[[],[]], lists=[[],[]];
 const add=(a,b)=>{
  const d=where.length;edges.push([a,b]);where.push(a,b);
  for(let v of [a,b]){const port=v.startsWith("t")||v.startsWith("z");w.push(+port+(v.startsWith("J")?1:0));label.push(port?+v[1]:-1);rm.push(0);om.push(0);jm.push(+(v.startsWith("J")))}
  return d;
 };
 for(let c=0;c<2;c++){
  const seq=c===M?[0,1,0,1]:[af,al];
  for(let j=0;j<seq.length;j++){const v={c,j,y:seq[j],in:[-1,-1],out:[-1,-1]};lists[c].push(v);occ[v.y].push(v)}
 }
 const free=[1,2,3].filter(i=>i!==p);
 for(let c=0;c<2;c++)for(let r=0;r<2;r++){
  const begin=c===0?(r?"J0":"R0"):(r?"J"+free[0]:"R"+free[0]);
  const finish=c===0?(r?"J"+p:"R"+p):(r?"R"+free[1]:"J"+free[1]);
  const L=lists[c],tag=j=>"t"+L[j].y,mark=d=>{const v=where[d];end[(v[0]==="J"?4:0)+ +v[1]]=d};
  let d=add(begin,tag(0));mark(d);L[0].in[r]=d^1;
  if(c===M)for(let j=0;j<3;j++){d=add(tag(j),tag(j+1));L[j].out[r]=d;L[j+1].in[r]=d^1}
  else{
   // Separate portals: first and last interior A visits have opposite actual parity.
   d=add(tag(0),"z2");L[0].out[r]=d;
   d=add("z3",tag(1));L[1].in[r]=d^1;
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
 const state=[make(0),make(1)],cnt={tested:0,signed:0,opposite:0,lobes:0,faces:0,budget:0,kept:0,cap:{},failure:[]},seen=new Set();
 for(const s of state[0])for(const t of state[1]){
  cnt.tested++;if(s.BM||t.BM)continue;cnt.signed++;
  if(s.shared===t.shared||s.shared>1||t.shared>1||s.shared<0||t.shared<0)continue;cnt.opposite++;
  const F=base.slice();for(const [a,b] of [...s.F,...t.F]){if(F[a]>=0)throw Error("successor overlap");F[a]=b}
  const pred=Array(D).fill(-1);for(let d=0;d<D;d++)if(F[d]>=0){if(pred[F[d]]>=0)throw Error("not injective");pred[F[d]]=d}
  // Physical lobe faces: x-loop goes M indices 0,1,2; y-loop 1,2,3.
  let ok=true;
  for(let i=0;i<2;i++){
   const r=i?t.shared:s.shared,d=lists[M][i].out[r],e=lists[M][i+1].out[r],mid=lists[M][i+1].y,j=mid===af?0:1;
   const ar=A===0?1:(j===0?1:0),h=j===0?lists[A][0].in[ar]:lists[A][1].out[ar];
   if(!where[h^1].startsWith("J")||F[h]!== (h^1))throw Error("bad pendant");
   const cyc=(d,e)=>F[d]===h&&F[h^1]===e&&F[e]===d;
   if(!cyc(d,e)&&!cyc(e^1,d^1))ok=false;
  }
  if(!ok)continue;cnt.lobes++;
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
  // All R-near triple points are x or y, with complete assigned successors; so c2 is exact.
  for(let a of open)ex+=Math.max(0,a.wt-4);
  cnt.cap[c2]=(cnt.cap[c2]||0)+1;
  const f={s:s.code,t:t.code,c2,ex,closed:closed.map(a=>a.wt),open:open.map(a=>a.wt)};
  if(!ok){cnt.failure.push({reason:"closed-face",...f});continue}
  cnt.faces++;
  if(ex>2*c2){cnt.failure.push({reason:"partial-excess",...f});continue}
  cnt.budget++;cnt.kept++;
 }
 return {A:A===0?"P":"E",p,af,...cnt};
}
for(let A=0;A<2;A++)for(let p of [1,3])for(let af=0;af<2;af++)console.log(JSON.stringify(one(A,p,af)));
