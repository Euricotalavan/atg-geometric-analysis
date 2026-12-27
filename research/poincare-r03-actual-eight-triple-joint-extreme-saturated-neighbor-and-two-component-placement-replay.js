// R636 exact residual I=2 placement/neighbor census. Same full12-row ribbon enumeration; verifies physical neighbor labels and all possible nondisk attachments in admitted c=1,2 residual. Self-contained; output12 exact JSON lines.
// R635 exact derivative of joint eight-triple ribbon census.
// Identical planarity/rotation/aut orbit enumeration.
// A two-edge lens is protected on a side only if its missing-label
// arc stays on one true contact rim and the *other* incident color face
// (not the primary lens color) is a genuine digon. Treat any side
// not meeting this condition as unprotected. The legacy field names
// spanHistogram/minSpan/nSpan here count *unprotected* lenses;
// model.span still counts actual missing-edge spanning flags only.
// No external input. Ordinary JS runtime, console.log 12 exact JSON lines.

// Exact necessary ribbon incidence census for two actual 8-triple extremes.
// Vertices in each target model: 0..3 black, 4..7 white. Edge colors 0..2.
// Inputs: TYPES [[sigma,tau],...] exact connected matching roster.
const TYPES=[
 [[1,0,3,2],[2,3,0,1]], // cube
 [[1,0,3,2],[1,2,0,3]], // 22,31,31
 [[1,2,0,3],[1,3,2,0]] // 31,31,31
];
const ID=[0,1,2,3];
const PI=[[0,1,2],[1,2,0],[2,0,1]], M_PI=[[1,0,2],[0,2,1],[2,1,0]];
function model(idx,sign=1){
 const E=Array.from({length:8},()=>new Int8Array(3)), [sigma,tau]=TYPES[idx];
 const mats=[ID,sigma,tau];
 for(let k=0;k<3;k++)for(let v=0;v<4;v++){let w=4+mats[k][v];E[v][k]=w;E[w][k]=v;}
 const omega=Int8Array.from({length:8},(_,v)=>(v<4?1:-1)*sign);
 const rot=new Int8Array(24),rotinv=new Int8Array(24),edgecolor=new Int8Array(24),face=new Int8Array(24).fill(-1);
 for(let v=0;v<8;v++)for(let a=0;a<3;a++){
  let q=3*v+a,k=(a+(omega[v]===1?1:2))%3;edgecolor[q]=k;
  rot[q]=3*E[v][k]+a;rotinv[rot[q]]=q;
 }
 let faces=[];
 for(let q=0;q<24;q++)if(face[q]<0){
  let a=[],j=q;do{if(face[j]>=0)throw Error("broken corner cycle");face[j]=faces.length;a.push(j);j=rot[j];}while(j!==q);
  faces.push(a);
 }
 if(faces.length!==6)throw Error("wrong number of faces "+idx+" "+sign+" "+faces.length);
 const faceTypes=Array.from({length:3},(_,a)=>faces.filter(f=>f[0]%3===a).map(f=>f.length).sort((a,b)=>a-b));
 let span=Array.from({length:8},()=>new Int8Array(3));
 for(let v=0;v<8;v++)for(let k=0;k<3;k++)span[v][k]=+(face[3*v+k]!==face[3*E[v][k]+k]);
 // Restricted face rotations for every set of actual target triple vertices.
 let fwd=[],rev=[],used=[];
 for(let m=0;m<256;m++){
  let r=new Int8Array(24).fill(-1),rI=new Int8Array(24).fill(-1), fm=0;
  for(let q=0;q<24;q++)if(m&(1<<(q/3|0))){
   let j=rot[q];while(!(m&(1<<(j/3|0))))j=rot[j];
   r[q]=j;rI[j]=q;fm|=1<<face[q];
  }
  fwd.push(r);rev.push(rI);used.push(fm);
 }
 return {idx,sign,E,omega,rot,rotinv,face,faces,faceTypes,span,edgecolor,fwd,rev,used};
}
function pop(n){let c=0;while(n){n&=n-1;c++;}return c;}

