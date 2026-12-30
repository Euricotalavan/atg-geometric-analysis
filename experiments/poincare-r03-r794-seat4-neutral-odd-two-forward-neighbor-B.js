const CASES=[{del:[],types:[[0,0],[0,1],[0,2],[1,1]]},{del:["0:3"],types:[[1,1]]},{del:["0:3","0:5"],types:[[1,2]]},{del:["0:5"],types:[[1,2]]}],sign=[0,1,0,1,0,1],arms=[[0,0,0],[2,0,3],[3,1,0],[5,1,3]];
function permutations(A){let res=[];function rec(i){if(i===A.length){res.push(A.slice());return}for(let j=i;j<A.length;j++){[A[i],A[j]]=[A[j],A[i]];rec(i+1);[A[i],A[j]]=[A[j],A[i]]}}rec(0);return res}
const inv=d=>d[0]==="+"?"-"+d.slice(1):"+"+d.slice(1);
function faces(G){let nx={},F=[],f={};for(let r of Object.values(G.rot))for(let k=0;k<r.length;k++)nx[r[k]]=r[(k+1)%r.length];for(let id of Object.keys(G.E))for(let d of ["+"+id,"-"+id])if(f[d]===undefined){let q=d,w=[];do{if(f[q]!==undefined)throw Error("cycle");f[q]=F.length;w.push(q);q=nx[inv(q)];if(!q)throw Error("next")}while(q!==d);F.push(w)}
if(F.length!==Object.keys(G.E).length-Object.keys(G.rot).length+2)return null;return{F,f}}
function build(cross,W,mask){let E={},rot={},ports={};for(let i=0;i<6;i++){let t=i<3?0:1,j=i%3,seq=["t"+t+"."+j,...W[i].map(k=>"x"+k),"t"+t+"."+(j+1)];
for(let k=0;k<seq.length-1;k++){let u=seq[k],v=seq[k+1],id="e"+i+"."+k;E[id]={i,k,u,v};(rot[u]??=[]).push("+"+id);(rot[v]??=[]).push("-"+id);if(u[0]==="x")((ports[u]??={})[i]??={}).o="+"+id;if(v[0]==="x")((ports[v]??={})[i]??={}).i="-"+id}}
for(let [k,[u,v]] of cross.entries()){let name="x"+k,a=ports[name][u],b=ports[name][v];rot[name]=mask&(1<<k)?[a.i,b.o,a.o,b.i]:[a.i,b.i,a.o,b.o]}
return{E,rot}}
function geom(del){let cross=[],D=new Set(del);for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(sign[i]!==sign[j]&&!D.has(i+":"+j)){cross.push([i,j]);if(i===1&&j===4)cross.push([i,j])}
let h=Array.from({length:6},()=>[]);cross.forEach(([i,j],k)=>{h[i].push(k);h[j].push(k)});let z=h[1].filter(k=>cross[k][1]===4),q=(i,j)=>cross.findIndex(c=>c[0]===i&&c[1]===j);
let opt=h.map((a,i)=>i===1?[[z[0],q(0,1),q(1,2),z[1]]]:i===4?[[z[0],q(3,4),q(4,5),z[1]],[z[1],q(3,4),q(4,5),z[0]]]:permutations(a)),stats=[0,0,0],rows=[];
let W=[];function loop(i){if(i<6){for(let w of opt[i]){W.push(w);loop(i+1);W.pop()}return}
stats[0]++;let G=build(cross,W,0),ds=Object.keys(G.E).flatMap(id=>["+"+id,"-"+id]),to=new Map(ds.map((d,k)=>[d,k])),rev=ds.map(d=>to.get(inv(d))),base=new Int32Array(ds.length);for(let r of Object.values(G.rot))for(let k=0;k<r.length;k++)base[to.get(r[k])]=to.get(r[(k+1)%r.length]);let cr=cross.map((_,k)=>G.rot["x"+k].map(d=>to.get(d))),tip=arms.map(([r,t,end])=>to.get(G.rot["t"+t+"."+end][0])),Fc=Object.keys(G.E).length-Object.keys(G.rot).length+2;
for(let mask=0;mask<(1<<cross.length);mask+=2){stats[1]++;let N=base.slice();for(let [k,r]of cr.entries())if(mask&(1<<k))for(let j=0;j<4;j++)N[r[j]]=r[(j+3)%4];let f=new Int32Array(ds.length).fill(-1),F=0;for(let j=0;j<ds.length;j++)if(f[j]<0){let q=j;do{f[q]=F;q=N[rev[q]]}while(q!==j);F++}if(F!==Fc)continue;stats[2]++;let ids=tip.map(j=>f[j]),partition=ids.map((x,j)=>ids.indexOf(x)===j?ids.reduce((m,y,k)=>m|(x===y?1<<k:0),0):0).filter(Boolean);
rows.push({W:W.map(x=>x.slice()),mask,counts:partition})}}
loop(0);return{cross,stats,rows}}
function clone(G){return{E:Object.fromEntries(Object.entries(G.E).map(([k,v])=>[k,{...v}])),rot:Object.fromEntries(Object.entries(G.rot).map(([k,r])=>[k,r.slice()]))}}
function ins(r,d,before){let p=r.indexOf(before);if(p<0)throw Error("insert");r.splice(p,0,d)}
function ext(cross,row){let G0=build(cross,row.W,row.mask),F0=faces(G0);let data=[];
for(let [r,t,end] of arms){let center=t===0?1:4,k=cross.findIndex(c=>c.includes(r)&&c.includes(center)),mark=row.W[r].indexOf(k),req=new Set(sign.map((x,i)=>x===sign[r]?i:-1).filter(i=>i>=0));let tip="t"+t+"."+end,corner=G0.rot[tip][0],logs=[];
function route(G,tip,corner,req,log){let F=faces(G);if(!F)throw Error("nonplanar partial");if(!req.size){logs.push(log);return}
let j=log.length;for(let p of F.F[F.f[corner]]){let id=p.slice(1),e=G.E[id];if(!req.has(e.i))continue;if(e.i===r&&((end===0&&e.k<=mark)||(end===3&&e.k>mark)))continue;
let H=clone(G),x="newX"+j,n="newT"+j,id2="split"+j,g="g"+j,h="h"+j,v=e.v;
H.E[id].v=x;H.E[id2]={...e,u:x};H.E[g]={i:-1,k:j,u:tip,v:x};H.E[h]={i:-1,k:j,u:x,v:n};
let pos=H.rot[v].indexOf("-"+id);if(pos<0)throw Error("split");H.rot[v][pos]="-"+id2;ins(H.rot[tip],"+"+g,corner);H.rot[x]=p[0]==="+"?["-"+id,"-"+g,"+"+id2,"+"+h]:["-"+id,"+"+h,"+"+id2,"-"+g];H.rot[n]=["-"+h];if(!faces(H))continue;
let rq=new Set(req);rq.delete(e.i);route(H,n,"-"+h,rq,log.concat([[e.i,e.k,+(p[0]==="-")]]))}}
route(G0,tip,corner,req,[]);data.push({r,mark,face:F0.f[corner],logs})}
return data}
function norm(row,cross,stats,c){let data=ext(cross,row),tests=c.types.map(T=>{let ac=[...(T[0]>0?[0]:[]),...(T[0]===2?[2]:[]),...(T[1]>0?[3]:[]),...(T[1]===2?[5]:[])],F=data.filter(d=>ac.includes(d.r)).map(d=>d.face),rim=new Set(F).size<=1,cont=data.every(d=>ac.includes(d.r)||d.logs.length>0);return{T,ac,rim,cont,pass:rim&&cont}});return{row,data:data.map(d=>({r:d.r,mark:d.mark,logs:d.logs.sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)))})),tests}}
let all=[];for(let c of CASES){let X=geom(c.del);let rows=X.rows.map(r=>norm(r,X.cross,X.stats,c)).sort((a,b)=>JSON.stringify(a.row).localeCompare(JSON.stringify(b.row)));all.push({c,stats:X.stats,cross:X.cross,rows})}return all;