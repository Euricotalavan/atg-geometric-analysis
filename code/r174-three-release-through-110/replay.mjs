// Node: node replay.mjs release | frozen
// Restore the actual old R171 archives before clipping/regenerating the new real owners.
import {readFile,writeFile} from "node:fs/promises";
const mode=process.argv[2]??"release";
if(!["release","frozen"].includes(mode))throw Error("choose release or frozen");
const here=p=>new URL("./"+p,import.meta.url),old=p=>new URL("../r171-spline-six-tenths/"+p,import.meta.url);
const source=await readFile(here(mode==="release"?"directed-optics-q36.mjs":"frozen-deepest-donor-q36.mjs"),"utf8");
const rev=(_,v)=>typeof v==="string"&&/^-?\d+$/.test(v)?BigInt(v):v,sizes=[0,32,32,275],caps=[0n,127n,91n,72n].map(x=>x*10n**34n);
const input=async name=>{
 const i=Number(name.at(-1)),a=JSON.parse(await readFile(old(name+"-q36.json"),"utf8"),rev);
 if(a.length!==sizes[i]||a[0].a!==0n||a.at(-1).b!==caps[i]||
    a.some((v,k)=>v.a>=v.b||v.XP[0]<=4n*10n**34n||v.SG[0]<=0n||(k&&a[k-1].b!==v.a)))throw Error("bad inherited actual owner "+name);
 return a;
};
const rec=async(name,data)=>writeFile(here("r174-local-"+mode+"-"+name+".json"),JSON.stringify(data,(_,v)=>typeof v==="bigint"?v.toString():v));
await new (Object.getPrototypeOf(async function(){}).constructor)("console","restoreOwner","recordOwner","compactBounds",source)(console,input,rec,()=>[".60","1.10"]);