function permsign(p){let n=0;for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)if(p[a]>p[b])n++;return n%2?-1:1}
function aut(G){
 let out=[];
 for(let rho of [...PI,...M_PI])for(let w=0;w<8;w++){
  let f=new Int8Array(8).fill(-1);f[0]=w;let q=[0],ok=true;
  for(let z=0;z<q.length&&ok;z++){
   let v=q[z];
   for(let k=0;k<3;k++){
    let x=G.E[v][k],y=G.E[f[v]][rho[k]];
    if(f[x]<0){f[x]=y;q.push(x)}else if(f[x]!==y){ok=false;break}
   }
  }
  if(ok&&q.length===8&&new Set(f).size===8&&[...f].every((w,v)=>G.omega[w]===permsign(rho)*G.omega[v]))
   out.push({f:[...f],rho:[...rho]});
 }
 return out;
}
function reps(A,B,v=0){
 let G=aut(B),all=[];
 for(let w=0;w<8;w++){
  let s=-A.omega[v]*B.omega[w],ps=s===1?PI:M_PI;
  ps.forEach((pi,p)=>all.push({w,p:s===1?p:p+3,pi}));
 }
 let code=(w,pi)=>w+","+pi.join("");
 let index=new Map(all.map((o,i)=>[code(o.w,o.pi),i])),seen=new Set(),R=[];
 for(let t=0;t<all.length;t++)if(!seen.has(t)){
  let a=all[t],o=new Set;
  for(let g of G){let k=index.get(code(g.f[a.w],a.pi.map(x=>g.rho[x])));if(k===undefined)throw Error("bad symmetry orbit");o.add(k);seen.add(k);}
  R.push({...a,weight:o.size});
 }
 if(seen.size!==24||R.reduce((x,y)=>x+y.weight,0)!==24)throw Error("incomplete symmetry quotient");
 return {G,R};
}

