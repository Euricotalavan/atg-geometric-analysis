
const C=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]],F=[[8,3,15,0],[16,18,10,1],[9,19,17,2],[14,4,11,7],[20,22,13,5],[12,23,21,6]];
const mod=x=>(x%4+4)%4,V=(f,i)=>8*(f/6|0)+C[f%6][mod(i)],face=f=>Array.from({length:4},(_,i)=>V(f,i)),opp=(f,i)=>{for(let g=6*(f/6|0);g<6*(f/6|0)+6;g++)if(g!==f)for(let t=0;t<4;t++)if(V(f,i)===V(g,t+1)&&V(f,i+1)===V(g,t))return[g,t];throw Error('opp')};
let S=[];for(let f=0;f<6;f++){let [c,g,r]=row.P[f];for(let j=0;j<4;j++)S[F[f][j]]=[6*c+g,mod(r+j)]}
const rho=[1,2,3,4,5,6,7,0,9,10,8,12,13,11,15,14,17,16,19,18,21,20,23,22];
const U0=Array.from({length:24},(_,i)=>i).filter(i=>!row.P.some(([c,f])=>6*c+f===i)&&!row.external.some(([f,g])=>i===f||i===g));
function rootGroups(verts,edges){let P=new Map(verts.map(v=>[v,v]));function root(x){while(P.get(x)!==x)x=P.get(x);return x}for(let[a,b]of edges)P.set(root(a),root(b));let G=new Map;for(let v of verts){let r=root(v);if(!G.has(r))G.set(r,[]);G.get(r).push(v)}return [...G.values()]}
function state(extra){
 let h1=[];for(let i=0;i<24;i++)h1.push([S[i],1,S[rho[i]],0]);
 for(let[f,g,p]of row.external.concat(extra)){for(let i=0;i<4;i++){let j=face(g).indexOf(p[i]),w=face(g).indexOf(p[(i+1)%4]),sgn=mod(w-j)===1?1:-1;h1.push([[f,i],0,[g,sgn===1?j:w],sgn===1?0:1]);h1.push([[f,i],1,[g,sgn===1?j:w],sgn===1?1:0]);}}
 let rm=new Map,em=new Map,adj=new Map,pe=new Map;
 function ep([f,k],e,s){let v=V(f,k+e),a=(f%6)>>1,b=(opp(f,k)[0]%6)>>1;if(s)b=3-a-b;let g=6*(f/6|0)+2*b+((v>>b)&1),j=face(g).indexOf(v),h=opp(g,mod(j-1))[0]===f?0:1;return 8*g+2*j+h}
 for(let[a,ea,b,eb]of h1){let u=V(a[0],a[1]+ea),v=V(b[0],b[1]+eb),x=a[0]+':'+u,y=b[0]+':'+v,K=[u,v].sort((a,b)=>a-b).join(),D=[x,y].sort().join('|');
 if(x===y||rm.has(x)&&rm.get(x)!==y||rm.has(y)&&rm.get(y)!==x)return {error:'ray'};rm.set(x,y);rm.set(y,x);
 if(em.has(K)&&em.get(K)!==D)return {error:'parallel'};if(!em.has(K)){em.set(K,D);if(!adj.has(u))adj.set(u,[]);if(!adj.has(v))adj.set(v,[]);adj.get(u).push(v);if(u!==v)adj.get(v).push(u)}
 for(let i=0;i<2;i++){let x=ep(a,ea,i),y=ep(b,eb,i);if(x===y||pe.has(x)&&pe.get(x)!==y||pe.has(y)&&pe.get(y)!==x)return {error:'physray'};pe.set(x,y);pe.set(y,x)}}
 let vc=1+Math.max(...row.P.map(x=>x[0]),...extra.flatMap(([f,g])=>[f/6|0,g/6|0])),verts=Array.from({length:8*vc},(_,i)=>i);for(let v of verts)if(!adj.has(v))adj.set(v,[]);
 let groups=rootGroups(verts,[...em.keys()].map(k=>k.split(',').map(Number))).map(vs=>({vs,deg:vs.map(v=>adj.get(v).length+Number(adj.get(v).includes(v))),edge:[...em.keys()].map(k=>k.split(',').map(Number)).filter(([v])=>vs.includes(v))}));
 for(let g of groups){let loop=g.edge.some(([a,b])=>a===b);if(g.vs.length>(loop?2:8)||g.deg.some(d=>d>3))return {error:'upperSize'};
 let pos=new Map;function emb(j,used){if(j===g.vs.length)return true;let u=g.vs[j];for(let v=0;v<(loop?2:8);v++){if(j===0&&v!==0||used&(1<<v))continue;if(adj.get(u).some(w=>w===u?!loop:pos.has(w)&&!loop&&![1,2,4].includes(pos.get(w)^v)))continue;pos.set(u,v);if(emb(j+1,used|(1<<v)))return true;pos.delete(u)}return false}if(!emb(0,0))return {error:'upperFit'};if(g.deg.every(d=>d===3)&&g.vs.length!==(loop?2:8))return{error:'closedUpper'}}
 let pd=new Map;for(let a of pe.keys()){let f=a>>3;if(!pd.has(f))pd.set(f,[]);pd.get(f).push(a)}let pg=rootGroups([...pd.keys()],[...pe].map(([a,b])=>[a>>3,b>>3])),rot=new Map;
 for(let q of pd.values()){q.sort((a,b)=>a-b);for(let i=0;i<q.length;i++)rot.set(q[i],q[(i+1)%q.length])}
 let seen=new Set,b=0;for(let a of pe.keys())if(!seen.has(a)){b++;let z=a;do{seen.add(z);z=rot.get(pe.get(z))}while(z!==a)}let defect=2*pg.length-pd.size+pe.size/2-b;
 if(defect!==0)return {error:'physical',defect};

 let cg=new Map;for(let a=0;a<24*vc;a++)cg.set(a,[]);for(let[a,b]of pe)cg.get(a>>1).push(b>>1);
 let UG=new Set(cg.keys()),paths=[],closedCaps=[];while(UG.size){let x=UG.values().next().value,q=[x];UG.delete(x);for(let v of q)for(let w of cg.get(v))if(UG.delete(w))q.push(w);let op=q.flatMap(v=>[2*v,2*v+1]).filter(v=>!pe.has(v));if(q.length>4||!op.length&&![1,4].includes(q.length)||op.length>2)return {error:'upperCorner'};if(op.length&&q.length===4)paths.push({q,op:op.sort((a,b)=>a-b)});if(!op.length)closedCaps.push(q)}
 if(paths.length){for(let{op}of paths){if(op.length!==2)throw Error('path');}}
 return {groups,pe:[...pe],paths,closedCaps,phys:[pg.length,pd.size,pe.size/2,b],vc,open:Array.from({length:6*vc},(_,i)=>i).filter(i=>!row.P.some(([c,f])=>6*c+f===i)&&!row.external.concat(extra).some(([f,g])=>i===f||i===g))}
}
function pair(f,g,s,k){return[f,g,Array.from({length:4},(_,i)=>V(g,k+s*i))]}

