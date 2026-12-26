"use strict";
function check(c,m){if(!c)throw Error(m)}
function run(modular){
 const rows=modular.run(),targets=[
  ["43",12n,1,"------+"],
  ["53",12n,1,"------+-"],
  ["77",20n,3,"---------+--+","--------+--+-","-------+-----"],
  ["83",20n,3,"----------+--+","---------+--+-","--------+-----"],
  ["103",51n,2,"-----------+---+-+-","----------+---+--+-"],
  ["113",57n,3,"--------------+-++-+-","------------+---+-+-+","-----------+---+--+-+"]
 ];
 let out=[];
 for(let item of targets){
   let [p,order,n,...expected]=item;expected=expected.filter(Boolean).sort();
   let R=rows.find(r=>r.p===p),g=Number(R.g),a=R.upper.map(s=>s.split("/").map(BigInt));
   check(R&&g===a.length,"actual root row");
   let W=R.weights.map(BigInt),b=a.map(x=>x[1]===order);
   let m=BigInt(b.filter(Boolean).length);
   check(m%2n===0n,"even real cyclotomic degree");
   let gamma=m*(m-1n)/2n%2n;
   let S=W.reduce((x,y)=>x+y,0n),twiceTarget=S+2n*BigInt(R.lambda);
   check(twiceTarget>=0n&&twiceTarget%2n===0n,"actual signed target");
   let target=twiceTarget/2n,all=[],pass=[];
   function enumerate(i,left,sg,k){
     if(i===g){if(left===0n){all.push([sg,String(k)]);if(k%2n===gamma)pass.push(sg)}return;}
     enumerate(i+1,left,sg+"-",k);
     if(left>=W[i])enumerate(i+1,left-W[i],sg+"+",k+(b[i]?1n:0n));
   }
   enumerate(0,target,"",0n);
   let exactCount=R.possibleSignatureEighthAndCounts.find(([v])=>v===R.lambda)[1];
   check(BigInt(all.length)===BigInt(exactCount),"all earlier exact signed sequences");
   check(pass.length===n&&JSON.stringify(pass.slice().sort())===JSON.stringify(expected),"parity survivors");
   out.push({p,order:String(order),m:String(m),positiveSubsetWeight:String(target),requiredParity:String(gamma),
      all,pass});
 }
 return out;
}
module.exports={run};