#!/usr/bin/env node
"use strict";
const pilot=require("./poincare-r03-thirty-contact-ten-ten-initial-connected-phase-pilot-replay.js");
const old=require("./poincare-r03-all-relevant-nine-ten-old-theta-connecting-arc-replay.js");
const solver=require("./poincare-r03-thirty-contact-ten-ten-signed-target-inverse-solver.js");
let src=pilot.body;
function edit(a,b){if(src.split(a).length!==2)throw Error("unique signed-target phase adapter edit "+a);src=src.replace(a,b);}
edit('const list=A.flatMap((_,i)=>i>=opt.lo&&i<opt.hi?[i]:[]);',
'const allA=A.flatMap(({rec},i)=>TARGET.coherent(rec)?[i]:[]),allB=B.filter(({rec})=>TARGET.coherent(rec)).length;\n  ck(allA.length===437&&allB===437,"same literal coherent true three-hit physical name roster on both sides");\n  const list=opt.aids.slice();ck(list.every(i=>allA.includes(i))&&new Set(list).size===list.length,"only the nominated actual first-bank labels");');
edit('const H={list,raw:0','const H={list,orderedRank:{},orderedTarget:0,orderedAdmit:0,orderedTrial:0,directPlanar:0,directDet:0,raw:0');
edit('const b=b0.rec,br=rankC(b),rr=ar+":"+br,is=isOsC(a,b);',
'const b=b0.rec;if(!TARGET.coherent(b))continue;const br=rankC(b),rr=ar+":"+br,is=isOsC(a,b);');
edit('const P=phasesC(q,V.ret,box,H,co);\n     if(opt.direct||(H.check[rr]??0)<16){\n       bW(H.check,rr);\n       const Q=phasesC(q,V.ret,box,{planar:0,det:0,flats:{}},co,true);\n       ck(eq(P.map(x=>x.join()).sort(),Q.map(x=>x.join()).sort()),"independent direct exact weighted third-coordinate sweep control");\n     }',
'const Z=TARGET.solve(q,V.ret,box,13),P=Z.phases;\n      bW(H.orderedRank,Z.rank);H.orderedTarget+=Z.targets;H.orderedAdmit+=Z.admitted;H.orderedTrial+=Z.trials;\n      if(opt.direct){\n        bW(H.check,rr);const A0={planar:0,det:0,flats:{}};\n        const Q=phasesC(q,V.ret,box,A0,co,true).filter(n=>TARGET.readDirect(q,TARGET.signed(q,n)));\n        H.directPlanar+=A0.planar;H.directDet+=A0.det;\n        ck(eq(P.map(x=>x.join()).sort(),Q.map(x=>x.join()).sort()),"exact ordered inverse solver equals full direct signed reference");\n      }');
edit('H.raw===list.length*B.length*2','H.raw===list.length*allB*2');
const m={exports:{}};
Function("module","TARGET",src)(m,solver);
const ids=[6,7,10,11,12,13,14,16];
function measure(){
 const {W}=old.run();
 return m.exports.run(W,W,"012","012",{aids:ids,direct:true});
}
function run(){
 const P=measure(),H=P.H;
 const actual=[H.raw,H.prim,H.ret,H.refs,H.orderedTarget,H.orderedAdmit,H.orderedTrial,H.directPlanar,H.directDet,H.nec,H.nrefs,H.geoRefs,H.geo,H.weak,H.remain];
 const wanted=[6992,1108,2196,3688,9392,3584,5188,253406,39784,25,25,0,0,0,0];
 if(actual.join()!==wanted.join()||H.orderedRank[3]!==3568||H.orderedRank[2]!==120||
    Object.keys(H.orderedRank).length!==2||Object.values(H.check).reduce((x,y)=>x+y,0)!==H.refs||
    H.list.join()!=="6,7,10,11,12,13,14,16"||P.res.length)throw Error("same exact initial ordered-target signed and physical ledger");
 return P;
}
module.exports={run,measure,body:src};
if(require.main===module){const P=run();console.log(JSON.stringify({H:P.H,residuals:P.res},null,2));}
