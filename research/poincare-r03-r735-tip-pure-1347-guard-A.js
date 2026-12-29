const F=[[2,46,44,28,26,22,20,4],[0,3,6,9],[1,11,13,23,25,35,37,47],[5,19,17,7],[8,16,14,10],[12,15,18,21],[24,27,30,33],[29,43,41,31],[32,40,38,34],[36,39,42,45],[50,70,68,52],[48,51,54,57],[49,59,61,71],[53,67,65,55],[56,64,62,58],[60,63,66,69],[74,94,92,76],[72,75,78,81],[73,83,85,95],[77,91,89,79],[80,88,86,82],[84,87,90,93]],V=x=>x/3|0,K=x=>x%3,slot=(v,k)=>3*v+k,owner=v=>v<16?0:v<24?1:2,fo=f=>f<10?0:f<16?1:2,trans=(x,j,y)=>(K(x)+K(y)-j+6)%3;
const ord=x=>x.slice().sort((a,b)=>a-b),eq=(a,b)=>ord(a).join(',')===ord(b).join(',');
function assert(x,msg){if(!x)throw Error(msg)}
function decode(row){
let [key,ok,sc]=row;assert(ok===1&&sc.length===1,'surviving single assignment');let q=sc[0],P=q.parts,op=q.open;assert(op.length>0,'open');let M=Array(96).fill(-1),ns=q.mate.match(/../g).map(s=>parseInt(s,36));for(let i=0;i<ns.length;i+=2){let x=ns[i],y=ns[i+1];assert(x!==y&&M[x]===-1&&M[y]===-1,'distinct genuine pair');M[x]=y;M[y]=x}
let named=new Set(P.flat()),gID=new Map;P.forEach((a,i)=>a.forEach(v=>gID.set(v,i)));assert(P.flat().length===named.size,'group partition');let g=Array.from({length:32},(_,v)=>[0,1,2].map(k=>M[slot(v,k)]).filter(x=>x>=0).map(V));let missing=new Set(op.flatMap(f=>F[f]));assert(missing.size===4*op.length,'square open slots');
for(let v of named){assert(g[v].every(w=>gID.get(w)===gID.get(v))&&new Set(g[v]).size===g[v].length&&!g[v].includes(v),'true simple actual group');for(let k=0;k<3;k++)assert((M[slot(v,k)]<0)===missing.has(slot(v,k)),'literal open-slot exhaustion')}
for(let a of P){let seen=new Set([a[0]]),b=[a[0]];for(let v of b)for(let w of g[v])if(!seen.has(w)){seen.add(w);b.push(w)}assert(b.length===a.length,'actual connected group')}
let namedCubes=[...new Set([...named].map(owner))];for(let i of namedCubes)assert(named.size&&[...Array(i===0?16:8)].map((_,j)=>i===0?j:16+8*(i-1)+j).every(v=>named.has(v)),'whole named cube values');
let singles=P.filter(a=>a.length===1),paths=P.filter(a=>a.length===3),cycles=P.filter(a=>a.length===4),full=P.filter(a=>a.length===8);assert(P.length===singles.length+paths.length+cycles.length+full.length,'group types');
assert(full.every(a=>a.every(v=>g[v].length===3))&&cycles.every(a=>a.every(v=>g[v].length===2)),'full or simple C4');assert(singles.every(a=>g[a[0]].length===0)&&paths.every(a=>a.filter(v=>g[v].length===2).length===1&&a.filter(v=>g[v].length===1).length===2),'true singleton and path');
if(!singles.length&&!paths.length){assert(op.every(f=>F[f].every(x=>P[gID.get(V(x))].length===4)),'pure C4 open values');return ['pure',op,P]}
assert(singles.length===paths.length&&[2,4].includes(singles.length),'one or two tips');
let tipOwners=[...new Set(singles.map(a=>owner(a[0])))].sort((a,b)=>a-b);assert(tipOwners.length===singles.length/2&&tipOwners.every(i=>i!==0),'tip owners');let tips=[],backSet=new Set,tipFaces=new Set,tipPaths=new Set;
for(let o of tipOwners){
 let us=singles.flat().filter(v=>owner(v)===o).sort((a,b)=>a-b);assert(us.length===2,'two singletons per tip');let [U,W]=us,ff=op.filter(f=>fo(f)===o);assert(ff.length===4,'four proud open tip faces');
 let lateral=ff.filter(f=>us.every(v=>F[f].some(x=>V(x)===v)));assert(lateral.length===2,'lateral H/J');
 let [H,J]=lateral,perp=ff.filter(f=>!lateral.includes(f)),p=perp.find(f=>F[f].some(x=>V(x)===U)),q=perp.find(f=>F[f].some(x=>V(x)===W));assert(p!==undefined&&q!==undefined&&p!==q&&F[p].every(x=>!F[q].some(y=>V(x)===V(y))),'P/Q opposite faces');
 let shared=F[H].map(V).filter(v=>F[J].some(x=>V(x)===v));assert(eq(shared,us),'true common lower edge');
 let reg=[];
 for(let [b,Pf]of [[U,p],[W,q]]){
 let cc=F[Pf].map(V),a=P[gID.get(cc.find(v=>P[gID.get(v)]?.length===3))];assert(a?.length===3,'C3 at perpendicular face');let mid=a.find(v=>g[v].length===2),ends=a.filter(v=>v!==mid);
 assert(ends.every(v=>owner(v)===o&&cc.includes(v))&&!cc.includes(mid)&&owner(mid)!==o&&cc.filter(v=>P[gID.get(v)].length===4).length===1,'P/Q two endpoints one C4 singleton');
 assert(F[Pf].length===4&&cc.includes(b),'actual perpendicular singleton');
 let links=lateral.map(f=>{let c=F[f].map(V),v=c.find(v=>ends.includes(v));assert(v!==undefined&&c.filter(v=>ends.includes(v)).length===1,'one endpoint each lateral');let i=c.indexOf(v),near=[c[(i+3)%4],c[(i+1)%4]];assert(near.includes(b)&&near.filter(v=>singles.some(a=>a[0]===v)).length===1,'cyclic H/J alignment');return F[f].find(x=>V(x)===v)});
 assert(new Set(links.map(V)).size===2,'distinct C3 endpoints');
 assert(links.every(x=>M[x]<0),'missing lateral slot');
 let lab=new Map([[mid,[0,1,2]]]),pt=new Map([[mid,0]]);for(let k=0;k<3;k++){let x=slot(mid,k),y=M[x];if(y<0)continue;let v=V(y),L=[];for(let j=0;j<3;j++)L[trans(x,j,y)]=j;lab.set(v,L);pt.set(v,1<<k)}assert(lab.size===3,'C3 true axes');let targets=links.map(x=>pt.get(V(x))^(1<<lab.get(V(x))[K(x)]));assert(targets[0]===targets[1]&&targets[0]!==0&&!Array.from(pt.values()).includes(targets[0]),'actual common missing corner slot');

 let bm=[0,1,2].map(k=>slot(mid,k)).find(x=>M[x]<0),bf=op.find(f=>F[f].includes(bm));assert(bf!==undefined&&!tipFaces.has(bf)&&!tipOwners.includes(fo(bf))&&!backSet.has(bf),'literal separate back port');let vals=F[bf].map(V);assert(vals.includes(mid)&&vals.filter(v=>P[gID.get(v)].length===4).length===3,'back cap one center +3 C4');
 backSet.add(bf);tipPaths.add(a);reg.push([b,Pf,ord(a),bf,links])
 }
 assert(reg[0][2].join(',')!==reg[1][2].join(','),'two C3 paths');
 for(let f of ff)tipFaces.add(f);tips.push([o,lateral,reg])
}
assert(tipPaths.size===paths.length,'all C3 groups captured');assert(backSet.size===paths.length,'all distinct back faces');
assert(op.every(f=>tipFaces.has(f)||backSet.has(f)||F[f].every(x=>P[gID.get(V(x))].length===4)),'all other open faces pure C4');
return ['tip',op,tips,cycles]
}
return rows.map(decode);