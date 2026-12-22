// Run: node check-frozen-ancestor-ceilings.mjs
// Directed genealogy integer readback, not an optics recomputation.
import {readFile} from "node:fs/promises";
const a=JSON.parse(await readFile(new URL("./frozen-deepest-donors-q36.json",import.meta.url),"utf8"));
const q=(v,d)=>BigInt(v)*10n**36n/BigInt(d),n=BigInt;
const flatten=(rows,path=[])=>rows.flatMap(r=>[{i:r.i,path:[...path,r.i],phase:r.phase},...flatten(r.birthTree??[],[...path,r.i])]);
const f=flatten(a.badDirectAndNested),g=flatten(a.allRightmostAncestors);
const caps=[0n,q(127,100),q(91,100),q(72,100)];
if(!a.r171fixedRoots||a.testedT&&a.testedT[1]!==.612||a.badPoint!==.612||a.owners.join()!=="32,32,275"||
 f.map(x=>x.path.join("")).join()!=="1,2,21,3,31,32,321"||f.some(x=>x.phase.length!==2||n(x.phase[0])<=0n||
 n(x.phase[0])>n(x.phase[1])||n(x.phase[1])>=caps[x.i])||n(a.SG[1])>=0n)
 throw Error("not a strict real frozen genealogy");
const maxima=[1,2,3].map(i=>f.filter(x=>x.i===i).reduce((a,b)=>n(b.phase[1])>n(a.phase[1])?b:a));
if(maxima.map(x=>x.path.join("")).join()!=="321,32,3"||
 maxima.some((v,i)=>n(v.phase[1])>=[q(1130,1000),q(817,1000),q(703,1000)][i]))
 throw Error("mandatory ancestors not all strictly inside claimed connected band");
if(g.filter(x=>x.i===1).some(x=>n(x.phase[1])>=q(1118,1000))||n(a.preserveOwnF2K1Birth[1])>=q(1118,1000))
 throw Error("rightmost retained older K1 ancestry inconsistent");
console.log(JSON.stringify({verified:true,numberOfAncestors:f.length,maxima:maxima.map(v=>({path:v.path,high:v.phase[1]})),
 conditionalCeilings:["1.130",".817",".703"],oldSignedAngularRate:a.SG}));
