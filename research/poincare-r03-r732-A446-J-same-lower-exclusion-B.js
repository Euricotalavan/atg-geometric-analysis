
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
function prism(){return exp([[0,1,2,3,4,5],[5,4,3,2,1,0]],Array.from({length:6},()=>[0,1]))}
function lo220(){let E=[[],[],[],[]],ends=[];for(let i=0;i<4;i++)for(let j=0;j<2;j++){E[i].push(ends.length);ends.push([i,(i+1)%4])}return exp(E.map((a,v)=>[...E[(v+3)%4]].reverse().concat(a)),ends)}
function opposite(s){let x=VX(s),j=AX(s);return I3(I3(VX(x),j),AX(x))}
function run(kind){
let lo0=kind===211?lo211():combine(prism(),prism()),N0=lo0.length/3,lo=combine(combine(lo0,cube()),cube()),F=rings(lo),fm=new Map(F.flatMap(f=>f.slot.map(x=>[x,f.id]))),long=F.filter(f=>f.slot.length===6),external=F.filter(f=>VX(f.slot[0])>=N0),ext1=external.filter(f=>VX(f.slot[0])<N0+8),ext2=external.filter(f=>VX(f.slot[0])>=N0+8);
let face0=ext1[0],adj=ext1.find(f=>f.id!==face0.id&&f.slot.some(x=>face0.slot.some(y=>VX(x)===VX(y)))),oppface=ext1.find(f=>f.id!==face0.id&&f.slot.every(x=>face0.slot.every(y=>VX(x)!==VX(y))));
let inner=F.filter(f=>VX(f.slot[0])<N0&&f.slot.length===4),choices=[];for(let a=0;a<inner.length;a++){for(let b=a+1;b<inner.length;b++)choices.push([inner[a],inner[b]]);choices.push([inner[a],face0])}choices.push([face0,adj],[face0,oppface],[face0,ext2[0]]);
function loc(M,I){let fs=fB(lo,M,I);if(!fs)return;let h=fs.filter(f=>f.codes.length===6).sort((a,b)=>a.codes.join().localeCompare(b.codes.join())).map(f=>({C:f.codes,side:f.sides.map(s=>{let v=s.map(opposite),k=fm.get(VX(v[0]));if(k!==fm.get(VX(v[1])))throw Error("cap");return{k,v}})}));return {M,fs,h}}
function locT(X){let out=[];for(let p of matchings(X.slot)){let M=Array(lo.length).fill(-1);for(let [x,y]of p)M[x]=y,M[y]=x;let n=loc(M,X.slot);if(n&&n.fs.map(x=>x.codes.length).sort((a,b)=>a-b).join()==="6,6")out.push(n)}return out}
function locA(Y,e,f){let out=[],seen=new Set;for(let shift=0;shift<6;shift++){
let H=Array.from({length:6},(_,i)=>Y.slot[(shift+i)%6]);
for(let j=0;j<4;j++)for(let k=0;k<4;k++)for(let de of [1,-1])for(let df of [1,-1]){
let E=Array.from({length:3},(_,i)=>e.slot[(j+de*(i+1)+20)%4]),G=Array.from({length:3},(_,i)=>f.slot[(k+df*(i+1)+20)%4]),M=Array(lo.length).fill(-1);
for(let i=0;i<3;i++)M[H[i]]=E[i],M[E[i]]=H[i],M[H[i+3]]=G[i],M[G[i]]=H[i+3];M[e.slot[j]]=f.slot[k];M[f.slot[k]]=e.slot[j];let key=pKey(M).join();if(seen.has(key))continue;seen.add(key);let n=loc(M,Y.slot.concat(e.slot,f.slot));if(n&&n.fs.map(x=>x.codes.length).sort((a,b)=>a-b).join()==="4,4,4,4,6,6")out.push(n)
}}return out}
let cache=new Map;function normal(a,b){if(a>b)[a,b]=[b,a];let k=a+","+b;if(cache.has(k))return cache.get(k);let R=[];if(a!==b&&F[a].slot.length===F[b].slot.length)for(let p of bij(F[b].slot)){let M=Array(lo.length).fill(-1);for(let i=0;i<p.length;i++)M[F[a].slot[i]]=p[i],M[p[i]]=F[a].slot[i];let fs=fB(lo,M,F[a].slot.concat(F[b].slot));if(fs&&fs.length===p.length&&fs.every(f=>f.codes.length===4))R.push({M,fs})}cache.set(k,R);return R}
let owner=Array(lo.length/3).fill(-1),oid=0;for(let v=0;v<owner.length;v++)if(owner[v]<0){owner[v]=oid++;let q=[v];for(let x of q)for(let k=0;k<3;k++){let y=VX(lo[3*x+k]);if(owner[y]<0)owner[y]=owner[x],q.push(y)}}
let stats={cho:choices.length,locT:0,locA:0,pairs:0,perm:0,capPair:0,normal:0,cap:0,typ:0,up:0},cp=new Map,nn=new Map;const pack=x=>x.map(n=>n.toString(36).padStart(2,"0")).join("");let key=(B,M)=>pack([B.X,B.Y,B.e,B.f])+":"+pack(pKey(M).flat()),emit=(m,k)=>m.set(k,(m.get(k)||0)+1);
const perms=bij([0,1,2,3,4,5]).filter(p=>p.slice(0,3).every(x=>(x<3)===(p[0]<3)));
for(let X of long)for(let Y of long.filter(f=>f.id!==X.id)){
let J=long.filter(f=>f.id!==X.id&&f.id!==Y.id);if(owner[VX(J[0].slot[0])]!==owner[VX(J[1].slot[0])])continue;let TT=locT(X);stats.locT+=TT.length;for(let [e,f]of choices){let AA=locA(Y,e,f);stats.locA+=AA.length;for(let a of TT)for(let b of AA){stats.pairs+=2;for(let p of perms){stats.perm++;let P=Array(F.length).fill(-1),G=new Map,used=new Set,bhits=[[],[]],ok=true,ax=a.h.flatMap(x=>x.side),bx=b.h.flatMap(x=>x.side);for(let i=0;i<6;i++){let w=i/3|0,L=ax[i],R=bx[p[i]],x=L.k,y=R.k,S=L.v.concat(R.v);if(x===X.id||y===X.id||x===y){ok=false;break}let inA=[Y.id,e.id,f.id],hX=inA.includes(x),hY=inA.includes(y);
if(hX||hY){if(!hX||!hY){ok=false;break}let hit=b.fs.findIndex(f=>f.codes.length===4&&S.every(z=>f.codes.includes(z)));if(hit<0||used.has(hit)){ok=false;break}used.add(hit);bhits[w].push(...b.fs[hit].codes);continue}
if(F[x].slot.length!==F[y].slot.length||(P[x]>=0&&P[x]!==y)||(P[y]>=0&&P[y]!==x)){ok=false;break}
P[x]=y;P[y]=x;let k=[x,y].sort((a,b)=>a-b).join();if(!G.has(k))G.set(k,{a:x,b:y,S:[]});G.get(k).S.push([w,S])
}
if(!ok)continue;stats.capPair++;let B={X:X.id,Y:Y.id,e:e.id,f:f.id},M0=a.M.map((x,i)=>Math.max(x,b.M[i]));emit(cp,key(B,M0)+":"+bhits.map(x=>pack(ord(x))).join("/")+":"+sortJ([...G.values()].map(g=>[Math.min(g.a,g.b),Math.max(g.a,g.b),sortJ(g.S.map(([w,s])=>[w,ord(s)]))])).map(g=>pack([g[0],g[1]])+"/"+g[2].map(([w,s])=>pack([w,...s])).join(".")).join("|"));
let opts=[...G.values()].map(g=>normal(g.a,g.b).flatMap(n=>{let hit=g.S.map(([w,v])=>n.fs.findIndex(f=>v.every(x=>f.codes.includes(x))));if(hit.includes(-1)||new Set(hit).size!==hit.length)return [];let S=[[],[]];for(let j=0;j<hit.length;j++)S[g.S[j][0]].push(...n.fs[hit[j]].codes);return [{M:n.M,S}]}));if(opts.some(o=>!o.length))continue;
function go(i,M,S){if(i<opts.length){for(let o of opts[i])go(i+1,M.map((x,j)=>x<0?o.M[j]:x),[S[0].concat(o.S[0]),S[1].concat(o.S[1])]);return}stats.normal++;
let C=[0,1].map(w=>a.h[w].C.concat(b.h[p[3*w]/3|0].C,bhits[w],S[w])),cy=C.map(c=>capsB(lo,M,c));let ca=cy.every(c=>c&&c.length===3&&c.every(x=>x.vertices.length===4)),ty=ca&&cy.every(c=>c.every(x=>x.ty==="C")),up=ty&&partialB(M);if(ca)stats.cap++;if(ty)stats.typ++;if(up)stats.up++;emit(nn,key(B,M)+":"+C.map(x=>pack(ord(x))).join("/")+":"+[Number(ca),Number(ty),Number(up)].join("")+":"+(ca?cy.map(c=>sortJ(c.map(x=>x.detail)).map(x=>pack(x.flat())).join(".")).join("/"):""));
}go(0,M0,[[],[]])
}}}}
return {kind,stats,cp:[...cp].sort((a,b)=>a[0].localeCompare(b[0])),nn:[...nn].sort((a,b)=>a[0].localeCompare(b[0]))}}
return [211,"prism"].map(run);