function simulate(i,j,sign3,limit=Infinity){
 const A=model(i,1),B=model(j,sign3);
 const order=[0,4,1,5,2,6,3,7];
 const masks=[0],elist=[[]];
 for(let v of order){masks.push(masks.at(-1)|(1<<v));elist.push([...elist.at(-1),3*v,3*v+1,3*v+2]);}
 let P=new Int8Array(24).fill(-1),invP=new Int8Array(24).fill(-1),match=new Int8Array(8).fill(-1),ps=new Int8Array(8).fill(-1);
 let uf=new Int8Array(12);
 function root(x){while(x!==uf[x])x=uf[x];return x;}
 const syms=reps(A,B,order[0]), repMap=new Map(syms.R.map(r=>[r.w+','+r.p,r.weight]));
 let WGT=1;
 const S={autB:syms.G.length,firstOrbits:syms.R,branches:Array(9).fill(0),planar:Array(9).fill(0),full:0,aborted:false,minSpan:Infinity,maxSpan:0,spanHistogram:{},lensHistogram:{},minSample:null,compHistogram:{},jointHistogram:{},residual:[],physicalRemaining:0};
 function check(k,maskB){
  const es=elist[k], maskA=masks[k], RA=A.fwd[maskA], RB=B.rev[maskB], m=3*k;
  let vUsed=pop(A.used[maskA])+pop(B.used[maskB]), comps=vUsed;
  for(let x=0;x<12;x++)uf[x]=x;
  for(let e of es){
   let a=root(A.face[e]),b=root(6+B.face[P[e]]);
   if(a!==b){uf[a]=b;comps--;}
  }
  let vis=0,f=0;
  for(let e of es)if(!(vis&(1<<e))){let x=e;do{
    vis|=1<<x;
    x=RA[invP[RB[P[x]]]];
   }while(x!==e);f++;
  }
  const correct=f===m-vUsed+2*comps;
  return correct?comps:0;
 }
 function report(comps){
  S.full+=WGT;
  let lenses=0,nSpan=0,nA=0,nB=0,records=[];
  for(let e=0;e<24;e++){
   let w=invP[B.rotinv[P[e]]],ret=A.rot[w];
   if(ret!==e)continue;
   lenses++;
   let v0=w/3|0,v3=P[e]/3|0;
   // A rotation follows edgecolor of corner w; B reverse follows
   // the forward edgecolor of the previous corner P[w].
   let k0=A.edgecolor[w],k3=B.edgecolor[P[w]];
   let primaryA=w%3,primaryB=P[e]%3;
    let c0=3-primaryA-k0,c3=3-primaryB-k3;
    let protectedA=!A.span[v0][k0]&&A.faces[A.face[3*v0+c0]].length===2;
    let protectedB=!B.span[v3][k3]&&B.faces[B.face[3*v3+c3]].length===2;
    let sa=+!protectedA,sb=+!protectedB;
   nA+=sa;nB+=sb;nSpan+=(sa||sb)?1:0;
   records.push({e,w,v0,k0,v3,k3,primaryA,primaryB,c0,c3,sa,sb});
  }
  let key=nSpan+"";
  S.spanHistogram[key]=(S.spanHistogram[key]??0)+WGT;
  S.lensHistogram[lenses]=(S.lensHistogram[lenses]??0)+WGT;
  S.compHistogram[comps]=(S.compHistogram[comps]??0)+WGT;
  let joint=[lenses,nSpan,nA,nB,comps].join(",");
  S.jointHistogram[joint]=(S.jointHistogram[joint]??0)+WGT;
  if(nSpan<S.minSpan){S.minSpan=nSpan;S.minSample={match:[...match],perms:[...ps],lenses,nSpan,nA,nB,comps,records};}
  S.maxSpan=Math.max(S.maxSpan,nSpan);
  // Old receiving-digon lower bound <= 4 only, I=2.
  if (Math.max(0,nSpan-2*(comps-1))<=4) {
   let C={};
   for(let q=0;q<12;q++){let x=root(q);(C[x]??=[]).push(q);}
   for(let r of records)r.comp=root(A.face[r.e]);
   let bad=records.filter(r=>r.sa||r.sb), good=records.filter(r=>!r.sa&&!r.sb);
   let hidden=[];
   // c=1 implies every ribbon boundary is an actual complementary disk.
   // c=2 gives one annulus with a single rim from each component.
   // At saturated nSpan=6 both annular rims MUST be unprotected loops.
   if(comps===1) {
    if(nSpan!==4)throw Error("unexpected nonsaturated connected residual");
    hidden=[[]];
   } else if(comps===2) {
    if(nSpan!==6)throw Error("unexpected two-component residual");
    let roots=Object.keys(C).map(Number);
    for(let p of bad.filter(x=>x.comp===roots[0]))
     for(let q of bad.filter(x=>x.comp===roots[1]))hidden.push([p.e,q.e]);
    if(!hidden.length)throw Error("no hidden pair");
   } else throw Error("unexpected higher-component residual");
   // Both genuine corner elevations for each protected lens are checked.
   function neighbor(r,side) {
    let u,v;
    if(side==="A"){
     u=3*(r.e/3|0)+r.k0;v=3*(r.w/3|0)+r.k0;
     if(P[u]%3!==r.c3||P[v]%3!==r.c3)throw Error("bad zero-neighbor receiving label");
    }else{
     u=invP[3*(P[r.e]/3|0)+r.k3];v=invP[3*(P[r.w]/3|0)+r.k3];
     if(u%3!==r.c0||v%3!==r.c0)throw Error("bad full-three-neighbor receiving label");
    }
    let n=records.find(t=>(t.e===u&&t.w===v)||(t.e===v&&t.w===u));
    if(!n)throw Error("protected alternate sheet did not give a digon loop");
    return {corners:[u,v],e:n.e,comp:n.comp,unprotected:!!(n.sa||n.sb)};
   }
   let marked=good.map(r=>({e:r.e,comp:r.comp,zero:neighbor(r,"A"),fullThree:neighbor(r,"B")}));
   let placements=hidden.map(h=>{
    let realBad=bad.filter(x=>!h.includes(x.e));
    if(realBad.length!==4)throw Error("bad saturation count");
    // All four blockers are actual lens disks with positive old J contacts.
    // All protected loops are actual clean disks (none hidden, no spare blockers).
    let witness=null;
    for(let g of marked)for(let side of ["zero","fullThree"]){
     let n=g[side];
     if(!witness&&n.unprotected&&realBad.some(x=>x.e===n.e))witness={protected:g.e,side,neighbor:n.e};
    }
    return {hidden:h,realBad:realBad.map(x=>x.e),witness};
   })
   let survive=placements.some(p=>!p.witness);
   if(survive)S.physicalRemaining+=WGT;
   S.residual.push({weight:WGT,match:[...match],perms:[...ps],P:[...P],comps,components:C,lenses,nSpan,records,marked,placements,survive});
  }
 }
 function go(k,maskB){
  if(S.branches[0]>limit){S.aborted=true;return;}
  if(k===8){report(check(k,maskB));return;}
  let v=order[k];
  for(let w=0;w<8;w++)if(!(maskB&(1<<w))){
   let signPi=-A.omega[v]*B.omega[w], choices=signPi===1?PI:M_PI;
   for(let p=0;p<3;p++){
    let pi=choices[p],mB=maskB|(1<<w);
    if(k===0){let g=repMap.get(w+','+(signPi===1?p:p+3));if(g===undefined)continue;WGT=g;}
    match[v]=w;ps[v]=signPi===1?p:p+3;
    for(let a=0;a<3;a++){let e=3*v+a,b=3*w+pi[a];P[e]=b;invP[b]=e;}
    S.branches[k+1]++;S.branches[0]++;
    let c=check(k+1,mB);
    if(c){S.planar[k+1]++;go(k+1,mB);}
    for(let a=0;a<3;a++){invP[P[3*v+a]]=-1;P[3*v+a]=-1;}
    if(S.aborted)return;
   }
  }
 }
 go(0,0);
 return {i,j,sign3,Atypes:A.faceTypes,Btypes:B.faceTypes,SA:A.span.map(x=>[...x]),SB:B.span.map(x=>[...x]),S};
}

