// Decode actual physical d2-to-d1 footprint incidences on the two trivial D12 phase rows.
const v=x=>x/3|0,k=x=>x%3,sl=(v,k)=>3*v+k,trans=(x,j,y)=>sl(v(y),(k(y)+3-(j-k(x)+3)%3)%3);
let tab=[];
for(let a of rows.filter(z=>z.bi)){
 let D=a.D.split(",").map(Number),M=a.rows[0].mate,ci=new Map(a.rows[0].U.flatMap((c,i)=>c.map(x=>[x[0],i]))),owner=new Map(a.native.flatMap((f,i)=>f.split(",").map(Number).map(s=>[s,i]))),adj=[];
 for(let s of D){let x=s/3|0,j=s%3,y=M[x],t=3*y+k(trans(x,j,y));if(!D.includes(t))throw Error("open D h1 side");if(s>=t)continue;let o=3-k(x)-j,p=sl(v(x),o),oo=3*x+o,p2=sl(v(y),k(trans(x,o,y))),i=ci.get(p);if(i!==ci.get(p2))throw Error("cap side");adj.push({e:Math.min(x,y),u:i,f:owner.get(oo),s:[s,t]})}
 adj.sort((a,b)=>a.u-b.u||a.e-b.e);
 let edges=a.edges,col=Array(a.native.length).fill(-1),q=[a.native.indexOf(a.D)];col[q[0]]=0;for(let x of q)for(let [j,k] of edges){let b=j===x?k:k===x?j:-1;if(b>=0&&col[b]<0){col[b]=col[x]^1;q.push(b)}}
 tab.push({key:a.key,native:a.native,D:a.native.indexOf(a.D),colors:col,adj});
}
return tab;