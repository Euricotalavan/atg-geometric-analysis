// Run in Node: node replay.mjs release | frozen
// Requires the canonical public R171 owner/finite anchors in the sibling directory.
import {readFile,writeFile} from "node:fs/promises";
const mode=process.argv[2]??"release";
if(!["release","frozen"].includes(mode))throw Error("choose release or frozen");
const prior=p=>new URL("../r171-spline-six-tenths/"+p,import.meta.url);
const forward=p=>new URL("./"+p,import.meta.url);
const src=await readFile(forward(mode==="release"?"released-optics-q36.mjs":"frozen-optics-q36.mjs"),"utf8");
const rev=(_,v)=>typeof v==="string"&&/^-?\d+$/.test(v)?BigInt(v):v;
const sizes=[0,32,32,275],cap=[0n,127n,91n,72n].map(n=>n*10n**34n);
const own=async name=>{
 const i=Number(name.at(-1)), rows=JSON.parse(await readFile(prior(name+"-q36.json"),"utf8"),rev);
 if(rows.length!==sizes[i]||rows[0].a!==0n||rows.at(-1).b!==cap[i]||
  rows.some((r,k)=>r.a>=r.b||r.XP[0]<=4n*10n**34n||r.SG[0]<=0n||(k&&rows[k-1].b!==r.a)))
  throw Error("wrong R171 immutable owner "+name);
 return rows;
};
const finite=async()=>JSON.parse(await readFile(prior("finite-contacts-q36.json"),"utf8"));
const rec=(n,x)=>writeFile(forward("local-r172-"+mode+"-"+n+".json"),JSON.stringify(x,(_,v)=>typeof v==="bigint"?v.toString():v));
await new (Object.getPrototypeOf(async function(){}).constructor)
 ("console","restoreOwner","recordOwner","compactBounds","referenceFinite",src)(console,own,rec,()=>[".60",".69"],finite);