const M=new Map,SS=[...Array(8).fill('D'),...Array(3).fill('HA'),...Array(3).fill('HB'),'q0','q0','q1','q1','q2','q2','q3','q3','q4','q4'];
for(let i=0;i<24;i++)M.set(S[i].join(),SS[i]);
for(let j=0;j<row.external.length;j++){let[f,g,p]=row.external[j];for(let i=0;i<4;i++){let k=face(g).indexOf(p[(i+1)%4]);M.set([f,i].join(),'b'+j+'_'+i);M.set([g,k].join(),'b'+j+'_'+i)}}
let old=new Map;for(let[k,z]of M)if(z!=='D'&&z!=='HA'&&z!=='HB'){let[a,b]=opp(...k.split(',').map(Number));if(U0.includes(a)){let q=old.get(z)||[];q.push([a,b]);old.set(z,q)}}
if(old.size!==12||[...old.values()].some(x=>x.length!==2))throw Error('singleton');
const Uedge=new Map(U0.map(f=>[f,Array.from({length:4},(_,i)=>i).find(i=>U0.includes(opp(f,i)[0]))]));
let P=new Map,stat={nodes:0,choices:0,forceFit:0,upperPhysFit:0,full:0},out=[];
function EfromP(){
 const map=new Map;
 function put(f,g,p){if(f===g)return false;let q=face(g).map(v=>face(f)[p.indexOf(v)]);if(map.has(f)&&JSON.stringify(map.get(f))!==JSON.stringify([g,p])||map.has(g)&&JSON.stringify(map.get(g))!==JSON.stringify([f,q]))return false;map.set(f,[g,p]);map.set(g,[f,q]);return true}
 for(let [f,[g,p]]of P)if(!put(f,g,p))return null;
 function image([f,i]){let[g,p]=P.get(f),a=face(g).indexOf(p[i]),b=face(g).indexOf(p[(i+1)%4]);if(mod(a-b)!==1)throw Error('nonreflection');return opp(g,b)}
 for(let [z,[a,b]]of old)if(P.has(a[0])&&P.has(b[0])){let [f,k]=image(a),[g,l]=image(b);if(!put(f,g,Array.from({length:4},(_,i)=>V(g,k+l+1-i))))return null;}
 return [...map].filter(([f,[g]])=>f<g).map(([f,[g,p]])=>[f,g,p])
}
function newFace(f,c,g,k){return [6*c+g,Array.from({length:4},(_,i)=>V(6*c+g,k-i))]}
function lowState(E){let m=new Map(M);for(let j=0;j<E.length;j++){let[f,g,p]=E[j];for(let i=0;i<4;i++){let k=face(g).indexOf(p[(i+1)%4]);m.set([f,i].join(),"e"+j+"_"+i);m.set([g,k].join(),"e"+j+"_"+i)}}let special=new Set(["D","HA","HB"]);for(let[Q,start]of [[row.W,8],[row.V,6]])for(let i=start;i<Q.length;i+=2){let a=m.get(Q[i].join()),b=m.get(Q[i+1].join());if(a!==b)throw Error("special");special.add(a)}let ad=new Map;for(let[k,z]of m)if(!special.has(z)){let y=m.get(opp(...k.split(",").map(Number)).join())??null;if(special.has(y))return null;if(!ad.has(z))ad.set(z,[]);ad.get(z).push(y)}let seen=new Set,G=[];for(let z of ad.keys())if(!seen.has(z)){let q=[z],open=0;seen.add(z);for(let x of q)for(let y of ad.get(x)){if(y===null)open++;else if(!seen.has(y)){seen.add(y);q.push(y)}}if(q.length>4||open===0&&![1,4].includes(q.length)||q.length===4&&open)return null;G.push([q.sort(),open])}return G.sort((a,b)=>a[0][0].localeCompare(b[0][0]))}
function pack(E,q){E=E.slice().sort((a,b)=>a[0]-b[0]);let g=q.groups.map(x=>[x.vs,x.deg,x.edge.map(e=>e.slice().sort((a,b)=>a-b)).sort((a,b)=>a[0]-b[0]||a[1]-b[1])]);return{P:[...P].sort((a,b)=>a[0]-b[0]),E,g,phys:q.phys,vc:q.vc,open:q.open,low:lowState(E)}}

