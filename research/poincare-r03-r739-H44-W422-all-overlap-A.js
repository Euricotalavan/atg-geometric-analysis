
const C=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]],F=[[0,25,4,9],[1,7,3,24],[2,10,26,6],[5,8,27,11],[12,29,16,21],[13,19,15,28],[14,22,30,18],[17,20,31,23]],WF=[[0,25,4,9],[1,7,3,24],[2,10,26,6],[5,8,27,11],[12,29,16,32],[13,31,15,28],[14,33,17,30],[18,35,22,38],[19,37,21,34],[20,39,23,36]],mod=(x,n)=>(x%n+n)%n,V=(f,i)=>8*(f/6|0)+C[f%6][mod(i,4)];
let rho=Array.from({length:40},(_,i)=>i<24?3*(i/3|0)+(i+1)%3:i^1),pre=[],tau=[];for(let q of WF)q.forEach((x,i)=>pre[x]=q[(i+3)%4]);for(let i=0;i<40;i++)tau[i]=pre[rho[i]];
let HF=[],HS=[];for(let[f,q]of F.entries())q.forEach((i,k)=>{HF[i]=f;HS[i]=k});
let nbr=[];for(let f=0;f<6;f++)for(let i=0;i<4;i++)for(let g=0;g<6;g++)if(f!==g)for(let j=0;j<4;j++)if(V(f,i)===V(g,j+1)&&V(f,i+1)===V(g,j))nbr[4*f+i]=[g,j];const opp=(f,k)=>{let[g,j]=nbr[4*(f%6)+k];return[6*(f/6|0)+g,j]};

const lf=[[0,13,4,9],[1,7,3,12],[2,10,14,6],[5,8,15,11]],lr=Array(16),ls=Array(16),lp=Array(16);let st=0;for(let n of [3,3,3,3,2,2]){for(let j=0;j<n;j++){lr[st+j]=st+(j+1)%n;lp[lr[st+j]]=st+j}st+=n}for(let q of lf)q.forEach((i,k)=>ls[i]=q[(k+1)%4]);const lt=ls.map(x=>lp[x]),autom=[];if(!lt.every((x,i)=>lt[x]===i))throw Error("native mirror");
for(let i=0;i<12;i++){let p=Array(16).fill(-1),q=[[0,i]],used=new Set,ok=true;for(let[x,y]of q){if(p[x]>=0){if(p[x]!==y)ok=false;continue}if(used.has(y)){ok=false;break}p[x]=y;used.add(y);q.push([lr[x],lr[y]],[lt[x],lt[y]])}if(ok&&used.size===16)autom.push(p)}
let permutations=[];for(let a of autom)for(let b of autom)for(let sw of [0,1])permutations.push([...a.slice(0,12).map(x=>x+(sw?12:0)),...b.slice(0,12).map(x=>x+(sw?0:12))]);
let subsets=[],subsetOrbits=[];let seenMasks=new Set;for(let i=0;i<256;i++)if(i.toString(2).replace(/0/g,"").length===4&&!seenMasks.has(i)){let q=Array.from({length:8},(_,x)=>x).filter(x=>i>>x&1),orbit=[...new Set(permutations.map(p=>q.reduce((z,x)=>z|1<<(p[3*x]/3|0),0)))].sort((a,b)=>a-b);if(orbit[0]!==i)throw Error("orbit");orbit.forEach(x=>seenMasks.add(x));subsets.push(q);subsetOrbits.push(orbit)}if(seenMasks.size!==70||autom.length!==4)throw Error("gauge");

