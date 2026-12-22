// Node: node replay.mjs release | ancestry
import {readFile,writeFile} from "node:fs/promises";
const mode=process.argv[2]??"release";
if(!["release","ancestry"].includes(mode))throw Error("choose release or ancestry");
const prior=p=>new URL("../r171-spline-six-tenths/"+p,import.meta.url), self=p=>new URL("./"+p,import.meta.url);
const source=await readFile(self(mode==="release"?"directed-optics-q36.mjs":"pin-original-nested-ancestry-q36.mjs"),"utf8");
const rev=(_,v)=>typeof v==="string"&&/^-?\d+$/.test(v)?BigInt(v):v;
const sizes=[0,32,32,275],ends=[0n,127n,91n,72n].map(v=>v*10n**34n);
const own=async name=>{
 const i=Number(name.at(-1)),a=JSON.parse(await readFile(prior(name+"-q36.json"),"utf8"),rev);
 if(a.length!==sizes[i]||a[0].a!==0n||a.at(-1).b!==ends[i]||a.some((r,k)=>r.a>=r.b||r.XP[0]<=4n*10n**34n||r.SG[0]<=0n||(k&&a[k-1].b!==r.a)))
  throw Error("not literal R171 owner "+name);
 return a;
};
const rec=(k,data)=>writeFile(self("r173-local-"+mode+"-"+k+".json"),JSON.stringify(data,(_,x)=>typeof x==="bigint"?x.toString():x));
await new (Object.getPrototypeOf(async function(){}).constructor)("console","restoreOwner","recordOwner","compactBounds",source)
 (console,own,rec,()=>[".60",".80"]);