function lowOpen(E){let m=new Map(M);for(let j=0;j<E.length;j++){let[f,g,p]=E[j];for(let i=0;i<4;i++){let k=face(g).indexOf(p[(i+1)%4]);m.set([f,i].join(),"e"+j+"_"+i);m.set([g,k].join(),"e"+j+"_"+i)}}let special=new Set(["D","HA","HB"]);for(let[Q,start]of [[row.W,8],[row.V,6]])for(let i=start;i<Q.length;i+=2){let a=m.get(Q[i].join()),b=m.get(Q[i+1].join());if(a!==b)throw Error("special");special.add(a)}
let ad=new Map,open=new Map;for(let[k,z]of m)if(!special.has(z)){let p=opp(...k.split(",").map(Number)),y=m.get(p.join())??null;if(special.has(y))return null;if(!ad.has(z)){ad.set(z,[]);open.set(z,[])}ad.get(z).push(y);if(y===null)open.get(z).push(p)}
let seen=new Set,G=[];for(let z of ad.keys())if(!seen.has(z)){let q=[z];seen.add(z);for(let x of q)for(let y of ad.get(x))if(y!==null&&!seen.has(y)){seen.add(y);q.push(y)}let op=q.flatMap(z=>open.get(z));if(q.length>4||op.length===0&&![1,4].includes(q.length)||q.length===4&&op.length)return null;G.push({q:q.sort(),op:op.sort((a,b)=>a[0]-b[0]||a[1]-b[1])})}return G.sort((a,b)=>a.q[0].localeCompare(b.q[0]))}

