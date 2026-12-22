// Structural verification only; the directed source separately proves actual geometric signs.
import {readFile} from "node:fs/promises";
const p=process.argv[2]??new URL("./atg-r169-all-cells-q36.json",import.meta.url);
const r=JSON.parse(await readFile(p,"utf8"));
if(r.count!==333||r.accepted.length!==333||r.phaseUnit!=="1e36"||r.expectedOwners.join(",")!=="16,16,126"||
   r.blocks.map(x=>x.cells).join(",")!=="106,95,64,68")throw Error("wrong receipt scope");
let seam=0n,min=10n**39n,used=0;
for(const z of r.blocks){
 if(BigInt(z.phase[0])!==seam)throw Error("wrong block start");
 for(const [a0,b0,g0] of r.accepted.slice(used,used+z.cells)){
  const [a,b,g]=[a0,b0,g0].map(BigInt);
  if(a!==seam||b<=a||g<=0n)throw Error("interval closure failed");
  seam=b;min=g<min?g:min;used++;
 }
 if(BigInt(z.phase[1])!==seam)throw Error("wrong block end");
}
if(seam!==3n*10n**35n||used!==333||min!==515127268770444968571739559428062n||min!==BigInt(r.minOpt))
 throw Error("wrong compact band or guard minimum");
console.log(JSON.stringify({structuralReceipt:"pass",exactCells:used,closedRightEnd:"0.30",minimumOpticalGuardNumerator:min.toString(),denominator:"1e36"}));
