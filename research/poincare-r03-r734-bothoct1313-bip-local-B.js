
function pKey(M){return M.flatMap((x,i)=>x>=i?[[i,x]]:[])}
function ord(a){return a.slice().sort((x,y)=>x-y)}
function sortJ(a){return a.slice().sort((x,y)=>JSON.stringify(x).localeCompare(JSON.stringify(y)))}
function pairKey(X,Y,a,b){let M=a.M.map((x,i)=>Math.max(x,b.M[i]));return [X.id,Y.id,pKey(M),[ord(a.O.codes),ord(b.O.codes)]]}
function groupKey(g){return [Math.min(g.a,g.b),Math.max(g.a,g.b),sortJ(g.sets.map(ord))]}
function ckeyA(c){return ordCap(c.map(([z,e],i)=>[z,Math.min(e,c[(i+c.length-1)%c.length][1]),Math.max(e,c[(i+c.length-1)%c.length][1])]))}
function ordCap(c){return c.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2])}

 const V=x=>x/3|0,K=x=>x%3,slot=(v,k)=>3*v+k,trans=(x,j,y)=>(K(y)+3-(j-K(x)+3)%3)%3;
 function exp(orders,ends){let off=[0];for(let o of orders)off.push(off.at(-1)+o.length);let lo=Array(3*off.at(-1)).fill(-1);for(let v=0;v<orders.length;v++)for(let j=0;j<orders[v].length;j++){let a=off[v]+j,b=off[v]+(j+1)%orders[v].length;lo[3*a+1]=3*b+2;lo[3*b+2]=3*a+1;let e=orders[v][j],w=ends[e].find(x=>x!==v),l=orders[w].indexOf(e);lo[3*a]=3*(off[w]+l)}return lo}
 function lo310(){let E=[[],[],[],[]],ends=[];for(let i=0;i<4;i++)for(let j=0;j<[3,1,3,1][i];j++){E[i].push(ends.length);ends.push([i,(i+1)%4])}return exp(E.map((a,v)=>[...E[(v+3)%4]].reverse().concat(a)),ends)}
 function lo211(){let ends=[],E=Array.from({length:4},()=>Array.from({length:4},()=>[]));for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let k=0;k<((i===0&&j===1)||(i===2&&j===3)?2:1);k++){E[i][j].push(ends.length);E[j][i].push(ends.length);ends.push([i,j])}let rot=[[1,2,3],[0,3,2],[0,1,3],[0,2,1]];return exp(rot.map((r,i)=>r.flatMap(j=>i<j?E[i][j]:[...E[i][j]].reverse())),ends)}
 function cube(){return exp([[0,1,2,3],[3,2,1,0]],Array.from({length:4},()=>[0,1]))}
 function combine(a,b){return a.concat(b.map(x=>a.length+x))}
 function rings(lo){let seen=new Set(),F=[];for(let i=0;i<lo.length;i++)if(!seen.has(i)){let a=[],x=i;do{seen.add(x);a.push(x);let y=lo[x];x=slot(V(y),(K(y)+2)%3)}while(x!==i);F.push({side:a,edge:a.map(x=>Math.min(x,lo[x])),slot:a.map(x=>slot(V(x),(K(x)+2)%3)),id:F.length})}return F}
