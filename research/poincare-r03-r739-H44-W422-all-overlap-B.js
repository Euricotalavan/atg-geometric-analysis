
const C=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]],F=[[0,25,4,9],[1,7,3,24],[2,10,26,6],[5,8,27,11],[12,29,16,21],[13,19,15,28],[14,22,30,18],[17,20,31,23]],WF=[[0,25,4,9],[1,7,3,24],[2,10,26,6],[5,8,27,11],[12,29,16,32],[13,31,15,28],[14,33,17,30],[18,35,22,38],[19,37,21,34],[20,39,23,36]],mod=(x,n)=>(x%n+n)%n,V=(f,i)=>8*(f/6|0)+C[f%6][mod(i,4)];
let rho=Array.from({length:40},(_,i)=>i<24?3*(i/3|0)+(i+1)%3:i^1),pre=[],tau=[];for(let q of WF)q.forEach((x,i)=>pre[x]=q[(i+3)%4]);for(let i=0;i<40;i++)tau[i]=pre[rho[i]];
let HF=[],HS=[];for(let[f,q]of F.entries())q.forEach((i,k)=>{HF[i]=f;HS[i]=k});
let nbr=[];for(let f=0;f<6;f++)for(let i=0;i<4;i++)for(let g=0;g<6;g++)if(f!==g)for(let j=0;j<4;j++)if(V(f,i)===V(g,j+1)&&V(f,i+1)===V(g,j))nbr[4*f+i]=[g,j];const opp=(f,k)=>{let[g,j]=nbr[4*(f%6)+k];return[6*(f/6|0)+g,j]};

