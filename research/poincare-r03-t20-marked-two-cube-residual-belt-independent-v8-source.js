function run(){
const q=2,n=8*q+4,h=(v,k,s)=>6*v+2*k+s,V=x=>x/6|0,K=x=>x%6>>1,S=x=>x&1;
const d=(v,i,k,s)=>18*v+6*i+2*k+s,v=x=>x/18|0,i=x=>x%18/6|0,k=x=>x%6>>1,s=x=>x&1;
const L=Array.from({length:6*n},(_,i)=>i),neg=L.filter(x=>!S(x)),pos=L.filter(S),D=[];
for(let w=0;w<n;w++)for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(a!==b)for(let z=0;z<2;z++)D.push(d(w,a,b,z));
const bit=(v,k)=>v>>k&1,eps=w=>w<8*q?(bit(w,0)+bit(w,1)+bit(w,2))%2:0;
let lo=[],mi=[],hi=[],ph=[],a=[];
function rot(R,x,w){if(eps(w))x.reverse();x.forEach((z,j)=>R[z]=x[(j+x.length-1)%x.length])}
for(let w=0;w<n;w++){
 for(let j=0;j<3;j++)a[h(w,j,0)]=w<8*q?h(w^(1<<j),j,0):j===0?h(w^2,0,0):h(w^1,3-j,0);
 rot(lo,[h(w,0,0),h(w,1,0),h(w,2,0)],w);rot(hi,[h(w,0,1),h(w,1,1),h(w,2,1)],w);
 rot(mi,[h(w,0,1),h(w,2,0),h(w,1,1),h(w,0,0),h(w,2,1),h(w,1,0)],w);
 for(let j=0;j<3;j++){let b=(j+1)%3,c=(j+2)%3;rot(ph,[d(w,j,b,1),d(w,j,c,1),d(w,j,b,0),d(w,j,c,0)],w)}
}
function graph(H,alpha,R,vertex,N){
 let parent=Array.from({length:N},(_,j)=>j);function root(x){while(parent[x]!==x){parent[x]=parent[parent[x]];x=parent[x]}return x;}
 for(let x of H){let p=root(vertex(x)),q=root(vertex(alpha[x]));if(p!==q)parent[Math.max(p,q)]=Math.min(p,q);}
 let M=new Map,seenV=new Set(H.map(vertex));for(let x of seenV){let r=root(x);if(!M.has(r))M.set(r,{vs:[],es:[],faces:[]});M.get(r).vs.push(x);}
 for(let x of H)if(x<alpha[x])M.get(root(vertex(x))).es.push(x);
 const F=[],seen=new Set;for(let x of H)if(!seen.has(x)){let y=x,f=[];do{if(seen.has(y)||y===undefined)throw Error('rim');seen.add(y);f.push(y);y=R[alpha[y]]}while(x!==y);F.push(f);M.get(root(vertex(x))).faces.push(f)}
 const stats=[...M.values()].map(m=>({...m,g:(2-m.vs.length+m.es.length-m.faces.length)/2}));
 return {F,stats}
}
const lower=graph(neg,a,lo,V,n),R=lower.F.map(f=>f.map(x=>{let y=a[x],z=lo[y];return h(V(y),3-K(y)-K(z),1);}));
for(const z of R)z.unshift(z.pop());
if(R.length!==16||R.filter(f=>f.length===2).length!==2||new Set(R.flat()).size!==60)throw Error('roster');
const fixed=[[1,2],[7,8],[0,6],[5,11]],free=[3,4,9,10],res=[12,14],short=[13,15];
if(R[12].length!==4||R[14].length!==4||R[13].length!==2||R[15].length!==2)throw Error('rim registry');
function canonical(A){let q=A.indexOf(Math.min(...A));return A.slice(q).concat(A.slice(0,q)).join(',')}
const counts=Array(7).fill(0),flags=[],surv=[],pre=[];
for(let j of free)for(let l of free)if(j!==l){
 const remaining=free.filter(x=>x!==j&&x!==l),P=[...fixed,[res[0],j],[res[1],l],remaining,short];
 for(let p=0;p<128;p++){
  let phase=[0,0,0,0,p&3,p>>2&3,p>>4&3,p>>6];let idx=flags.length;counts[0]++;flags.push(0);
  for(let z=0;z<P.length;z++){let [u,w]=P[z],len=R[u].length;for(let t=0;t<len;t++){let x=R[u][t],y=R[w][(len+phase[z]-t)%len];a[x]=y;a[y]=x;}}
  const mid=graph(L,a,mi,V,n);if(mid.stats.some(m=>m.faces.some(f=>f.length!==4)||m.g!==1+m.vs.length/4))continue;counts[1]++;flags[idx]=1;
  if(mid.stats.length!==1)continue;counts[2]++;flags[idx]=2;
  const upper=graph(pos,a,hi,V,n),sig=upper.stats.map(m=>[m.vs.length,m.g,m.faces.map(f=>f.length).sort((a,b)=>a-b).join(',')].join(':')).sort().join('|');
  if(sig!=='2:0:1,1,4|2:0:1,1,4|8:0:4,4,4,4,4,4|8:0:4,4,4,4,4,4')continue;
  if(!upper.stats.some(m=>m.vs.length===2&&m.vs.includes(0)&&m.vs.includes(8))||!upper.stats.some(m=>m.vs.length===2&&m.vs.includes(4)&&m.vs.includes(12)))continue;
  if(upper.stats.filter(m=>m.vs.length===8).some(m=>m.vs.some(w=>new Set([0,1,2].map(j=>V(a[h(w,j,1)]))).size!==3)))continue;counts[3]++;flags[idx]=3;
  const ap=[];for(let x of L)if(x<a[x]){let y=a[x],j=K(x),l=K(y),f=eps(V(x))?[(j+1)%3,(j+2)%3]:[(j+2)%3,(j+1)%3],g=eps(V(y))?[(l+1)%3,(l+2)%3]:[(l+2)%3,(l+1)%3];for(let z=0;z<2;z++){let b=d(V(x),f[z],j,S(x)),c=d(V(y),g[1-z],l,S(y));ap[b]=c;ap[c]=b;}}
  const phys=graph(D,ap,ph,p=>3*v(p)+i(p),3*n),maps=[lower,mid,upper].map(G=>new Set(G.F.map(canonical))),seen=[new Set,new Set,new Set];
  let ok=true;for(let f of phys.F){let dl=f.map(x=>s(ap[x])+s(ph[ap[x]]));if(dl.some(y=>y!==dl[0])){ok=false;break}let q=dl[0],key=canonical(f.map(x=>h(v(x),k(x),s(x))));if(!maps[q].has(key)||seen[q].has(key)){ok=false;break}seen[q].add(key)}
  if(!ok||seen.some((z,j)=>z.size!==maps[j].size))continue;counts[4]++;flags[idx]=4;
  pre.push({idx,P,phase,h0:lower.F,h1:upper.F,mid:mid.F,physicalRims:phys.F,positiveMates:pos.map(x=>a[x]),upper:upper.stats.map(m=>[m.vs,m.es.length,m.faces.map(f=>f.length),m.g]),physical:phys.stats.map(m=>[m.vs,m.es.length,m.faces.map(f=>f.length),m.g])});
  if(phys.stats.some(m=>m.g!==0))continue;counts[5]++;flags[idx]=5;
  if(phys.stats.length!==2||phys.stats.some(m=>m.faces.filter(f=>f.length===1).length!==2||m.faces.filter(f=>f.length===2).length!==1))continue;counts[6]++;flags[idx]=6;
  surv.push({idx,P,phase,upper:upper.stats.map(m=>[m.vs,m.es.length,m.faces.map(f=>f.length),m.g]),physical:phys.stats.map(m=>[m.vs,m.es.length,m.faces.map(f=>f.length),m.g]),h0:lower.F,h1:upper.F,mid:mid.F,physical:phys.F});
 }
}
return {R,counts,flags:flags.join(''),pre,surv}
}return run()