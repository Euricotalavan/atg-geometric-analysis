"use strict";
const P=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],I=[0,1,2];
const key=w=>w.join("");
const det=x=>x[0]*(x[4]*x[8]-x[5]*x[7])-x[1]*(x[3]*x[8]-x[5]*x[6])+x[2]*(x[3]*x[7]-x[4]*x[6]);
function canon(x){
 let m=null;
 for(const a of P)for(const b of P){const z=key(a.flatMap(i=>b.map(j=>x[3*i+j])));if(m===null||z<m)m=z;}
 return m;
}
const line=M=>I.map(i=>M.slice(i*3,i*3+3).reduce((a,b)=>a+b,0)).sort((a,b)=>b-a);
const tr=M=>I.flatMap(i=>I.map(j=>M[3*j+i]));
const cross=M=>P.some(p=>I.every(i=>M[3*i+p[i]]>3));
function run(){
 let all=0,odd=0;
 const out={},part={};
 function visit(t,k){
   if(t.length<8){for(let j=0;j<=k;j++)visit(t.concat(j),k-j);return;}
   ++all;
   const e=t.concat(k),M=e.map(j=>3+j);
   if(!(det(M)%2))return;
   ++odd;
   const j=key(e.filter(Boolean).sort((a,b)=>b-a)),q=canon(M);
   part[j]=(part[j]??0)+1;
   out[q]=(out[q]??0)+1;
 }
 visit([],4);
 const expected={"333334345":36,"333334363":36,"333334453":36,"333344434":18,
                 "334335343":36,"334343344":18,"334343434":36,"334343533":18};
 const rows=Object.keys(out).sort().map(x=>{
   const M=[...x].map(Number);
   return {M:x,n:out[x],w:[line(M),line(tr(M))],transversal:cross(M),duality:canon(tr(M))};
 });
 if(all!==495||odd!==234||part["31"]!==36||part["211"]!==126||part["1111"]!==72||
    rows.length!==8||rows.some(x=>expected[x.M]!==x.n)||new Set(rows.map(q=>q.M<q.duality?q.M:q.duality)).size!==6||
    rows.filter(x=>x.transversal).map(x=>x.M).join(",")!=="334343434,334343533")
   throw Error("exact no-two N31 ordered and bank-exchange unsigned orbits");
 const controls=[
   [[4,3,3,3,4,3,3,3,5],[2,3,3,3,4,3,3,3,1]],
   [[4,4,3,4,3,3,3,3,4],[0,2,3,2,3,3,3,3,2]],
 ];
 for(const [M,S] of controls){
   if(!out[canon(M)]||!cross(M)||Math.abs(det(S))!==1||
      S.some((a,i)=>Math.abs(a)>M[i]||(M[i]-a)%2||(M[i]===3&&Math.abs(a)!==3)))
    throw Error("exact sign-compatible all-three-coherent control");
 }
 return {all,odd,part,rows,controls:controls.map(([M,S])=>({M,S,det:det(S)}))};
}
module.exports={run};
if(require.main===module)console.log(JSON.stringify(run(),null,2));