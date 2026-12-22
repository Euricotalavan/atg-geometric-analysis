// Structural check only. The physical interval arithmetic is performed by the source checker.
import {readFile} from "node:fs/promises";
const p=process.argv[2]??new URL("./atg-r168-closed-main-q36.json",import.meta.url);
const r=JSON.parse(await readFile(p,"utf8"));
if(r.visits!==329||r.leaves!==165||r.depth!==8||r.owners.join(",")!=="16,17,32"||
   r.counts.inside!==990||r.counts.exterior!==0||r.counts.both!==0||
   r.visits!==2*r.leaves-1||r.accepted.length!==r.leaves)throw Error("receipt counts");
let endpoint=0n,minimum=10n**39n;
for(const row of r.accepted){
 const [a,b,g]=row.map(BigInt);
 if(a!==endpoint||b<=a||g<=0n)throw Error("noncontiguous or out-of-scope cell");
 endpoint=b;minimum=g<minimum?g:minimum;
}
if(endpoint!==10n**35n||minimum!==246691066488852836378555820848340n||
   minimum!==BigInt(r.minDistance)||BigInt(r.coversXP)!==8n*10n**33n||BigInt(r.coversSG)!==10n**32n)
 throw Error("receipt endpoint or floor");
console.log(JSON.stringify({structuralReceipt:"pass",exactClosedCells:r.leaves,endpoint:"0.1",
 minimumOpticalGuardNumerator:minimum.toString(),denominator:"1e36",velocityFloor:"0.008",angularFloor:"0.0001"}));
