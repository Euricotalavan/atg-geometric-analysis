"use strict";
// Saturated m=12, b0=1, k2=3. Overcount all actual contour groupings.
// Count labeled ribbon data; no realization or venue-phase assumptions.

const N=12,M=24,I=Array.from({length:M},(_,i)=>i),cuff=I.map(i=>i^1);
function part(n,max=n){if(n===0)return [[]];let l=[];for(let i=1;i<=Math.min(n,max);i++)for(let q of part(n-i,i))l.push([i,...q]);return l;}
function* pairs(A){if(!A.length){yield [];return}const a=A[0];for(const b of A.slice(1))for(const t of pairs(A.filter(i=>i!==a&&i!==b)))yield [[a,b],...t]}
const G=[...pairs(Array.from({length:N},(_,i)=>i))];
function cyc(A,B){const own=Array(M).fill(-1),L=[];for(let i=0;i<M;i++)if(own[i]<0){let q=[i];own[i]=L.length;for(const j of q)for(const k of [A[j],B[j]])if(own[k]<0){own[k]=L.length;q.push(k)}L.push(q)}return [own,L]}
function* perm(a){if(!a.length){yield [];return}for(let i=0;i<a.length;i++)for(const b of perm(a.filter((_,j)=>i!==j)))yield [a[i],...b]}
const out={shapes:0,decks:0,ann:0,inside:0,group:0,bad:0},unique={};
for(const D of [[1,2,3],[1,1,4]])for(const p0 of part(D[0]))for(const p1 of part(D[1]))for(const p2 of part(D[2])){
 out.shapes++;
 const PP=[p0,p1,p2],A=[],NDS=[],a2r=[];let a=0;
 for(let x=0;x<3;x++){
  let X=[],Y=[];
  for(let p of PP[x]){X.push(Array.from({length:p},()=>a++));}
  for(let p of PP[x]){Y.push(Array.from({length:p},()=>a++));}
  A.push([X,Y]);for(let q of [...X,...Y])for(let i=0;i<q.length;i++){NDS[q[i]]=2*q[(i+1)%q.length];a2r[q[i]]=x;}
 }
 const Ts=[];
 function deck(x,j,T,maps=[]){
  if(x===3){Ts.push([...T]);return}
  const [L,R]=A[x]; if(j===0&&maps.length===0){for(const P of perm(R)){if(P.every((q,i)=>q.length===L[i].length))deck(x,j,T,P);}return}
  if(j===L.length){deck(x+1,0,T,[]);return}
  const U=L[j].flatMap(k=>[2*k,2*k+1]),V=maps[j].flatMap(k=>[2*k,2*k+1]);
  for(let o=0;o<U.length;o+=2){for(let i=0;i<U.length;i++){const k=(o-i+U.length)%U.length;T[U[i]]=V[k];T[V[k]]=U[i];}deck(x,j+1,T,maps);}
 }
 deck(0,0,Array(M));out.decks+=Ts.length;
 for(const g of G){
  const S=new Set([0]);while(true){const n=S.size;for(const[a,b]of g){if(S.has(a2r[a]))S.add(a2r[b]);if(S.has(a2r[b]))S.add(a2r[a]);}if(n===S.size)break;}if(S.size!==3)continue;
  const B=Array(M);for(const[a,b]of g){B[2*a+1]=NDS[b];B[NDS[b]]=2*a+1;B[2*b+1]=NDS[a];B[NDS[a]]=2*b+1;}
  const [cOw,cCy]=cyc(cuff,B);if(cCy.length!==2)continue;out.ann++;
  for(const T of Ts){
   const [own,L]=cyc(B,T.map(q=>T[B[q]])),J=L.map(q=>own[T[q[0]]]);
   if(J.some((j,i)=>j===i||J[j]!==i||L[j].length!==L[i].length)||L.length<6)continue;
   out.inside++;
   const reps=L.flatMap((q,i)=>i<J[i]?[i]:[]),C=own.map(i=>reps.indexOf(Math.min(i,J[i])));
   const R=A.map(([X])=>{const V=Array(reps.length).fill(0);for(const a of X.flat()){V[C[2*a]]++;V[C[2*a+1]]++;}return V});
   function groups(j,F,n){if(j===reps.length){if(n!==3)return;
     let rs=R.map(V=>F.reduce((W,k,i)=>(W[k]+=V[i],W),[0,0,0]));
     if(rs[2].includes(1)||rs[2].every(x=>x%2===0))return;
     const q=[[],[],[]];for(let i=0;i<F.length;i++)q[F[i]].push(L[reps[i]].length);
     const sp=q.map(w=>w.length>1||w[0]===2);
     const K=new Set([0]);while(true){const n=K.size;for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(rs[i][j]){if(K.has(i))K.add(j+3);if(K.has(j+3))K.add(i);}if(K.size===n)break;}if(K.size!==6)return;
     
     // Every c interval is one genuine projected edge: 12 exterior c, 12 mixed c.
     const ax=I.filter(i=>i<cuff[i]), bx=I.filter(i=>i<B[i]);
     const A_id=Array(M),B_id=Array(M);
     ax.forEach((i,j)=>{A_id[i]=A_id[cuff[i]]=j});bx.forEach((i,j)=>{B_id[i]=B_id[B[i]]=j+12;});
     const cycMask=C=>C.reduce((x,i)=>x^(i<cuff[i]?(1<<A_id[i]):0)^(i<B[i]?(1<<B_id[i]):0),0);
     const sup=cycMask(cCy[0]);
     const ext=A.map(([X])=>X.flat().reduce((v,a)=>v^(1<<A_id[2*a])^(1<<A_id[T[2*a+1]]),0));
     const mix=g.map(([a,b])=>(1<<B_id[2*a+1])^(1<<B_id[2*b+1])^(1<<A_id[T[2*a+1]])^(1<<A_id[T[2*b+1]]));
     const inMask=[0,0,0];
     for(let i=0;i<F.length;i++)inMask[F[i]]^=L[reps[i]].reduce((v,j)=>v^(j<B[j]?(1<<B_id[j]):0)^(j<T[B[T[j]]]?(1<<B_id[T[j]]):0),0);
     const basis=Array(M).fill(0);
     function red(v,add){let k;while(v){k=31-Math.clz32(v);if(!basis[k]){if(add)basis[k]=v;return v;}v^=basis[k]}return v;}
     for(const v of [...ext,...mix,...inMask])red(v,true);
     if(!red(sup,false))return;
     out.group++;
     for(let e=0;e<2;e++){
      // ν+2, rank one, need a native singleton with a protected different nondisk or an unused exterior belt.
      const unit=[0,1,2].filter(i=>rs[e][i]===1);
      if(unit.some(i=>sp.some((z,j)=>z&&j!==i))){out.distinctProtected=(out.distinctProtected??0)+1;continue;}
      if(unit.length>=2){out.twoTargets=(out.twoTargets??0)+1;continue;}
      if(unit.some(i=>rs[2][i]===0)){out.spareExterior=(out.spareExterior??0)+1;continue;}
      out.bad++;const key=JSON.stringify({D,PP,q,e,rs});unique[key]=(unique[key]??0)+1;
     }return;}
     for(let i=0;i<=Math.min(n,2);i++)groups(j+1,[...F,i],Math.max(n,i+1));
   }
   groups(0,[],0);
  }
 }
}
if(JSON.stringify(out)!==JSON.stringify({shapes:11,decks:87,ann:28256,inside:31848,group:800,bad:0,distinctProtected:1088,twoTargets:512}))
  throw Error("changed capped-contour ledger: "+JSON.stringify(out));
console.log(JSON.stringify({out,unresolved:unique}));