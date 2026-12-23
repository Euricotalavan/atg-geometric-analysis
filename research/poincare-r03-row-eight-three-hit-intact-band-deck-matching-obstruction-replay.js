// Inputs: unchanged linked-axis source and unchanged row8 six-lift companion.
"use strict";
let rows;new Function("axisSource","console",liftSource)(axisSource,{log:s=>rows=JSON.parse(s)});
const inv=w=>[...w].reverse().map(x=>-x);
function red(w){const u=[];for(const x of w)if(u.at(-1)===-x)u.pop();else u.push(x);return u;}
const abel=w=>{let a=[0,0,0,0];for(const x of w)a[Math.abs(x)-1]+=Math.sign(x);return a;};
const J=[1,4,2,-3,1,4,2,-3,1,-4,3,2];
const out=rows.filter(a=>a.split.includes(3)).map(a=>{
 const [P,Q]=a.bands.map(z=>z.word),word=red([...P,...inv(Q)]),v=abel(word);
 return {route:[a.U,a.V],type:a.bands.map(x=>x.type),P,Q,word,abel:v,
         capFree:[v[0]+4*v[2]+v[3],v[1]+3*v[2]],isJ:word.join()===J.join()};
});
if(out.length!==3||out[0].route.join()!=="0,10"||out[0].type.join()!=="R→R,L→R"||
   out[1].route.join()!=="0,2"||out[1].type.join()!=="R→L,R→L"||out[1].abel.join()!=="3,3,-3,1"||
   out[1].capFree.join()!=="-8,-6"||out[2].route.join()!=="0,11"||out[2].type.join()!=="R→L,R→L"||!out[2].isJ)
 throw Error("wrong literal intact bands");
console.log(JSON.stringify(out));
