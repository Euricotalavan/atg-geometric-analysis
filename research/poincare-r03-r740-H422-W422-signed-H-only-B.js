
const C=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]],F=[[0,25,4,9],[1,7,3,24],[2,10,26,6],[5,8,27,11],[12,29,16,32],[13,31,15,28],[14,33,17,30],[18,35,22,38],[19,37,21,34],[20,39,23,36]],WF=F,mod=(x,n)=>(x%n+n)%n,V=(f,i)=>8*(f/6|0)+C[f%6][mod(i,4)];
let rho=Array.from({length:40},(_,i)=>i<24?3*(i/3|0)+(i+1)%3:i^1),pre=[],tau=[];for(let q of WF)q.forEach((x,i)=>pre[x]=q[(i+3)%4]);for(let i=0;i<40;i++)tau[i]=pre[rho[i]];
let HF=[],HS=[];for(let[f,q]of F.entries())q.forEach((i,k)=>{HF[i]=f;HS[i]=k});
let nbr=[];for(let f=0;f<6;f++)for(let i=0;i<4;i++)for(let g=0;g<6;g++)if(f!==g)for(let j=0;j<4;j++)if(V(f,i)===V(g,j+1)&&V(f,i+1)===V(g,j))nbr[4*f+i]=[g,j];const opp=(f,k)=>{let[g,j]=nbr[4*(f%6)+k];return[6*(f/6|0)+g,j]};



let O=Array(40),adj=Array.from({length:40},()=>[]);for(let face of F)for(let k=0;k<2;k++){let a=face[k],b=face[k+2];O[a]=b;O[b]=a}for(let i=24;i<40;i+=2){adj[i].push(i^1);adj[i^1].push(i)}for(let i=0;i<40;i++)adj[i].push(O[i]);
let seen=new Set,Ah=Array(24),pure=[];for(let i=0;i<40;i++)if(!seen.has(i)){let q=[i];seen.add(i);for(let x of q)for(let y of adj[x])if(!seen.has(y)){seen.add(y);q.push(y)}let h=q.filter(x=>x<24);if(!h.length)pure.push(q.sort((a,b)=>a-b));else {if(h.length!==2)throw Error("A");Ah[h[0]]=h[1];Ah[h[1]]=h[0]}}
const char="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_";
function rank(M,p){let Q=M.map(q=>q.map(x=>(x%p+p)%p)),t=0;for(let c=Q[0].length-1;c>=0;c--){let j=-1;for(let i=t;i<Q.length;i++)if(Q[i][c]){j=i;break}if(j<0)continue;[Q[j],Q[t]]=[Q[t],Q[j]];for(let i=t+1;i<Q.length;i++)if(Q[i][c]){let a=Q[t][c],b=Q[i][c];Q[i]=Q[i].map((x,k)=>(a*x-b*Q[t][k]+p*p)%p)}t++}return t}
let hist={},out=[],surv=[];for(let z of input.representatives){let B=Array.from(z.key,x=>char.indexOf(x)%24),g=Array(24).fill(-1),sg=Array(24).fill(0),q=0;for(let i=0;i<24;i++)if(g[i]<0){let x=i,c=1;do{if(g[x]>=0)throw "cycle";g[x]=q;sg[x]=1;let y=Ah[x];if(g[y]>=0)throw "alternation";g[y]=q;sg[y]=-1;x=B[y];c++;if(c>24)throw "long"}while(x!==i);q++}let M=Array.from({length:8},(_,i)=>Array.from({length:q},(_,j)=>[0,1,2].reduce((s,k)=>s+(g[3*i+k]===j?sg[3*i+k]:0),0)));let e2=rank(M,2),e3=rank(M,3),v=q+2>e2+e3,key=[q,e2,e3,v?1:0].join();hist[key]=(hist[key]||0)+1;if(!v)surv.push(z.i);out.push([z.i,g.map(x=>char[x]).join(""),sg.map(x=>x===1?1:0).join(""),e2,e3,v])}
return{Ah,pure,hist,surv,out};
