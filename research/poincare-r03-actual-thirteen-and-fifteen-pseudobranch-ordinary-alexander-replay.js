"use strict";
// Actual pseudobranch knots from the two genuine round involution charts.
const check=(v,s)=>{if(!v)throw Error(s);};
function alexander(p,q){
  const w=Array.from({length:p-1},(_,i)=>
    (i%2?1:2)*(Math.floor((i+1)*q/p)%2?-1:1));
  const r=[1,...w,-2,...w.slice().reverse().map(x=>-x)];
  // Ordinary meridian character has a=b=t. Delete the a column.
  let d=0;
  const P=new Map;
  for(const a of r){
    if(a<0)d--;
    if(Math.abs(a)===2)P.set(d,(P.get(d)||0)+Math.sign(a));
    if(a>0)d++;
  }
  check(d===0,"true meridian character must kill the relator");
  const rows=[...P].filter(a=>a[1]).sort((a,b)=>a[0]-b[0]);
  const offset=(rows[0][0]+rows.at(-1)[0])/2, sign=rows.reduce((n,a)=>n+a[1],0);
  check(Number.isInteger(offset)&&Math.abs(sign)===1,"symmetric normalization");
  return {p,q,coefficients:rows.map(([a,b])=>[a-offset,b*sign])};
}
function run(){
  const result=[alexander(13,9),alexander(15,11)];
  check(JSON.stringify(result.map(r=>r.coefficients))===
    JSON.stringify([[[-2,2],[-1,-3],[0,3],[1,-3],[2,2]],[[-1,4],[0,-7],[1,4]]]),
    "genuine pseudobranch normalized Alexander rows");
  return result;
}
module.exports={run};
