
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
function caps(M,C){let cs=capsB(loG,M,C);if(!cs)return null;return cs.map(c=>{let a=c.vertices.map(z=>[z,0]);a.type=c.ty;return a})}
function typ(c){return c.type}
const partialUpper=partialB,perm=bij;
function prism(){return exp([[0,1,2,3,4,5],[5,4,3,2,1,0]],Array.from({length:6},()=>[0,1]))}
function lo220(){let E=[[],[],[],[]],ends=[];for(let i=0;i<4;i++)for(let j=0;j<2;j++){E[i].push(ends.length);ends.push([i,(i+1)%4])}return exp(E.map((a,v)=>[...E[(v+3)%4]].reverse().concat(a)),ends)}
function pairings(a){if(!a.length)return [[]];let R=[];for(let j=1;j<a.length;j++)for(let p of pairings(a.filter((_,k)=>k!==0&&k!==j)))R.push([[a[0],a[j]],...p]);return R}
const opp=s=>{let x=s/3|0,j=s%3;return 3*slot(V(x),j)+K(x)};

function cyclic(a,start,sgn){return Array.from({length:a.length},(_,i)=>a[(start+sgn*i+a.length*10)%a.length])}
let loG;function run(kind){
let lo0=kind===220?lo220():lo310(),lo=combine(combine(lo0,cube()),cube()),F=rings(lo),fm=new Map(F.flatMap(f=>f.slot.map(x=>[x,f.id]))),long=F.filter(f=>f.slot.length===8),external=F.filter(f=>V(f.slot[0])>=16),ext1=external.filter(f=>V(f.slot[0])<24),ext2=external.filter(f=>V(f.slot[0])>=24);
loG=lo;let face0=ext1[0];let adj=ext1.find(f=>f.id!==face0.id&&f.slot.some(x=>face0.slot.some(y=>V(x)===V(y)))),oppface=ext1.find(f=>f.id!==face0.id&&f.slot.every(x=>face0.slot.every(y=>V(x)!==V(y))));
let inner=F.filter(f=>V(f.slot[0])<16&&f.slot.length===4);
let choices=[];for(let [i,e]of inner.entries()){for(let f of inner.slice(i+1))choices.push([e,f]);choices.push([e,face0])}choices.push([face0,adj],[face0,oppface],[face0,ext2[0]]);
function native(lo,M,I){let fs=mid(lo,M,I);if(!fs)return;let O=fs.find(x=>x.codes.length===8);if(!O)return;
let E=O.sides.map(s=>s.map(opp)),ids=E.map(s=>{let a=fm.get(s[0]/3|0);if(a!==fm.get(s[1]/3|0))throw Error("side");return a});return {M,fs,O,E,ids}}
function locT(X){let out=[];for(let p of matchings(X.slot)){let M=Array(lo.length).fill(-1);for(let [x,y]of p)M[x]=y,M[y]=x;let n=native(lo,M,X.slot);if(n&&n.fs.map(x=>x.codes.length).sort((a,b)=>a-b).join()==="4,4,8")out.push(n)}return out}
function locA(Y,e,f){let out=[],seen=new Set;for(let shift=0;shift<8;shift++)for(let s of [1])for(let t1=0;t1<4;t1++)for(let t2=0;t2<4;t2++)for(let d1 of [1,-1])for(let d2 of [1,-1]){
let C=cyclic(Y.slot,shift,s),E=cyclic(e.slot,t1,d1),G=cyclic(f.slot,t2,d2),M=Array(lo.length).fill(-1);
for(let i=0;i<4;i++)M[C[i]]=E[i],M[E[i]]=C[i],M[C[i+4]]=G[i],M[G[i]]=C[i+4];
let k=pKey(M).join();if(seen.has(k))continue;seen.add(k);
let n=native(lo,M,Y.slot.concat(e.slot,f.slot));if(n&&n.fs.map(x=>x.codes.length).sort((a,b)=>a-b).join()==="4,4,4,4,4,4,8")out.push(n)}return out}
let cache=new Map;function normal(a,b){let k=[a,b].sort((x,y)=>x-y).join();if(cache.has(k))return cache.get(k);let A=F[a],B=F[b],rr=[];if(a!==b&&A.slot.length===B.slot.length)for(let p of perm(B.slot)){let M=Array(lo.length).fill(-1);for(let j=0;j<p.length;j++)M[A.slot[j]]=p[j],M[p[j]]=A.slot[j];let fs=mid(lo,M,A.slot.concat(B.slot));if(fs&&fs.length===p.length&&fs.every(f=>f.codes.length===4))rr.push({M,fs})}cache.set(k,rr);return rr}

let label=Array(lo.length/3),owner=Array(lo.length/3);for(let [ci,v]of [0,16,24].entries()){
 label[v]=[0,1,2];owner[v]=ci;let q=[v];for(let u of q)for(let k=0;k<3;k++){let x=slot(u,k),y=lo[x],w=V(y),L=[];for(let j=0;j<3;j++)L[trans(x,j,y)]=label[u][j];if(!label[w]){label[w]=L;owner[w]=ci;q.push(w)}else if(L.join()!=label[w].join())throw Error("label")}
}
let Fc=F.map(f=>label[V(f.slot[0])][K(f.slot[0])]),Fo=F.map(f=>owner[V(f.slot[0])]);
function highForest(M,C,cy,positive,longIDs){

 let parent=new Map;function find(x){if(!parent.has(x))parent.set(x,x);let y=parent.get(x);if(y!==x){y=find(y);parent.set(x,y)}return y}
 function un(a,b){a=find(a);b=find(b);if(a!==b)parent.set(Math.max(a,b),Math.min(a,b))}
 for(let x=0;x<M.length;x++)if(M[x]>x){let y=M[x],a=fm.get(x),b=fm.get(y);for(let j=0;j<3;j++)if(j!==K(x))un(3*a+label[V(x)][j],3*b+label[V(y)][transported(x,j,y)])}
 let pc=new Map([...parent.keys()].map(x=>[x,find(x)]));
 let T=positive[0];let vl=[0,1,2].filter(j=>Fc[T]!==j).map(j=>pc.get(3*T+j));let s=new Set(vl).size;

 let capsE=cy.map(c=>c.map(([z])=>Math.min(z,lo[z]))),adj=capsE.map((a,i)=>capsE.map((b,j)=>j!==i&&a.some(e=>b.includes(e))?j:-1).filter(j=>j>=0));
 if(adj.some(a=>a.length!==2))throw Error("not cycle");
 let allRows=[];
 for(let a=0;a<4;a++)for(let b of adj[a]){
 let c=adj[b].find(i=>i!==a),d=adj[a].find(i=>i!==b);
 // baseline opposite a,c; extra separating {a,b} from {c,d}. Also baseline b,d.
 let S=[...new Set(capsE[a].concat(capsE[b]))].filter(e=>capsE[c].includes(e)||capsE[d].includes(e));
 allRows.push([capsE[a],capsE[c],S],[capsE[b],capsE[d],S]);
 }
 let counts=[];for(let rows of allRows){
 let seam=new Map;for(let R of rows)for(let e of R)seam.set(e,(seam.get(e)??0)+1);
 let hi=new Set();for(let a of longIDs)for(let k of [0,1,2].filter(j=>Fc[a]!==j))hi.add(3*a+k);
 function col(e){let k=K(e),v=V(e),lab=label[v][k];return [1,2].map(j=>3*fm.get(slot(v,(k+j)%3))+lab)}
 for(let [e,n]of seam)if(n===2)col(e).forEach(j=>hi.add(j));else if(n!==1)throw Error('seam count');
 let g=new Map;for(let x of hi){let a=Math.floor(x/3),u="K"+(3*Fo[a]+x%3),v="P"+pc.get(x);if(!pc.has(x))throw Error("P");if(!g.has(u))g.set(u,[]);if(!g.has(v))g.set(v,[]);g.get(u).push(v);g.get(v).push(u)}
 let seen=new Set,nc=0;for(let v of g.keys())if(!seen.has(v)){nc++;let q=[v];seen.add(v);for(let x of q)for(let y of g.get(x))if(!seen.has(y)){seen.add(y);q.push(y)}}
 let rank=hi.size-g.size+nc;
 let cycles=[];if(rank===1){for(let x of hi){let a=Math.floor(x/3),u="K"+(3*Fo[a]+x%3),v="P"+pc.get(x);let g2=new Map([...g].map(([k,a])=>[k,a.slice()]));g2.get(u).splice(g2.get(u).indexOf(v),1);g2.get(v).splice(g2.get(v).indexOf(u),1);let q=[u],see=new Set(q);for(let a of q)for(let b of g2.get(a))if(!see.has(b)){q.push(b);see.add(b)}if(see.has(v))cycles.push({x,total:(F[Math.floor(x/3)].slot.length/2)+[...seam].filter(([e,n])=>n===2&&col(e).includes(x)).length,rows:rows.map(R=>R.filter(e=>col(e).includes(x)).length)})}
 }

 let roots=[],rr={};for(let i=0;i<rows.length;i++){let r=rows[i].flatMap(e=>col(e));if(r.every(x=>hi.has(x))&&r.some(x=>r.filter(y=>y===x).length===1)){roots.push(i);rr[i]=r}}
 function best(I,E){let n=0;for(let i of I)for(let e of E)if(rr[i].filter(x=>x===e).length===1){
 // choose future pivots either their H rim misses this E or their E misses this r; require common direction all future.
 let I2=I.filter(j=>j!==i),E2=E.filter(f=>f!==e);
 n=Math.max(n,1+best(I2.filter(j=>!rr[j].includes(e)),E2),1+best(I2,E2.filter(f=>!rr[i].includes(f))));
 }return n}
 let tri=best(roots,[...hi]);counts.push({rank,roots,rr,tri,cycles});
 }
 return {s,counts};
}
let stats={cho:choices.length,locT:0,locA:0,pairs:0,perm:0,capPair:0,normal:0,cap:0,typ:0,up:0},res=[],hist={};
for(let Xi of [0,1]){let X=long[Xi],Y=long[1-Xi],TT=locT(X);stats.locT+=TT.length;for(let [e,f]of choices){let AA=locA(Y,e,f);stats.locA+=AA.length;for(let a of TT)for(let b of AA){stats.pairs++;for(let p of perm([0,1,2,3])){stats.perm++;let P=new Map,G=new Map,used=new Set,bhits=[],ok=true;for(let i=0;i<4;i++){let j=p[i],x=a.ids[i],y=b.ids[j],S=a.E[i].concat(b.E[j]);if(x===X.id||y===X.id||x===y){ok=false;break}
let inA=[Y.id,e.id,f.id],hX=inA.includes(x),hY=inA.includes(y);if(hX||hY){if(!hX||!hY){ok=false;break}let hit=b.fs.find(f=>f!==b.O&&S.every(z=>f.codes.includes(z)));if(!hit||used.has(hit)){ok=false;break}used.add(hit);bhits.push(...hit.codes);continue}
if(F[x].slot.length!==4||F[y].slot.length!==4||(P.has(x)&&P.get(x)!==y)||(P.has(y)&&P.get(y)!==x)){ok=false;break}
P.set(x,y);P.set(y,x);let k=[x,y].sort((a,b)=>a-b).join();if(!G.has(k))G.set(k,{a:x,b:y,S:[]});G.get(k).S.push(S)}
if(!ok)continue;stats.capPair++;
let opt=[...G.values()].map(g=>normal(g.a,g.b).flatMap(n=>{let hit=g.S.map(s=>n.fs.find(f=>s.every(x=>f.codes.includes(x))));if(hit.some(x=>!x)||new Set(hit).size!==hit.length)return [];return [{M:n.M,S:hit.flatMap(f=>f.codes)}]}));if(opt.some(x=>!x.length))continue;
let M=a.M.map((x,i)=>Math.max(x,b.M[i]));function rec(i,M,S){if(i<opt.length){for(let v of opt[i])rec(i+1,M.map((x,j)=>Math.max(x,v.M[j])),S.concat(v.S));return}stats.normal++;let C=a.O.codes.concat(b.O.codes,bhits,S),cy=caps(M,C);if(!cy||cy.length!==4||cy.some(x=>x.length!==4))return;stats.cap++;if(cy.some(x=>typ(x)==="bad"))return;stats.typ++;if(!partialUpper(M))return;stats.up++;let h=highForest(M,C,cy,[X.id,Y.id,e.id,f.id],[X.id,Y.id]);let ok=h.s===1||h.counts.some(q=>q.rank<=q.tri||q.rank===1&&q.cycles.some(c=>c.total===4));stats.rec=(stats.rec??0)+Number(ok);stats.fail=(stats.fail??0)+Number(!ok);let z=h.s+'|'+h.counts.map(x=>x.rank+':'+x.tri+':'+x.cycles.map(c=>c.total).sort().join('')).sort().join(',')+'|'+kind+"|"+[e,f].map(f=>V(f.slot[0])>=16?V(f.slot[0])>=24?2:1:0).join("")+"|"+used.size+"|"+cy.map(typ).sort().join("");hist[z]=(hist[z]??0)+1;let code=a=>a.map(x=>x.toString(36).padStart(2,"0")).join("");res.push([code([X.id,Y.id,e.id,f.id])+":"+code(pKey(M).flat())+":"+code(ord(C))+":"+sortJ(cy.map(c=>ord(c.map(x=>x[0])))).map(code).join("."),h.s,[...new Set(h.counts.map(q=>q.rank+':'+q.tri+':'+q.cycles.map(c=>c.total).sort((a,b)=>a-b).join('')))].sort(),Number(ok)])}rec(0,M,[])
}}}}
return {kind,stats,raw:res.sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)))}}
return [310,220].map(run);