function run(){
const n=16, h=(v,k,s)=>6*v+2*k+s,V=x=>x/6|0,K=x=>x%6>>1,S=x=>x&1;
const d=(v,i,k,s)=>18*v+6*i+2*k+s,v=x=>x/18|0,i=x=>x%18/6|0,k=x=>x%6>>1,s=x=>x&1;
const L=Array.from({length:6*n},(_,i)=>i),neg=L.filter(x=>!S(x)),pos=L.filter(S),D=[];
for(let w=0;w<n;w++)for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(a!==b)for(let t=0;t<2;t++)D.push(d(w,a,b,t));
const bit=(v,k)=>v>>k&1,eps=w=>(bit(w,0)+bit(w,1)+bit(w,2))%2;
let lo=[],mi=[],hi=[],ph=[],a=[];
function rot(R,x,w){if(eps(w))x.reverse();x.forEach((z,j)=>R[z]=x[(j+x.length-1)%x.length])}
for(let w=0;w<n;w++){
 for(let j=0;j<3;j++)a[h(w,j,0)]=h(w^(1<<j),j,0);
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
const lower=graph(neg,a,lo,V,n);
const R=lower.F.map(f=>f.map(x=>{let y=a[x],z=lo[y];return h(V(y),3-K(y)-K(z),1);}));
if(R.length!==12||R.some(f=>f.length!==4)||new Set(R.flat()).size!==3*n)throw Error('cube roster');
// Need the outgoing-start corner lists, not arrival corners: rotate associated list back one.
for(const z of R)z.unshift(z.pop());
const word=R.map(f=>f.map(x=>{let j=K(x),u=V(x),p=(j+1)%3,q=(j+2)%3;return eps(u)?[bit(u,p),bit(u,q)].join(''):[bit(u,q),bit(u,p)].join('')}));
if(word.some(w=>w.join(',')!=='00,10,11,01'))throw Error('canonical word '+JSON.stringify(word));
function pairs(A){if(!A.length)return [[]];let out=[];for(let j=1;j<A.length;j++)for(let p of pairs(A.slice(1).filter((_,i)=>i!==j-1)))out.push([[A[0],A[j]],...p]);return out;}
function canonical(A){let q=A.indexOf(Math.min(...A));return A.slice(q).concat(A.slice(0,q)).join(',')}
const counts=[0,0,0,0,0,0],flags=[],genusFlags=[],upperGenusFlags=[],planarRows=[],surv=[],hist={};
for(const pairing of pairs(Array.from({length:12},(_,i)=>i))){
 let idx=flags.length;counts[0]++;flags.push(0);
 for(const [j,l] of pairing)for(let u=0;u<4;u++){let x=R[j][u],y=R[l][(4-u)%4];a[x]=y;a[y]=x;}
 const mid=graph(L,a,mi,V,n);if(mid.stats.some(m=>m.faces.some(f=>f.length!==4)||m.g!==1+m.vs.length/4))continue;counts[1]++;flags[idx]=1;
 const upper=graph(pos,a,hi,V,n),ap=[];for(let x of L)if(x<a[x]){let y=a[x],j=K(x),l=K(y),f=eps(V(x))?[(j+1)%3,(j+2)%3]:[(j+2)%3,(j+1)%3],g=eps(V(y))?[(l+1)%3,(l+2)%3]:[(l+2)%3,(l+1)%3];for(let z=0;z<2;z++){let b=d(V(x),f[z],j,S(x)),c=d(V(y),g[1-z],l,S(y));ap[b]=c;ap[c]=b;}}
 const phys=graph(D,ap,ph,p=>3*v(p)+i(p),3*n);
 const maps=[lower,mid,upper].map(G=>new Set(G.F.map(canonical))),seen=[new Set,new Set,new Set];
 let ok=true;for(let f of phys.F){let dl=f.map(x=>s(ap[x])+s(ph[ap[x]]));if(dl.some(y=>y!==dl[0])){ok=false;break;}let q=dl[0],key=canonical(f.map(x=>h(v(x),k(x),s(x))));if(!maps[q].has(key)||seen[q].has(key)){ok=false;break;}seen[q].add(key);}
 if(!ok||seen.some((z,j)=>z.size!==maps[j].size))continue;counts[2]++;flags[idx]=2;
 genusFlags.push(phys.stats.map(m=>m.g).sort((a,b)=>a-b).join('.'));upperGenusFlags.push(upper.stats.every(m=>m.g>=0&&m.g<=1)?1:0);
 if(phys.stats.some(m=>m.g!==0))continue;counts[3]++;flags[idx]=3;
 if(phys.stats.some(m=>new Set(m.vs.map(x=>bit(x/3|0,x%3))).size!==1))continue;counts[4]++;flags[idx]=4;
 const obj={idx,pairing,h0:lower.F,h1:upper.F,middle:mid.F,physical:phys.F,upper:upper.stats.map(m=>[m.vs,m.es.length,m.faces.map(f=>f.length),m.g]),physicalComps:phys.stats.map(m=>[m.vs,m.es.length,m.faces.map(f=>f.length),m.g,bit(m.vs[0]/3|0,m.vs[0]%3)]),mates:pos.map(x=>a[x])};
 planarRows.push(obj);let key=JSON.stringify([obj.upper.map(m=>[m[0].length,m[2].slice().sort((a,b)=>a-b),m[3]]).sort(),obj.physicalComps.map(m=>[m[0].length,m[3]]).sort()]);hist[key]=(hist[key]||0)+1;
 if(!upper.stats.some(m=>(m.vs.length===8||m.vs.length===12)&&m.g===0&&m.faces.every(f=>f.length>=4&&f.length%2===0)))continue; counts[5]++; flags[idx]=5; surv.push(obj);
}
return {R,word,counts,flags:flags.join(''),genusFlags:genusFlags.join('|'),upperGenusFlags:upperGenusFlags.join(''),planarRows,surv,hist}
}return run()