
function decode(k){let n=k.length/2,a=Array.from(k.slice(0,n),c=>c.charCodeAt()-65),r=Array.from(k.slice(n),c=>c.charCodeAt()-65),v=Array(n).fill(-1),f=Array(n).fill(-1),V=[],F=[];
for(let j=0;j<n;j++)if(v[j]<0){let x=j,q=[];do{v[x]=V.length;q.push(x);x=r[x]}while(x!==j);V.push(q)}
for(let j=0;j<n;j++)if(f[j]<0){let x=j,q=[];do{f[x]=F.length;q.push(x);x=r[a[x]]}while(x!==j);F.push(q)}
return{V,F,v,a,r}}
function rr(d){return d-d%3+(d+2)%3}
let edge=Z.m.flatMap((e,d)=>d<e?[[d,e]]:[]),weights=Array(12);for(let [d,e]of edge){weights[d]=weights[e]=+(Z.fid[rr(d)]===0)+ +(Z.fid[rr(e)]===0)}
let hist=[0,0,0,0],isolate=[],trace=[],rows=[];
for(let z of Y.rows){let y=Y.states[z.i];if(y.P.some(g=>g)){isolate.push([z.i,z.gs,y.K]);continue}
let {V,F,v}=decode(y.K[0]),H=F.filter(q=>q.length===6),S=F.filter(q=>q.length===4),G=V.map((_,i)=>z.gs.findIndex(x=>x.mask>>i&1));
if(V.length!==8||H.length!==2||S.length!==2)throw Error("class");
for(let s=0;s<2;s++)for(let a=0;a<6;a++)for(let b=0;b<6;b++)for(let e of[-1,1])for(let f of[-1,1]){
let src=Array(12);for(let j=0;j<6;j++){src[Z.faces[s][(a+e*j+6)%6]]=H[0][j];src[Z.faces[1-s][(b+f*j+6)%6]]=H[1][j]}
let ws=V.map(q=>q.length);for(let d=0;d<12;d++)ws[v[src[d]]]+=weights[d]-1;
if(![0,1].some(t=>ws.every((w,i)=>w===(t?y.nodes[i].w1:y.nodes[i].w0)&&2*y.nodes[i].j-w===(t?y.nodes[i].w0:y.nodes[i].w1))))continue;hist[0]++;
if(edge.some(([d,e])=>G[v[src[d]]]!==G[v[src[e]]]))continue;hist[1]++;
let ex=z.gs.map((x,i)=>{let ids=V.map((_,j)=>j).filter(j=>G[j]===i),d=ids.reduce((a,j)=>a+V[j].length-2,0),u=d/2;
let r=u+2-2*x.g,n=4*r+2*x.h-3*x.m,vv=u?n/2-r+2-2*x.g:6,ext=S.map(q=>q.reduce((a,d)=>a+(G[v[d]]===i),0)),extra=vv-ids.length;return[u,vv,extra,ext,Math.max(0,ext[0]+ext[1]-2*extra)]});
let q={i:z.i,gs:z.gs,s,a,b,e,f,ex};trace.push(q);
if(![-1,...z.gs.map((_,i)=>i)].some(i=>ex.every((v,j)=>v[2]>=0&&(i===j?!!v[3][0]&&!!v[3][1]&&v[4]<=2:v[4]===0))))continue;hist[2]++;rows.push(q)
}}
return{hist,isolate,trace,rows}