const I3=(v,k)=>3*v+k, VX=x=>Math.floor(x/3), AX=x=>x%3;
function transported(a,k,b){return (AX(a)+AX(b)-k+6)%3}
function sectorSteps(lo,M,s){let x=VX(s),j=AX(s),v=VX(x),k=AX(x),o=3-j-k,h=I3(v,o),l=lo[h],y=M[x];if(y==null||y<0)return null;let t0=I3(VX(l),transported(h,k,l)),q0=transported(h,j,l),q1=transported(x,j,y);return {neg:I3(t0,q0),pos:I3(y,q1),nEdge:Math.min(h,l),pEdge:Math.min(x,y)}}
function fB(lo,M,I){let all=new Set;for(let x of I)for(let j=0;j<3;j++)if(j!==AX(x))all.add(I3(x,j));let rec=new Map;for(let s of all){let e=sectorSteps(lo,M,s);if(!e||!all.has(e.neg)||!all.has(e.pos))return null;rec.set(s,e)}let used=new Set,fs=[];for(let s of all)if(!used.has(s)){let q=[s],side=[];used.add(s);for(let v of q){let e=rec.get(v);if(v<e.neg)side.push([v,e.neg]);for(let w of[e.neg,e.pos])if(!used.has(w)){used.add(w);q.push(w)}}if(side.length*2!==q.length)return null;fs.push({codes:q.slice().sort((x,y)=>x-y),sides:side.sort((a,b)=>a[0]-b[0])})}return fs}
function capsB(lo,M,C){let adj=new Map,by=new Set(C);for(let s of by){let x=VX(s),j=AX(s),o=3-AX(x)-j,z=I3(VX(x),o),e=sectorSteps(lo,M,s);if(!e||!by.has(e.pos))return null;let y=VX(e.pos),v=I3(VX(y),transported(x,o,y));if(!adj.has(z))adj.set(z,[]);adj.get(z).push([v,e.pEdge])}
if([...adj.values()].some(v=>v.length!==2))return null;let done=new Set,cs=[];for(let z of adj.keys())if(!done.has(z)){let q=[z];done.add(z);for(let v of q)for(let [w,e] of adj.get(v)){if(!adj.has(w))return null;if(!adj.get(w).some(t=>t[0]===v&&t[1]===e))return null;if(!done.has(w)){done.add(w);q.push(w)}}
let edgeCounts=new Map;for(let v of q)for(let [w,e] of adj.get(v))edgeCounts.set(e,(edgeCounts.get(e)||0)+1);let vs=q.map(VX),es=[...edgeCounts.values()];let ty=q.length===4&&new Set(vs).size===4&&es.length===4&&es.every(n=>n===2)?"C":q.length===4&&new Set(vs).size===2&&es.sort((a,b)=>a-b).join()==="2,2,4"&&vs.filter(v=>v===vs[0]).length===2?"D":"bad";
cs.push({vertices:q.slice().sort((a,b)=>a-b),edges:[...edgeCounts].sort((a,b)=>a[0]-b[0]),detail:ordCap(q.map(z=>[z,...ord(adj.get(z).map(a=>a[1]))])),ty})
}return cs}
function partialB(M){let N=M.length/3|0,rows=Array.from({length:N},()=>[]);for(let x=0;x<M.length;x++)if(M[x]>=0&&M[x]>=x){let v=VX(x),w=VX(M[x]);rows[v].push(w);rows[w].push(v)}let col=new Map;for(let v=0;v<N;v++)if(!col.has(v)){let q=[v],loops=0;col.set(v,0);for(let x of q){let a=rows[x],n=a.filter(y=>y===x).length,rest=a.filter(y=>y!==x);if(n>2||(n&&rest.length>1)||new Set(rest).size!==rest.length)return false;if(n)loops++;for(let y of rest){if(!col.has(y)){col.set(y,1-col.get(x));q.push(y)}else if(col.get(y)===col.get(x))return false}}if(loops?q.length>2:q.length>8)return false}return true}
function matchings(a){let M=[];function rec(todo,p){if(!todo.length){M.push(p.slice());return}let x=todo[0];for(let y of todo.slice(1))rec(todo.filter(z=>z!==x&&z!==y),p.concat([[x,y]]))}rec(a,[]);return M}
function bij(a){let R=[];function rec(todo,p){if(!todo.length){R.push(p.slice());return}for(let x of todo)rec(todo.filter(y=>y!==x),p.concat(x))}rec(a,[]);return R}

function mid(lo,M,I){let F=fB(lo,M,I);if(!F)return null;return F.map(f=>({...f,ids:f.sides.map(s=>sectorSteps(lo,M,s[0]).nEdge)}))}
function caps(M,C){let cs=capsB(lo,M,C);if(!cs)return null;return cs.map(c=>{let a=c.vertices.map(z=>[z,0]);a.type=c.ty;return a})}
function typ(c){return c.type}
const partialUpper=partialB,perm=bij;
function prism(){return exp([[0,1,2,3,4,5],[5,4,3,2,1,0]],Array.from({length:6},()=>[0,1]))}
function lo220(){let E=[[],[],[],[]],ends=[];for(let i=0;i<4;i++)for(let j=0;j<2;j++){E[i].push(ends.length);ends.push([i,(i+1)%4])}return exp(E.map((a,v)=>[...E[(v+3)%4]].reverse().concat(a)),ends)}
function pairings(a){if(!a.length)return [[]];let R=[];for(let j=1;j<a.length;j++)for(let p of pairings(a.filter((_,k)=>k!==0&&k!==j)))R.push([[a[0],a[j]],...p]);return R}
const opp=s=>{let x=s/3|0,j=s%3;return 3*slot(V(x),j)+K(x)};

