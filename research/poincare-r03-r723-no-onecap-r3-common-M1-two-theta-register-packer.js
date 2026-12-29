// Deterministic serialization of every joined row for common-M1 register.
// No mathematical filtering. Key index (base36 width3), subset mask (hex width1),
// A rotations padded to4 or B image14, canonical group index (base36 width1),
// sphere-completion count and final pass count (base36 width2 each).
const pad=(n,w)=>n.toString(36).padStart(w,"0");
let out={};for(let [list,o] of Object.entries(result)){let keys=input[list],ids=Object.keys(o.groups),packed=o.raw.map(([k,m,s,g,c,p])=>pad(keys.indexOf(k),3)+m.toString(16)+(type==="A"?s.join("").padEnd(4,"-"):s)+pad(ids.indexOf(g),1)+pad(c,2)+pad(p,2)).join("");out[list]={groups:o.groups,packed,rowCount:o.raw.length,width:type==="A"?13:23};if(packed.length!==o.raw.length*out[list].width)throw Error("pack-width");}
return out;