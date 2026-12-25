#!/usr/bin/env node
"use strict";

// This purely arithmetic replay counts circular name runs and signs.
// It does not build a planar old ribbon, nor list or test any gluing phase.
function run(){
  const c=[3,4,4],a=[],H=[0,0,0,0];let unsigned=0;
  function linear(){
    if(a.length===11){
      ++unsigned;
      const r=[0,0,0];
      for(let i=0;i<11;i++)if(a[i]!==a[(i+10)%11])++r[a[i]];
      H[r[0]]+=(2**r[0]-2)*2**(r[1]+r[2]);
      return;
    }
    for(let j=0;j<3;j++)if(c[j]){
      --c[j];a.push(j);linear();a.pop();++c[j];
    }
  }
  linear();

  // Independent run-block recurrence. For cyclic run counts r, count
  // each list starting at a run and divide by the number of original starts.
  const memo=new Map;
  function paths(left,last,first){
    const k=[...left,last,first].join(",");
    if(memo.has(k))return memo.get(k);
    if(left.every(x=>x===0))return +(last!==first);
    let val=0;
    for(let j=0;j<3;j++)if(j!==last&&left[j]){
      const v=left.slice();--v[j];val+=paths(v,j,first);
    }
    memo.set(k,val);return val;
  }
  function runNeck(c){
    return c.reduce((s,_,j)=>{
      const a=c.slice();--a[j];return s+paths(a,j,j);
    },0);
  }
  function choose(n,k){return !k||k===n?1:choose(n-1,k-1)+choose(n-1,k);}
  const J=[0,0,0,0];
  for(let u=1;u<=3;u++)for(let v=1;v<=4;v++)for(let w=1;w<=4;w++){
    const numerator=runNeck([u,v,w])*choose(2,u-1)*choose(3,v-1)*choose(3,w-1);
    const t=u+v+w;
    if(numerator%t)throw Error("oriented cyclic run-composition incidence");
    J[u]+=numerator/t*(2**u-2)*2**(v+w);
  }
  if(unsigned!==11550||JSON.stringify(H)!=="[0,0,653488,2486880]"||
       JSON.stringify(J)!=="[0,0,59408,226080]"||!H.every((x,i)=>x===11*J[i]))
    throw Error("the two exact word counts disagree");
  const signedCyclic=J.reduce((s,x)=>s+x,0),nameSignQuotient=signedCyclic/8;
  const widerUpper=nameSignQuotient*72,pairMapUpper=2*250*widerUpper;
  if(signedCyclic!==285488||nameSignQuotient!==35686||widerUpper!==2569392||
      pairMapUpper!==1284696000)throw Error("candidate-count arithmetic");
  return {unsignedLinear:unsigned,signedLinearBySelectedRuns:H,signedCyclicBySelectedRuns:J,
    signedCyclic,nameSignQuotient,scarRotationUpper:72,widerUpper,pairMapUpper};
}
module.exports={run};
if(require.main===module)console.log(JSON.stringify(run(),null,2));