const lo=combine(combine(lo310(),cube()),cube()),F=rings(lo),fm=new Map(F.flatMap(f=>f.slot.map(x=>[x,f.id]))),long=F.filter(f=>f.slot.length===8);
const edges=[];for(let x=0;x<lo.length;x++)if(x<lo[x]){let y=lo[x],v=V(x),w=V(y),k=K(x),a=(k+1)%3,b=(k+2)%3,ak=trans(x,a,y),bk=trans(x,b,y),ca=3*slot(v,a)+b,cb=3*slot(v,b)+a,da=3*slot(w,ak)+bk,db=3*slot(w,bk)+ak;let ia=fm.get(ca/3|0),ib=fm.get(cb/3|0);if(ia!==fm.get(da/3|0)||ib!==fm.get(db/3|0))throw Error('edge side cap');if(F[ia].slot.length===4&&F[ib].slot.length===4)edges.push({e:x,ids:[ia,ib],side:[[ca,da],[cb,db]]})}
let [X,Y]=long;
function loc(X,Y){let rr=[];for(let P of matchings(X.slot)){let M=Array(lo.length).fill(-1);for(let [x,y]of P)M[x]=y,M[y]=x;let fs=mid(lo,M,X.slot);if(!fs||fs.length!==3||fs.map(f=>f.codes.length).sort((a,b)=>a-b).join()!=="4,4,8")continue;let O=fs.find(f=>f.codes.length===8),E=O.sides.map(side=>side.map(s=>3*slot(V(s/3|0),s%3)+K(s/3|0))),ids=E.map(s=>fm.get(s[0]/3|0));if(ids.filter(i=>i===Y.id).length!==2)continue;let one=ids.flatMap((x,i)=>x!==Y.id?[{cap:x,side:E[i],e:O.ids[i]}]:[]);if(one.length!==2||one.some(x=>F[x.cap].slot.length!==4))throw Error("wrong singleton");rr.push({M,O,one})}return rr}
let aa=loc(X,Y),bb=loc(Y,X),cache=new Map;function normal(a,b){let key=Math.min(a,b)+","+Math.max(a,b);if(cache.has(key))return cache.get(key);let A=F[a],B=F[b],rr=[];if(a!==b&&A.slot.length===B.slot.length)for(let p of perm(B.slot)){let M=Array(lo.length).fill(-1);for(let j=0;j<p.length;j++)M[A.slot[j]]=p[j],M[p[j]]=A.slot[j];let fs=mid(lo,M,A.slot.concat(B.slot));if(fs&&fs.length===p.length&&fs.every(f=>f.codes.length===4))rr.push({M,fs})}cache.set(key,rr);return rr}
let R=[],stats={local:[aa.length,bb.length],edges:edges.length,cand:0,pair:0,belt:0,cap:0,typ:0,up:0};
for(let a of aa)for(let b of bb)for(let e of edges)for(let f of edges.filter(x=>x.e!==e.e))for(let k of [0,1])for(let j of [0,1])for(let swap of [0,1]){
/* middle paths O1-S_a-S_b-O2 with edge e or f, directed choices */
 stats.cand++;let G=new Map,P=new Map,ok=true,S=[];for(let i=0;i<2;i++){let z=i===0?e:f,v=i===0?k:j,src=a.one[i],dst=b.one[i^swap];for(let [u,s]of [[src,v],[dst,v^1]]){let x=u.cap,y=z.ids[s];if(x===y||(P.has(x)&&P.get(x)!==y)||(P.has(y)&&P.get(y)!==x)){ok=false;break}P.set(x,y);P.set(y,x);let key=Math.min(x,y)+","+Math.max(x,y);if(!G.has(key))G.set(key,{a:x,b:y,sets:[]});G.get(key).sets.push(u.side.concat(z.side[s]))}if(!ok)break}if(!ok)continue;stats.pair++;let opts=[...G.values()].map(g=>normal(g.a,g.b).flatMap(q=>{let hit=g.sets.map(s=>q.fs.find(f=>s.every(c=>f.codes.includes(c))));if(hit.some(x=>!x)||new Set(hit).size!==hit.length)return[];return[{M:q.M,S:hit.flatMap(f=>f.codes)}]}));if(opts.some(x=>!x.length))continue;
let M=a.M.map((x,i)=>Math.max(x,b.M[i]));function rec(i,M,S){if(i<opts.length){for(let v of opts[i])rec(i+1,M.map((x,j)=>Math.max(x,v.M[j])),S.concat(v.S));return}stats.belt++;let C=a.O.codes.concat(b.O.codes,S),cy=caps(M,C);if(!cy||cy.length!==4||cy.some(c=>c.length!==4))return;stats.cap++;if(cy.map(typ).includes("bad"))return;stats.typ++;if(!partialUpper(M))return;stats.up++;R.push({M,p:[...P],cy,O:[a.O.codes,b.O.codes]})}rec(0,M,[])
}

