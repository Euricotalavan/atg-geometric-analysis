import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
const here=process.argv[2]??path.dirname(fileURLToPath(import.meta.url));
const read=n=>fs.readFileSync(path.join(here,n),"utf8");
const run=n=>Function(read(n))();
function exact(actual,expected,label){
  if(JSON.stringify(actual)!==read(expected))throw Error("Mismatch: "+label);
  console.log("PASS "+label);
}
for(const variant of ["A","B"]){
  const s="poincare-r03-r792-seat4-minimum-wrong-sign-four-root-extension-";
  const p=run(s+variant+".js");
  if(JSON.stringify(p.planar)!=="[1,8,9]"||JSON.stringify(p.middle)!=="[9]"||p.extended.length!==0)throw Error("Bad four-root classification");
  exact(p,s+"raw.json","four-root "+variant+" 16 rows");
  const v="poincare-r03-r792-seat3-mixed-coherent-block-lower-";
  const q=run(v+variant+".js");
  if(q.length!==408||q.filter(x=>x.k===3).length!==364||q.filter(x=>x.k===3).some(x=>x.max<4))throw Error("Bad three-block register");
  exact(q.slice(0,204),v+"raw1.json","three-block "+variant+" first 204");
  exact(q.slice(204),v+"raw2.json","three-block "+variant+" second 204");
  const w="poincare-r03-r792-seat3-mixed-two-block-shared-exponent-";
  const r=run(w+variant+".js");
  if(r.length!==96||r.some(x=>x.max<=3&&x.ex<=2))throw Error("Bad two-block register");
  exact(r,w+"raw.json","two-block "+variant+" 96 rows");
}
console.log("8 exact literal checks passed.");
