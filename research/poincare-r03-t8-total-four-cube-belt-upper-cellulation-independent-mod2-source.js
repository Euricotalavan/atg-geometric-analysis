function run(rows){
let out=[];
for(const R of rows){
 const nv=R.upper.length,ne=R.edges.length,nf=R.rims.length;
 const assert=(x,m)=>{if(!x)throw Error(m)};
 let parent=Array.from({length:nv},(_,i)=>i);function root(i){return parent[i]===i?i:parent[i]=root(parent[i]);}
 let tree=[],nt=[];for(let j=0;j<ne;j++){let [a,b]=R.edges[j],x=root(a),y=root(b);if(x!==y){parent[x]=y;tree.push(j)}else nt.push(j)}
 assert(tree.length===nv-1,'connected');
 const A=R.rims.map(r=>{
   const d=Array(nv).fill(0);let row=0n;
   for(let x of r){let j=Math.abs(x)-1,[a,b]=R.edges[j];d[a]-=Math.sign(x);d[b]+=Math.sign(x);let k=nt.indexOf(j);if(k>=0)row^=1n<<BigInt(k);}
   assert(d.every(x=>x===0),'integral boundary square');
   return row;
 });
 let B=A.slice(),cols=[];
 for(let j=0;j<nt.length;j++){
 let bit=1n<<BigInt(j),u=B.findIndex((x,k)=>k>=cols.length&&(x&bit)!==0n);
 if(u<0)continue;
 let p=cols.length;[B[p],B[u]]=[B[u],B[p]];
 for(let i=0;i<B.length;i++)if(i!==p&&(B[i]&bit))B[i]^=B[p];cols.push(j);
 }
 const free=nt.map((x,j)=>j).filter(j=>!cols.includes(j));assert(free.length===1,'rank');
 let q=1n<<BigInt(free[0]);for(let t=0;t<cols.length;t++)if((B[t]>>BigInt(free[0]))&1n)q|=1n<<BigInt(cols[t]);
 const cocycle=nt.filter((x,j)=>(q>>BigInt(j))&1n);
 assert(cocycle.length>0,'nonzero');
 assert(cocycle.every(e=>!tree.includes(e)),'tree values');
 for(const r of R.rims){let z=r.filter(x=>cocycle.includes(Math.abs(x)-1)).length;assert(z%2===0,'cocycle');}
 // Independent explicit loop with odd evaluation: choose one non-tree edge, tree return path.
 let a0=cocycle[0],[a,b]=R.edges[a0],queue=[b],seen=new Set([b]),prev={};
 for(let u=0;u<queue.length;u++){let v=queue[u];for(let e of tree){let [x,y]=R.edges[e],w=v===x?y:v===y?x:-1;if(w>=0&&!seen.has(w)){queue.push(w);seen.add(w);prev[w]=[v,v===x?e+1:-e-1];}}}
 assert(seen.has(a),'tree connected');let path=[];for(let v=a;v!==b;){let [w,e]=prev[v];path.push(e);v=w;}path.reverse();let loop=[a0+1,...path];
 assert(loop.filter(x=>cocycle.includes(Math.abs(x)-1)).length===1,'odd loop');
 for(let t=0;t<loop.length;t++){let x=loop[t],y=loop[(t+1)%loop.length];assert(R.edges[Math.abs(x)-1][x>0?1:0]===R.edges[Math.abs(y)-1][y>0?0:1],'true loop');}
 out.push({P:R.P,ms:R.ms,nv,ne,nf,tree,nt,rank:cols.length,H1mod2:free.length,cocycle,loop,rref:B.map(x=>x.toString(16))});
}
return out
}return run(rows)