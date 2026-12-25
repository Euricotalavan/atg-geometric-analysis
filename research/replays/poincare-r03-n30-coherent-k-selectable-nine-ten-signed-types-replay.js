"use strict";
function run(){
 const E=[-4,-2,0,2,4],O=[-3,-1,1,3],P=[1,3],rows=[];
 for(const a of E)for(const b of E)for(const d of E)for(const e of O)
 for(const c of P)for(const g of P)for(const h of P){
  const D=a*(3*e-h)-b*(3*d-g)+c*(d*h-e*g);
  if(Math.abs(D)===1)rows.push([a,b,c,d,e,1,g,h,3]);
 }
 const key=x=>x.join(),T=x=>[x[0],x[3],x[6],x[1],x[4],x[7],x[2],x[5],x[8]],
  H=rows.filter(x=>x[7]===1),K=rows.filter(x=>x[7]===3),seen=new Set(H.map(key));
 if(H.some(x=>!seen.has(key(T(x)))))throw Error("true signed transposition closure");
 const fixed=H.filter(x=>key(x)===key(T(x))),keep=x=>x[2]<x[6]||(x[2]===x[6]&&x[1]<=x[3]),
  chosen=H.filter(keep);
 if(H.some(x=>!keep(x)&&!keep(T(x)))||H.some(x=>key(x)!==key(T(x))&&keep(x)&&keep(T(x))))
   throw Error("exact one selection per transposition orbit");
 const hist={};for(const x of chosen){const k=[x[2],x[6],x[7]].join("");hist[k]=(hist[k]??0)+1;}
 if(rows.length!==166||H.length!==111||K.length!==55||fixed.length!==11||chosen.length!==61||K.length+chosen.length!==116)
  throw Error("exact ordered signed type counts");
 return {all:rows.length,hMixed:H.length,hCoherent:K.length,fixed:fixed.length,chosenMixed:chosen.length,total:K.length+chosen.length,hist};
}
if(typeof module==="object")module.exports={run};
if(typeof require==="function"&&typeof module==="object"&&require.main===module)console.log(JSON.stringify(run(),null,2));