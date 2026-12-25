#!/usr/bin/env node
"use strict";
const prior=require("./poincare-r03-thirty-contact-nine-nine-initial-chronology-face-replay.js");
const labels=[[5,151,0,[0,1,2],15],[5,183,1,[0,0,2],15]];
const assign=[
 [[0,1,6,1],[1,1,2,3],[2,3,6,6]],
 [[0,1,6,1],[2,3,6,6],[3,6,5,1]]
];
const first=[
 [-1,3,2,-1,3,1,-3,-2,-2],
 [2,-3,-2,-2,-2,-1,3,-1,3,-1],
 [2,3,3,1,-3,-2,-2,-2,-1,3,-1]
];
const mod=x=>(x%7+7)%7,key=x=>x.join(",");const I=[1,0,0,1],NI=[6,0,0,6];
const det=([a,b,c,d])=>mod(a*d-b*c);
const times=([a,b,c,d],[e,f,g,h])=>[a*e+b*g,a*f+b*h,c*e+d*g,c*f+d*h].map(mod);
const inv=([a,b,c,d])=>[d,mod(-b),mod(-c),a];
const can=x=>{const y=x.map(t=>mod(-t));return key(x)<key(y)?x:y;};
const eq=(x,y)=>JSON.stringify(x)===JSON.stringify(y);
const f=[0,1,-3,2],rename=w=>w.map(x=>x>0?f[x]:-f[-x]);
function check(left){
 if(left.length!==2||!eq(left.map(q=>q.label),labels)||!eq(left[0].aw,first)||
    !eq(left[0].aw.map(rename),left[1].aw)||
    !left.every(q=>q.C.R.length===120&&q.C.faces===26))
   throw Error("same exact two physical marked A-relator triples");
 if(!eq(assign[1],[assign[0][0],assign[0][2],inv(assign[0][1])]))throw Error("same two signed basis assignments");
 return left.map((q,i)=>{
  const G=assign[i];if(!G.every(x=>det(x)===1))throw Error("determinant one lifts");
  const signs=q.aw.map(w=>w.reduce((s,x)=>times(s,x>0?G[x-1]:inv(G[-x-1])),I));
  if(!eq(signs,[I,I,NI]))throw Error("all three actual relators are projective identities");
  const x=can(I),seen=new Set([key(x)]),queue=[x],L=G.concat(G.map(inv));
  for(let j=0;j<queue.length;j++)for(const u of L){
    const z=can(times(queue[j],u)),k=key(z);if(!seen.has(k)){seen.add(k);queue.push(z);}
  }
  if(queue.length!==168)throw Error("complete generated projective image order");
  return {label:q.label,lifts:G,relatorSignRepresentatives:signs,order:queue.length};
 });
}
function run(){const r=prior.run();return check(r.left["012:012"]);}
module.exports={check,run};
if(require.main===module)console.log(JSON.stringify(run(),null,2));
