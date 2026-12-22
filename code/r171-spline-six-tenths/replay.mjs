// Run from package directory: node replay.mjs finite
// Or a disjoint closed block: node replay.mjs block 0 .15 [label]
import {readFile,writeFile} from "node:fs/promises";
import {dirname,join} from "node:path";
import {fileURLToPath} from "node:url";
const dir=dirname(fileURLToPath(import.meta.url));
const [mode="finite",A="0",B=".60",label=mode==="finite"?"finite-local":"block-local"]=process.argv.slice(2);
if(!["finite","block"].includes(mode)||!/^[a-z0-9-]+$/i.test(label))throw Error("bad mode or output label");
const src=await readFile(join(dir,mode==="finite"?"finite-optics-q36.mjs":"directed-optics-q36.mjs"),"utf8");
const rev=(_,v)=>typeof v==="string"&&/^-?\d+$/.test(v)?BigInt(v):v;
const serialize=v=>JSON.stringify(v,(_,x)=>typeof x==="bigint"?x.toString():x);
const restore=async name=>{
  const i=Number(name.at(-1)),sizes=[0,32,32,275],ends=[0n,127n,91n,72n].map(x=>x*10n**34n);
  const rows=JSON.parse(await readFile(join(dir,name+"-q36.json"),"utf8"),rev);
  if(rows.length!==sizes[i]||rows[0].a!==0n||rows.at(-1).b!==ends[i]||
    rows.some((r,k)=>r.a>=r.b||(k>0&&r.a!==rows[k-1].b)||r.XP[0]<=4n*10n**34n||r.SG[0]<=0n))
    throw Error("wrong archived owner partition "+name);
  return rows;
};
const record=(name,result)=>writeFile(join(dir,label+"-"+name+".json"),serialize(result));
const AsyncFunction=Object.getPrototypeOf(async function(){}).constructor;
await new AsyncFunction("console","restoreOwner","recordOwner","compactBounds","finiteGate",src)(
  console,restore,record,()=>[A,B],()=>mode==="finite");
