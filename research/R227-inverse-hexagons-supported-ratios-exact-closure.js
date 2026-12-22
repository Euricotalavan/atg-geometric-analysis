"use strict";
// Standalone exact checker: run with Node.js.
const R=(()=>{

const POS=[[1,1],[2,2],[3,3],[-2,-1],[-3,-2],[-1,-3]];
const EDGES=POS.concat(POS.map(([x,y])=>[-x,-y]));
const inv=i=>(i+6)%12;
const vals=[1,2,3,-1,-2,-3];
const mps=[0,1].map(k=>vals.map(v=>EDGES.map((row,i)=>row[k]===v?i:-1).filter(i=>i>=0)));
const around=(p,q,r)=>r!==p&&(r-p+12)%12<(q-p+12)%12;
const il=(p,q,r,s)=>around(p,q,r)!==around(p,q,s);
function allM(a,b){if(a.length===0)return [[]];let out=[];for(let i=1;i<a.length;i++)for(const tail of allM(a.filter((_,j)=>j!==0&&j!==i)))out.push([[a[0],a[i]],...tail]);return out;}
const MATS=allM(Array.from({length:12},(_,i)=>i)).map(m=>[m,m.map((x,i)=>m.map((y,j)=>i>j&&il(...x,...y)))]);
const reduce=w=>{const q=[];for(const x of w){if(q.at(-1)===-x)q.pop();else q.push(x)}return q};
const bw=(B,i)=>i>0?B[i-1]:B[-i-1].slice().reverse().map(a=>-a);
const mats=B=>vals.map(v=> vals.map(w=>vals.findIndex(u=>bw(B,u).join()===reduce([...bw(B,-v),...bw(B,w)]).join())));
const perms=a=>a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[x,...p])):[[]];
const orders=perms([1,2,3,4,5]);
const models=new Map();
const reg=(B,type)=>{const M=mats(B),s=M.flat().join();if(!models.has(s))models.set(s,{M,ex:[]});models.get(s).ex.push({B,type});}
reg([[1],[2],[3]],"free");
for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j)for(const s of [1,-1]){let B=[];B[i]=[1];B[j]=[s,s];B[3-i-j]=[2];reg(B,"square");}
for(const s of [1,-1])for(const t of [1,-1])for(const d of [false,true]){const w=[s,2*t];if(d)w.reverse();reg([[1],[2],w],"triangle");}
for(const x of [[1,2,5],[2,3,4],[2,3,6],[2,3,5],[1,2,4],[1,2,3]])for(const v of perms(x))for(const t of [1,-1])for(const u of [1,-1]){
 const Z=[v[0],t*v[1],u*v[2]],B=Z.map(n=>Array.from({length:Math.abs(n)},()=>Math.sign(n)));
 reg(B,"cyclic:"+Z.join(","));
}
function verify(k,at,L) {
 const P=mps[k];for(let i=1;i<6;i++)for(let j=0;j<i;j++){
  const U=L[i][j];if(U<0)continue;
  const [ap,an]=P[i],[bp,bn]=P[j],[cp,cn]=P[U];
  const alt=il(at[ap],at[an],at[bp],at[bn]);
  const a1=around(at[inv(ap)],at[inv(an)],at[cp]);
  const a2=around(at[inv(ap)],at[inv(an)],at[cn]);
  const b1=around(at[inv(bp)],at[inv(bn)],at[inv(cp)]);
  const b2=around(at[inv(bp)],at[inv(bn)],at[inv(cn)]);
  if(a1!==b1||a2!==b2||alt&&(a1===a2||a1!==around(at[ap],at[an],at[bp])))return false;
 }return true;
}
function assemble(k,L) {
 const P=mps[k], result=[];
 for(const [m,c] of MATS)for(const ord of orders){
  const u=[0,...ord];let ok=true;
  for(let i=1;i<6&&ok;i++)for(let j=0;j<i;j++)if(c[i][j]&&L[u[i]][u[j]]<0){ok=false;break;}
  if(!ok)continue;
  for(let b=0;b<32;b++){
   const at=[], word=[];
   for(let i=0;i<6;i++){const [ap,an]=P[u[i]],s=i>0?(b>>(i-1)&1):0;at[ap]=m[i][s];at[an]=m[i][1-s];}
   if(!verify(k,at,L))continue;
   for(let i=0;i<12;i++)word[at[i]]=i;
   let key=0;for(let i=1;i<12;i++)key=key*12+word[i];result.push(key);
  }
 }result.sort((a,b)=>a-b);return result;
}
return {MATS,models:[...models.values()],assemble,verify,mps,around,il}

})();
const T=(()=>{
"use strict";
// Common ribbon routines copied from seat 1's independently checked generic runner; interleaving inverse-row pairs are skipped.
// Run: node poincare-r02-free-inverse-hexagons-exact-ribbon-closure.js
// With V8 tool: new Function("console", source)({log: text}).

const POS = [[1,1],[2,2],[3,3],[-2,-1],[-3,-2],[-1,-3]];
const EDGES = POS.concat(POS.map(([a,b])=>[-a,-b]));
const inv = i => (i+6)%12;
const mates = k => EDGES.map((p,i)=>EDGES.findIndex((q,j)=>j!==i&&q[k]===p[k]));
const rowMate = mates(0), colMate = mates(1);
const pairs = m => m.flatMap((j,i)=>i<j?[[i,j]]:[]);
const colPairs = pairs(colMate);
const perfect = n => n===0?[[]]:
  Array.from({length:n/2},(_,i)=>2*i+1).flatMap(j=>
    perfect(j-1).flatMap(l=>perfect(n-j-1).map(r=>[[0,j],...l.map(([a,b])=>[a+1,b+1]),...r.map(([a,b])=>[a+j+1,b+j+1])])));
const perm = x => x.length?x.flatMap((a,i)=>perm(x.filter((_,j)=>i!==j)).map(p=>[a,...p])):[[]];
const rowOrders = perm(pairs(rowMate).filter(([i])=>i!==0));
const around = (p,q,r) => r!==p && (r-p+12)%12 < (q-p+12)%12;
const interleaves = (p,q,r,s) => around(p,q,r)!==around(p,q,s);
const interval = (p,q) => {
  let visits=1<<p, edges=0;
  for(let j=p;j!==q;){edges|=1<<j;j=(j+1)%12;visits|=1<<j;}
  return {visits,edges};
};
const out=p=>2*p, incoming=p=>2*p+1;
const assert = (ok, msg) => { if(!ok) throw Error(msg); };

function comparators(k,at,word) {
  return [1,2,3].map(z=>{
    const i=EDGES.findIndex(e=>e[k]===z), j=(k===0?rowMate:colMate)[i];
    const [p,q,r,s]=[i,j,inv(i),inv(j)].map(e=>at[e]);
    let comp=null;
    for(const [a,b] of [[p,q],[q,p]])for(const [c,d] of [[r,s],[s,r]]){
      const I=interval(a,b),J=interval(c,d);
      if(I.visits&J.visits)continue;
      assert(comp===null,"Unique disjoint-interval comparator");
      const mask=I.visits|J.visits;
      const local=Array.from({length:6},()=>[]);
      const ends={[a]:out(a),[b]:incoming(b),[c]:out(c),[d]:incoming(d)};
      for(let p=0;p<12;p++)if(mask>>p&1){
        const t=word[p], node=t%6;
        if(p in ends) {
          if(t<6)local[node].push([ends[p],ends[at[inv(t)]]]);
        } else local[node].push([out(p),incoming(p)]);
      }
      comp={edges:I.edges|J.edges,local,simple:local.every(l=>l.length<=1)};
    }

    return comp;
  }).filter(Boolean);
}

function pairQuality(A,B,at) {
  const shared=A.edges&B.edges, common=[];
  for(let e=0;e<12;e++)if(shared>>e&1)common.push(e);
  let once=false;
  for(let z=0;z<1<<common.length;z++){
    let flips=0,count=0;
    for(let i=0;i<common.length;i++)if(z>>i&1)flips|=1<<common[i];
    for(let i=0;i<6;i++){
      if(!A.local[i].length||!B.local[i].length)continue;
      const p=at[i],q=at[i+6],cycle=[out(p),out(q),incoming(p),incoming(q)];
      const points=[];
      for(const h of cycle){
        const edge=((h>>1)-(h&1)+12)%12;
        const useA=A.edges>>edge&1, useB=B.edges>>edge&1;
        if(useA&&useB) {
          const flip=(flips>>edge&1)^(h&1);
          if(flip)points.push(2*h+1,2*h); else points.push(2*h,2*h+1);
        } else if(useA)points.push(2*h);
        else if(useB)points.push(2*h+1);
      }
      for(const [p,q] of A.local[i])for(const [r,s] of B.local[i]){
        const [x,y]=[points.indexOf(2*p),points.indexOf(2*q)].sort((a,b)=>a-b);
        const z=points.indexOf(2*r+1),w=points.indexOf(2*s+1);
        assert(x>=0&&y>=0&&z>=0&&w>=0,"Actual local endpoint slots");
        if((x<z&&z<y)!==(x<w&&w<y))count++;
      }
      if(count>1)break;
    }
    if(count===0)return 2;
    if(count===1&&(A.simple||B.simple))once=true;
  }
  return once?1:0;
}

function ribbonFaces(at,word) {
  const rotation=[],seen=[],result=[];
  for(let i=0;i<6;i++){
    const p=at[i],q=at[i+6],cycle=[out(p),out(q),incoming(p),incoming(q)];
    for(let k=0;k<4;k++)rotation[cycle[k]]=cycle[(k+1)%4];
  }
  for(let h=0;h<24;h++)if(!seen[h]){
    let f=[],k=h;
    do{
      seen[k]=true;
      const j=k>>1,p=(j+(k&1?-1:1)+12)%12;
      f.push([word[j],word[p]]);
      k=rotation[2*p+(k&1?0:1)];
    }while(k!==h);
    result.push(f);
  }
  return result;
}
const reduce = w => {
  const out=[];for(const x of w)if(x){if(out.length&&out[out.length-1]===-x)out.pop();else out.push(x);}
  return out;
};
function pureCuffs(faces) {
  const off=(i,k)=>i<6?POS[i][k]:0;
  const values=faces.map(face=>[0,1].map(k=>reduce(face.flatMap(([a,b])=>[-off(a,k),off(b,k)]))));
  return values.some(([a,b])=>!a.length&&b.length)&&values.some(([a,b])=>a.length&&!b.length);
}

function pairedMonogons(word){
  const labels=[];
  for(let i=0;i<12;i++)if(word[(i+1)%12]===inv(word[i]))labels.push(EDGES[inv(word[i])]);
  if(labels.length!==6)return false;
  const A=[],B=[];
  for(let i=0;i<6;i++){
    const j=(i+1)%6,[a,b]=labels[i],[c,d]=labels[j];
    if(a===-c && b!==-d)A.push([i,j]);
    if(b===-d && a!==-c)B.push([i,j]);
  }
  return A.some(p=>B.some(q=>p.every(i=>!q.includes(i))));
}


const cache=new Map();
function decode(x){
 const w=Array(12), at=Array(12);w[0]=at[0]=0;for(let i=11;i>0;i--){w[i]=x%12;x=Math.floor(x/12);at[w[i]]=i;}return {w,at};
}
function checkAllTracks(k){
 if(cache.has(k))return cache.get(k);const {w,at}=decode(k);
 const A=comparators(0,at,w),B=comparators(1,at,w);let best=0;
 for(const a of A)for(const b of B){if(best===2)break;best=Math.max(best,pairQuality(a,b,at));}
 if(best===2){cache.set(k,2);return 2;}
 if(best===1){cache.set(k,1);return 1;}
 const fs=ribbonFaces(at,w);if((8-fs.length)/2>=3){cache.set(k,3);return 3;}
 if(pairedMonogons(w)){cache.set(k,4);return 4;}
 cache.set(k,0);return 0;
}
function faces(k){const {w,at}=decode(k);return ribbonFaces(at,w);}
return {checkAllTracks,faces,cache,decode};

})();