function perms(a){if(!a.length)return[[]];return a.flatMap((x,i)=>perms(a.slice(0,i).concat(a.slice(i+1))).map(q=>[x,...q]))}
function pm(a){if(!a.length)return[[]];return a.slice(1).flatMap((v,i)=>pm(a.slice(1,i+1).concat(a.slice(i+2))).map(q=>[a[0],v,...q]))}
let stat={total:0,proper:0,placementKeys:0,cachePlacements:0,placements:0,normalFit:0},cache=new Map,pass=[],H={};
function place(direct,dt){let key=JSON.stringify(direct);if(cache.has(key))return cache.get(key);stat.placementKeys++;
let A=Array.from({length:8},()=>[]),pairs=new Set;for(let[i,j]of direct){let f=HF[i],g=HF[j],k=Math.min(f,g)*8+Math.max(f,g);if(f===g||pairs.has(k)){cache.set(key,null);return null}pairs.add(k);A[f].push([g,HS[i],HS[j]]);A[g].push([f,HS[j],HS[i]])}
let P=Array(8).fill(null),used=new Map,out=[];
function valid(newly){for(let f of newly){let[a,k]=P[f];for(let i=0;i<4;i++){let[b,j]=opp(a,mod(i+k,4)),g=used.get(b);if(g===undefined)continue;let x=F[f][i],y=F[g][mod(j-P[g][1],4)];if(x<24&&y<24&&dt[x]!==y)return false}}return true}
function undo(L){for(let f of L){used.delete(P[f][0]);P[f]=null}}
function put(f,a,k){let q=[[f,a,k]],newly=[];for(let[x,b,j]of q){if(P[x]){if(P[x][0]!==b||P[x][1]!==j){undo(newly);return null}continue}if(used.has(b)){undo(newly);return null}P[x]=[b,j];used.set(b,x);newly.push(x);for(let[y,s,t]of A[x]){let[h,l]=opp(b,mod(j+s,4));q.push([y,h,mod(l-t,4)])}}if(!valid(newly)){undo(newly);return null}return newly}
function rec(c){let f=P.findIndex(x=>!x);if(f<0){let of=[],ok=[];for(let i=0;i<32;i++){let[a,k]=P[HF[i]],[g,j]=opp(a,mod(k+HS[i],4));of.push(g);ok.push(j)}out.push({P:P.map(x=>x.slice()),of,ok});return}for(let g=0;g<=c;g++)for(let h=0;h<(g===c?1:6);h++)for(let k=0;k<(g===c?1:4);k++){let q=put(f,6*g+h,k);if(q){rec(c+(g===c));undo(q)}}}rec(0);stat.cachePlacements+=out.length;cache.set(key,out);return out}
function normal(p,mate,dt){let m=new Int16Array(48).fill(-1),k=new Int8Array(48).fill(-1),S=Array(32),M=new Map,over=[];for(let f=0;f<8;f++)for(let j=0;j<4;j++){let i=F[f][j],a=p.P[f][0],b=mod(p.P[f][1]+j,4);S[i]=[a,b];M.set(4*a+b,i)}
for(let i=0;i<24;i++){let j=mate[i];if(j<i||dt[i]>=0)continue;let f=p.of[i],g=p.of[j],a=p.ok[i],b=p.ok[j],x=M.get(4*f+a),y=M.get(4*g+b);if(x!==undefined||y!==undefined){if(x===undefined||y===undefined||x<24||y<24||(x^1)!==y)return null;over.push([i,j,x,y]);continue;}let r=mod(a+b+1,4);if(f===g||m[f]>=0&&(m[f]!==g||k[f]!==r)||m[g]>=0&&(m[g]!==f||k[g]!==r))return null;m[f]=g;m[g]=f;k[f]=k[g]=r}
let E=[];for(let f=0;f<48;f++)if(m[f]>f)E.push([f,m[f],k[f]]);return {E,over}}
function test(order,off){stat.total++;let Q=Array.from({length:40},(_,i)=>i<24?3*order[i/3|0]+mod(i%3-off[i/3|0],3):i),m=Array(40);for(let i=0;i<40;i++)m[Q[i]]=Q[tau[i]];let mate=Array(24),dt=Array(24).fill(-1),direct=[];
for(let i=0;i<24;i++){let j=m[i];if(j<24){mate[i]=j;dt[i]=j;if(j>i)direct.push([i,j])}else mate[i]=m[j^1]}
let pl=place(direct,dt);if(!pl)return;stat.proper++;stat.placements+=pl.length;if(!pl.length)return;
for(let p of pl){let E=normal(p,mate,dt);if(E){stat.normalFit++;pass.push({order:order.slice(),off:off.slice(),mate,dt,direct,P:p.P,E:E.E,over:E.over});let h=String(E.over.length);H[h]=(H[h]||0)+1}}
}
for(let sub of subsets)for(let per of perms(sub.slice(1)))for(let rest of pm([...Array(8).keys()].filter(x=>!sub.includes(x)))){let order=[sub[0],...per,...rest];for(let a=0;a<729;a++){let off=Array(8).fill(0),z=a;for(let h of [0,1,2,3,5,7]){off[h]=z%3;z=z/3|0}test(order,off)}}
pass.sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)));let cacheRaw=[...cache].sort((a,b)=>a[0].localeCompare(b[0])).map(([k,v])=>[k,v===null?null:v.map(x=>x.P).sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)))]);return{stat,pass,H,autom,subsetOrbits,cacheRaw};