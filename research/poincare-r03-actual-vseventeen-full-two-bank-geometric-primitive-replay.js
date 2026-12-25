"use strict";
const inv=x=>x===x.toLowerCase()?x.toUpperCase():x.toLowerCase();
function red(w){let a=[];for(const x of w)if(a.at(-1)===inv(x))a.pop();else a.push(x);while(a.length>1&&a[0]===inv(a.at(-1)))a=a.slice(1,-1);return a.join("");}

function planarPaired(w,on){
 const n=w.length,nd=2*n,types=[],vert=[],positive=[],E=[],chi=[0,0];
 for(let k=0;k<n;k++){const c=w[k],g=Number(c.toLowerCase()==="y"),neg=Number(c!==c.toLowerCase());types[k]=g;vert.push(2*g+neg,2*g+(neg^1));positive[k]=2*k+neg;chi[1-g]^=1;const z=2*((k+1)%n);E[2*k+1]=z;E[z]=2*k+1;}
 // Start near a cyclic boundary of long blocks, insert sequentially.
 let start=0;for(let i=0;i<n;i++)if(types[i]!==types[(i+n-1)%n]&&types[(i+1)%n]===types[i]){start=i;break;}
 const perm=Array.from({length:n},(_,k)=>(k+start)%n);
 const present=new Uint8Array(n),states=[];
 for(let d=0;d<n;d++){
  present[perm[d]]=1;const use=new Uint8Array(nd),active=[],D=[0,0,0,0],P=[0,1,2,3];let C=4;
  function root(x){while(P[x]!==x)x=P[x];return x}
  for(let j=0;j<nd;j++)if(present[j>>1]&&present[E[j]>>1]){use[j]=1;active.push(j);D[vert[j]]=1;if(j<E[j]){const x=root(vert[j]),y=root(vert[E[j]]);if(x!==y){--C;P[x]=y;}}}
  const free=D.reduce((a,b)=>a+(1-b),0);states.push({use,active,expect:2*C-4+active.length/2-free});
 }
 const list=[[],[]],R=new Int32Array(nd),M=new Int32Array(nd),visited=new Int32Array(nd),sr=Array(8).fill(0);let steps=0,leaves=0,stop=false;
 function genusZero({use,active,expect}){
  const starts=sr.fill(-1);
  for(let g=0;g<2;g++){
   const P=list[g];for(let i=0;i<P.length;i++){
    const a=P[i],b=a^1;
    if(use[a]){const c=2*g;if(starts[c]<0){starts[c]=a;starts[c+4]=a;}else{R[starts[c+4]]=a;starts[c+4]=a;}}
    if(use[b]){const c=2*g+1;if(starts[c]<0){starts[c]=b;starts[c+4]=b;}else{if(chi[g])R[starts[c+4]]=b;else R[b]=starts[c+4];starts[c+4]=b;}}
   }
   const a=2*g,b=a+1;if(starts[a]>=0)R[starts[a+4]]=starts[a];if(starts[b]>=0){if(chi[g])R[starts[b+4]]=starts[b];else R[starts[b]]=starts[b+4];}
  }
  let F=0;
  for(const a of active){if(visited[a]===steps)continue;++F;let j=a;while(visited[j]!==steps){visited[j]=steps;j=R[E[j]]}}
  return F===expect;
 }
 function rec(d){
  if(d===n){++leaves;stop=!!on({rotation:Array.from(R),edge:E,vert,chi,positive});return;}
  const k=perm[d],L=list[types[k]],a=positive[k],len=L.length;
  if(!len){L.push(a);++steps;if(genusZero(states[d]))rec(d+1);L.pop();return;}
  for(let i=1;i<=len&&!stop;i++){L.splice(i,0,a);++steps;if(genusZero(states[d]))rec(d+1);L.splice(i,1);}
 }
 rec(0);return {steps,leaves};
}

