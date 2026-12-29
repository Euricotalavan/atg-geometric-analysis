const C=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]],F=[[22,5,8,0],[4,23,1,10],[7,6,11,13],[12,2,25,15],[3,9,14,24],[16,27,20,30],[17,29,19,26],[18,31,21,28]],mod=(x,n)=>(x%n+n)%n,HF=[],HS=[];F.forEach((q,i)=>q.forEach((x,j)=>{HF[x]=i;HS[x]=j}));
let calc=function calc(p){let n=1+Math.max(...p.P.map(x=>x[0]/6|0)),cl=x=>3*((x/24)|0)+Math.log2(C[(x/4|0)%6][x%4]^C[(x/4|0)%6][(x+1)%4]),slot=i=>4*p.P[HF[i]][0]+mod(p.P[HF[i]][1]+HS[i],4);
let D=Array.from({length:3*n},(_,i)=>i),rt=x=>{while(D[x]!==x)x=D[x];return x},uni=(x,y)=>D[rt(x)]=rt(y);
let V=Array.from({length:24*n},(_,i)=>i),vr=x=>{while(V[x]!==x)x=V[x];return x},vu=(x,y)=>V[vr(x)]=vr(y);
let B=Array(24*n).fill(-1),N=Array(24*n).fill(-1),A=Array.from({length:24*n},(_,i)=>i^2);let E=[];
for(let f=0;f<6*n;f++)for(let k=0;k<4;k++){let x=4*f+k,u=C[f%6][k],v=C[f%6][(k+1)%4];for(let g=0;g<6;g++)if(g!==f%6){let j=C[g].indexOf(v);if(j>=0&&C[g][(j+1)%4]===u){let y=4*(6*(f/6|0)+g)+j;B[x]=y;vu(x,y)}}}
for(let[f,g,k]of p.E)for(let j=0;j<4;j++){let x=4*f+j,y=4*g+mod(k-j-1,4);N[x]=y;N[y]=x;vu(x,y);uni(cl(x),cl(y));if(j<2)E.push(x)}
let CS=Array(24*n).fill(-1),Ce=[];for(let i=22;i<32;i+=2){let x=slot(i),y=slot(i+1);CS[x]=y;CS[y]=x;uni(cl(x),cl(y));Ce.push(x)}
let M=new Map;for(let i=0;i<3*n;i++){let r=rt(i);if(!M.has(r))M.set(r,{axes:[],v:new Set,e:0,b:0,c:0,closed:0});M.get(r).axes.push(i);M.get(r).e+=4}for(let i=0;i<24*n;i++)M.get(rt(cl(i))).v.add(vr(i));for(let i of E)M.get(rt(cl(i))).e--;for(let i of Ce)M.get(rt(cl(i))).c++;
let br=[];for(let x=0;x<24*n;x++)if(N[x]<0){let y=B[x];while(N[y]>=0)y=B[N[y]];br[x]=y}
let G=Array.from({length:48*n},()=>[]),add=(a,b)=>{G[a].push(b);G[b].push(a)};for(let x=0;x<24*n;x++)if(N[x]<0){if(x<A[x])add(2*x,2*A[x]);let y=br[x];if(x<y)add(2*x+1,2*y+1);if(CS[x]>=0){if(x<CS[x]){add(2*x,2*CS[x]);add(2*x+1,2*CS[x]+1)}}else add(2*x,2*x+1)}
let selected=new Set(p.P.map(x=>x[0]));let seen=new Set;for(let i=0;i<G.length;i++)if(G[i].length&&!seen.has(i)){let Q=[i],open=false;seen.add(i);for(let x of Q){if(!selected.has(x/8|0))open=true;for(let y of G[x])if(!seen.has(y)){seen.add(y);Q.push(y)}}let m=M.get(rt(cl(i/2|0)));m.b++;if(!open)m.closed++}
return [...M.values()].map(x=>({axes:x.axes,F:x.axes.length,V:x.v.size,E:x.e,C:x.c,b:x.b,closed:x.closed,ch:x.axes.length+x.v.size-x.e-x.c+x.b}))
}; return input.map(p=>({id:p.phase,poly:calc(p)}));