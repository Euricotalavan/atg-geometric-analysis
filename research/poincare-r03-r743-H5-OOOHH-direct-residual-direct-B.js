const C=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]],mod=x=>(x%4+4)%4;
let H=L.V.filter(x=>x.length>2).flat(),F=L.F.map(v=>v.map(d=>H.indexOf(d))),HF=[],HS=[];F.forEach((v,i)=>v.forEach((d,k)=>{if(d>=0){HF[d]=i;HS[d]=k}}));
let edges=[];for(let a=0;a<m.length;a++)if(a<m[a]&&l[a]===1)edges.push([HF[a],HS[a],HF[m[a]],HS[m[a]]]);let ds=F.map((_,i)=>i),root=i=>ds[i]===i?i:ds[i]=root(ds[i]);for(let [a,_,b]of edges)ds[root(a)]=root(b);let groups=Array.from(new Set(ds.map(root))).map(x=>F.map((_,i)=>i).filter(i=>root(i)===x)),S=Array(F.length).fill(-1);
function endpoints(f,k){let p=S[f],g=p>>2,i=mod(p%4+k);return[C[g][i],C[g][mod(i+1)]]}
function compatible(){for(let [a,k,b,j]of edges)if(S[a]>=0&&S[b]>=0){if(S[a]>>2===S[b]>>2)return false;let x=endpoints(a,k),y=endpoints(b,j);if(x[0]!==y[1]||x[1]!==y[0])return false}return true}
for(let Q of groups){let a=Q[0];S[a]=0;function go(i,U){if(!compatible())return false;if(i===Q.length)return true;let u=Q[i];for(let f=0;f<6;f++)if(!(U>>f&1))for(let k=0;k<4;k++){S[u]=4*f+k;if(go(i+1,U|1<<f))return true;S[u]=-1}return false}
if(!go(1,1))return false;for(let u of Q)S[u]=-1}
return true;