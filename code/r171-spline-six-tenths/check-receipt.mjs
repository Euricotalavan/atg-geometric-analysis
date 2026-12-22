// Run: node check-receipt.mjs
// Structural/raw-integer validation, not an independent optical replay.
import {readFile} from "node:fs/promises";
const raw=await readFile(new URL("./all-cells-q36.json",import.meta.url),"utf8");
const J=JSON.parse(raw,(_,v)=>typeof v==="string"&&/^-?\d+$/.test(v)?BigInt(v):v);
const S=10n**36n, calc=p=>{const [a,b=""]=p.split(".");return BigInt(a||0)*S+BigInt(b.padEnd(36,"0"));};
const minima=(a,k)=>a.reduce((m,v)=>v[k]<m?v[k]:m,1000n*S);
const A=J.accepted,end=calc(".60"),starts=["0",".15",".30",".45",".60"].map(calc);
const expected=[180,183,181,89],size=[10,118,55,22,143,16,23,66];
if(J.q!==36||J.first!==0n||J.last!==end||J.cells!==633||A.length!==633||
 JSON.stringify(J.owners)!=="[32,32,275]"||J.extendedBranches.inside!==1899||J.extendedBranches.exterior!==0||J.extendedBranches.both!==0||
 J.conservativeFloorsQ36.XP<=calc(".008")||J.conservativeFloorsQ36.gamma<=calc(".0001"))
 throw Error("wrong R171 aggregate summary");
if(A[0][0]!==0n||A.at(-1)[1]!==end||A.some((x,i)=>x.length!==3||
 x[0]>=x[1]||x[2]<=0n||(i&&x[0]!==A[i-1][1])))throw Error("raw closed cells overlap or leave a gap, or guard is not strict");
let offset=0;
for(let i=0;i<expected.length;i++){
 const b=J.blocks[i],n=expected[i],rows=A.slice(offset,offset+n);offset+=n;
 if(b.A!==starts[i]||b.B!==starts[i+1]||b.cells!==n||rows[0][0]!==b.A||rows.at(-1)[1]!==b.B||
    b.minOpt!==minima(rows,2))throw Error("wrong seat grouping or minimum");
}
offset=0;
for(let i=0;i<J.segments.length;i++){
 const b=J.segments[i],n=i===0?180:size[i-1],rows=A.slice(offset,offset+n);offset+=n;
 if(b.segment!==i+1||b.leaves!==n||b.left!==rows[0][0]||b.right!==rows.at(-1)[1]||b.opt!==minima(rows,2)||
    (!b.progressArchive&&b.visits!==2*b.leaves-1))throw Error("archive geometry/grouping summary mismatch");
}
const min=minima(A,2);
if(J.segments.length!==9||offset!==A.length||J.minOptical!==min||min!==38192302187022627347675130185958n)
 throw Error("global segment manifest or minimum disagrees");
console.log(JSON.stringify({verified:true,cells:633,interiorRelays:1899,last:".60",minimumOpticalNumerator:min.toString(),scale:"10^36"}));
