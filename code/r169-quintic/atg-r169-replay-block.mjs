// Replay a chosen remaining fourth-focus block against the exact same genuine older owners.
import {readFile} from "node:fs/promises";
const get=n=>readFile(new URL(n,import.meta.url),"utf8");
const [A,B]=process.argv.slice(2);
if(![[".09375",".16"],[".16",".23"],[".23",".30"]].some(([a,b])=>A===a&&B===b)) {
 throw Error("Set exact endpoint arguments: .09375 .16, .16 .23, or .23 .30");
}
const revive=(_,v)=>typeof v==="string"&&/^-?\d+$/.test(v)?BigInt(v):v;
const restore=async n=>{
 const i=Number(n.slice(-1)),src=await get("./atg-r169-"+n+"-q36.json"),a=JSON.parse(src,revive);
 const widths=[0n,71n,444n,374n];widths[1]*=10n;
 if(i===3&&src.length!==65324)throw Error("owner 3 file is not the exact archived 65324-character merge");
 if(a.length!==[0,16,16,126][i]||a[0].a!==0n||a.at(-1).b!==widths[i]*10n**33n
   ||a.some((q,k)=>q.a>=q.b||q.XP[0]<=4n*10n**34n||q.SG[0]<=0n||k>0&&q.a!==a[k-1].b))
   throw Error("wrong common genuine owner archive "+n);
 return a;
};
const source=await get("./atg-r169-quintic-directed-block-q36.mjs");
const AF=Object.getPrototypeOf(async function(){}).constructor;
await new AF("console","recordOwner","restoreOwner","compactBounds",source)(console,async(k,r)=>{
 if(k==="closed-main")console.log(JSON.stringify(r,(_,v)=>typeof v==="bigint"?v.toString():v));
},restore,()=>[A,B]);
