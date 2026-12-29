// Independent endpoint-stub/cap-corner replay for the complete 576 zero-square local survivor records.
function run(surv){
 const parts=[];for(let a=0;a<=3;a++)for(let b=0;b<=3;b++)for(let c=0;c<=3;c++)if(a+b+c===3)parts.push([a,b,c]);
 function groups(n,E){const p=Array.from({length:n},(_,i)=>i),root=x=>p[x]===x?x:p[x]=root(p[x]);for(const [a,b] of E)p[root(a)]=root(b);const C={};for(let j=0;j<n;j++)(C[root(j)]??=[]).push(j);return Object.values(C)}
 const mats=[];for(const x of parts)for(const y of parts)for(const z of parts){if(x.some((a,j)=>a+y[j]+z[j]!==3))continue;let M=[x,y,z],E=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(M[i][j])E.push([i,j+3]);if(groups(6,E).length===1)mats.push(M)}
 const rows=[],stats={};
 for(const R of surv){
 const [mi,rot,fd,fp,dir,phase]=R[0],M=mats[mi],stub=Array.from({length:6},()=>[]),at=[],mate=[];
 let e=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=M[i][j];k>0;k--){stub[i].push(2*e);stub[j+3].push(2*e+1);at[2*e]=i;at[2*e+1]=j+3;mate[2*e]=2*e+1;mate[2*e+1]=2*e;e++}
 const seen=new Set,face=[];
 for(let d=0;d<18;d++)if(!seen.has(d)){const f=[];let z=d;while(!seen.has(z)){seen.add(z);f.push(z);const a=mate[z],v=at[a];z=stub[v][(stub[v].indexOf(a)+(rot>>v&1?2:1))%3]}if(z!==d)throw Error("face");face.push(f)}
 const F=face.find(x=>x.length===10),Q=face.filter(x=>x.length===4),pattern=[0,1,5,6,7,1,0,2,3,4],T=Array(18),corners={};
 for(let j=0;j<10;j++)T[F[(fp+fd*j+10)%10]]=pattern[j];for(let j=0;j<4;j++)T[Q[0][j]]=T[Q[1][(phase+dir*j+4)%4]]=8+j;
 // Actual unordered band endpoints key from each true corner on an actual lower rim.
 function k(a,b){return Math.min(a,b)*12+Math.max(a,b)}
 for(const f of face)for(let j=0;j<f.length;j++){const d=f[(j+f.length-1)%f.length],z=f[j];if(at[mate[d]]!==at[z])throw Error("corner endpoint");(corners[k(T[d],T[z])]??=[]).push(at[z])}
 const capG=[0,2,3,4],capH=[1,5,6,7];
 const ext=[];
 for(const cap of [capG,capH])for(let j=0;j<4;j++){const a=corners[k(cap[(j+3)%4],cap[j])];if(a.length!==1)throw Error("free cube corner");ext.push(a[0])}
 const E=Object.values(corners).filter(x=>x.length===2).map(x=>[Math.min(...x),Math.max(...x)]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 const comp=groups(6,E),loops=E.filter(([a,b])=>a===b).map(([a])=>a);let type;
 if(!loops.length){if(comp.length===1)type="six-tree";else {if(new Set(E.map(x=>x.join(","))).size===E.length)throw Error("not parallel");type="parallel"}}
 else{if(loops.length!==2||!comp.some(g=>g.length===2&&loops.every(x=>g.includes(x)))||loops.some(x=>ext.includes(x)))throw Error("closed marked pair");type="marked-pair"}
 const adj=R[4],excluded=new Set([0,1,...R[1],...R[2]]),res=[];
 const allEdges=[];for(let i=2;i<adj.length;i++)if(!excluded.has(i))for(const j of adj[i]){if(excluded.has(j))throw Error("residual");allEdges.push([i,j])}
 for(const C of groups(adj.length,allEdges))if(C.some(x=>!excluded.has(x))){if(C.some(x=>excluded.has(x)))throw Error("component");res.push([C.filter(x=>x<8).sort((a,b)=>a-b),C.length])}
 res.sort((a,b)=>(a[0][0]??-1)-(b[0][0]??-1));
 const pairs=[];if(type==="marked-pair")for(const u of E.filter(([a,b])=>!loops.includes(a)&&!loops.includes(b))){
  const g=[],h=[];for(let j=0;j<4;j++){if(u.includes(ext[j]))g.push(j);if(u.includes(ext[4+j]))h.push(j)}
  if(g.join(",")!=="0,2"&&g.join(",")!=="1,3"||h.join(",")!=="0,2"&&h.join(",")!=="1,3"||g[0]===h[0])throw Error("complementary opposite corners");pairs.push([u,g,h])
 }
 stats[type]=(stats[type]||0)+1;rows.push([R[0],E,ext,res,type,pairs]);
 }
 return {stats,rows}
}
return run(surv);