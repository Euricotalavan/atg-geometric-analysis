return (()=>{const perms=a=>a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(y=>[x,...y])):[[]];let out=[];const sign=(i,j,k)=>((i>j?1:0)+(i>k?1:0)+(j>k?1:0))%2?-1:1;
for(let k=0;k<=6;k++){let l=6-k,stat={k,all:0,conn:0,plane:0,big:0,ribbon:0,pureFree:0,signed:0,rows:[]};
for(let sr=0;sr<2;sr++)for(let sc=0;sc<2;sc++){if(k?sr!==0:sc!==0)continue;
let ids=[...Array.from({length:k},(_,i)=>(sr+i)%2),...Array.from({length:l},(_,i)=>(sc+i)%2)];if(ids.filter(x=>x===0).length!==3)continue;
let rc=k?[1-sr,1-ids[k-1]]:[sr,1-sr],cc=l?[1-sc,1-ids[5]]:[sc,1-sc],col=[...rc,...cc];
let ords=perms([7,8,9]).map(p=>[6,...p]).filter(o=>o.every((v,i)=>col[v-6]!==col[o[(i+1)%4]-6]));
let count=[0,0],pair=[[0,1],[0,2],[1,2]],events=ids.map(x=>pair[count[x]++].map(z=>z+3*x));
for(let bits=0;bits<64;bits++){let tracks=[[6],[10],[8],[13]];for(let j=0;j<6;j++){let [a,b]=events[j];if(bits>>j&1)[a,b]=[b,a];let t=j<k?0:2;tracks[t].push(a);tracks[t+1].push(b)}tracks[0].push(7);tracks[1].push(11);tracks[2].push(12);tracks[3].push(9);
for(let order of ords){let adj=Array.from({length:14},()=>[]),lines=Array.from({length:6},()=>[]),edges=[];let edge=(a,b)=>{let d=2*edges.length;edges.push([a,b]);adj[a].push(d);adj[b].push(d+1);return d};
for(let ti=0;ti<4;ti++){let tr=tracks[ti],es=[];for(let i=0;i<tr.length-1;i++)es.push(edge(tr[i],tr[i+1]));for(let i=1;i<tr.length-1;i++)lines[tr[i]].push({inc:es[i-1]^1,out:es[i],other:tracks[ti^1][i],type:ti>>1,eta:ti%2?-1:1})}
let leg=adj.slice(6,10).map(a=>a[0]),R=order.map((a,i)=>edge(a,order[(i+1)%4]));let seen=new Set([6]),stack=[6];while(stack.length){let v=stack.pop();for(let d of adj[v]){let w=edges[d>>1][1-d%2];if(!seen.has(w)){seen.add(w);stack.push(w)}}}stat.all+=64;if(seen.size!==14)continue;stat.conn+=64;
for(let rot=0;rot<64;rot++){let rho=[];let set=xs=>xs.forEach((x,i)=>rho[x]=xs[(i+1)%xs.length]);for(let v=0;v<6;v++){let [a,b]=lines[v];set(rot>>v&1?[a.inc,b.out,a.out,b.inc]:[a.inc,b.inc,a.out,b.out])}
for(let i=0;i<4;i++)set([R[(i+3)%4]^1,R[i],leg[order[i]-6]]);for(let v=10;v<14;v++)set(adj[v]);
let used=new Set(),faces=[];for(let d=0;d<40;d++)if(!used.has(d)){let f=[],x=d;while(!used.has(x)){used.add(x);f.push(x);x=rho[x^1]}if(x!==d)throw Error();faces.push(f)}
if(faces.length!==8)continue;let outer=faces.find(f=>f.includes(R[0]));if(outer.length!==4||!R.every(d=>outer.includes(d)))throw Error();stat.plane++;
let fs=faces.filter(f=>f!==outer).map(f=>f.map(d=>edges[d>>1][d%2])),big=fs.some(f=>f.length===2&&f.every(v=>v<6)),rib=fs.some(f=>f.length===2&&f.every(v=>v>=6&&v<10));if(big)stat.big++;if(rib)stat.ribbon++;if(big||rib)continue;stat.pureFree++;
let normal=[];for(let s of [-1,1]){let a=lines.map(([u,w],i)=>(rot>>i&1?-1:1)*u.eta*w.eta*(u.type===0?s:1)*(w.type===0?s:1)*sign(i,u.other,w.other));normal.push(a);if(a.slice(0,3).every(x=>x===a[0])&&a.slice(3).every(x=>x===a[3]))stat.signed++}
stat.rows.push({sr,sc,bits,order,rot,tracks,fs,normal});
}
}}}out.push(stat)}return out})()