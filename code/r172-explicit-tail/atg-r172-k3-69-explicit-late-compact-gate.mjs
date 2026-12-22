// Endpoint-only exact Q36 companion for the .69 K3 atlas.
// From repo root: node this-file.mjs path/to/atg-r172-k3-c2-occupied-cubic-extension-to-69-q36.mjs
// Read the exact R170 owner files as pinned in ecc179a45851cb5841acf485e5fe8f55bf697d3b.
import {readFileSync} from 'node:fs';
const sourcePath=process.argv[2];
if(!sourcePath)throw Error('pass the .69 directed source path');
const source=readFileSync(sourcePath,'utf8'),marker='W.nodePs=W.nodes.map(x=>ownerPoint(ownerAt(i,x)).P);';
if(!source.includes(marker)||!source.includes("HB=[tb,I('1.27'),I('.91'),I('.69')]"))throw Error('not the .69 source');
const pre=source.slice(0,source.indexOf('const cutMain=')).replace(marker,
 'W.nodePs=new Proxy(W.nodes,{get(a,k){return ownerPoint(ownerAt(i,a[k])).P;}});');
const suffix=String.raw`
const st=[...active.map(i=>owners[i].A),ownerPoint(tracePath(I('0'),4))];
const e4=ownerPoint(tracePath(I('.69'),4));
const compact=[owners[1].B,owners[2].B,{},e4].map((v,j)=>{
 const i=j+1,sig=i%2===1?neg(one):one;
 const start=st[j],x=i===3?hice:v.P[0],
  g=i===3?neg(yval(T3,hice)):mul(sig,v.P[1]),sp=i===3?neg(slopeF(T3,hice)):mul(sig,slopeN(v.N)),
  hi=mul(sig,start.P[1]);
 pos(sub(start.P[0],I('-10')),'leftmost compact x');
 pos(sub(I('10'),x),'rightmost compact x');
 pos(sub(I('10'),hi),'max compact g');
 pos(sub(g,I('.01')),'min compact g');
 pos(sub(neg(sp),I('.001')),'min compact downward slope magnitude');
 return {i,leftX:start.P[0].map(String),rightX:x.map(String),minimumG:g.map(String),maximumG:hi.map(String),rightSignedSlope:sp.map(String)};
});
return {compact,scale:String(S),strictLows:{signedG:'.01',negativeSignedSlope:'.001'},ledgerKind:'endpoint-only, not phase cover'};
`;
const restore=lab=>JSON.parse(readFileSync('code/r170-finite-optics/owner-'+lab.at(-1)+'-q36.json','utf8'),
 (_,v)=>typeof v==='string'&&/^-?\d+$/.test(v)?BigInt(v):v);
const AF=Object.getPrototypeOf(async function(){}).constructor;
const out=await new AF('console','restoreOwner',pre+suffix)({log:()=>{}},restore);
console.log(JSON.stringify(out));