let lab=Array(lo.length/3),owner=Array(lo.length/3),starts=[0,16,24];for(let [ci,v]of starts.entries()){lab[v]=[0,1,2];owner[v]=ci;let q=[v];for(let u of q)for(let k=0;k<3;k++){let x=slot(u,k),y=lo[x],w=V(y),L=Array(3);for(let j=0;j<3;j++)L[trans(x,j,y)]=lab[u][j];if(!lab[w]){lab[w]=L;owner[w]=ci;q.push(w)}else if(L.join()!=lab[w].join())throw Error("label")}}
let Fc=F.map(f=>lab[V(f.slot[0])][K(f.slot[0])]),Fo=F.map(f=>owner[V(f.slot[0])]);
if(F.some((f,i)=>f.slot.some(x=>Fc[i]!==lab[V(x)][K(x)]||Fo[i]!==owner[V(x)])))throw Error("cap true");

function getG(M,I){let fs=mid(lo,M,I);if(!fs)return null;let map=new Map;fs.forEach((f,i)=>f.codes.forEach(s=>map.set(s,i)));let g=fs.map(()=>new Set),seen=new Set;for(let [i,f]of fs.entries())for(let s of f.codes){let x=VX(s),e=Math.min(x,M[x]),t=3*x+3-K(x)-AX(s),j=map.get(t);if(j===undefined)throw Error('native corner');if(!seen.has(e)){seen.add(e);g[i].add(j);g[j].add(i)}}
let col=new Map([[0,0]]),q=[0],bip=true;for(let i of q)for(let j of g[i])if(!col.has(j)){col.set(j,1-col.get(i));q.push(j)}else if(col.get(i)===col.get(j))bip=false;
return {fs,bip};}
function cc(M){let g=Array.from({length:M.length/3},()=>[]);for(let x=0;x<M.length;x++)if(M[x]>=0&&x<M[x]){g[V(x)].push(V(M[x]));g[V(M[x])].push(V(x))}
let seen=new Set,cs=[];for(let i=0;i<g.length;i++)if(!seen.has(i)){let q=[i];seen.add(i);for(let j of q)for(let k of g[j])if(!seen.has(k)){seen.add(k);q.push(k)}cs.push({q,g:q.map(v=>g[v])})}
return cs;}
let cg=Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>[1,2,4].includes(i^j)));
function cubeSub(c){if(c.g.some((a,i)=>a.includes(c.q[i])))return c.q.length<=2;let N=c.q.length;if(N>8)return false;
let a=Array(N).fill(-1),u=new Set();a[0]=0;u.add(0);
function rec(k){if(k===N)return true;let i=-1,best=-1;for(let j=0;j<N;j++)if(a[j]<0){let n=c.g[j].filter(v=>a[c.q.indexOf(v)]>=0).length;if(n>best){best=n;i=j}}
for(let v=1;v<8;v++)if(!u.has(v)&&c.g[i].every(w=>a[c.q.indexOf(w)]<0||cg[v][a[c.q.indexOf(w)]])){a[i]=v;u.add(v);if(rec(k+1))return true;u.delete(v);a[i]=-1}return false}return rec(1)}

