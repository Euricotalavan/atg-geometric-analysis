"use strict";
function assert(x,m){if(!x)throw Error(m);}
const same=(x,y)=>JSON.stringify(x)===JSON.stringify(y);
const F=[
 {T:"XXYxxyXXYxyy",B:"XYYxyy",tail:"",u:"XXYxxyy"},
 {T:"XXYxxyXYY",B:"XyyxYY",tail:"y",u:"XXYYxxy"}
];
function build(){
 const P=[];function perm(a,i=0){
  if(i===a.length){
   let n=0;for(let j=0;j<a.length;j++)for(let k=j+1;k<a.length;k++)n+=Number(a[j]>a[k]);
   if(!(n&1))P.push(a.slice());return;
  }
  for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];perm(a,i+1);[a[i],a[j]]=[a[j],a[i]];}
 }
 perm([0,1,2,3,4]);assert(P.length===60&&same(P[0],[0,1,2,3,4]),"wrong even permutations");
 const K=new Map(P.map((a,i)=>[a.toString(),i]));
 const M=P.map(a=>P.map(b=>K.get(a.map(x=>b[x]).toString())));
 const inv=P.map((_,i)=>M[i].indexOf(0));
 function order(a){let x=0,n=0;do{x=M[x][a];++n;}while(x!==0);return n;}
 const orders={};for(let a=0;a<60;a++){const o=order(a);orders[o]=(orders[o]??0)+1;assert(!(30%o),"wrong exponent");}
 function image(g){
  const seen=new Set([0]),Q=[0];for(let i=0;i<Q.length;i++)for(const x of g){
   const y=M[Q[i]][x];if(!seen.has(y)){seen.add(y);Q.push(y);}
  }
  return seen.size;
 }
 const pair={};
 for(let a=0;a<60;a++)for(let b=0;b<60;b++){const n=image([a,b]);pair[n]=(pair[n]??0)+1;}
 assert(same(orders,{1:1,2:15,3:20,5:24})&&pair[60]===2280,"wrong A5 pair count");
 return {M,inv,pair,orders,image};
}
function sch(w,j){
 const word=[];
 for(const a of w){
  if(a==="y")word.push(j?2:1);
  else if(a==="Y")word.push(j?4:5);
  else if(a==="x"&&j)word.push(0);
  else if(a==="X"&&!j)word.push(3);
  else assert(a==="x"||a==="X","wrong letter");
  j^=1;
 }
 return {word,j};
}
function run(){
 const {M,inv,pair,orders,image}=build(),out=[];
 function ev(w,g){let d=0;for(const x of w)d=M[d][g[x]];return d;}
 const expected=[1,361,1321,1,361,1,1,3841,1,1,361,1,1321,361,1,1,361,1321,1,361,1,1,3841,1,1,361,1,1321,361,1];
 for(const f of F){
  const {T,B,tail,u}=f, U=sch(u+u,0);
  assert(u.length%2===1&&U.j===0&&B.length%2===0,"not actual parity reads");
  const S=[0,1].map(j=>{
   const a=sch(T,j),b=sch(B,a.j),c=sch(tail,b.j);
   assert(b.j===a.j&&c.j===j,"wrong actual repeated segment sheet");
   return [a.word,b.word,c.word];
  });
  let candidates=0;
  const h=Array(30).fill(0),e=Array(30).fill(0),zero=Array(30).fill(0);
  for(let a=0;a<60;a++)for(let b=0;b<60;b++)for(let c=0;c<60;c++){
   const g=[a,b,c,inv[a],inv[b],inv[c]];
   if(ev(U.word,g))continue;++candidates;
   const D=S.map(W=>W.map(w=>ev(w,g))).map(([p,b,q])=>[M[inv[p]][inv[q]],b]);
   let p=0,q=0,i=-1;
   for(let k=0;k<30;k++){
    if(p===D[0][0]&&q===D[1][0]){
     ++h[k];if(i<0)i=image([a,b,c]);
     if(i===60)++e[k];else{assert(i===1,"unexpected proper nontrivial A5 image");++zero[k];}
    }
    p=M[p][D[0][1]];q=M[q][D[1][1]];
   }
   assert(!p&&!q,"non-periodic finite residue");
  }
  assert(candidates===11640&&same(h,expected)&&zero.every(i=>i===1)&&e.every((i,j)=>i===h[j]-1),"wrong marked map census");
  out.push({f,relatorPieces:{U:U.word,S},candidates,hom:h,epimorphisms:e,AutOrbits:e.map(i=>i/120)});
 }
 return {pair,freeRankTwoEpimorphismOrbits:pair[60]/120,orders,out};
}
module.exports={run};