function digest(r){
 const S=r.S;
 let minActualUnprotected=Infinity,minActualDiskLenses=Infinity,remain=[0,0,0,0,0];
 for(let [k,n] of Object.entries(S.jointHistogram)){
  let [l,u,a,b,c]=k.split(",").map(Number);
  let bound=Math.max(0,u-2*(c-1));
  minActualUnprotected=Math.min(minActualUnprotected,bound);
  minActualDiskLenses=Math.min(minActualDiskLenses,l-2*(c-1));
  for(let I=0;I<remain.length;I++)if(bound<=2*I)remain[I]+=n;
 }
 if(S.aborted||S.full!==Object.values(S.spanHistogram).reduce((a,b)=>a+b,0)
   ||S.full!==Object.values(S.jointHistogram).reduce((a,b)=>a+b,0))throw Error("incomplete census");
 return {i:r.i,j:r.j,sign3:r.sign3,Atypes:r.Atypes,Btypes:r.Btypes,
  autB:S.autB,firstOrbitWeights:S.firstOrbits.map(a=>a.weight),
  branches:S.branches,planar:S.planar,full:S.full,unprotectedHistogram:S.spanHistogram,
  lensHistogram:S.lensHistogram,compHistogram:S.compHistogram,
  jointHistogram:S.jointHistogram,minActualUnprotected,minActualDiskLenses,
  remainingI0to4:remain,physicalRemainingI2:S.physicalRemaining,residualI2:S.residual};
}
for(let [i,j] of [[0,0],[1,0],[2,0],[1,1],[1,2],[2,2]])for(let sign3 of [1,-1]){
 console.log(JSON.stringify(digest(simulate(i,j,sign3))));
}
