// R667 exact four-extra crossing Gauss necessary signature test, all 1024 reversal masks.
const N=10,FULL=(1<<N)-1,support=[];
for(let a=0;a<N;a+=2)for(let b=1;b<N;b+=2)support.push({a,b,adj:[1,N-1].includes((a-b+N)%N)});
const bit=Array.from({length:N},()=>Array(N));let p=0;
for(let i=0;i<N;i++)for(let j=i;j<N;j++)bit[i][j]=bit[j][i]=1n<<BigInt(p++);
const outer=Array(1<<N).fill(0n);
for(let m=0;m<=FULL;m++)for(let i=0;i<N;i++)if(m>>i&1)for(let j=i;j<N;j++)if(m>>j&1)outer[m]|=bit[i][j];
const odd=x=>{let b=0;while(x){x&=x-1;b^=1}return b};
const counts={base:0,checks:0,hits:0,covered:0},survivors=[];
for(let g=0;g<=FULL;g++){
 counts.base++;
 let adj=Array(N).fill(0),omit=0n;
 for(let i=0;i<N;i++)if(g>>i&1){let j=(i+1)%N;adj[i]|=1<<j;adj[j]|=1<<i;omit|=bit[i][j]}
 let req=0n,C=0;
 for(let i=0;i<N;i++){
  if(!adj[i])C|=1<<i;
  for(let j=i;j<N;j++)if(!(i!==j&&(adj[i]>>j&1))&&odd(adj[i]&adj[j]))req|=bit[i][j];
 }
 const sig=m=>outer[m]&~omit;
 const visit=i=>{let u=1<<i,v=1<<((i+1)%N);return [u,(g>>i&1)?u|v:0,v]};
 const opts=support.map(({a,b})=>[...new Set(visit(a).flatMap(u=>visit(b).filter(v=>!(u&v)).map(v=>u^v)))].sort((a,b)=>a-b));
 const single=[];for(let i=0;i<support.length;i++)for(let m of opts[i])single.push([i,m]);
 const meet=new Map();
 for(let i=0;i<single.length;i++)for(let j=i;j<single.length;j++){
  let [s,u]=single[i],[t,v]=single[j],key=sig(u)^sig(v);
  if(!meet.has(key))meet.set(key,[]);meet.get(key).push([s,u,t,v]);
 }
 for(let k=0;k<support.length;k++)if(!support[k].adj)for(let i=0;i<opts[k].length;i++)for(let j=i;j<opts[k].length;j++){
  counts.checks++;let a=opts[k][i],b=opts[k][j],target=req^sig(a)^sig(b),cand=meet.get(target);
  if(!cand)continue;counts.hits+=cand.length;
  // A baseline isolated chord needs at least two distinct extra neighbors:
  // none permits actual empty endpoint bigon; a single neighbor fails even degree.
  const needBoth=C&~(a|b),needOne=C&(a^b);
  for(let [s,u,t,v] of cand){
   if((needBoth&~(u&v))||(needOne&~(u|v)))continue;
   counts.covered++;survivors.push([g,k,a,b,s,u,t,v]);
  }
 }
}
console.log(JSON.stringify({counts,survivors}));