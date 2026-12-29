// Full-one-cube surviving actual O4 torus cases: low mono rows and cap rows.
const C=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]],maps=R.filter(x=>x.r===6&&x.d.filter(y=>y>2).length===4&&x.d.filter(y=>y>2).every(y=>y===4)),two=R.filter(x=>x.r===4&&x.d[0]===4),L=maps.map(x=>[x]);for(let i=0;i<2;i++)for(let j=i;j<2;j++)L.push([two[i],two[j]]);
let out=[];for(let x of physical)for(let [j,z]of x.z.entries())for(let S of z.states){let src=low.find(t=>t.id===x.id&&t.part.map(a=>a.join(",")).join("|")===x.part.map(a=>a.join(",")).join("|")),reg=src.miss[j];if(x.id!==1||x.k!=="4"||S.n!==1)throw "not sole complete selected cube";let q=L[x.id][0],HF=[],HS=[];q.F.forEach((a,i)=>a.forEach((x,j)=>{HF[x]=i;HS[x]=j}));let H=q.V.filter(x=>x.length===4).flat(),lowV=q.V.filter(x=>x.length===2),side=x=>{let p=S.P[HF[x]],f=p>>2,k=(p+HS[x])%4;return [f,k,C[f%6][k],C[f%6][(k+1)%4]]},col=x=>{let [f,k]=side(x);return 2*f+k%2},rows=[];
for(let F of reg.faces.slice(0,3)){let v=0;for(let i of F){v^=1<<col(H[i]);v^=1<<col(H[reg.m[i]])}rows.push(v)}
let mono=lowV.map(([u,v])=>{let a=side(u),b=side(v);return{u,v,a,b,op:a[0]!==b[0]&&a[2]===b[3]&&a[3]===b[2]}});
if(mono.some(x=>!x.op)){out.push({id:x.id,j,S,mono,bad:"mono"});continue}
for(let {u,v}of mono)rows.push((1<<col(u))^(1<<col(v)));
let piv=new Map;for(let v of rows)while(v){let b=v&-v;if(piv.has(b))v^=piv.get(b);else{piv.set(b,v);break}}
out.push({id:x.id,j,S,mono,rows,rank:piv.size,required:7,veto:piv.size<7})}
return out;