
function cyc(P){let seen=new Set,out=[];for(let i=0;i<P.length;i++)if(!seen.has(i)){let q=[],u=i;do{seen.add(u);q.push(u);u=P[u]}while(u!==i);out.push(q)}return out}
const rr=d=>d-d%3+(d+2)%3,W=[0,1].map(c=>Z.m.map((e,d)=>+(Z.fid[rr(d)]===c)+ +(Z.fid[rr(e)]===c)));
let rows=[],trace=[],hist=[0,0,0,0],isolate=Y.rows.filter(x=>Y.states[x.i].P.some(g=>g)).map(x=>[x.i,x.gs,Y.states[x.i].K]),r0=Y.rows.filter(x=>x.a.some(y=>y.g>=4)&&x.b.some(y=>y.g>=4)&&Y.states[x.i].P.every(g=>!g));
for(let x of r0){let y=Y.states[x.i],k=y.K[0],n=k.length/2,A=Array.from(k.slice(0,n),c=>c.charCodeAt()-65),R=Array.from(k.slice(n),c=>c.charCodeAt()-65),V=cyc(R),F=cyc(A.map(i=>R[i])),N=Array(n);V.forEach((q,i)=>q.forEach(d=>N[d]=i));let H=F.filter(q=>q.length===6),S=F.filter(q=>q.length===4),g=V.map((q,i)=>x.gs.findIndex(z=>z.mask>>i&1));
if(V.length!==8||H.length!==2||S.length!==2||y.nodes.length!==8)throw Error("role");
for(let s=0;s<2;s++)for(let a=0;a<6;a++)for(let b=0;b<6;b++)for(let e of[-1,1])for(let f of[-1,1]){
let U=Array(n).fill(-1);for(let j=0;j<6;j++){U[H[0][j]]=Z.faces[s][(a+e*j+6)%6];U[H[1][j]]=Z.faces[1-s][(b+f*j+6)%6]}
let ww=W.map(w=>V.map(q=>q.reduce((a,d)=>a+(U[d]<0?1:w[U[d]]),0)));
if(![0,1].some(t=>ww[t].every((a,i)=>a===y.nodes[i].w0)&&ww[1-t].every((a,i)=>a===y.nodes[i].w1)))continue;hist[0]++;
let inv=Array(12);for(let d=0;d<n;d++)if(U[d]>=0)inv[U[d]]=d;
if(H.flat().some(d=>g[N[d]]!==g[N[inv[Z.m[U[d]]]]]))continue;hist[1]++;
let ex=[],bad=false,needPair=0;for(let [i,z]of x.gs.entries()){let ids=V.map((_,j)=>j).filter(j=>g[j]===i),u=ids.reduce((a,j)=>a+V[j].length-2,0)/2;
let v=u+4-4*z.g+z.h-3*z.m/2;if(u===0){v=6}let ext=S.map(q=>q.filter(d=>g[N[d]]===i).length),extra=v-ids.length;
let req=Math.max(0,ext[0]+ext[1]-2*extra);if(req){if(req>2||!ext[0]||!ext[1])bad=true;needPair++}if(extra<0)bad=true;ex.push([u,v,extra,ext,req])}
let q={i:x.i,gs:x.gs,s,a,b,e,f,ex};trace.push(q);if(bad||needPair>1)continue;hist[2]++;rows.push(q);
}}
return{hist,isolate,trace,rows}