function classify(M,C){
 let marked=new Set(C.map(s=>V(s/3|0))),N=M.length/3,seen=new Set,cs=[],force=[];
 for(let v=0;v<N;v++)if(!seen.has(v)){
 let q=[v],lab=new Map([[v,[0,1,2]]]),pt=new Map([[v,0]]),bad=false,loop=false,edges=0,parallel=false;
 seen.add(v);
 for(let a of q){let neigh=[];for(let k=0;k<3;k++){
 let x=slot(a,k),y=M[x];if(y<0)continue;let b=V(y);edges++;
 if(a===b){loop=true;continue}
 if(neigh.includes(b))parallel=true;neigh.push(b);
 let L=[];for(let j=0;j<3;j++)L[trans(x,j,y)]=lab.get(a)[j];
 let p=pt.get(a)^(1<<lab.get(a)[k]);
 if(lab.has(b)){if(L.join()!=lab.get(b).join()||p!==pt.get(b))bad=true;}
 else{lab.set(b,L);pt.set(b,p);seen.add(b);q.push(b)}
 }}
 let isOrd=q.length>2||q.some(v=>marked.has(v));if(loop){if(q.length>2||isOrd)return null;continue}
 if(parallel||bad||new Set(pt.values()).size!==q.length)return null;
 if(isOrd){let at=new Map([...pt].map(([x,p])=>[p,x]));for(let a of q)for(let k=0;k<3;k++){
 let x=slot(a,k);if(M[x]>=0)continue;let d=lab.get(a)[k],b=at.get(pt.get(a)^(1<<d));if(b===undefined)continue;
 let y=slot(b,lab.get(b).indexOf(d));if(M[y]>=0&&M[y]!==x)return null;if(x<y)force.push([x,y]);
 }}
 cs.push({q,lab:[...lab],pt:[...pt],edges:edges/2,isOrd});
 }
 return {cs,force};
}
function saturate(M,C,positive){
 let seenStates=new Set(),out=[];
 function rec(M){
 let key=M.join();if(seenStates.has(key))return;seenStates.add(key);
 let c=classify(M,C);if(!c)return;
 if(!c.force.length){out.push({M,cs:c.cs});return}
 let P=new Map,dem=new Map;
 for(let [x,y]of M.flatMap((y,x)=>y>x?[[x,y]]:[]).concat(c.force)){
 let a=fm.get(x),b=fm.get(y);if(positive.includes(a)||positive.includes(b)){
 if(!positive.includes(a)||!positive.includes(b)||M[x]!==y)return;
 continue}
 if(a===b||F[a].slot.length!==4||F[b].slot.length!==4||(P.has(a)&&P.get(a)!==b)||(P.has(b)&&P.get(b)!==a))return;
 P.set(a,b);P.set(b,a);let k=Math.min(a,b)+","+Math.max(a,b);if(!dem.has(k))dem.set(k,[]);dem.get(k).push([x,y]);
 }
 let opts=[];for(let [k,L]of dem){if(L.every(([x,y])=>M[x]===y))continue;
 let [a,b]=k.split(",").map(Number),o=normal(a,b).filter(q=>L.every(([x,y])=>q.M[x]===y));if(!o.length)return;
 opts.push(o);
 }
 if(!opts.length)return;
 function combo(i,m){if(i===opts.length){rec(m);return}for(let a of opts[i]){if(a.M.some((y,x)=>y>=0&&m[x]>=0&&m[x]!==y))continue;combo(i+1,m.map((x,j)=>Math.max(x,a.M[j])))}}
 combo(0,M);
 }
 rec(M);return out;
}
let counts={in:R.length,closedW:0,cap:0,cube:0,sat:0,G:0},hist={},surv=[],hact={};
for(let r of R){let M=r.M,all=[],Oids=[],normalPairs=[];for(let f of long){let T=getG(M,f.slot);if(!T)throw Error("T");let o=T.fs.find(x=>x.codes.length===8);Oids.push(all.length+T.fs.indexOf(o));all.push(...T.fs)}
for(let [x,y]of r.p)if(x<y){normalPairs.push([x,y]);let fs=mid(lo,M,F[x].slot.concat(F[y].slot));if(!fs||fs.some(f=>f.codes.length!==4))throw Error("normal");all.push(...fs)}
let map=new Map;all.forEach((f,i)=>f.codes.forEach(s=>map.set(s,i)));let seen=new Set([Oids[0]]),q=[Oids[0]],bad=false;for(let i of q)for(let s of all[i].codes){let j=map.get(opp(s));if(j===undefined){bad=true;break}if(!seen.has(j)){seen.add(j);q.push(j)}}
if(bad||q.length!==6||!seen.has(Oids[1]))continue;let W=q.flatMap(i=>all[i].codes),cy=caps(M,W);if(!cy||cy.length!==4||cy.some(c=>typ(c)==="bad"))continue;counts.closedW++;counts.cap++;
let cs=cc(M);if(cs.some(c=>!cubeSub(c)))continue;counts.cube++;
let closed=new Set(cs.filter(c=>c.q.length===8&&!c.g.some((a,i)=>a.includes(c.q[i]))||c.q.length===2&&c.g.some((a,i)=>a.includes(c.q[i]))).flatMap(c=>c.q));
let sat=false;for(let mask of [1,3,5,7]){let vs=Array.from({length:32},(_,i)=>i).filter(i=>mask&(1<<owner[i]));if(vs.every(v=>closed.has(v))&&cs.every(c=>c.q.every(v=>vs.includes(v))||c.q.every(v=>!vs.includes(v)))){let marked=cs.filter(c=>c.q.length===2&&c.q.every(v=>vs.includes(v))&&c.g.some((a,i)=>a.includes(c.q[i]))).length;if(marked<4)sat=true}}
counts.sat++;
let used=new Set(long.map(x=>x.id)),g=Array.from({length:9},()=>[]),Tact=[];
for(let f of long){let T=getG(M,f.slot);Tact.push(T.bip);let fcol=Fc[f.id],base=3*Fo[f.id],a=[0,1,2].filter(x=>x!==fcol);if(!T.bip){let x=base+a[0],y=base+a[1];g[x].push(y);g[y].push(x)}}
for(let [a,b]of normalPairs){used.add(a);used.add(b);let x=F[a].slot[0],y=M[x];for(let j of [0,1,2].filter(j=>j!==K(x))){let A=3*Fo[a]+lab[V(x)][j],B=3*Fo[b]+lab[V(y)][trans(x,j,y)];g[A].push(B);g[B].push(A)}}
let sG=new Set,disc=false;for(let i=0;i<9;i++)if(!sG.has(i)){let q=[i];sG.add(i);for(let j of q)for(let k of g[j])if(!sG.has(k)){sG.add(k);q.push(k)}let allused=q.every(k=>F.every((f,i)=>Fo[i]!==Math.floor(k/3)||Fc[i]===k%3||used.has(i)));if(allused&&q.length<9){let own=q.some(k=>k<3);if(own)disc=true}}
counts.G++;if(!Tact.every(Boolean))continue;counts.Both=(counts.Both??0)+1;let ty=cy.map(typ).sort().join('');hact[ty]=(hact[ty]??0)+1;if(ty!=='CCCC')throw Error('unexpected W shape');let ss=saturate(M,W,long.map(f=>f.id));if(ss.length){counts.Or=(counts.Or??0)+1;counts.St=(counts.St??0)+ss.length;}

let usedComp=[0,...new Set(normalPairs.flatMap(p=>p.map(i=>Fo[i])).filter(v=>v!==0))].sort((a,b)=>a-b);
let pack=x=>x.map(n=>n.toString(36).padStart(2,"0")).join(""),key=pack(pKey(M).flat())+":"+pack(ord(W))+":"+sortJ(cy.map(c=>ord(c.map(x=>x[0])))).map(pack).join(".");
let sc=ss.map(q=>({mate:pack(pKey(q.M).flat()),parts:q.cs.filter(c=>c.q.some(v=>usedComp.includes(owner[v]))).map(c=>ord(c.q)).sort((a,b)=>a[0]-b[0]),open:F.filter(f=>usedComp.includes(Fo[f.id])&&q.M[f.slot[0]]<0).map(f=>f.id)})).sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)));
surv.push([key,Number(ss.length>0),sc]);

}
return {counts,hact,raw:surv.sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b))),F:F.map(f=>[f.id,Fo[f.id],Fc[f.id],f.slot])};