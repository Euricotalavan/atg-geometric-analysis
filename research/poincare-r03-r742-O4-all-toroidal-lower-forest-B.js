const C=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]],mod=x=>(x%4+4)%4,OP=[];
for(let f=0;f<6;f++)for(let k=0;k<4;k++)for(let g=0;g<6;g++)if(g!==f)for(let l=0;l<4;l++)if(C[f][k]===C[g][mod(l+1)]&&C[f][mod(k+1)]===C[g][l])OP[4*f+k]=[g,l];
function make(L){let F=[],V=[],roles=[],HF=[],HS=[],nativeH=[],occ=[],P=[];let fo=0,vo=0,eo=0;for(let z of L){let who=[];z.V.forEach((q,j)=>q.forEach(x=>who[x]=j));let col=Array(z.V.length).fill(-1),Q=[0];col[0]=0;for(let u of Q)for(let x of z.V[u]){let v=who[z.A[x]];if(col[v]<0){col[v]=col[u]^1;Q.push(v)}}
for(let q of z.F)F.push(q.map(x=>x+eo));for(let i=0;i<z.V.length;i++)if(z.V[i].length===4){let h=roles.length;roles.push(2*vo+col[i]);let q=z.V[i].map(x=>x+eo);nativeH.push(q);for(let j=0;j<4;j++)occ[q[j]]=4*h+j}fo+=z.F.length;vo++;eo+=z.A.length}
F.forEach((q,f)=>q.forEach((x,k)=>{let h=occ[x];if(h!==undefined){HF[h]=f;HS[h]=k}}));return{F,HF,HS,roles,occ,nativeH}}
function place(z,m){
const adj=Array.from({length:z.F.length},()=>[]),edges=[];
for(let a=0;a<m.length;a++)if(a<m[a]){let b=m[a],u=z.HF[a],v=z.HF[b];if(u===v||edges.some(([x,y])=>x===u&&y===v||x===v&&y===u))return null;edges.push([u,v]);adj[u].push(v);adj[v].push(u)}
let groups=[],W=Array(z.F.length),P=Array(z.F.length).fill(-1);
for(let seed=0;seed<P.length;seed++)if(P[seed]<0){let Q=[seed];W[seed]=groups.length;
for(let u of Q)for(let v of adj[u])if(!Q.includes(v)){W[v]=groups.length;Q.push(v)}if(Q.length>6)return null;
P[seed]=0;
function compatible(u,p){let f=p>>2,k=p%4;if(Q.some(v=>v!==u&&P[v]>=0&&P[v]>>2===f))return false;
for(let v of Q)if(v!==u&&P[v]>=0){let g=P[v]>>2,l=P[v]%4;for(let a=0;a<4;a++){let x=z.occ[z.F[u][a]],o=OP[4*f+mod(k+a)];if(x!==undefined&&z.HF[m[x]]===v){if(o[0]!==g||o[1]!==mod(l+z.HS[m[x]]))return false}
if(o[0]===g){let y=z.occ[z.F[v][mod(o[1]-l)]];if(x!==undefined||y!==undefined){if(x===undefined||y===undefined||m[x]!==y)return false}}}}
return true}
function rec(i){if(i===Q.length)return true;let u=Q[i];for(let p=0;p<24;p++)if(compatible(u,p)){P[u]=p;if(rec(i+1))return true;P[u]=-1}return false}
if(!rec(1))return null;groups.push(Q)
}
return{P,groups,W}}
let maps=R.filter(x=>x.r===6&&x.d.filter(y=>y>2).length===4&&x.d.filter(y=>y>2).every(y=>y===4)),two=R.filter(x=>x.r===4&&x.d[0]===4),L=maps.map(x=>[x]);for(let i=0;i<2;i++)for(let j=i;j<2;j++)L.push([two[i],two[j]]);
let out=[];for(let [id,l] of L.entries()){let z=make(l);for(let part of local.parts){let k=part.map(x=>x.length).sort((a,b)=>b-a).join(""),n=0,proper=0,fit=0,forest=0,miss=[],m=Array(16),faces=[],bank=[];
function go(i){if(i===part.length){n++;let P=place(z,m);if(!P)return;fit++;let cf=Array(16);faces.forEach((q,j)=>q.forEach(x=>cf[x]=j));let f=faces.length;for(let mask=1;mask<1<<f;mask++){let counts=Array(part.length).fill(0),sz=0;for(let j=0;j<f;j++)if(mask>>j&1){counts[bank[j]]++;sz++}if(sz<2||counts.some((v,t)=>v>=part[t].length))continue;let incid=[];for(let x=0;x<16;x++)if(x<m[x]&&(mask>>cf[x]&1)&&(mask>>cf[m[x]]&1))incid.push(z.roles[x>>2],z.roles[m[x]>>2]);if(new Set(incid).size===incid.length){forest++;return}}
miss.push({part,m:m.slice(),faces:faces.map(q=>q.slice()),bank:bank.slice(),P});return}
let nodes=part[i],r=local.local[nodes.length-1];for(let a of r.out){let slot=x=>4*nodes[x>>2]+x%4;for(let x=0;x<a.m.length;x++)m[slot(x)]=slot(a.m[x]);for(let q of a.F){faces.push(q.map(slot));bank.push(i)}go(i+1);faces.splice(faces.length-a.F.length);bank.splice(bank.length-a.F.length)}}go(0);out.push({id,local:l.map(x=>[x.r,x.i]),part,k,n,fit,forest,miss})}}return out;