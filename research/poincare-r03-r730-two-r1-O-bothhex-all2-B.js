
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
 let lo=kind===211?lo211():kind===310?lo310():kind===220?lo220():combine(prism(),prism()),F=rings(lo),fOf=new Map;for(let f of F)for(let x of f.slot)fOf.set(x,f.id);let L=(kind===211||kind==="prism")?6:8,long=F.filter(f=>f.slot.length===L),tor=new Map;
 for(let X of long){let rr=[];for(let P of matchings(X.slot)){let M=Array(lo.length).fill(-1);for(let [x,y]of P){M[x]=y;M[y]=x}let fs=fB(lo,M,X.slot);if(!fs||fs.length!==L/2-1||fs.filter(f=>f.codes.length===8).length!==1||fs.filter(f=>f.codes.length===4).length!==L/2-2)continue;let O=fs.find(f=>f.codes.length===8),E=O.sides.map(s=>s.map(opposite)),ids=E.map(s=>{let a=fOf.get(VX(s[0]));if(a!==fOf.get(VX(s[1])))throw Error("different actual cap");return a});rr.push({M,O,E,ids})}tor.set(X.id,rr)}
 let cache=new Map;function normal(a,b){if(a>b)[a,b]=[b,a];let key=a+","+b;if(cache.has(key))return cache.get(key);let x=F[a].slot,y=F[b].slot,R=[];if(a!==b&&x.length===y.length)for(let p of bij(y)){let M=Array(lo.length).fill(-1);for(let i=0;i<x.length;i++)M[x[i]]=p[i],M[p[i]]=x[i];let fs=fB(lo,M,x.concat(y));if(fs&&fs.length===x.length&&fs.every(f=>f.codes.length===4))R.push({M,fs})}cache.set(key,R);return R}
 let stats={tor:[...tor.values()].map(a=>a.length),pairs:0,all2:0,pairPerm:0,capPairs:0,normal:0,ucap:0,utyp:0,up:0},res=[],pa=[],cp=[],nn=[];
 for(let i=0;i<long.length;i++)for(let j=i+1;j<long.length;j++){let X=long[i],Y=long[j];for(let a of tor.get(X.id))for(let b of tor.get(Y.id)){stats.pairs++;if([...a.ids,...b.ids].some(x=>x===X.id||x===Y.id))continue;stats.all2++;let pk=pairKey(X,Y,a,b);pa.push(pk);
 for(let p of bij([0,1,2,3])){stats.pairPerm++;let group=new Map,mate=Array(F.length).fill(-1),ok=true;for(let i=0;i<4;i++){let j=p[i],x=a.ids[i],y=b.ids[j];if(x===y||F[x].slot.length!==F[y].slot.length||(mate[x]>=0&&mate[x]!==y)||(mate[y]>=0&&mate[y]!==x)){ok=false;break}mate[x]=y;mate[y]=x;let k=Math.min(x,y)+","+Math.max(x,y);if(!group.has(k))group.set(k,{a:x,b:y,S:[]});group.get(k).S.push([...a.E[i],...b.E[j]])}
 if(!ok)continue;stats.capPairs++;cp.push([pk,sortJ([...group.values()].map(g=>groupKey({a:g.a,b:g.b,sets:g.S})))]);let opts=[...group.values()].map(g=>normal(g.a,g.b).flatMap(q=>{let ix=g.S.map(s=>q.fs.findIndex(f=>s.every(v=>f.codes.includes(v))));if(ix.includes(-1)||new Set(ix).size!==ix.length)return [];return [{M:q.M,S:ix.flatMap(i=>q.fs[i].codes)}]}));if(opts.some(v=>v.length===0))continue;let M=a.M.map((x,i)=>x<0?b.M[i]:x);function choose(i,M,S){if(i<opts.length){for(let op of opts[i])choose(i+1,M.map((x,j)=>x<0?op.M[j]:x),S.concat(op.S));return}stats.normal++;let C=a.O.codes.concat(b.O.codes,S),cy=capsB(lo,M,C),cap=!!cy&&cy.length===4&&cy.every(c=>c.vertices.length===4),typOK=cap&&cy.every(c=>c.ty!=='bad'),up=typOK&&partialB(M),cr=cy?sortJ(cy.map(c=>[c.detail,c.ty])):null;nn.push([pk,pKey(M),ord(C),cr,cap,typOK,up]);if(cap)stats.ucap++;if(typOK)stats.utyp++;if(up)stats.up++;}choose(0,M,[])
 }
 }}
 return {kind,stats,pa:sortJ(pa),cp:sortJ(cp),nn:sortJ(nn)}
}
return kinds.map(run);