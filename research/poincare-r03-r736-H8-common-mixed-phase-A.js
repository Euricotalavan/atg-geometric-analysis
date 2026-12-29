
const C=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]],W=Array.from({length:8},(_,v)=>((v^(v>>1)^(v>>2))&1)?[v^1,v^4,v^2]:[v^1,v^2,v^4]),mod=(i,n)=>(i%n+n)%n;
const vtx=(f,k)=>8*(f/6|0)+C[f%6][mod(k,4)],opp=(f,k)=>{for(let g=0;g<6;g++)if(g!==(f%6))for(let t=0;t<4;t++)if(C[f%6][k]===C[g][(t+1)%4]&&C[f%6][(k+1)%4]===C[g][t])return[6*(f/6|0)+g,t];throw Error('opp')};
function native(part){let N=Array.from({length:8},()=>[]),h=0;for(let n of part){let p=Array.from({length:n},(_,i)=>h+i);h+=n;if(n===2){let z=N.length;N.push([p[0],p[1]],[p[0],p[1]],[p[0],p[1]]);N[p[0]]=[z,z+1,z+2];N[p[1]]=[z,z+2,z+1]}else{let z=N.length,rot=[[1,2,3],[0,3,2],[0,1,3],[0,2,1]];N.push([p[0],p[1]],[p[2],p[3]]);for(let i=0;i<4;i++)N[p[i]]=rot[i].map(j=>(i<2&&j<2)?z:(i>=2&&j>=2)?z+1:p[j])}}
let n=0,slots=N.map(q=>q.map(()=>n++)),rho=[],tau=[],HF=[],HS=[],HN=[],F=[];N.forEach((q,i)=>q.forEach((j,k)=>{let a=slots[i][k],b=slots[j][N[j].indexOf(i)];tau[a]=b;rho[a]=slots[i][(k+1)%q.length];HN[a]=i}));let U=new Set(rho.map((_,i)=>i));while(U.size){let z=U.values().next().value,q=[],x=z;do{q.push(x);U.delete(x);x=rho[tau[x]]}while(x!==z);F.push(q)}F.forEach((q,i)=>q.forEach((x,j)=>{HF[x]=i;HS[x]=j}));return{N,slots,rho,tau,F,HF,HS,HN}}
let {N,slots,rho,tau,F,HF,HS,HN}=native(part),n=F.length,stat={total:0,proper:0,place:0,h0low:0,upper:0,caps:0,physical:0},raw=[],rhist={},seenKey=new Set;
const ED=[];for(let v=0;v<8;v++)for(let i=0;i<3;i++){let w=W[v][i];if(v<w)ED.push([v,w,i,W[w].indexOf(v)])}

const hn=Array(8).fill(-1),off=Array(8).fill(0),edgeUse=new Set,m=Array(24).fill(-1),edges=[];
function assign(order,offs){stat.total++;for(let h=0;h<8;h++){hn[order[h]]=h;off[order[h]]=offs[h]}
 edgeUse.clear();edges.length=0;for(let[a,b,i,j]of ED){let x=3*hn[a]+mod(i-off[a],3),y=3*hn[b]+mod(j-off[b],3),f=HF[x],g=HF[y],k=Math.min(f,g)*n+Math.max(f,g);if(f===g||edgeUse.has(k))return;edgeUse.add(k);m[x]=y;m[y]=x;edges.push([x,y,f,g])}stat.proper++;test();}