const A = (ok,msg) => { if(!ok) throw Error(msg) };
const perms=a=>a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[x,...p])):[[]];
const G=perms([0,1,2]).flatMap(p=>Array.from({length:8},(_,b)=>{
 const q=p.map((x,i)=>x+3*(b>>i&1));
 return q.concat(q.map(x=>(x+3)%6));
}));
function iso(P,Q,f){
 for(let i=0;i<6;i++)for(let j=0;j<6;j++){
  if(Q[f[i]][f[j]]!==(P[i][j]<0?-1:f[P[i][j]]))return false;
 }return true;
}
const reps=[], eq=[];
for(let i=0;i<R.models.length;i++){
 let ok;
 for(const j of reps){const f=G.find(f=>iso(R.models[j].M,R.models[i].M,f));if(f){ok=[j,f];break}}
 if(!ok){reps.push(i);ok=[i,G[0]]}
 eq.push(ok);
}
A(R.MATS.length===10395&&R.models.length===73&&reps.join()==="0,1,13,21,25,49","Profile coverage");
A(reps.map(j=>eq.filter(([u])=>u===j).length).join()==="1,12,8,4,24,24","Profile orbit counts");
function transform(k,src,f){
 if(f.every((x,i)=>x===i))return src;
 const map=[];
 for(let i=0;i<6;i++)for(let q=0;q<2;q++)map[R.mps[k][i][q]]=R.mps[k][f[i]][q];
 const dst=new Array(src.length),w=new Array(12);
 for(let u=0;u<src.length;u++){
  let c=src[u],z=0;w[0]=map[0];
  for(let i=11;i>0;i--){w[i]=map[c%12];c=Math.floor(c/12);if(w[i]===0)z=i;}
  let key=0;for(let i=1;i<12;i++)key=12*key+w[(i+z)%12];
  dst[u]=key;
 }
 dst.sort((a,b)=>a-b);
 A(dst.every((x,i)=>i===0||dst[i-1]<x),"Relabel is a cyclic-word bijection");
 return dst;
}
const bases=[{},{}];
for(let k=0;k<2;k++)for(const i of reps){
 bases[k][i]=R.assemble(k,R.models[i].M);
 A(bases[k][i].every((x,j)=>j===0||bases[k][i][j-1]<x),"Normalized words unique");
}
for(let k=0;k<2;k++)A(reps.map(i=>bases[k][i].length).join()==="506880,66176,64768,8840,9632,2632","Single-side words");
const SETS=[0,1].map(k=>eq.map(([i,f])=>transform(k,bases[k][i],f)));
const count=[0,0,0,0,0], left=[];let usedProfilePairs=0;
for(let a=0;a<73;a++)for(let b=0;b<73;b++){
 if(!a&&!b)continue; // The zero/zero dependent case is a separate theorem/question.
 let i=0,j=0,seen=false;const P=SETS[0][a],Q=SETS[1][b];
 while(i<P.length&&j<Q.length){
  const u=P[i],v=Q[j];if(u<v){i++;continue;}if(u>v){j++;continue;}
  i++;j++;seen=true;
  const k=T.checkAllTracks(u);count[k]++;
  if(k===0)left.push([a,b,u]);
 }
 if(seen)usedProfilePairs++;
}
A(count.join()==="180,2264,101848,1152,180"&&usedProfilePairs===4446,"Geometric and ribbon counts");

