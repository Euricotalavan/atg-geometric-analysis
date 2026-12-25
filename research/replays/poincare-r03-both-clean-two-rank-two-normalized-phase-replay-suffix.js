
const R22chunks=[], phase22={res:[]}, selectedRanks22=["012","012"], Wcount22=W["012"].p.filter(x=>rankC(x.rec)===2).length;
ck(N["012"].p.length===176&&W["012"].p.length===922&&Wcount22===882,"true normalized clean physical old widths and wide rank-two count");
for(let lo=0;lo<176;lo+=24)R22chunks.push(runBothClean(N,W,...selectedRanks22,{lo,hi:Math.min(176,lo+24)}));
const table={}, lists=new Set;
for(const {H,res} of R22chunks){
 for(const [k,v] of Object.entries(H)){
  if(k==="proof")continue;
  if(k==="list"){for(const i of v){ck(!lists.has(i),"disjoint physical old IDs");lists.add(i);}continue;}
  if(k==="extrema"){table[k]=v.map((z,i)=>Math.max(z,table[k]?.[i]??0));continue;}
  if(Number.isSafeInteger(v)){table[k]=(table[k]??0)+v;continue;}
  table[k]??={};
  for(const [z,j] of Object.entries(v)){ck(Number.isSafeInteger(j),"all intermediate counts are exact");table[k][z]=(table[k][z]??0)+j;}
 }
 phase22.res.push(...res);
}
const counts22=[...lists].sort((a,b)=>a-b),phaseKey22=z=>[z.aI,z.bI,z.pI,...z.nn].join(),rowHist22={};
for(const z of phase22.res){ck(z.rank==="2:2"&&z.n<=13,"only exact short physical rank-two rows");bW(rowHist22,z.n+":"+z.wit.filter(Boolean).length);}
ck(counts22.length===170&&N["012"].p.every((x,i)=>lists.has(i)===(rankC(x.rec)===2))&&counts22.every(i=>rankC(N["012"].p[i].rec)===2),"all and only 170 narrow actual rank-two IDs");
ck(table.raw===299880&&table.raw===table.prim+table.ret+table.refs&&table.geo===table.weak+table.remain&&phase22.res.length===table.geo&&new Set(phase22.res.map(phaseKey22)).size===table.geo,"all genuine pair maps and relevant distinct actual settings");
ck(Object.keys(rowHist22).length===Object.keys(table.byC).length&&Object.entries(rowHist22).every(([k,x])=>table.byC[k]===x),"all exact contact/witness counts checked from recovered physical records");
const chunkMetrics=R22chunks.map(({H})=>[H.list[0],H.list.at(-1),H.list.length,H.raw,H.geo,H.weak,H.both,H.remain]);

const exactR22={"raw":299880,"prim":16672,"ret":77306,"refs":205902,"planar":17798130,"det":5656297,"nec":1135205,"nrefs":138862,"geoRefs":15160,"geo":32728,"weak":24148,"both":7056,"remain":8580,"ranks":{"2:2":299880},"filtered":{"2:2:reference":205902,"2:2:return":77306,"2:2:primitive":16672,"2:2:phase":32728},"flats":{"2:2:1":15923,"2:2:2":23313},"check":{"2:2":128},"hist":{"5":32,"6":64,"7":384,"8":544,"9":2260,"10":2276,"11":6864,"12":5252,"13":15052},"byC":{"13:1":7696,"11:2":1552,"10:2":724,"13:2":2388,"11:1":3600,"13:0":4968,"12:1":3000,"12:2":884,"11:0":1712,"10:1":1232,"9:1":1252,"12:0":1368,"10:0":320,"9:2":796,"9:0":212,"8:1":240,"8:2":304,"7:2":312,"6:2":64,"7:1":72,"5:2":32},"kappa":{"1":23884,"2":12898,"3":23588,"4":7863,"5":7392,"6":6966,"7":1128,"8":1798,"9":2220,"10":2362,"12":4912,"14":320,"15":4704,"16":458,"20":1328,"21":640,"25":340,"28":128,"35":128,"-3":23512,"-12":4888,"-6":6998,"-15":4704,"-9":2252,"-21":640,"-1":23976,"-4":7755,"-2":12890,"-5":7340,"-7":1128,"-16":470,"-8":1730,"-20":1328,"-28":128,"-10":2358,"-25":300,"-35":128,"-14":320},"extrema":[2,8,8]}, exactChunksR22=[[0,23,23,40572,1762,1248,362,514],[24,47,23,40572,3030,2402,654,628],[48,71,22,38808,3486,2344,680,1142],[72,95,24,42336,5478,3982,1134,1496],[96,119,22,38808,2924,1970,562,954],[120,143,24,42336,5100,3772,1132,1328],[144,167,24,42336,7752,5896,1830,1856],[168,175,8,14112,3196,2534,702,662]];
function sameR22(a,b){
 if(a===null||typeof a!=="object"||b===null||typeof b!=="object")return a===b;
 return Object.keys(a).length===Object.keys(b).length&&Object.keys(a).every(k=>Object.hasOwn(b,k)&&sameR22(a[k],b[k]));
}
ck(sameR22(table,exactR22)&&sameR22(chunkMetrics,exactChunksR22),"whole frozen normalized marked rank-two census");
return {stats,table,chunkMetrics,phase22};
