function run(r){
 function calc(row){
 let [phase,ps,os]=row.split(":"),tau=ps.split(".").map(Number),O=os.split(".").map(Number),N=tau.length,sig=[],off=0,capIndex=[],capPos=[];for(let j=0;j<r.spec.C.length;j++){let c=r.spec.C[j];for(let i=0;i<c.length;i++){sig.push(off+(i+1)%c.length);capIndex.push(j);capPos.push(i)}off+=c.length}
 let rho=tau.map(x=>sig[x]),vid=Array(N).fill(-1),D=[];for(let i=0;i<N;i++)if(vid[i]<0){let d=[],j=i;do{vid[j]=D.length;d.push(j);j=rho[j]}while(j!==i);D.push(d)}let o=vid[O[0]],parent=Array.from({length:6*N},(_,i)=>i),find=x=>parent[x]===x?x:parent[x]=find(parent[x]),join=(x,y)=>{x=find(x);y=find(y);if(x!==y)parent[x]=y};
 let A=(x,l)=>2*x+2*N*l,B=(x,l)=>A(x,l)+1,C=(s,k)=>4*N+s+N*k;
 let E=[];
 for(let x=0;x<N;x++)for(let l=0;l<2;l++){let y=tau[x],k=1-l;join(A(x,l),B(y,k));join(B(x,l),A(y,k));if(A(x,l)<A(y,k))E.push({ends:[A(x,l),B(x,l)],f:[2*vid[x]+l,2*vid[y]+k]})}
 for(let x=0;x<N;x++)for(let l=0;l<2;l++){let s=tau[x],k=l^(capPos[s]&1);join(B(x,l),C(s,k));join(A(rho[x],l),C(sig[s],k));E.push({ends:[B(x,l),A(rho[x],l)],f:[2*vid[x]+l,2*D.length+2*capIndex[s]+k]})}
 let sel=new Set(D.map((_,i)=>2*i));sel.add(2*o+1);sel.add(2*D.length);sel.add(2*D.length+1);
 let edges=E.filter(e=>e.f.some(f=>sel.has(f))),verts=new Set(edges.flatMap(e=>e.ends.map(find))),bound=edges.filter(e=>e.f.filter(f=>sel.has(f)).length===1);
 let chi=verts.size-edges.length+sel.size;let adj=new Map;for(let e of bound){let [x,y]=e.ends.map(find);if(!adj.has(x))adj.set(x,[]);if(!adj.has(y))adj.set(y,[]);adj.get(x).push(y);adj.get(y).push(x)}let U=new Set(adj.keys()),circs=0;while(U.size){let x=[...U][0],q=[x];U.delete(x);circs++;for(let i=0;i<q.length;i++)for(let y of adj.get(q[i]))if(U.has(y)){U.delete(y);q.push(y)}}
 let cf=new Set(sel),components=0;while(cf.size){let x=[...cf][0],q=[x];cf.delete(x);components++;for(let i=0;i<q.length;i++)for(let e of edges)if(e.f.includes(q[i]))for(let y of e.f)if(cf.has(y)){cf.delete(y);q.push(y)}}
 return {v:verts.size,e:edges.length,f:sel.size,chi,b:circs,c:components,deg:D.map(x=>x.length).sort((a,b)=>a-b),g:(2*components-circs-chi)/2,boundDeg:[...adj.values()].every(x=>x.length===2)}
 }let h={};for(let row of r.raw){let z=calc(row),k=JSON.stringify(z);h[k]=(h[k]||0)+1}return h
}return run(input)