
const C=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]],F=[[0,25,4,9],[1,7,3,24],[2,10,26,6],[5,8,27,11],[12,29,16,32],[13,31,15,28],[14,33,17,30],[18,35,22,38],[19,37,21,34],[20,39,23,36]],WF=F,mod=(x,n)=>(x%n+n)%n,V=(f,i)=>8*(f/6|0)+C[f%6][mod(i,4)];
let rho=Array.from({length:40},(_,i)=>i<24?3*(i/3|0)+(i+1)%3:i^1),pre=[],tau=[];for(let q of WF)q.forEach((x,i)=>pre[x]=q[(i+3)%4]);for(let i=0;i<40;i++)tau[i]=pre[rho[i]];
let HF=[],HS=[];for(let[f,q]of F.entries())q.forEach((i,k)=>{HF[i]=f;HS[i]=k});
let nbr=[];for(let f=0;f<6;f++)for(let i=0;i<4;i++)for(let g=0;g<6;g++)if(f!==g)for(let j=0;j<4;j++)if(V(f,i)===V(g,j+1)&&V(f,i+1)===V(g,j))nbr[4*f+i]=[g,j];const opp=(f,k)=>{let[g,j]=nbr[4*(f%6)+k];return[6*(f/6|0)+g,j]};



let A=Array(40);for(let q of F)q.forEach((x,i)=>A[x]=q[(i+2)%4]);let Ah=[];for(let i=0;i<24;i++){let x=A[i],seen=new Set;while(x>=24){if(seen.has(x))throw "A path";seen.add(x);x=A[x^1]}Ah[i]=x}if(Ah.some((x,i)=>x===i||Ah[x]!==i))throw "A match";
let pure=[],seen=new Set;for(let i=24;i<40;i++)if(!seen.has(i)){let q=[i];seen.add(i);for(let x of q)for(let y of [A[x],x^1])if(y>=24&&!seen.has(y)){seen.add(y);q.push(y)}if(q.every(x=>A[x]>=24))pure.push(q.sort((a,b)=>a-b))}
const char="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_";
function rank(M,p){let R=M.map(q=>q.map(x=>(x%p+p)%p)),r=0;for(let i=0;i<(R[0]?.length||0)&&r<R.length;i++){let j=R.findIndex((x,k)=>k>=r&&x[i]);if(j<0)continue;[R[r],R[j]]=[R[j],R[r]];let z=R[r][i]===1?1:2;R[r]=R[r].map(x=>x*z%p);for(let k=r+1;k<R.length;k++){let c=R[k][i];R[k]=R[k].map((x,j)=>(x-c*R[r][j]+p*p)%p)}r++}return r}
let hist={},out=[],surv=[];for(let z of input.representatives){let B=z.key.split("").map(x=>char.indexOf(x)%24),g=Array(24).fill(-1),sg=Array(24),q=0;for(let i=0;i<24;i++)if(g[i]<0){let Q=[i];g[i]=q;sg[i]=1;for(let x of Q)for(let y of [Ah[x],B[x]]){if(g[y]<0){g[y]=q;sg[y]=-sg[x];Q.push(y)}else if(sg[y]!==-sg[x])throw "sign"}q++}let M=Array.from({length:8},()=>Array(q).fill(0));for(let i=0;i<24;i++)M[i/3|0][g[i]]+=sg[i];let e2=rank(M,2),e3=rank(M,3),v=q+2>e2+e3,key=[q,e2,e3,v?1:0].join();hist[key]=(hist[key]||0)+1;if(!v)surv.push(z.i);out.push([z.i,g.map(x=>char[x]).join(""),sg.map(x=>x===1?1:0).join(""),e2,e3,v])}
return{Ah,pure,hist,surv,out};
