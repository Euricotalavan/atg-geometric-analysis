const C=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]],F=[[22,5,8,0],[4,23,1,10],[7,6,11,13],[12,2,25,15],[3,9,14,24],[16,27,20,30],[17,29,19,26],[18,31,21,28]],mod=(x,n)=>(x%n+n)%n,HF=[],HS=[];F.forEach((q,i)=>q.forEach((x,j)=>{HF[x]=i;HS[x]=j}));
function calc(p){let P=p[1],E=p[2].map(([f,[g,k]])=>[f,g,k]),n=1+Math.max(...P.map(x=>x[0]/6|0)),L=24*n,axis=x=>3*(x/24|0)+[1,2,4].indexOf(C[(x/4|0)%6][x%4]^C[(x/4|0)%6][(x+1)%4]),slot=x=>4*P[HF[x]][0]+mod(P[HF[x]][1]+HS[x],4);
let edge=new Map;for(let x=0;x<L;x++){let f=x/4|0,i=x%4,k=[C[f%6][i],C[f%6][(i+1)%4]].sort().join()+"/"+(f/6|0);if(!edge.has(k))edge.set(k,[]);edge.get(k).push(x)}let B=Array(L);for(let q of edge.values()){if(q.length!==2)throw "physical";B[q[0]]=q[1];B[q[1]]=q[0]}
let N=Array(L).fill(-1),S=Array(L).fill(-1),G=Array.from({length:3*n},()=>[]),join=(a,b)=>{a=axis(a);b=axis(b);G[a].push(b);G[b].push(a)};
for(let [f,g,k]of E)for(let j=0;j<4;j++){let a=4*f+j,b=4*g+mod(k-j-1,4);N[a]=b;N[b]=a;join(a,b)}
for(let i=22;i<32;i+=2){let a=slot(i),b=slot(i+1);S[a]=b;S[b]=a;join(a,b)}
let lab=Array(G.length).fill(-1),out=[];for(let i=0;i<G.length;i++)if(lab[i]<0){let Q=[i],r=out.length;lab[i]=r;for(let x of Q)for(let y of G[x])if(lab[y]<0){lab[y]=r;Q.push(y)}out.push({axes:Q.sort((a,b)=>a-b),F:Q.length,V:0,E:4*Q.length,C:0,b:0,closed:0})}
for(let [f,g,k]of E)for(let i=0;i<2;i++)out[lab[axis(4*f+i)]].E--;
for(let i=22;i<32;i+=2)out[lab[axis(slot(i))]].C++;
let root=x=>out[lab[axis(x)]],seen=new Set,br=Array(L).fill(-1);for(let i=0;i<L;i++)if(!seen.has(i)){let Q=[i];seen.add(i);for(let x of Q)for(let y of [B[x],N[x]])if(y>=0&&!seen.has(y)){seen.add(y);Q.push(y)}root(i).V++;let o=Q.filter(x=>N[x]<0);if(o.length!==0&&o.length!==2)throw "vertex link";if(o.length){br[o[0]]=o[1];br[o[1]]=o[0]}}
let selected=new Set(P.map(x=>x[0])),vis=new Set;function walk(x){let i=x/2|0,t=x%2;if(t===0)return 2*(i^2);return 2*br[i]+1}function cross(x){let i=x/2|0;return S[i]>=0?2*S[i]+x%2:x^1}
for(let i=0;i<2*L;i++)if(N[i/2|0]<0&&!vis.has(i)){let x=i,open=false;do{let y=walk(x);vis.add(x);vis.add(y);if(!selected.has(x/8|0)||!selected.has(y/8|0))open=true;x=cross(y)}while(x!==i);let r=root(i/2|0);r.b++;if(!open)r.closed++}
return out.map(x=>({...x,ch:x.F+x.V-x.E-x.C+x.b}))}
return input.map(p=>({id:p[0],poly:calc(p)}));