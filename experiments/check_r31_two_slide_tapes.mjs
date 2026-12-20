// R31: exact ribbon replay for the marked R29 fixture, not a general importer.
const INITIAL=[[18,2,12,16,0,10,14],[13,33,9,15,11,1,17],[31,7,23,29,5,21,27,3,19,25],[26,20,4,28,22,6,30,24,8,32]];
const invariant=(q,msg)=>{if(!q)throw new Error(msg)};
const fresh=()=> {
 const R=INITIAL.map(row=>row.slice()),N=34,V=[],X=[],E=Array.from({length:N},(_,i)=>i^1),D=E.map((_,i)=>i%2?-1:1);
 R.forEach((row,v)=>row.forEach(i=>V[i]=v));
 for(const [l,r] of [[0,5],[5,17]])for(let k=l;k<r;k++){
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
const g=fresh();check(g);let n1=0,n2=0,good1=0,good2=0,goodAB=0,sample=null;
steps(g,(i,j,t)=>{
 n1++;const w1=word(t.h,j);if(primitive(w1))good1++;
 steps(t.h,(u,v,s)=>{
  n2++;const w2=word(s.h,v),z=red(w2);
  if(primitive(w2))good2++;
  if(['aB','Ba','Ab','bA'].includes(z)){
   goodAB++;
   if(sample===null)sample={first:[i,j],firstFace:t.F,sign1:t.s,firstPairs:t.localNew,firstWord:red(w1),second:[u,v],secondFace:s.F,sign2:s.s,secondPairs:s.localNew,secondWord:z,childRot:s.h.R};
  }
 });
});
const rejected=[];
for(const [i,j,s,label] of [[0,33,null,'differentFace'],[0,17,1,'wrongSign']]){
 let failure=null;try{slide(g,i,j,s)}catch(e){failure=e.message}
 invariant(failure!==null,'bad feet accepted');rejected.push([label,failure]);
}
const k=slide(g,0,17).h;
function badSplice(g,pairs,label){
 const h={...g,E:g.E.slice()};for(const [a,b] of pairs){h.E[a]=b;h.E[b]=a;}
 invariant(faces(h).length===20,'adversarial control changed F');
 let failure=null;try{check(h)}catch(e){failure=e.message}
 invariant(failure!==null,'bad splice accepted');rejected.push([label,failure]);
}
badSplice(k,[[12,16],[13,34]],'wrong twins, same Euler');
badSplice(k,[[16,17],[34,35]],'forgot splice, same Euler');
// Stronger control: a different legitimate first slide can mimic coarse checks.
const wrong={...k,E:k.E.slice()};
for(const [a,b] of [[16,17],[34,35],[18,36],[19,37]]){wrong.E[a]=b;wrong.E[b]=a;}
check(wrong);
const rotations=w=>Array.from(w,(_,i)=>w.slice(i)+w.slice(0,i));
const wanted=red(word(k,17)), actual=red(word(wrong,17));
invariant(rotations(wanted).concat(rotations(reverse(wanted))).includes(actual),'control changed cyclic word');
invariant(JSON.stringify(k.E)!==JSON.stringify(wrong.E),'control did not change exact splice');
const wrongF=faces(wrong).find(f=>f.includes(0));
invariant(!wrongF.includes(13),'wrong phase kept certified second band');
rejected.push(['different legal first slide substituted','exact splice and next face differ']);
invariant(n1===28&&n2===1232&&good1===0&&good2===176&&goodAB===176,'unexpected exhaustive tally');
invariant(sample.first.toString()==='0,17'&&sample.second.toString()==='0,13'&&sample.secondWord==='Ba','unexpected selected tape');
console.log(JSON.stringify({n1,n2,good1,good2,goodAB,sample,rejected},null,2));