const lf=[[0,13,4,9],[1,7,3,12],[2,10,14,6],[5,8,15,11]],lr=Array(16),ls=Array(16),lp=Array(16);let st=0;for(let n of [3,3,3,3,2,2]){for(let j=0;j<n;j++){lr[st+j]=st+(j+1)%n;lp[lr[st+j]]=st+j}st+=n}for(let q of lf)q.forEach((i,k)=>ls[i]=q[(k+1)%4]);const lt=ls.map(x=>lp[x]),autom=[];if(!lt.every((x,i)=>lt[x]===i))throw Error("native mirror");
autom.push(...[[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[3,4,5,0,1,2,11,9,10,7,8,6,13,12,15,14],[8,6,7,10,11,9,1,2,0,5,3,4,14,15,12,13],[10,11,9,8,6,7,4,5,3,2,0,1,15,14,13,12]]);for(let p of autom){if(new Set(p).size!==16||p.some((x,i)=>p[lr[i]]!==lr[x]||p[lt[i]]!==lt[x]))throw Error("actual named symmetry")} 
let permutations=[];for(let a of autom)for(let b of autom)for(let sw of [0,1])permutations.push([...a.slice(0,12).map(x=>x+(sw?12:0)),...b.slice(0,12).map(x=>x+(sw?0:12))]);
let subsets=[],subsetOrbits=[];let seenMasks=new Set;for(let i=0;i<256;i++)if(i.toString(2).replace(/0/g,"").length===4&&!seenMasks.has(i)){let q=Array.from({length:8},(_,x)=>x).filter(x=>i>>x&1),orbit=[...new Set(permutations.map(p=>q.reduce((z,x)=>z|1<<(p[3*x]/3|0),0)))].sort((a,b)=>a-b);if(orbit[0]!==i)throw Error("orbit");orbit.forEach(x=>seenMasks.add(x));subsets.push(q);subsetOrbits.push(orbit)}if(seenMasks.size!==70||autom.length!==4)throw Error("gauge");

function perms(a){if(!a.length)return[[]];return a.flatMap((x,i)=>perms(a.slice(0,i).concat(a.slice(i+1))).map(q=>[x,...q]))}
function pm(a){if(!a.length)return[[]];return a.slice(1).flatMap((v,i)=>pm(a.slice(1,i+1).concat(a.slice(i+2))).map(q=>[a[0],v,...q]))}
let stat={total:0,proper:0,placementKeys:0,cachePlacements:0,placements:0,normalFit:0},cache=new Map,pass=[],H={};

function place(direct,dt){let key=JSON.stringify(direct);if(cache.has(key))return cache.get(key);stat.placementKeys++;
let A=Array.from({length:8},()=>[]),pairs=new Map;for(let[i,j]of direct){let f=HF[i],g=HF[j],k=Math.min(f,g)*8+Math.max(f,g);if(f===g||pairs.has(k)){cache.set(key,null);return null}pairs.set(k,[i,j]);A[f].push(g);A[g].push(f)}
let order=[],seen=new Set;for(let x=0;x<8;x++)if(!seen.has(x)){let q=[x];seen.add(x);for(let f of q)for(let y of A[f])if(!seen.has(y)){q.push(y);seen.add(y)}order.push(...q)}
let P=Array(8).fill(null),used=new Set,out=[];
function valid(f){let[a,k]=P[f];for(let g=0;g<8;g++)if(g!==f&&P[g]){let[b,l]=P[g],req=pairs.has(Math.min(f,g)*8+Math.max(f,g)),hit=false;
if((a/6|0)===(b/6|0))for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(V(a,k+i)===V(b,l+j+1)&&V(a,k+i+1)===V(b,l+j)){hit=true;let x=F[f][i],y=F[g][j];if(x<24&&y<24&&dt[x]!==y)return false;if(req&&dt[x]!==y)return false}
if(req&&!hit)return false;}return true}
function rec(i,c){if(i===8){let of=[],ok=[];for(let h=0;h<32;h++){let [f,r]=P[HF[h]],a=V(f,r+HS[h]),b=V(f,r+HS[h]+1),q=null;for(let g=6*(f/6|0);g<6*(f/6|0)+6;g++)if(g!==f)for(let k=0;k<4;k++)if(V(g,k)===b&&V(g,k+1)===a)q=[g,k];if(!q)throw Error("real side");of.push(q[0]);ok.push(q[1])}out.push({P:P.map(x=>x.slice()),of,ok});return}
let f=order[i],force=A[f].filter(g=>P[g]).map(g=>P[g][0]/6|0);if(new Set(force).size>1)return;
for(let k=0;k<=(force.length?c-1:c);k++)if(!force.length||force[0]===k)for(let g=0;g<(k===c?1:6);g++)if(!used.has(6*k+g))for(let r=0;r<(k===c?1:4);r++){P[f]=[6*k+g,r];used.add(6*k+g);if(valid(f))rec(i+1,c+(k===c));used.delete(6*k+g);P[f]=null}}
rec(0,0);stat.cachePlacements+=out.length;cache.set(key,out);return out}

function normal(p,mate,dt){let M=new Map,normalMap=new Map,over=[];for(let f=0;f<8;f++)for(let j=0;j<4;j++)M.set(4*p.P[f][0]+mod(p.P[f][1]+j,4),F[f][j]);for(let i=0;i<24;i++){let j=mate[i];if(j<i||dt[i]>=0)continue;let f=p.of[i],g=p.of[j],a=p.ok[i],b=p.ok[j],x=M.get(4*f+a),y=M.get(4*g+b);if(x!==undefined||y!==undefined){if(x===undefined||y===undefined||x<24||y<24||(x^1)!==y)return null;over.push([i,j,x,y]);continue}if(f===g)return null;let r=-1;for(let k=0;k<4;k++)if(V(g,k-a)===V(g,b+1)&&V(g,k-a-1)===V(g,b))r=k;if(r<0)throw Error("normal endpoint");let u=4*g+r,v=4*f+r;if(normalMap.has(f)&&normalMap.get(f)!==u||normalMap.has(g)&&normalMap.get(g)!==v)return null;normalMap.set(f,u);normalMap.set(g,v)}
let E=[...normalMap].filter(([f,v])=>v/4>>0>f).map(([f,v])=>[f,v/4|0,v%4]).sort((a,b)=>a[0]-b[0]);return {E,over}}
function test(order,off){stat.total++;let Q=Array.from({length:40},(_,i)=>i<24?3*order[i/3|0]+mod(i%3-off[i/3|0],3):i),m=Array(40);for(let i=0;i<40;i++)m[Q[i]]=Q[tau[i]];let mate=Array(24),dt=Array(24).fill(-1),direct=[];
for(let i=0;i<24;i++){let j=m[i];if(j<24){mate[i]=j;dt[i]=j;if(j>i)direct.push([i,j])}else mate[i]=m[j^1]}
let pl=place(direct,dt);if(!pl)return;stat.proper++;stat.placements+=pl.length;if(!pl.length)return;
for(let p of pl){let E=normal(p,mate,dt);if(E){stat.normalFit++;pass.push({order:order.slice(),off:off.slice(),mate,dt,direct,P:p.P,E:E.E,over:E.over});let h=String(E.over.length);H[h]=(H[h]||0)+1}}
}
for(let sub of subsets)for(let per of perms(sub.slice(1)))for(let rest of pm([...Array(8).keys()].filter(x=>!sub.includes(x)))){let order=[sub[0],...per,...rest];for(let a=0;a<729;a++){let off=Array(8).fill(0),z=a;for(let h of [0,1,2,3,5,7]){off[h]=z%3;z=z/3|0}test(order,off)}}
pass.sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)));let cacheRaw=[...cache].sort((a,b)=>a[0].localeCompare(b[0])).map(([k,v])=>[k,v===null?null:v.map(x=>x.P).sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)))]);return{stat,pass,H,autom,subsetOrbits,cacheRaw};