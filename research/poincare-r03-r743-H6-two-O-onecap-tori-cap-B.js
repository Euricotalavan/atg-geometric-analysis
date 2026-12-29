const C=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]],mod=x=>(x%4+4)%4;
function fit(A,P,z){let edge=new Map,slot=[],inv=Array(48).fill(-1),other=Array(48).fill(-1);for(let f=0;f<12;f++)for(let k=0;k<4;k++){let key=(f/6|0)+":"+[C[f%6][k],C[f%6][(k+1)%4]].sort().join(",");if(edge.has(key)){let v=edge.get(key);other[v]=4*f+k;other[4*f+k]=v}else edge.set(key,4*f+k)}
A.F.forEach((q,f)=>q.forEach((x,k)=>{let a=4*P[f][0]+mod(P[f][1]+k);inv[a]=x;slot[x]=a}));let N=Array(12).fill(-1),shift=Array(12).fill(-1),owner=Array(24).fill(-1),over=[],diag=[];
for(let i=0;i<20;i++){let j=z.m[i];if(i>=j)continue;let a=other[slot[i]],b=other[slot[j]],x=inv[a],y=inv[b],f=a/4|0,g=b/4|0,k=mod(a%4+b%4+1),aa=[f,a%4],bb=[g,b%4];if(z.d[i]){if(x!==j||y!==i)return{bad:"direct",i,j,a:aa,b:bb,x,y};continue}
if(x>=0||y>=0){if(x<20||y<20||(x^1)!==y||owner[x]>=0||owner[y]>=0)return{bad:"overlap",i,j,x,y};owner[x]=i;owner[y]=j;over.push([i,j,x,y]);continue}
if(f===g)return{bad:"self",i,j,a:aa,b:bb};
if(N[f]>=0&&(N[f]!==g||shift[f]!==k))return{bad:"mate-conflict",i,j,a:aa,b:bb,old:[N[f],shift[f]]};
if(N[g]>=0&&(N[g]!==f||shift[g]!==k))return{bad:"mate-conflict",i,j,a:aa,b:bb,old:[N[g],shift[g]]};
N[f]=g;N[g]=f;shift[f]=k;shift[g]=k;diag.push([i,j,aa,bb,k])}
let E=[];for(let i=0;i<N.length;i++)if(N[i]>i)E.push([i,N[i],shift[i]]);return{bad:"",E,over,diag}}
return rows.map(z=>({id:z.i,...fit(A,P,z)}))