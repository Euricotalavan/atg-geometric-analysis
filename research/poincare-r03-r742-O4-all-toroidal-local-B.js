// Independent local torus decoder: enumerate pairings as lists of paired dart names; test cap successor by orbit deletion and connectedness by partition merges.
const out=[];
for(let k=1;k<=4;k++){const N=4*k,M=Array(N),rows=[];let total=0;
function visit(free){if(free.length){let x=free[0];for(let j=1;j<free.length;j++){let y=free[j];M[x]=y;M[y]=x;visit(free.slice(1,j).concat(free.slice(j+1)))}return}
total++;let unused=new Set(Array.from({length:N},(_,i)=>i)),F=[];while(unused.size){let x=unused.values().next().value,y=x,q=[];do{if(!unused.delete(y))throw "nonpermutation";q.push(y);let z=M[y];y=4*Math.floor(z/4)+(z+1)%4;if(q.length>4)return}while(y!==x);if(q.length!==4)return;F.push(q)}
let groups=Array.from({length:k},(_,i)=>i);for(let i=0;i<N;i++){let a=groups[i>>2],b=groups[M[i]>>2];groups=groups.map(t=>t===b?a:t)}if(new Set(groups).size===1)rows.push({m:M.slice(),F})}
visit(Array.from({length:N},(_,i)=>i));out.push({k,total,out:rows})}
let parts=[];function part(i,blocks){if(i===4){parts.push(blocks.map(x=>x.slice()));return}for(let j=0;j<blocks.length;j++){blocks[j].push(i);part(i+1,blocks);blocks[j].pop()}blocks.push([i]);part(i+1,blocks);blocks.pop()}part(0,[]);return{local:out,parts};