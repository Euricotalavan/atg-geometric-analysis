// Actual alternating strip register A: outside encounter permutations + Catalan interval pairing.
return (function(){
const perm=a=>a.length?a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(y=>[x,...y])):[[]];
const match=a=>{if(!a.length)return [[]];let out=[];for(let k=1;k<a.length;k+=2)for(let x of match(a.slice(1,k)))for(let y of match(a.slice(k+1)))out.push([[a[0],a[k]],...x,...y]);return out};
const comp=(a,b)=>b.map(v=>a[v]),inv=a=>a.map((_,i)=>a.indexOf(i)),id=[0,1,2],xx=[1,0,2],yy=[0,2,1];
return [4,5].map(m=>{
let n=2*m,order=[...Array(n)].map((_,i)=>2*i).concat([...Array(n)].map((_,i)=>2*(n-1-i)+1)),at=x=>order.indexOf(x);
let local=match(order).map(pp=>({pp,cost:pp.filter(([a,b])=>a%2!==b%2).length,loc:Object.fromEntries(pp.flatMap(([a,b])=>[[a,b],[b,a]]))}));
let ts=[...Array(n)].map((_,i)=>i%2?yy:xx),sigma=[];for(let i=0;i<n;i++)sigma.push(comp(ts[i],i?sigma[i-1]:id));
let link=(u,v)=>comp(sigma[v>>1],inv(sigma[u>>1]));
let alt=(a,b,c,d)=>{let [l,r]=[at(a),at(b)].sort((x,y)=>x-y);return (at(c)>l&&at(c)<r)!=(at(d)>l&&at(d)<r)};
let rows=[];
for(let a of perm([...Array(m)].map((_,i)=>2*i)).filter(a=>a[0]<a.at(-1)))for(let b of perm([...Array(m)].map((_,i)=>2*i+1)).filter(a=>a[0]<a.at(-1)))for(let mask=0;mask<(1<<n);mask++){
let ins=[...Array(n)].map((_,i)=>2*i+((mask>>i)&1)),pairs=[],ends=[];
for(let ord of [a,b]){ends.push([ins[ord[0]],ins[ord.at(-1)]^1]);for(let k=0;k<m-1;k++)pairs.push([ins[ord[k]]^1,ins[ord[k+1]]])}
if(pairs.some(([x,y],i)=>pairs.slice(i+1).some(([u,v])=>alt(x,y,u,v))))continue;
let ext=Object.fromEntries(pairs.flatMap(([a,b])=>[[a,b],[b,a]])),out=[],min=Infinity,count=0;
for(let {pp,cost,loc} of local){
let seen=new Set(),ok=true,paths=[];
for(let k of [0,1]){
let u=ends[k][0],label=k===0?2:0,path=[u],fin=-1;
while(1){if(seen.has(u)){ok=false;break}seen.add(u);let v=loc[u];if(seen.has(v)){ok=false;break}seen.add(v);label=link(u,v)[label];path.push(v);if(ext[v]===undefined){fin=v;break}u=ext[v];if(u%2===v%2)label=ts[u>>1][label];path.push(u)}
if(!ok||fin!==ends[k][1]||label!==(k===0?2:0)){ok=false;break}paths.push(path)}
if(ok&&seen.size===2*n){count++;if(cost<min){min=cost;out=[{cost,pp,paths}]}}}
let best=Math.min(...out.map(q=>q.cost));rows.push({a,b,mask,ends,pairs,best,count,out})}
return {m,local:local.length,rows};
})})()