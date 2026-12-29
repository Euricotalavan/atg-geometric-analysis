
const key=o=>JSON.stringify([o.i,o.n,o.M,o.maps]),sort=e=>{e.out.sort((a,b)=>key(a)<key(b)?-1:key(a)>key(b)?1:0);return e},make=()=>({dict:[],rows:[],map:new Map}),add=(z,o,j0,strip)=>{let {j,mask,...r}=o;if(strip)delete r.z;let k=JSON.stringify(r);if(!z.map.has(k)){z.map.set(k,z.dict.length);z.dict.push(r)}z.rows.push([j+j0,mask,z.map.get(k)])},acc=(a,b)=>{for(let [k,v]of Object.entries(b))a[k]=(a[k]||0)+v};
let A=sort(Function("R","KR","mode",src.A)(R,KR,mode)),B=sort(Function("R","KR","mode",src.B)(R,KR,mode));if(JSON.stringify(A.stats)!==JSON.stringify(B.stats)||JSON.stringify(A.hist)!==JSON.stringify(B.hist)||A.out.length!==B.out.length)throw"extension metadata mismatch";
let E=A.out.map(o=>[o.i,o.n,o.M,o.maps]);for(let i=0;i<E.length;i++)if(key(A.out[i])!==key(B.out[i]))throw"extension phase mismatch "+i;
let K=make(),P=make(),signedHist={},polygonHist={};
for(let j=0;j<E.length;j+=64){let Ea={mode,out:A.out.slice(j,j+64)},Eb={mode,out:B.out.slice(j,j+64)},Ka=Function("R","KR","ext",src.KA)(R,KR,Ea),Kb=Function("R","KR","ext",src.KB)(R,KR,Eb),pack=x=>x.out.map(({z,...o})=>o);
if(JSON.stringify(Ka.hist)!==JSON.stringify(Kb.hist)||JSON.stringify(pack(Ka))!==JSON.stringify(pack(Kb)))throw"signed mismatch "+j;
let Pa=Function("ext","K",src.PA)(Ea,Ka),Pb=Function("ext","K",src.PB)(Eb,Kb);if(JSON.stringify(Pa)!==JSON.stringify(Pb))throw"polygon mismatch "+j;
acc(signedHist,Ka.hist);acc(polygonHist,Pa.hist);for(let o of Ka.out)add(K,o,j,true);for(let o of Pa.out)add(P,o,j,false)}
let data={E,Krows:K.rows,Kdict:K.dict,Prows:P.rows,Pdict:P.dict},summary={mode,extensionStats:A.stats,extensionHist:A.hist,signedHist,polygonHist,lengths:Object.fromEntries(Object.entries(data).map(([k,v])=>[k,v.length]))};return{summary,data};
