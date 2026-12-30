function geom(DEL){const ps=a=>!a.length?[[]]:a.flatMap((x,j)=>ps(a.slice(0,j).concat(a.slice(j+1))).map(r=>[x,...r]));
const sign=[0,1,0,1,0,1],cross=[];let del=new Set(DEL);
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(sign[i]!==sign[j]&&!del.has(i+":"+j)){cross.push([i,j]);if(i===1&&j===4)cross.push([i,j])}
const hit=Array.from({length:6},(_,i)=>cross.map((x,k)=>x.includes(i)?k:-1).filter(k=>k>=0));
let z=cross.map((c,k)=>c[0]===1&&c[1]===4?k:-1).filter(k=>k>=0),q=(i,j)=>cross.findIndex(c=>c[0]===i&&c[1]===j);
let options=hit.map((a,i)=>i===1?[[z[0],q(0,1),q(1,2),z[1]]]:i===4?[[z[0],q(3,4),q(4,5),z[1]],[z[1],q(3,4),q(4,5),z[0]]]:ps(a)),stats=[0,0,0],rims=Array(16).fill(0),rows=[];
function run(W){
if(W.length<6){for(let x of options[W.length])run(W.concat([x]));return}
stats[0]++;
let edges=[],ports=Array.from({length:cross.length},()=>({})),tips=Array.from({length:8},()=>[]);
for(let i=0;i<6;i++){let off=i<3?i:i-3+4,s=[cross.length+off,...W[i],cross.length+off+1];for(let k=0;k<s.length-1;k++){let e=edges.length*2;edges.push([s[k],s[k+1]]);if(s[k]<cross.length){(ports[s[k]][i]??={}).o=e}else tips[s[k]-cross.length].push(e);if(s[k+1]<cross.length){(ports[s[k+1]][i]??={}).i=e^1}else tips[s[k+1]-cross.length].push(e^1)}}
let base=new Int32Array(2*edges.length);for(let t of tips)for(let k=0;k<t.length;k++)base[t[k]]=t[(k+1)%t.length];let R=[],Q=[];for(let k=0;k<cross.length;k++){let [i,j]=cross[k],u=ports[k][i],v=ports[k][j];R.push([u.i,v.i,u.o,v.o]);Q.push([u.i,v.o,u.o,v.i])}
let Fcount=edges.length-(cross.length+tips.length)+2;
for(let mask=0;mask<(1<<cross.length);mask+=2){
stats[1]++;let rot=base.slice();for(let k=0;k<cross.length;k++){let a=mask&(1<<k)?Q[k]:R[k];for(let t=0;t<4;t++)rot[a[t]]=a[(t+1)%4]}
let faces=new Int32Array(2*edges.length).fill(-1),f=0;for(let d=0;d<faces.length;d++)if(faces[d]<0){let q=d;do{faces[q]=f;q=rot[q^1]}while(q!==d);f++}
if(f!==Fcount)continue;stats[2]++;let t=[0,3,4,7].map(x=>faces[tips[x][0]]);let counts=[];for(let i=0;i<t.length;i++)if(t.indexOf(t[i])===i){let b=0;for(let j=0;j<4;j++)if(t[i]===t[j])b|=1<<j;counts.push(b);rims[b]++}rows.push({W,mask,counts})}}
run([]);return {cross,stats,rims,rows};}
function extensions(X){function build(X,row){
let E=[],at={},port={};for(let i=0;i<6;i++){let t=i<3?0:1,j=i%3,seq=["t"+t+"."+j,...row.W[i].map(k=>"x"+k),"t"+t+"."+(j+1)];for(let k=0;k<seq.length-1;k++){let u=seq[k],v=seq[k+1],d=E.length*2;E.push({i,k,u,v});(at[u]??=[]).push(d);(at[v]??=[]).push(d+1);if(u.startsWith("x"))((port[u]??={})[i]??={}).o=d;if(v.startsWith("x"))((port[v]??={})[i]??={}).i=d+1}}
for(let k=0;k<X.cross.length;k++){let x="x"+k,[u,v]=X.cross[k],a=port[x][u],b=port[x][v],r=[a.i,b.i,a.o,b.o];at[x]=row.mask&(1<<k)?r.reverse():r}
let rot=[],face=[],pos=[],F=[];for(let r of Object.values(at))for(let k=0;k<r.length;k++)rot[r[k]]=r[(k+1)%r.length];
for(let d=0;d<2*E.length;d++)if(face[d]===undefined){let q=d,w=[];do{face[q]=F.length;pos[q]=w.length;w.push(q);q=rot[q^1]}while(q!==d);F.push(w)}
if(F.length!==E.length-Object.keys(at).length+2)throw Error("nonplanar");
return{E,at,face,pos,F}}
function alt(a,b,c,d){if(new Set([a,b,c,d]).size!==4)throw Error("port");let x=Math.min(a,b),y=Math.max(a,b);return(x<c&&c<y)!==(x<d&&d<y)}
const signs=[0,1,0,1,0,1],arms=[[0,0,0],[2,0,3],[3,1,0],[5,1,3]];
function run(X,row){let G=build(X,row);let data=[];
for(let [r,t,end] of arms){let mid=t===0?1:4,target=X.cross.findIndex(c=>c.includes(r)&&c.includes(mid)),mark=row.W[r].indexOf(target),req=new Set(signs.map((x,i)=>x===signs[r]?i:-1).filter(i=>i>=0));let start=G.at["t"+t+"."+end][0],sel=[],ch=G.F.map(()=>[]),out=[];
function route(f,p){if(!req.size){out.push({sel:sel.slice(),f});return}for(let d of G.F[f]){let e=G.E[d>>1];if(!req.has(e.i))continue;if(e.i===r&&((end===0&&e.k<=mark)||(end===3&&e.k>mark)))continue;let q=2*G.pos[d]+1;if(ch[f].some(([a,b])=>alt(a,b,p,q)))continue;req.delete(e.i);sel.push([e.i,e.k,d&1]);ch[f].push([p,q]);let e2=d^1;route(G.face[e2],2*G.pos[e2]+1);ch[f].pop();sel.pop();req.add(e.i)}}
route(G.face[start],2*G.pos[start]);data.push({r,mark,face:G.face[start],out})}
return {data,faces:G.F.map(f=>f.map(d=>[G.E[d>>1].i,G.E[d>>1].k,d&1]))}}
return X.rows.map(row=>run(X,row));}
const CASES=[{"del":[],"types":[[0,0],[0,1],[0,2],[1,1]]},{"del":["0:3"],"types":[[1,1]]},{"del":["0:3","0:5"],"types":[[1,2]]},{"del":["0:5"],"types":[[1,2]]}];
let all=[];for(let c of CASES){let X=geom(c.del),E=extensions(X),rows=[];for(let a=0;a<E.length;a++){let row=X.rows[a],e=E[a],tests=c.types.map(T=>{let ac=[...(T[0]>0?[0]:[]),...(T[0]===2?[2]:[]),...(T[1]>0?[3]:[]),...(T[1]===2?[5]:[])];let F=e.data.filter(d=>ac.includes(d.r)).map(d=>d.face),rim=new Set(F).size<=1,cont=e.data.every(d=>ac.includes(d.r)||d.out.length>0);return {T,ac,rim,cont,pass:rim&&cont}});rows.push({row,data:e.data.map(d=>({r:d.r,mark:d.mark,logs:d.out.map(z=>z.sel).sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)))})),tests})}rows.sort((a,b)=>JSON.stringify(a.row).localeCompare(JSON.stringify(b.row)));all.push({c,stats:X.stats,cross:X.cross,rows})}return all;