// Optional replay of the archived untouched suffix; requires sibling source and JSON receipts.
import {readFile} from "node:fs/promises";
const read=async n=>readFile(new URL(n,import.meta.url),"utf8");
const revive=(_,x)=>typeof x==="string"&&/^-?\d+$/.test(x)?BigInt(x):x;
const source=await read("./atg-r168-quartic-tenth-q36.mjs");
const AsyncFunction=Object.getPrototypeOf(async function(){}).constructor;
const run=new AsyncFunction("console","recordOwner","restoreOwner","restoreMain",source);
const loadOwner=async name=>{
 const rows=JSON.parse(await read("./atg-r168-"+name+"-q36.json"),revive),i=Number(name.slice(-1));
 const sizes=[0,16,17,32],ends=[0n,312n,166n,134n].map(x=>x*10n**33n);
 if(rows.length!==sizes[i]||rows[0].a!==0n||rows.at(-1).b!==ends[i]||
    rows.some((r,k)=>r.a>=r.b||(k>0&&r.a!==rows[k-1].b)||r.XP[0]<=4n*10n**34n||r.SG[0]<=0n))
  throw Error("unexpected earlier genuine owner receipt "+name);
 return rows;
};
const prior=JSON.parse(await read("./atg-r168-resume-prefix-q36.json"),revive);
if(prior.visits!==320||prior.leaves!==159||prior.depth!==8||prior.accepted.at(-1)[1]!==96875n*10n**30n)
 throw Error("incorrect preserved prefix");
await run(console,async (name,x)=>{
 if(name==="closed-main")console.log(JSON.stringify(x,(_,v)=>typeof v==="bigint"?v.toString():v));
},loadOwner,()=>prior);
