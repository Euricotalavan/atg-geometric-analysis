
const outN1={};
function lineRoster(Q){
 const counts={};
 for(const [m,g] of Object.entries(Q)){
   const h={};
   for(const {rec,mult} of g.p){
     if(rankC(rec)!==1)continue;
     const [e,c,d]=[0,1,2].map(i=>v(rec.cusp[i],rec)),u=e.map(x=>x/3);
     ck(u.every(Number.isInteger)&&gcd(...u)===1,"actual rank-one clean octagon is thrice a primitive genuine old homology direction");
     const p=eq(c,u.map(x=>-2*x))&&eq(d,u.map(x=>-x)),q=eq(d,u.map(x=>-2*x))&&eq(c,u.map(x=>-x));
     ck(p!==q,"actual rank-one physical signed c,d coefficients are -2 and -1 in one order");
     bW(h,p?"321":"312");bW(h,p?"weighted321":"weighted312",mult);
   }
   counts[m]=h;
 }
 return counts;
}
const lines={N:lineRoster(N),W:lineRoster(W)};
for(const m of ["012","021"])for(const n of ["012","021"]){
 const tag=m+":"+n;
 const run=runBothClean(N,W,m,n,{rank2:0});
 const Z=run.H;
 ck(Z.list.length===6&&Z.ranks["1:1"]===480&&Z.filtered["1:1:primitive"]===480,"actual all six narrow rank-one and wide rank-one mod-three failure");
 outN1[tag]=run;
}

const expectedN1={"012:012":{"list":[14,41,64,65,98,99],"raw":11064,"prim":1920,"ret":896,"refs":8248,"planar":476912,"det":241109,"nec":84228,"nrefs":6920,"geoRefs":492,"geo":644,"weak":208,"both":32,"remain":436,"ranks":{"1:2":10584,"1:1":480},"filtered":{"1:2:reference":8248,"1:2:return":896,"1:2:primitive":1440,"1:1:primitive":480,"1:2:phase":644},"flats":{},"check":{"1:2":16},"hist":{"9":44,"10":40,"11":132,"12":112,"13":316},"byC":{"13:0":220,"12:1":32,"13:1":88,"11:1":28,"11:0":96,"12:0":72,"10:0":20,"9:1":16,"10:1":12,"9:0":28,"13:2":8,"12:2":8,"10:2":8,"11:2":8},"kappa":{"0":8248},"extrema":[1,5,5]},"012:021":{"list":[14,41,64,65,98,99],"raw":11064,"prim":1920,"ret":896,"refs":8248,"planar":469916,"det":238986,"nec":84252,"nrefs":6920,"geoRefs":492,"geo":644,"weak":208,"both":32,"remain":436,"ranks":{"1:2":10584,"1:1":480},"filtered":{"1:2:reference":8248,"1:2:return":896,"1:2:phase":644,"1:1:primitive":480,"1:2:primitive":1440},"flats":{},"check":{"1:2":16},"hist":{"9":44,"10":40,"11":132,"12":112,"13":316},"byC":{"9:1":16,"12:1":32,"13:1":88,"13:0":220,"11:1":28,"12:0":72,"11:0":96,"10:0":20,"13:2":8,"9:0":28,"10:1":12,"12:2":8,"10:2":8,"11:2":8},"kappa":{"0":8248},"extrema":[1,5,5]},"021:012":{"list":[38,39,100,157,158,161],"raw":11064,"prim":1920,"ret":896,"refs":8248,"planar":449460,"det":231962,"nec":82322,"nrefs":6915,"geoRefs":492,"geo":644,"weak":208,"both":32,"remain":436,"ranks":{"1:2":10584,"1:1":480},"filtered":{"1:2:return":896,"1:2:reference":8248,"1:2:primitive":1440,"1:1:primitive":480,"1:2:phase":644},"flats":{},"check":{"1:2":16},"hist":{"9":44,"10":40,"11":132,"12":112,"13":316},"byC":{"13:1":88,"11:1":28,"10:0":20,"11:0":96,"13:0":220,"9:0":28,"12:0":72,"10:2":8,"12:2":8,"9:1":16,"10:1":12,"11:2":8,"13:2":8,"12:1":32},"kappa":{"0":8248},"extrema":[1,5,5]},"021:021":{"list":[38,39,100,157,158,161],"raw":11064,"prim":1920,"ret":896,"refs":8248,"planar":464864,"det":237971,"nec":84780,"nrefs":6912,"geoRefs":492,"geo":644,"weak":208,"both":32,"remain":436,"ranks":{"1:2":10584,"1:1":480},"filtered":{"1:2:reference":8248,"1:2:return":896,"1:2:phase":644,"1:1:primitive":480,"1:2:primitive":1440},"flats":{},"check":{"1:2":16},"hist":{"9":44,"10":40,"11":132,"12":112,"13":316},"byC":{"13:1":88,"10:2":8,"12:2":8,"13:0":220,"12:0":72,"12:1":32,"11:1":28,"11:0":96,"9:0":28,"10:0":20,"13:2":8,"11:2":8,"9:1":16,"10:1":12},"kappa":{"0":8248},"extrema":[1,5,5]}};
const expectedLines={"N":{"012":{"312":3,"321":3,"weighted321":24,"weighted312":24},"021":{"312":3,"321":3,"weighted312":24,"weighted321":24}},"W":{"012":{"312":20,"321":20,"weighted321":80,"weighted312":80},"021":{"312":20,"321":20,"weighted312":80,"weighted321":80}}};
function equalN1(a,b){
 if(typeof a!=="object"||a===null||typeof b!=="object"||b===null)return a===b;
 return Object.keys(a).length===Object.keys(b).length&&Object.keys(a).every(k=>Object.hasOwn(b,k)&&equalN1(a[k],b[k]));
}
ck(equalN1(lines,expectedLines),"actual rank-one signed line roster in both bank orders");
for(const [tag,q] of Object.entries(outN1)){
 ck(Object.entries(expectedN1[tag]).every(([k,x])=>equalN1(x,q.H[k])),"all exact physical rank-one phase and witness registers");
 ck(q.res.length===644&&q.res.filter(t=>!t.wit.some(Boolean)).length===436,"keep every exact labelled true rank-one narrow phase");
}
return {stats,lines,outN1};
