"use strict";
// Supply the immutable earlier modular replay module, whose run() is exhaustive.
function run(modular){
 const out=[];
 for(const row of modular.run()){
  const lambda=BigInt(row.lambda);
  const equality=row.possibleSignatureEighthAndCounts.filter(([x])=>BigInt(x)===lambda);
  if(equality.length!==1)throw Error("exact equality row absent or repeated");
  const count=BigInt(equality[0][1]);let patterns=[];
  for(const signs of row.patterns){
   if(signs.length!==row.weights.length)throw Error("pattern length");
   let s=0n;
   for(let i=0;i<signs.length;i++)s+=(signs[i]==="+"?1n:-1n)*BigInt(row.weights[i]);
   if(s===2n*lambda)patterns.push(signs);
  }
  if(BigInt(row.g)<=8n&&BigInt(patterns.length)!==count)throw Error("small exact count");
  out.push({p:row.p,g:row.g,lambda:row.lambda,exactSignatureEighth:row.lambda,
     pass:count.toString(),total:row.total,patterns});
 }
 return out;
}
module.exports={run};
