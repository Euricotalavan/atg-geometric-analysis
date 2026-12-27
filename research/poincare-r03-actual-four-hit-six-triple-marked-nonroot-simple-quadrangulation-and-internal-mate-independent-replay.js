// Independent R654 marked simple quadrangulation replay.
// Work on all labeled matrices, no row relabeling reduction.
// Rotate (ordered cyclic neighbor list) and propagate actual four-face closures.
// Then reinsert the three marked doubled edges and the two actual pendants.
const results=[];
function run(k,x,y){
 const n=2*k,rv=Array(k).fill(4),cv=Array(k).fill(4);
 rv[0]=cv[0]=2;rv[1]=cv[1]=3;rv[x]--;cv[y]--;
 const req=Array(k).fill(0);req[0]|=1<<1;req[1]|=1;req[x]|=1<<y;
 const bits=m=>{let a=[];for(let j=0;j<k;j++)if(m>>j&1)a.push(j);return a};
 const choices=rv.map((r,i)=>Array.from({length:1<<k},(_,m)=>m).filter(m=>(m&req[i])===req[i]&&bits(m).length===r).map(bits));
 const stat={k,x,y,matrices:0,connected:0,localpass:0,rotations:0,cores:0,shapes:{},evenTracks:0,pairedMasks:0,cliques:0,parityPass:0};
 const a=[],need=cv.slice();
 function matrices(i){
  if(i===k){if(need.some(z=>z))throw Error('column');stat.matrices++;graph();return}
  for(let row of choices[i]){
   if(row.some(j=>!need[j]))continue;
   for(let j of row)need[j]--;a.push(row);
   if(need.every(z=>z<=k-i-1))matrices(i+1);
   a.pop();for(let j of row)need[j]++;
  }
 }
 function graph(){
  const adj=Array.from({length:n},()=>[]);
  for(let i=0;i<k;i++)for(let j of a[i]){adj[i].push(k+j);adj[k+j].push(i)}
  let vis=new Set([0]),q=[0];for(let i=0;i<q.length;i++)for(let b of adj[q[i]])if(!vis.has(b)){vis.add(b);q.push(b)}
  if(q.length<n)return;stat.connected++;
  function perm(w){return w.length?w.flatMap((z,i)=>perm(w.filter((_,j)=>j!==i)).map(t=>[z,...t])):[[]]}
  let opt=adj.map((w,v)=>perm(w.slice(1)).map(t=>[w[0],...t]).filter(r=>r.every((b,i)=>adj[b].some(c=>c!==v&&adj[r[(i+1)%r.length]].includes(c)))));
  if(opt.some(x=>!x.length))return;stat.localpass++;
  // For a quad u,v,w,z, successor of u at v determines w;
  // successor of v at w determines z; other two real successors must close.
  // Every partial assignment is checked against the possible local rotations
  // at all unassigned positions on such an actual four-edge region.
  const cur=Array(n).fill(null),order=Array.from({length:n},(_,i)=>i).sort((a,b)=>opt[a].length-opt[b].length);
  function has(a,b,c){return (cur[a]?[cur[a]]:opt[a]).some(r=>r[(r.indexOf(b)+1)%r.length]===c)}
  function good(v){
   for(let u of adj[v]){
    let w=cur[v][(cur[v].indexOf(u)+1)%cur[v].length],okay=false;
    for(let z of adj[w])if(z!==v&&adj[z].includes(u)&&has(w,v,z)&&has(z,w,u)&&has(u,z,v)){okay=true;break}
    if(!okay)return false;
   }
   return true;
  }
  function pick(i){
   if(i===n){stat.rotations++;restore(cur);return}
   let v=order[i];
   for(let r of opt[v]){cur[v]=r;if(order.slice(0,i+1).every(good))pick(i+1);cur[v]=null}
  }
  pick(0);
 }
 function restore(cur){
  // Edges use paired directed dart labels with exact inverse xor 1.
  const ends=[],index=Array.from({length:n},()=>Array(n).fill(-1));
  for(let u=0;u<k;u++)for(let w of cur[u]){
   let d=ends.length;ends.push(u,w);index[u][w]=d;index[w][u]=d+1;
  }
  const base=cur.map((r,u)=>r.map(w=>index[u][w]));
  const marked=[[0,k+1],[1,k],[x,k+y]];
  for(let m=0;m<8;m++){
   let dv=ends.slice(),rot=base.map(r=>r.slice()),fD=[];
   for(let i=0;i<3;i++){
    let [u,w]=marked[i],d=dv.length,o=index[u][w],plus=m>>i&1;dv.push(u,w);
    rot[u].splice(rot[u].indexOf(o)+plus,0,d);
    rot[w].splice(rot[w].indexOf(o^1)+1-plus,0,d^1);
    if(i===0)fD.push([o,d]);if(i===1)fD.push([o^1,d^1]);
   }
   for(let i=0;i<2;i++){
    let v=i===0?0:k,z=n+i,d=dv.length,[a,b]=fD[i],r=rot[v];
    let j=r.indexOf(a);if(r[(j+1)%r.length]!==b){j=r.indexOf(b);if(r[(j+1)%r.length]!==a)throw Error('fold sector')}
    dv.push(v,z);r.splice(j+1,0,d);rot[z]=[d^1];
   }
   if(rot.some((r,i)=>r.length!==(i<n?4:1)))throw Error('halfedge degrees');
   const nx=[],op=[];
   for(let r of rot)for(let i=0;i<r.length;i++){nx[r[i]]=r[(i+1)%r.length];if(r.length===4)op[r[i]]=r[(i+2)%4]}
   let seen=new Set(),fs=[];
   for(let d=0;d<dv.length;d++)if(!seen.has(d)){let f=[],j=d;do{if(seen.has(j))throw Error('face permutation');seen.add(j);f.push(j);j=nx[j^1]}while(j!==d);fs.push(f)}
   if(n+2-dv.length/2+fs.length!==2||fs.filter(f=>f.length===2).length!==1||fs.some(f=>f.length!==2&&f.length!==4))continue;
   let dig=fs.find(f=>f.length===2).map(d=>d>>1).sort((a,b)=>a-b);
   if(dig[0]!==index[x][k+y]>>1||dig[1]!==ends.length/2+2)continue;
   stat.cores++;
   let traces=[],us=new Set(),d=rot[n][0],p=[];
   while(true){if(us.has(d>>1))throw Error('P repeated edge');us.add(d>>1);let v=dv[d^1];if(v>=n){if(v!==n+1)throw Error('wrong P tip');break}p.push(v);d=op[d^1]}
   traces.push(p);
   for(let e=0;e<dv.length/2;e++)if(!us.has(e)){let d=2*e,f=[],j=d;do{if(us.has(j>>1))throw Error('circle repeated edge');us.add(j>>1);f.push(dv[j]);j=op[j^1]}while(j!==d);traces.push(f)}
   let ct=Array(n).fill(0);traces.flat().forEach(v=>ct[v]++);if(ct.some(x=>x!==2))throw Error('two visits at each physical vertex');
   let shape=[p.length,...traces.slice(1).map(t=>t.length).sort((a,b)=>a-b)].join(',');stat.shapes[shape]=(stat.shapes[shape]||0)+1;
   if(traces.slice(1).some(t=>t.length%2))continue;stat.evenTracks++;
   pairings(traces);
  }
 }
 function pairings(T){
  // Each pairing chooses a genuine closed mate among other ordered members,
  // matching each of its occurrence positions by cyclic shift and direction.
  // Unpaired closed members' actual mates are in root.
  function scan(left,links,visits){
   if(visits>18)return;
   if(!left.length){
    stat.pairedMasks++;
    const M=Array.from({length:n},()=>new Set());
    for(let [a,b] of links){if(a===b||M[a].has(b))return;M[a].add(b);M[b].add(a)}
    let groups=[],mark=Array(n).fill(-1);
    for(let a=0;a<n;a++)if(mark[a]<0){
     let Q=[a],g=groups.length;mark[a]=g;
     for(let i=0;i<Q.length;i++)for(let b of M[Q[i]])if(mark[b]<0){mark[b]=g;Q.push(b)}
     if(Q.length>3||Q.some(x=>M[x].size!==Q.length-1))return;
     groups.push(Q);
    }
    if(groups.length>6)return;stat.cliques++;
    if(groups.length<6&&!groups.some(q=>q.length===1))return;
    if(visits+groups.filter(q=>q.length===1).length+3*(6-groups.length)!==18)throw Error('visit capacity');
    for(let i=0;i<T.length;i++){
     let t=T[i].map(v=>mark[v]),n=t.length;
     for(let j=0;j<n;j++){
      if((i>0||j+1<n)&&t[j]===t[(j+1)%n])return;
      for(let h=j+1;h<n;h++)if(t[j]===t[h]&&(h-j)%2)return;
     }
    }
    stat.parityPass++;return;
   }
   let [i,...r]=left,q=T[i].length;
   scan(r,links,visits+q);
   for(let j of r)if(T[j].length===q)for(let s=0;s<q;s++)for(let d of [1,-1]){
    const pairs=T[i].map((x,a)=>[x,T[j][(s+d*a+q)%q]]);
    scan(r.filter(z=>z!==j),links.concat(pairs),visits+q);
   }
  }
  scan(T.slice(1).map((_,i)=>i+1),[],T[0].length);
 }
 matrices(0);return stat;
}
for(let k of KS)for(let x of [1,2])for(let y of [1,2])console.log(JSON.stringify(run(k,x,y)));
