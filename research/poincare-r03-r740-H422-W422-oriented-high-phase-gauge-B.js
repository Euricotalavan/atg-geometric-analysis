
const C=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]],F=[[0,25,4,9],[1,7,3,24],[2,10,26,6],[5,8,27,11],[12,29,16,32],[13,31,15,28],[14,33,17,30],[18,35,22,38],[19,37,21,34],[20,39,23,36]],WF=F,mod=(x,n)=>(x%n+n)%n,V=(f,i)=>8*(f/6|0)+C[f%6][mod(i,4)];
let rho=Array.from({length:40},(_,i)=>i<24?3*(i/3|0)+(i+1)%3:i^1),pre=[],tau=[];for(let q of WF)q.forEach((x,i)=>pre[x]=q[(i+3)%4]);for(let i=0;i<40;i++)tau[i]=pre[rho[i]];
let HF=[],HS=[];for(let[f,q]of F.entries())q.forEach((i,k)=>{HF[i]=f;HS[i]=k});
let nbr=[];for(let f=0;f<6;f++)for(let i=0;i<4;i++)for(let g=0;g<6;g++)if(f!==g)for(let j=0;j<4;j++)if(V(f,i)===V(g,j+1)&&V(f,i+1)===V(g,j))nbr[4*f+i]=[g,j];const opp=(f,k)=>{let[g,j]=nbr[4*(f%6)+k];return[6*(f/6|0)+g,j]};


let reps=[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,2,4,5],[1,2,4,5],[0,1,4,6],[0,2,4,6],[1,2,4,6],[0,4,5,6],[4,5,6,7]];
function perms(a){if(!a.length)return[[]];return a.flatMap((x,i)=>perms(a.slice(0,i).concat(a.slice(i+1))).map(q=>[x,...q]))}
function pm(a){if(!a.length)return[[]];return a.slice(1).flatMap((v,i)=>pm(a.slice(1,i+1).concat(a.slice(i+2))).map(q=>[a[0],v,...q]))}

const char="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_",K=(m,d)=>m.map((x,i)=>char[x+(d[i]>=0?24:0)]).join("");

const nodeSlots=[[0,1,2,3],[4,5],[6,7]],slotSets=[[...Array(12).keys(),24,25,26,27],[12,13,14,15,16,17,28,29,30,31,32,33],[18,19,20,21,22,23,34,35,36,37,38,39]];
function local(a,b){let A=nodeSlots[a],B=nodeSlots[b],out=[];if(A.length!==B.length)return out;for(let pp of perms(B))for(let k=0;k<3**A.length;k++){let p=Array(40).fill(-1),z=k;for(let j=0;j<A.length;j++){let r=z%3;z=z/3|0;for(let t=0;t<3;t++)p[3*A[j]+t]=3*pp[j]+(t+r)%3}
 for(let s of slotSets[a])if(s>=24)p[s]=tau[p[tau[s]]];
 if(slotSets[a].every(i=>slotSets[b].includes(p[i])&&p[rho[i]]===rho[p[i]]&&p[tau[i]]===tau[p[i]])&&new Set(slotSets[a].map(i=>p[i])).size===slotSets[a].length)out.push(p)
}return out}
let H=local(0,0),X=local(1,1),Y=local(1,2),Z=local(2,1),W=local(2,2),G=[];
for(let h of H)for(let [L,R]of [[X,W],[Y,Z]])for(let a of L)for(let b of R)G.push(Array.from({length:40},(_,i)=>h[i]>=0?h[i]:a[i]>=0?a[i]:b[i]));
G.sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)));if(G.length!==288)throw Error("autom");
let raw=[],MapK=new Map;for(let sub of reps)for(let per of perms(sub.slice(1)))for(let rest of pm([...Array(8).keys()].filter(x=>!sub.includes(x)))){let order=[sub[0],...per,...rest];for(let a=0;a<729;a++){let off=Array(8).fill(0),z=a;for(let h of [0,1,2,3,5,7]){off[h]=z%3;z=z/3|0}
 let Q=Array.from({length:40},(_,i)=>i<24?3*order[i/3|0]+mod(i%3-off[i/3|0],3):i),m=Array(40);for(let i=0;i<40;i++)m[Q[i]]=Q[tau[i]];let mate=Array(24),dt=Array(24).fill(-1);
 for(let i=0;i<24;i++){let j=m[i];if(j<24){mate[i]=j;dt[i]=j}else mate[i]=m[j^1]}
 let k=K(mate,dt);if(!MapK.has(k))MapK.set(k,[]);MapK.get(k).push(raw.length);raw.push({order,off,mate,dt,key:k})
}}

let P=raw.map((_,i)=>i),root=x=>{while(P[x]!==x){P[x]=P[P[x]];x=P[x]}return x},union=(a,b)=>{a=root(a);b=root(b);if(a!==b)P[Math.max(a,b)]=Math.min(a,b)};
let gen=new Map;const vk=p=>p.slice(0,24).join(','),compose=(a,b)=>b.map(x=>a[x]),identity=Array.from({length:40},(_,i)=>i);
for(let sub of reps){let S=new Set(sub),gs=G.filter(p=>sub.every(v=>S.has(p[3*v]/3|0))),chosen=[],closure=[identity],known=new Set([vk(identity)]);for(let p of gs)if(!known.has(vk(p))){chosen.push(p);for(let i=0;i<closure.length;i++)for(let g of chosen){let x=compose(g,closure[i]),k=vk(x);if(!known.has(k)){known.add(k);closure.push(x)}}}
if(closure.length!==gs.length)throw "generation";gen.set(sub.join(),chosen)}
for(let i=0;i<raw.length;i++){let x=raw[i],gs=gen.get(x.order.slice(0,4).sort((a,b)=>a-b).join());if(!gs)throw "sub";for(let p of gs){let m=Array(24),d=Array(24).fill(-1);for(let v=0;v<24;v++){m[p[v]]=p[x.mate[v]];if(x.dt[v]>=0)d[p[v]]=p[x.dt[v]]}let q=MapK.get(K(m,d));if(!q)throw Error("missing");for(let j of q)union(i,j)}}
let M=new Map;for(let i=0;i<raw.length;i++){let r=root(i);if(!M.has(r))M.set(r,[]);M.get(r).push(i)}let orbits=[...M.values()],representatives=orbits.map(o=>{let i=o[0],{order,off,key}=raw[i];return{i,order,off,key}}),hist={};for(let o of orbits)hist[o.length]=(hist[o.length]||0)+1;let dup=raw.length-MapK.size;let subsetOrbits=reps.map(q=>[...new Set(G.map(p=>q.reduce((m,v)=>m|1<<(p[3*v]/3|0),0)))].sort((a,b)=>a-b));if(subsetOrbits.flat().length!==70||new Set(subsetOrbits.flat()).size!==70)throw "subset coverage";return{subsetOrbits,G,raw:raw.map(x=>x.key),orbits,representatives,hist,dup};
