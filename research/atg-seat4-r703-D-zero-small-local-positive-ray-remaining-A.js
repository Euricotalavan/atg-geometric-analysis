// R703 exact h1 local refinement on the complete no-small survivor archive (input rows)
function run(surv){
 const mats=[];
 for(let a=0;a<=3;a++)for(let b=0;b<=3-a;b++)for(let c=0;c<=3;c++)for(let d=0;d<=3-c;d++){
  const X=[a,b,3-a-b],Y=[c,d,3-c-d],Z=X.map((x,i)=>3-x-Y[i]);if(Z.some(x=>x<0))continue;const M=[X,Y,Z],adj=Array.from({length:6},()=>[]);
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(M[i][j]){adj[i].push(j+3);adj[j+3].push(i)}
  const vis=new Set([0]),Q=[0];while(Q.length)for(const y of adj[Q.pop()])if(!vis.has(y)){vis.add(y);Q.push(y)}if(vis.size===6)mats.push(M)
 }
 const rows=[],stats={};
 for(const r of surv){
  const [mi,rot,fd,fp,dir,phase]=r[0],M=mats[mi],stars=Array.from({length:6},()=>[]),v=[];
  let e=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let q=0;q<M[i][j];q++){stars[i].push(2*e);stars[j+3].push(2*e+1);v[2*e]=i;v[2*e+1]=j+3;e++}
  const sig=Array(18);for(let i=0;i<6;i++){let a=[...stars[i]];if(rot>>i&1)a.reverse();for(let j=0;j<3;j++)sig[a[j]]=a[(j+1)%3]}
  const done=new Set,ff=[];for(let x=0;x<18;x++)if(!done.has(x)){let f=[],d=x;do{done.add(d);f.push(d);d=sig[d^1]}while(d!==x);ff.push(f)}
  const F=ff.find(f=>f.length===10),G=ff.filter(f=>f.length===4),fo=[0,1,5,6,7,1,0,2,3,4],T=Array(18);
  F.forEach((d,k)=>T[d]=fo[(fd*(k-fp)%10+10)%10]);G[0].forEach((d,k)=>T[d]=8+k);G[1].forEach((d,k)=>T[d]=8+((dir*(k-phase)%4+4)%4));
  const bands=new Map;for(const f of ff)for(let j=0;j<f.length;j++){const a=f[j],b=f[(j+1)%f.length],key=[T[a],T[b]].sort((x,y)=>x-y).join(",");if(!bands.has(key))bands.set(key,[]);bands.get(key).push(v[b])}
  const ext=[];for(let q of [[0,2,3,4],[1,5,6,7]])for(let j=0;j<4;j++){const k=[q[(j+3)%4],q[j]].sort((a,b)=>a-b).join(",");if(bands.get(k).length!==1)throw Error("external");ext.push(bands.get(k)[0])}
  const intern=[...bands.values()].filter(x=>x.length===2).map(a=>[...a].sort((x,y)=>x-y)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);if(intern.length!==5)throw Error("internal five edges");
  const adj=Array.from({length:6},()=>[]);for(let [a,b] of intern){adj[a].push(b);adj[b].push(a)}
  let loops=intern.filter(([a,b])=>a===b).map(([a])=>a),type;
  if(loops.length===0){
   if(intern.some(([a,b],j)=>j&&a===intern[j-1][0]&&b===intern[j-1][1]))type="parallel";
   else {let vis=new Set([0]),Q=[0];while(Q.length)for(const y of adj[Q.pop()])if(!vis.has(y)){vis.add(y);Q.push(y)}if(vis.size!==6)throw Error("tree");type="six-tree"}
  }else {if(loops.length!==2)throw Error("two loops");const x=intern.find(([a,b])=>a!==b&&loops.includes(a)&&loops.includes(b));if(!x||loops.some(v=>ext.includes(v)))throw Error("closed marked pair");type="marked-pair"}
  const R=new Set([0,1,...r[1],...r[2]]),left=[];for(let a=2;a<r[4].length;a++)if(!R.has(a)){const C=[],Q=[a];R.add(a);while(Q.length){const x=Q.pop();C.push(x);for(const y of r[4][x])if(!R.has(y)){R.add(y);Q.push(y)}}left.push([C.filter(x=>x<8).sort((a,b)=>a-b),C.length])}
  left.sort((a,b)=>(a[0][0]??-1)-(b[0][0]??-1));
  let pairs=[];
  if(type==="marked-pair"){
   const xx=intern.filter(([a,b])=>!loops.includes(a)&&!loops.includes(b));if(xx.length!==2||left.length!==4||left[0][0].length||left[0][1]!==1)throw Error("marked branch normal profile");
   for(let q of xx){let g=ext.slice(0,4).flatMap((v,j)=>q.includes(v)?[j]:[]),h=ext.slice(4).flatMap((v,j)=>q.includes(v)?[j]:[]);if(g.length!==2||h.length!==2||g[1]-g[0]!==2||h[1]-h[0]!==2||g[0]===h[0])throw Error("opposite complementary corner pairs");pairs.push([q,g,h]);}
   for(let j=0;j<3;j++)if(JSON.stringify(left[j+1][0])!==JSON.stringify([2+j,5+j])||left[j+1][1]!==[2,3,2][j])throw Error("specific local paths");
  }
  stats[type]=(stats[type]||0)+1;rows.push([r[0],intern,ext,left,type,pairs])
 }
 return {stats,rows}
}
return run(surv);