// Cuff arithmetic. In a ratio-free side, known formal zero is the only
// arithmetic assertion. In rank one all inference is universal on the
// directed ratio profile, never testing a resized representative word.
const LPOS=[[1,1],[2,2],[3,3],[-2,-1],[-3,-2],[-1,-3]];
const red=W=>{const z=[];for(const x of W){if(z.at(-1)===-x)z.pop();else z.push(x)}return z};
const vlist=[1,2,3,-1,-2,-3];
const word=(B,i)=>i>0?B[i-1]:B[-i-1].slice().reverse().map(x=>-x);
const coefficient=W=>W.reduce((v,x)=>(v[Math.abs(x)-1]+=Math.sign(x),v),[0,0,0]);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const dot=(a,b)=>a.reduce((z,x,i)=>z+x*b[i],0);
const nonzero=a=>a.some(Boolean);
function cyclicValue(W,M){
 const equal=[],forbidden=[];
 for(let i=0;i<6;i++)for(let j=0;j<6;j++)if(i!==j)for(let k=0;k<6;k++){
  const c=coefficient([-vlist[i],vlist[j],-vlist[k]]);
  (M[i][j]===k?equal:forbidden).push(c);
 }
 for(let i=0;i<3;i++){
  forbidden.push(coefficient([vlist[i]]));
  for(let j=0;j<i;j++)forbidden.push(coefficient([vlist[i],vlist[j]]),coefficient([vlist[i],-vlist[j]]));
 }
 const v=coefficient(W),r=equal.find(nonzero);
 A(r!==undefined,"Nonzero cyclic relation in exceptional profile");
 const q=equal.find(x=>nonzero(cross(x,r)));
 if(q) return dot(v,cross(r,q))===0?0:1;
 if(!nonzero(cross(v,r)))return 0;
 return forbidden.some(f=>nonzero(cross(f,r))&&!dot(v,cross(r,f)))?1:2;
}
function possible(M){
 const e=M.ex.filter(q=>!q.type.startsWith("cyclic"));
 if(M.ex.some(q=>q.type.startsWith("cyclic")))e.push({type:"cyclic"});
 return e;
}
function evaluate(W,m,M){
 if(m.type==="free")return W.length===0?0:2; // no freeness assumption here
 if(m.type==="cyclic")return cyclicValue(W,M.M);
 return red(W.flatMap(i=>word(m.B,i))).length===0?0:1;
}
let variants=0;
for(const [a,b,u] of left){
 const P=R.models[a],Q=R.models[b];
 const FS=T.faces(u).map(face=>[0,1].map(k=>
  red(face.flatMap(([x,y])=>[x<6?-LPOS[x][k]:0,y<6?LPOS[y][k]:0].filter(Boolean)))));
 for(const x of possible(P))for(const y of possible(Q)){
  variants++;
  A(FS.some(([W,V])=>{const s=evaluate(W,x,P),t=evaluate(V,y,Q);return s===0&&t===1||s===1&&t===0;}),
    "Unresolved actual cuff case "+JSON.stringify([a,b,T.decode(u).w,x.type,y.type]));
 }
}
A(variants===420,"Arithmetic variant coverage");
console.log(JSON.stringify({profiles:R.models.length, geometricOrbits:reps.length, usedProfilePairs,
 testedOrders:count.reduce((a,b)=>a+b,0),disjoint:count[2], once:count[1], genus:count[3],
 monogons:count[4], essentialPureCuff:count[0], cuffArithmeticVariants:variants, unresolved:0}));
