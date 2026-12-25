#!/usr/bin/env node
"use strict";
const fs=require("node:fs"),path=require("node:path");
const old=require("./poincare-r03-all-relevant-nine-ten-old-theta-connecting-arc-replay.js");
const source=fs.readFileSync(path.join(__dirname,"replays","poincare-r03-nine-nine-marked-geometric-phase.js"),"utf8");
let src=source;
function replace(a,b){
  if(src.split(a).length!==2)throw Error("unique actual 10/10 edit failed: "+a);
  src=src.replace(a,b);
}
if((src.match(/\b14\b/g)??[]).length!==7)throw Error("all seven literal old phase budget/report references must match");
src=src.replace(/\b14\b/g,"13");
replace('ck(F.length===5,"true narrow disk-face count");','ck(F.length===6,"seven actual retained arcs give six disk faces in the ten-hit bank");');
replace('A[aI].mult*B[bI].mult===64','A[aI].mult*B[bI].mult===16');
replace('const s=rankW.reduce((a,i)=>a+rankW.reduce((b,j)=>b+guardW(turnUpdate(q,N,i,j),Z[i][j]),0),0);\n   if(s<=13)out.push(N.slice());',
'const okay=rankW.every(i=>rankW.every(j=>{const w=turnUpdate(q,N,i,j),lim=i===q.four[0]&&j===q.four[1]?4:3;\n      return Math.abs(w)%2===lim%2&&guardW(w,Z[i][j])<=lim;\n    }));\n    if(okay)out.push(N.slice());');
replace('function shape9(Q){return rankW.every(i=>rankW.map(j=>Q[i][j]).sort().join()==="3,4")&&rankW.every(j=>rankW.map(i=>Q[i][j]).sort().join()==="3,4");}',
'function shape9(Q,four){return rankW.every(i=>rankW.every(j=>Q[i][j]===(i===four[0]&&j===four[1]?4:3)));}\nfunction major10(z){const v=[1,2].map(i=>z.names.filter(k=>k===i).length);ck(v.slice().sort().join()==="3,4","literal retained names on the real supplying ten-contact rim");return 1+v.indexOf(4);}');
replace('const q=control(a,b,p),co=coefC(q),o=polygon(a,q),box=boxW(o);',
'const q=control(a,b,p),co=coefC(q),o=polygon(a,q),box=boxW(o);q.four=[major10(a),major10(b)];');
replace('if(z.contacts>13)continue;','if(z.contacts!==13||!shape9(z.Q,q.four))continue;');
replace('const shape=shape9(z.Q),pattern=cH&&shape?sign9(z.M,z.Q):null;',
'const shape=shape9(z.Q,q.four),pattern=null;ck(shape,"exact actual retained 10/10 L shape in physical old names");');
replace('const phase={aI,bI,pI,nn,n:z.contacts,W:ww,wit,rank:rr,cH,shape,pattern};',
'const phase={aI,bI,pI,nn,n:z.contacts,W:ww,wit,rank:rr,cH,shape,pattern,four:q.four};');
const m={exports:{}};
Function("require","module","__dirname",src)(require,m,__dirname);
function measure(lo=0,hi=8){
 const {W}=old.run();
 if(W["012"].tot!==5008||W["012"].p.length!==1252)throw Error("literal vetted 10-contact roster");
 return m.exports.run(W,W,"012","012",{lo,hi,direct:true});
}
const labels=[
 [5,771,1,[0,0,0],13,1],[5,779,1,[0,0,1],13,0],[5,792,0,[0,1,0],13,0],[5,799,0,[0,1,1],13,1],
 [5,1105,1,[0,0,1],13,0],[5,1137,1,[0,0,-1],13,1],[5,1190,0,[0,1,0],13,1],[5,1214,0,[0,0,1],13,0]
];
function run(){
 const P=measure(),H=P.H;
 const v=[H.raw,H.prim,H.ret,H.refs,H.planar,H.det,H.nec,H.nrefs,H.geoRefs,H.geo,H.weak,H.both,H.remain];
 const exact=[20032,440,10596,8996,620070,227326,2959,928,8,8,4,0,4];
 if(v.join()!==exact.join()||H.list.join()!=="0,1,2,3,4,5,6,7"||
    Object.values(H.check).reduce((a,b)=>a+b,0)!==H.refs||
    H.top["3,3,3,4"]!==8||Object.keys(H.top).length!==1||
    JSON.stringify(P.res.map(t=>[t.aI,t.bI,t.pI,t.nn,t.n,t.wit.filter(Boolean).length]))!==JSON.stringify(labels)||
    P.res.some(t=>!t.shape||t.four.join()!=="2,2"||t.W.flat().length!==20))
   throw Error("wrong exact 10/10 physical phase ledger");
 return P;
}
module.exports={run,measure,body:src};
if(require.main===module){
 const P=run();console.log(JSON.stringify({H:P.H,unresolved:P.res.filter(t=>!t.wit.some(Boolean))},null,2));
}
