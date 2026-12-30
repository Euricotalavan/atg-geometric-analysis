// B. Named oriented darts, inverse rotation face walks and exact height propagation.
const choose=(n)=>[...Array(1<<n).keys()].filter(m=>m.toString(2).replace(/0/g,"").length===2);
function cycles(v){let out=[];for(let x of [1,2,3])for(let y of [1,2,3].filter(z=>z!==x)){let z=6-x-y;out.push([0,x,y,z])}return out}
// We walk the face on the same side as A's successor rule using an explicit clockwise reverse rotation.
function chart(order,s){let all=[],dual={},rotation={},incidence={};for(let i=0;i<4;i++){const labels=[0,1,2,3].map(j=>4*i+j);all.push(...labels);const rr=s[i]?[0,3,1,2]:[0,2,1,3];for(let j=0;j<4;j++)rotation[4*i+rr[j]]=4*i+rr[(j+3)%4];const a=4*i,b=4*((i+1)%4)+1,c=4*i+2,d=4*order[(order.indexOf(i)+1)%4]+3;dual[a]=b;dual[b]=a;dual[c]=d;dual[d]=c;
incidence[a]={edge:i,dir:1};incidence[b]={edge:i,dir:-1};incidence[c]={edge:4+i,dir:1};incidence[d]={edge:4+i,dir:-1}}
let face=[],where={};for(let root of all){if(root in where)continue;let v=[],x=root;do{v.push(x);where[x]=face.length;x=rotation[dual[x]]}while(x!==root);face.push(v)}
let edges=Array.from({length:8},(_,i)=>{let d=all.find(u=>incidence[u].edge===i&&incidence[u].dir===1);return [where[d],where[dual[d]]]});return {face,edges}}
function feasible(graph,target,zero,joined){const n=graph.face.length,h=Array(n).fill(null);if(zero.length)for(let i of zero)h[i]=0;else h[0]=0;
let equations=graph.edges.map(([u,v],i)=>[u,v,target[i]]);if(joined.length)equations.push([joined[0],joined[1],0]);
let change=true;while(change){change=false;for(let [u,v,t] of equations){if(h[u]!==null&&h[v]!==null){if(h[u]-h[v]!==t)return false}else if(h[u]!==null){h[v]=h[u]-t;change=true}else if(h[v]!==null){h[u]=h[v]+t;change=true}}}
return !h.includes(null)&&equations.every(([u,v,t])=>h[u]-h[v]===t)}
const diff=[-1,-1,-1,-1,1,1,1,1],a=[1,1,1,1,0,0,0,0];let stats=[0,0,0],counts={tested:[0,0],bigons:[0,0],equal:[0,0],essential:[0,0]},out=[];
for(let order of cycles())for(let mask of choose(4)){let sign=Array(4).fill(0).map((_,i)=>(mask>>i)&1),C=chart(order,sign),f=C.face,k=f.length,g=(6-k)/2;stats[g]++;if(g>1)continue;let J=g===1?[[]]:[];if(g===0)for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)J.push([i,j]);for(let ann of J){counts.tested[g]++;let disk=[...Array(k).keys()].filter(i=>!ann.includes(i)),big=disk.filter(i=>f[i].length===2);if(big.length!==2)continue;counts.bigons[g]++;if(!feasible(C,diff,big,ann))continue;counts.equal[g]++;if(feasible(C,a,[],ann))continue;counts.essential[g]++;out.push({order,sign,g,ann,big,faces:f,other:disk.filter(i=>!big.includes(i)).map(i=>f[i].length)})}}
return {stats,counts,out};