function modelDiagram(w,st,seq){
 const {rotation:R,edge:E,positive,vert,chi}=st,n=w.length,nd=2*n;
 const F=Array(nd).fill(-1);let nf=0;for(let i=0;i<nd;i++)if(F[i]<0){let j=i;while(F[j]<0){F[j]=nf;j=R[E[j]];}++nf;}
 const map=new Map(),A=E.slice(),J=Array.from({length:nd},(_,i)=>i^1),V=vert.slice(),V2=Array.from({length:nf},()=>[]);
 const D=[];
 function add(k,site){const v=V.length;if(map.has(site))throw Error("duplicated scar interval");
  const pair=[v,v+1];V.push(vert[site],vert[site]);map.set(site,pair);
  V2[F[E[site]]].push(pair);return pair;
 }
 for(const k of seq){
  const a=positive[k],g=vert[a]>>1,b=chi[g]?(a^1):(R[a]^1),U=add(k,a),N=add(k,b);
  for(let i=0;i<2;i++){const j=chi[g]?i:i^1;J[U[i]]=N[j];J[N[j]]=U[i];}
  D.push({k,a,b,U,N,faces:[F[E[a]],F[E[b]]]});
 }
 for(const ports of V2){if(ports.length===0)continue;if(ports.length!==2)throw Error("not actual simple face circuit");
  const [a,b]=ports;for(let i=0;i<2;i++){A[a[i]]=b[i^1];A[b[i^1]]=a[i];}
 }
 const RR=R.slice();for(const [a,[i,j]] of map){RR[a]=i;RR[i]=j;RR[j]=R[a];}
 const nr=V.length,RRinv=Array(nr);for(let i=0;i<nr;i++)RRinv[RR[i]]=i;
 function liftI(s,i){return s*nr+i;}
 const AL=[],JL=[],RL=[],VL=[],cls=[];
 for(let s=0;s<2;s++)for(let i=0;i<nr;i++){
  const x=liftI(s,i);AL[x]=liftI(s,A[i]);JL[x]=liftI(s^chi[V[i]>>1],J[i]);RL[x]=liftI(s,s?RRinv[i]:RR[i]);VL[x]=s*4+V[i];
 }
 function flood(start,c){
  if(cls[start]!==undefined)throw Error('lift component repeated');const Q=[start];cls[start]=c;
  for(let i=0;i<Q.length;i++)for(const y of [AL[Q[i]],JL[Q[i]]])if(cls[y]===undefined){cls[y]=c;Q.push(y);}
  return Q;
 }
 const components=[flood(0,0),flood(nr,1),flood(nd,2),flood(nr+nd,3)];
 if(components.slice(0,2).some(x=>x.length!==2*n)||components.slice(2).some(x=>x.length!==4*seq.length)||cls.filter(x=>x!==undefined).length!==2*nr)throw Error("wrong genuine lift components");
 const retained=Array.from({length:2*nr},(_,i)=>i).filter(i=>cls[i]!==3&&VL[i]!==0&&VL[i]!==5),idx=new Map(retained.map((i,j)=>[i,j])),ret=new Set(retained);
 const vertices=[1,2,3,4,6,7],A2=[],R2=[],I2=[],L2=[],C2=[],V3=[],S=[];
 for(const i of retained){
  const k=idx.get(i);let j=AL[i],l=0;
  while(!ret.has(j)){if(cls[j]===3||++l>2*nr)throw Error("tree restoration went off chart");j=AL[JL[j]];}
  A2[k]=idx.get(j);
  j=RL[i];while(!ret.has(j))j=RL[j];R2[k]=idx.get(j);
  I2[k]=idx.get(JL[i]);if(I2[k]===undefined)throw Error("retained disk lost its true inverse scar");
  V3[k]=vertices.indexOf(VL[i]);C2[k]=cls[i];L2[k]=[Math.floor(i/nr),i%nr];S[k]=VL[i];
 }
 let nf2=0,F2=Array(retained.length).fill(-1);
 for(let i=0;i<retained.length;i++)if(F2[i]<0){let j=i;while(F2[j]<0){F2[j]=nf2;j=R2[A2[j]];}++nf2;}
 const sizes=[0,1,2].map(z=>C2.filter(x=>x===z).length/2);
 if(nf2!==retained.length/2-6+2)throw Error("wrong true six-scar sphere faces");
 return {n,oldFaceCount:nf,oldR:R,edgeTrace:D,compSizes:components.map(x=>x.length),R:R2,E:A2,flip:I2,V:V3,components:C2,oldDarts:L2,physicalScars:S,faceCount:nf2,contacts:sizes};
}

function swapped(G){
 const {R,E,flip,V,components:C}=G,n=R.length;
 const incoming=[],Bseq=[],S=[];
 for(let c=0;c<3;c++){
  const d=C.indexOf(c),Q=[];let j=d;
  do{Q.push(j);incoming[j]=true;incoming[flip[j]]=false;j=E[flip[j]];}while(j!==d);
  Bseq[c]=Q;
 }
 const mate=flip.slice(),R2=[],E2=[],V2=[],Cp=[];
 for(let c=0;c<3;c++){const Q=Bseq[c],m=Q.length;for(let i=0;i<m;i++){
  const j=Q[i],k=Q[(i+1)%m];
  R2[j]=k;R2[flip[k]]=flip[j];V2[j]=2*c;V2[flip[j]]=2*c+1;
 }}
 const seen=[false,false,false,false,false,false],Aseq=[];
 for(let i=0;i<n;i++)if(!seen[V[i]]){
  const a=V[i],b=V[flip[i]],c=Aseq.length;
  seen[a]=seen[b]=true;Aseq.push([]);
  let d=i;do{const z=R[d],d1=d,z1=flip[z];
   if(E2[d1]!==undefined||E2[z1]!==undefined)throw Error("duplicate swapped edge");
   E2[d1]=z1;E2[z1]=d1;Cp[d1]=Cp[z1]=c;Aseq[c].push(d1);d=z;
  }while(d!==i);
 }
 const F=Array(n).fill(-1);let nf=0;for(let i=0;i<n;i++)if(F[i]<0){let j=i;while(F[j]<0){F[j]=nf;j=R2[E2[j]];}++nf;}
 if(nf!==n/2-4)throw Error("wrong actual B-facing rotation: "+nf);
 return {R:R2,E:E2,flip:mate,V:V2,components:Cp,faceCount:nf,Aseq,Bseq,incoming};
}

