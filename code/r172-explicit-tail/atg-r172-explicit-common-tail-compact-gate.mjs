// From the repository root, run: node /path/to/compact-gate.mjs
// Uses only the existing compact point evaluator + archived owners, no interval replay.
import {readFileSync} from 'node:fs';
const P=["code/r169-quintic/atg-r169-quintic-directed-block-q36.mjs","code/r170-finite-optics/directed-optics-q36.mjs"];

function finiteEndpointCheck(stored){
 const T = 10n ** 36n, low = T/100n, ceil=10n*T, mu=T/1000n, rows=JSON.parse(stored).ledger;
 if(rows.length!==8)throw Error('wrong finite R170 archive');
 for(const row of rows){
   const [[xl,xr],[yl,yr]]=row.P.map(v=>v.map(BigInt));
   const [[nxl,nxr],[nyl,nyr]]=row.N.map(v=>v.map(BigInt));
   if(!(xl>-ceil && xr<ceil && yl>low && yr<ceil && nyl>0n && T*nxl>mu*nyr))
     throw Error('compact endpoint bounds fail at '+row.t);
 }
 return rows.length;
}

const endpoint="\n const rt=I(ENDPOINT)[0],fim=(t)=>ownerPoint(tracePath([t,t],4));\n const A=[...active.map(i=>owners[i].A),fim(0n)],V=[...active.map(i=>owners[i].B),fim(rt)];\n const compact=V.map((v,i)=>{\n   const sig=i%2===0?neg(one):one;\n   const [x,y]=v.P,d=mul(sig,slopeN(v.N)),g=mul(sig,y),f=mul(sig,A[i].P[1]);\n   pos(sub(A[i].P[0],I('-10')),'left compact x');pos(sub(I('10'),x),'right compact x');\n   pos(sub(g,I('.01')),'positive compact height reserve');pos(sub(I('10'),f),'compact height upper');\n   pos(sub(neg(d),I('.001')),'compact tangent floor');\n   return {P:v.P.map(y=>y.map(x=>x.toString())),N:v.N.map(y=>y.map(x=>x.toString())),\n            g:g.map(x=>x.toString()),s:d.map(x=>x.toString()), originHeight:f.map(x=>x.toString())};\n });\n return {compact};";
for(let v=0;v<2;v++){
  let raw=readFileSync(P[v],'utf8'), end=raw.indexOf("const cutMain=");
  const line="W.nodePs=W.nodes.map(x=>ownerPoint(ownerAt(i,x)).P);";
  if(end<0||!raw.includes(line))throw Error('public source marker mismatch');
  raw=raw.slice(0,end).replace(line,
    "W.nodePs=new Proxy(W.nodes,{get(a,k){return ownerPoint(ownerAt(i,a[k])).P;}});");
  const prefix=v?"code/r170-finite-optics/owner-":"code/r169-quintic/atg-r169-owner-";
  const read=x=>JSON.parse(readFileSync(prefix+x+'-q36.json','utf8'),(_,v)=>typeof v=='string'&&/^-?\d+$/.test(v)?BigInt(v):v);
  const fn=new Function('console','restoreOwner','ENDPOINT','return (async()=>{'+raw+endpoint+'})()');
  const result=await fn({log:x=>{}}, lab=>read(lab.at(-1)),v?'.60':'.30');
  console.log(JSON.stringify({v,...result}));
}
console.log(JSON.stringify({finiteR170:finiteEndpointCheck(readFileSync('code/r170-finite-optics/finite-contacts-q36.json','utf8'))}));
