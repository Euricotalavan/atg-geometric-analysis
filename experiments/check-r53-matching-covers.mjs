// All finite checks use integer bit masks. No floating-point prices.
function match(S) {
  if(!S.length) return [[]];
  const a=S[0],result=[];
  for(let j=1;j<S.length;j++) for(const tail of match(S.slice(1).filter((_,i)=>i!==j-1)))
    result.push([[a,S[j]],...tail]);
  return result;
}
const m=match([0,1,2,3,4,5,6,7]), full=65535;
if(m.length!==105)throw Error("matching count");
let nontrivial=0;
for(let t=0;t<m.length;t++){
  const cuts=Array.from({length:16},(_,k)=>m[t].reduce((s,e,i)=>s|(1<<e[k>>i&1]),0));
  const covers=m.map(a=>cuts.reduce((b,c,i)=>a.every(([u,v])=>(c>>u&1)!==(c>>v&1))?b|(1<<i):b,0));
  function changed(i){
    return m[t].filter(([a,b])=>!m[i].some(([c,d])=>a===c&&b===d)).map(e=>e.join(":")).join(",");
  }
  for(let u=0;u<m.length;u++)for(let v=u;v<m.length;v++){
    if(u===t||v===t||(covers[u]|covers[v])!==full)continue;
    nontrivial++;
    if(changed(u)!==changed(v)||changed(u).split(",").length!==2)throw Error("non-swap cover");
  }
}
if(nontrivial!==630)throw Error("cover count");
console.log({targets:m.length,nontrivialTwoTermCovers:nontrivial});