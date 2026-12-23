// Exact free-word orbit replay. Uppercase denotes inverse.
const inv=c=>c.toLowerCase()===c?c.toUpperCase():c.toLowerCase();
const inverse=w=>[...w].reverse().map(inv).join("");
const rotations=w=>[...w].map((_,i)=>w.slice(i)+w.slice(0,i));
function canonical(w){
  const candidates=[];
  for (const swap of [false,true]) for (const flipA of [false,true]) for (const flipB of [false,true]) {
    const v=[...w].map(c=>{
      let a=c.toLowerCase(), negative=c!==a;
      if (a==="a"?flipA:flipB) negative=!negative;
      if (swap) a=a==="a"?"b":"a";
      return negative?a.toUpperCase():a;
    }).join("");
    candidates.push(...rotations(v),...rotations(inverse(v)));
  }
  return candidates.sort()[0];
}
const expected=[
  {A:4},
  {AA:4,AB:8},
  {AAA:4,AAB:24},
  {AAAA:4,AAAB:32,AABB:16,ABAB:8,ABAb:16,ABab:8},
  {AAAAA:4,AAAAB:40,AAABB:40,AABAB:40,AABAb:40,AABaB:40,AABab:40},
];
let all=0;
for (let n=1;n<=5;n++) {
  const count={};
  function enumerate(w){
    if(w.length===n){
      if(n>1&&inv(w[0])===w[n-1])return;
      const k=canonical(w);
      count[k]=(count[k]??0)+1;
      return;
    }
    for(const c of "aAbB")if(!w.length||inv(w[w.length-1])!==c)enumerate(w+c);
  }
  enumerate("");
  const actual=Object.entries(count).sort(), goal=Object.entries(expected[n-1]).sort();
  if(JSON.stringify(actual)!==JSON.stringify(goal))throw Error("wrong orbit table at length "+n);
  const nWords=actual.reduce((x,[,k])=>x+k,0);
  all+=nWords;
  (typeof text==="function"?text:console.log)(JSON.stringify({n,nWords,actual}));
}
if(all!==372)throw Error("wrong total");