const w="XXYYxyyxYYXXyyyyy",SEQ=[7,1,2,3,4,12,13,11,0,9,8];
function circuitWord(S){
 const {rotation:R,edge:E,positive,vert,chi}=S,n=w.length,F=Array(2*n).fill(-1),L=[];
 let c=0;for(let i=0;i<2*n;i++)if(F[i]<0){let j=i;while(F[j]<0){F[j]=c;j=R[E[j]];}++c;}
 for(let k=0;k<n;k++){const a=positive[k],g=vert[a]>>1,b=chi[g]?(a^1):(R[a]^1);L.push([F[E[a]],F[E[b]],"xy"[g]]);}
 let out=null;
 for(const root of L[SEQ[0]].slice(0,2)){
  let word="",visited=new Set([root]),i=root;
  for(let j=0;j<SEQ.length;j++){
   const [a,b,d]=L[SEQ[j]];
   if(i===a){word+=d;i=b;}else if(i===b){word+=inv(d);i=a;}else{i=-1;break;}
   if(j+1<SEQ.length&&visited.has(i)){i=-1;break;}visited.add(i);
  }
  if(i===root)out=word;
 }
 if(out!=="XXYYXyyxxyy")throw Error("unverified literal embedded scar circuit");
 const degree=[...out].reduce((s,c)=>s+({x:3,X:-3,y:2,Y:-2})[c],0);
 if(degree!==1)throw Error("unverified expected native degree");
 return {word:out,degree};
}
const TRACKS=[
 [["p","pR"],["p","pR"],["p","pqrR"],["r","qr"],["p","pq"],["q","pqR"],["r","Pr"],["r","Pr"],["p","pqrR"],["r","qr"],["q","qr"]],
 [["q","pq"],["q","pPqR"],["q","pPqR"],["r","qr"],["q","pPqR"],["r","qr"],["p","pqQr"],["q","pPqR"],["r","qr"],["p","pq"],["r","Qr"],["q","qR"]]
];
function whiteheadTrace(w,j){
 const out=[];
 for(const [a,S] of TRACKS[j]){
  if(!S.includes(a)||S.includes(inv(a)))throw Error("malformed exact type-II substitution");
  const z=red([...w].map(x=>x===a||x===inv(a)?x:(S.includes(x)?a:"")+x+(S.includes(inv(x))?inv(a):"")).join(""));
  if(z.length>=w.length)throw Error("nondecreasing witness trace");
  out.push({a,S,z});w=z;
 }
 if(w!==(j===0?"R":"r"))throw Error("not the actual primitive witness");
 return out;
}
function run(){
 const S=[];planarPaired(w,a=>{S.push(a);return false;});
 if(S.length!==2||S[0].rotation.some((x,i)=>S[1].rotation[x]!==i))throw Error("paired-scar states not reflections");
 const c=circuitWord(S[0]),A=modelDiagram(w,S[0],SEQ),B=swapped(A);
 const words=B.Aseq.map(r=>r.map(i=>{const c="pqr"[B.V[i]>>1];return B.V[i]&1?inv(c):c;}).join(""));
 if(JSON.stringify(A.contacts)!=="[14,14,17]"||A.faceCount!==41||B.faceCount!==41)throw Error("actual six-scar contact census");
 const exp=(w,c)=>[...w].reduce((a,b)=>a+(c===b)-(inv(c)===b),0),H=words.map(w=>[..."pqr"].map(c=>exp(w,c)));
 const det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
 if(det(...H)!==1||words[0]!=="pRpQrqRqrPr"||words[1]!=="pRPPRpQrpRPPPRpQr"||words[2]!=="qrPqRQQQRqrPqRQQR")throw Error("wrong actual reversed bank reads");
 return {w,rotation:S[0].rotation,c,edgeSequence:SEQ,oldFaceCount:A.oldFaceCount,
  physicalRod:{A:A.contacts,B:B.Aseq.map(r=>r.length),faceA:A.faceCount,faceB:B.faceCount,det:det(...H)},
  actualWords:words,whitehead:[whiteheadTrace(words[1],0),whiteheadTrace(words[2],1)]};
}
module.exports={run};