function forcedCap(op){let Q=op.map(x=>{let f=x>>3,t=(x%8)>>1,j=x%2,g=opp(f,j?t:mod(t-1))[0],v=V(f,t),k=face(g).indexOf(v);return[g,k]});let[[f,k],[g,l]]=Q;if(f===g)return null;return pair(f,g,-1,k+l)}
function service(E,steps,depth,N,seen,term,trace){let q=state(E),L=lowOpen(E);N.nodes++;if(q.error||!L){N.reject++;trace.push([steps,'reject']);return}
if(q.paths.length){let path=q.paths[0],e=forcedCap(path.op);N.capForce++;if(!e||!q.open.includes(e[0])||!q.open.includes(e[1])){N.reject++;trace.push([steps,'capMissing',path.op,e]);return}let x=state(E.concat([e]));if(x.error||new Map(x.pe).get(path.op[0])!==path.op[1]){N.reject++;trace.push([steps,'capFail',path.op,e]);return}trace.push([steps,'cap4',path.op,e]);service(E.concat([e]),steps.concat([['cap4',path.op,e]]),depth,N,seen,term,trace);return}
let z=L.find(g=>g.q.length===3);if(z){let[[f,k],[g,l]]=z.op;if(f===g){N.reject++;trace.push([steps,'lowSame',f,g]);return}N.low3++;trace.push([steps,'low3',f,g,k+l+1]);service(E.concat([pair(f,g,-1,k+l+1)]),steps.concat([['low3',f,g,k+l+1]]),depth,N,seen,term,trace);return}
let G=new Map,ex=[];q.groups.forEach((g,i)=>{for(let v of g.vs)G.set(v,i);ex[i]=g.vs.length===8||g.vs.length===2&&g.edge.some(([a,b])=>a===b)});let f=q.open.find(f=>face(f).some(v=>ex[G.get(v)]));if(f!==undefined){N.ex++;trace.push([steps,'ex',f]);let a=face(f);for(let g of q.open)if(g!==f)for(let k=0;k<4;k++){let b=pair(f,g,-1,k);if(a.some((v,i)=>{let x=G.get(v),y=G.get(b[2][i]);return (ex[x]||ex[y])&&x!==y}))continue;service(E.concat([b]),steps.concat([['ex',f,g,k]]),depth,N,seen,term,trace)}return}
let x=L.find(g=>g.q.length===2);if(!x||depth===0){N.terminal++;trace.push([steps,'terminal']);term.push({E,steps,vc:q.vc,open:q.open,groups:q.groups.map(x=>[x.vs,x.deg,x.edge.map(e=>e.slice().sort((a,b)=>a-b)).sort((a,b)=>a[0]-b[0]||a[1]-b[1])]),low:L,path:q.paths});return}
N.branch++;trace.push([steps,'branch',x.q,x.op]);f=x.op[0][0];for(let g of q.open)if(g!==f)for(let k=0;k<4;k++)service(E.concat([pair(f,g,-1,k)]),steps.concat([['low2internal',f,g,k]]),depth-1,N,seen,term,trace);
service(E.concat([pair(f,6*q.vc,-1,0)]),steps.concat([['low2external',f,6*q.vc,0]]),depth-1,N,seen,term,trace)
}
let results=[];for(let j of [4,5,6]){let N={nodes:0,reject:0,capForce:0,low3:0,ex:0,branch:0,terminal:0},term=[],trace=[];service(input.term[j].E,[],2,N,new Set,term,trace);results.push({j,N,term,trace})}return results;