function pairs(L,P,fn){if(!L.length){fn(P);return}for(let j=1;j<L.length;j++)pairs(L.filter((_,i)=>i!==0&&i!==j),P.concat([L[0],L[j]]),fn)}
function phases(order,free,i,offs){if(i===free.length){assign(order,offs);return}for(let k=0;k<3;k++){offs[free[i]]=k;phases(order,free,i+1,offs)}}
const V=[0,1,2,3,4,5,6,7];function perm(L,P,fn){if(!L.length){fn(P);return}for(let j=0;j<L.length;j++)perm(L.filter((_,i)=>i!==j),P.concat(L[j]),fn)}
function run(){if(part[0]===2){pairs(V,[],ord=>phases(ord,[1,3,5,7],0,Array(8).fill(0)));return}
 for(let mask=0;mask<256;mask++){let x=V.filter(v=>mask>>v&1),y=V.filter(v=>!(mask>>v&1));if(x.length!==4)continue;
 perm(x.slice(1),[x[0]],a=>pairs(y,[],b=>phases(a.concat(b),[0,1,2,3,5,7],0,Array(8).fill(0))));}
}
function test(){let A=Array.from({length:n},()=>[]);for(let[x,y,f,g]of edges){A[f].push([g,HS[x],HS[y]]);A[g].push([f,HS[y],HS[x]])}
let P=Array(n).fill(null),cube=0;
for(let i=0;i<n;i++)if(!P[i]){P[i]=[6*cube,0];let Q=[i],used=new Set([0]);for(let x of Q)for(let[y,s,t]of A[x]){let [f,k]=P[x],[g,j]=opp(f,mod(k+s,4)),z=mod(j-t,4);if(!P[y]){if(used.has(g%6))return;used.add(g%6);P[y]=[g,z];Q.push(y)}else if(P[y][0]!==g||P[y][1]!==z)return}cube++}
stat.place++;
let S=F.flatMap(()=>[]);S=Array(rho.length);for(let i=0;i<S.length;i++){let[f,k]=P[HF[i]];S[i]=[f,mod(k+HS[i],4)]}
let record={hn:hn.slice(),off:off.slice(),m:m.slice(),P:P.map(q=>q.slice()),h0low:false,upper:false,caps:false,physical:false};
raw.push(record);
// Actual low square-native h0 partial components outside W (all positive h0 side slots already matched)
let L=new Map(S.map((q,i)=>[q.join(),i])),sq=new Map;for(let i=24;i<S.length;i++){let j=L.get(opp(...S[i]).join()),u=HN[i];if(j!==undefined&&j<24)return;if(!sq.has(u))sq.set(u,[]);sq.get(u).push(j===undefined?null:HN[j])}
let seen=new Set;for(let u of sq.keys())if(!seen.has(u)){let q=[u],open=0;seen.add(u);for(let x of q)for(let y of sq.get(x)){if(y===null)open++;else if(!seen.has(y)){seen.add(y);q.push(y)}}if(q.length>4||open===0&&![1,4].includes(q.length)||q.length===4&&open)return}
record.h0low=true;stat.h0low++;
// Upper partial assigned actual h1 rays; true cube/dumbbell fits.
let ray=new Map,e=new Map,adj=new Map,bad=false;
function edge(a,b){let u=a[0]+':'+a[1],v=b[0]+':'+b[1];if(u===v||ray.has(u)&&ray.get(u)!==v||ray.has(v)&&ray.get(v)!==u){bad=true;return}ray.set(u,v);ray.set(v,u);let k=[a[1],b[1]].sort((a,b)=>a-b).join(),id=[u,v].sort().join('|');if(e.has(k)&&e.get(k)!==id){bad=true;return}if(!e.has(k)){e.set(k,id);if(!adj.has(a[1]))adj.set(a[1],[]);if(!adj.has(b[1]))adj.set(b[1],[]);adj.get(a[1]).push(b[1]);if(a[1]!==b[1])adj.get(b[1]).push(a[1])}}
for(let i=0;i<S.length;i++){let a=S[i],b=S[rho[i]];edge([a[0],vtx(a[0],a[1]+1)],[b[0],vtx(...b)])}
if(bad)return;let U=new Set(adj.keys()),groups=[];while(U.size){let x=U.values().next().value,q=[x];U.delete(x);for(let u of q)for(let v of adj.get(u))if(U.delete(v))q.push(v);let loop=q.some(u=>adj.get(u).includes(u)),deg=q.map(u=>adj.get(u).length+Number(adj.get(u).includes(u)));if(q.length>(loop?2:8)||deg.some(x=>x>3)||deg.every(x=>x===3)&&q.length!==(loop?2:8))return;if(!loop){let P=new Map;function fit(i,used){if(i===q.length)return true;let u=q[i];for(let v=0;v<8;v++){if(i===0&&v!==0||used>>v&1||adj.get(u).some(w=>P.has(w)&&![1,2,4].includes(P.get(w)^v)))continue;P.set(u,v);if(fit(i+1,used|(1<<v)))return true;P.delete(u)}return false}if(!fit(0,0))return}groups.push({q:q.slice().sort((a,b)=>a-b),deg:deg.slice()})}
record.upper=true;stat.upper++;
let caps=[],U1=new Set(Array.from({length:24},(_,i)=>i));while(U1.size){let q=[],i=U1.values().next().value,x=i;do{q.push(x);U1.delete(x);x=rho[m[x]]}while(x!==i);if(q.length!==4)return;let v=q.map(i=>vtx(...S[i])),ids=q.map(i=>{let a=S[m[i]],b=S[rho[m[i]]];return[a[0]+':'+vtx(a[0],a[1]+1),b[0]+':'+vtx(...b)].sort().join('|')});if(new Set(v).size!==4){if(new Set(v).size!==2)return;let ed=ids.filter((_,i)=>v[i]!==v[(i+1)%4]);if(ed.length!==2||ed[0]!==ed[1])return}caps.push({v,ids})}
for(let i=0;i<caps.length;i++)for(let j=0;j<i;j++){let a=caps[i],b=caps[j],sh=[...new Set(a.v.filter(x=>b.v.includes(x)))];if(sh.length&&(new Set(a.v).size!==4||new Set(b.v).size!==4||sh.length!==2||!a.ids.some(x=>b.ids.includes(x))))return}
record.caps=true;stat.caps++;
// Actual physical partial ribbon.
let PM=new Map;
function ep(q,end,other){let f=q[0],v=vtx(f,q[1]+Number(end)),a=(f%6)>>1,b=(opp(...q)[0]%6)>>1;if(other)b=3-a-b;let g=6*(f/6|0)+2*b+((v>>b)&1),k=C[g%6].indexOf(v%8),j=opp(g,mod(k-1,4))[0]===f?0:1;if(j===1&&opp(g,k)[0]!==f)throw Error('germ');return 8*g+2*k+j}
for(let i=0;i<S.length;i++)for(let j=0;j<2;j++){let a=ep(S[i],true,j),b=ep(S[rho[i]],false,j);if(a===b||PM.has(a)&&PM.get(a)!==b||PM.has(b)&&PM.get(b)!==a)return;PM.set(a,b);PM.set(b,a)}
let disks=new Map;for(let a of PM.keys()){let f=a>>3;if(!disks.has(f))disks.set(f,[]);disks.get(f).push(a)}let U2=new Set(disks.keys()),c=0,rot=new Map;while(U2.size){c++;let x=U2.values().next().value,q=[x];U2.delete(x);for(let y of q)for(let a of disks.get(y)){let z=PM.get(a)>>3;if(U2.delete(z))q.push(z)}}for(let q of disks.values()){q.sort((a,b)=>a-b);q.forEach((a,i)=>rot.set(a,q[(i+1)%q.length]))}let D=new Set(PM.keys()),b=0;while(D.size){let a=D.values().next().value,x=a;b++;do{D.delete(x);x=rot.get(PM.get(x))}while(x!==a)}
record.phys=[disks.size,PM.size/2,c,b];if(2*c-disks.size+PM.size/2-b!==0)return;record.physical=true;record.groups=groups;record.open=Array.from({length:6*cube},(_,i)=>i).filter(f=>!P.some(q=>q[0]===f));record.capsV=caps.map(q=>q.v);stat.physical++;
}
run();raw.sort((a,b)=>JSON.stringify([a.hn,a.off]).localeCompare(JSON.stringify([b.hn,b.off])));return {F,rho,tau,stat,raw};
