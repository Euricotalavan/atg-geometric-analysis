// R719 independent B: Birkhoff permutation sums, native port coordinates, DSU, induced cube canonical graph fingerprints,
// analytic partial physical predecessor, archive per-phase flags.
function run(){
 function DS(n){let p=Int16Array.from({length:n},(_,i)=>i);function root(x){while(x!==p[x]){p[x]=p[p[x]];x=p[x]}return x}return{join(x,y){p[root(x)]=root(y)},root,groups(){let g=new Map;for(let i=0;i<n;i++){let k=root(i);if(!g.has(k))g.set(k,[]);g.get(k).push(i)}return [...g.values()].sort((a,b)=>a[0]-b[0])}}}
 const permutations=[];function perm(a,b){if(!b.length){permutations.push(a);return}for(let i=0;i<b.length;i++)perm(a.concat(b[i]),b.slice(0,i).concat(b.slice(i+1)))}perm([],[0,1,2,3]);
 const matSet=new Set;for(let a of permutations)for(let b of permutations)for(let c of permutations){let z=new Uint8Array(16);for(let i=0;i<4;i++){z[4*i+a[i]]++;z[4*i+b[i]]++;z[4*i+c[i]]++}matSet.add(Array.from(z).join(''))}
 const M=[...matSet].sort().map(s=>Array.from(s,Number));
 const V=x=>x/3|0,K=x=>x%3,N=(v,k)=>3*v+k,H=(v,k,s)=>6*v+2*k+s,W=x=>x/6|0,A=x=>x%6>>1,B=x=>x&1,pop=x=>(x&1)+(x>>1&1)+(x>>2&1);
 function trav(n,step,act){let used=new Uint8Array(n),R=[];for(let x of act)if(!used[x]){let q=x,F=[];do{if(used[q])throw Error("not permutation");used[q]=1;F.push(q);q=step(q)}while(q!==x);R.push(F)}return R}
 const norm=f=>{let i=f.indexOf(Math.min(...f));return f.slice(i).concat(f.slice(0,i)).join(',')};
 const rules=[[12,["2|1:6","2|1:6","4|0:2,2,4,4"]],[22,["2|1:6","6|0:2,2,4,4,6"]],[40,["4|0:2,2,4,4","4|1:6,6"]],[50,["8|0:2,2,4,4,6,6"]]],shapes=new Map(rules.map(([id,L])=>[L.slice().sort().join(';'),id]));
 const allowedSizes=new Set(rules.map(([id,L])=>L.map(z=>parseInt(z)).sort((a,b)=>a-b).join(',')));
 const init=()=>({ribbon:0,phases:0,up:0,planar:0,closed:0,leaf:0,mark:0,mirror:0}),C={matrix:M.length,rotations:0,rows:Object.fromEntries(rules.map(([id])=>[id,init()]))},registry=[],passing=[],diag={};
 // Canonical undirected simple graph fingerprints by degree-respecting vertex permutations.
 // Enumerate all actual induced subgraphs of full ordinary cube (no graph embedding search against each partial input).
 const cache=new Map;
 function fingerprint(adj){let n=adj.length,raw=n+":"+adj.flat().join('');if(cache.has(raw))return cache.get(raw);
  let deg=adj.map(a=>a.reduce((s,x)=>s+x,0)),order=deg.slice().sort((a,b)=>a-b),used=new Uint8Array(n),p=[],best=null;
  function rec(i){if(i===n){let z="";for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)z+=adj[p[a]][p[b]];if(best===null||z<best)best=z;return}for(let j=0;j<n;j++)if(!used[j]&&deg[j]===order[i]){used[j]=1;p.push(j);rec(i+1);p.pop();used[j]=0}}
  rec(0);let k=n+":"+order.join('')+":"+best;cache.set(raw,k);return k;
 }
 const cube=new Set;const bits=Array.from({length:8},(_,i)=>i);
 for(let b=1;b<256;b++){let g=bits.filter(x=>b>>x&1),a=g.map(x=>g.map(y=>[1,2,4].includes(x^y)?1:0)),d=DS(g.length);for(let i=0;i<g.length;i++)for(let j=0;j<i;j++)if(a[i][j])d.join(i,j);if(d.groups().length===1)cube.add(fingerprint(a))}
 function upper(l1){
  let ds=DS(8),mat=Array.from({length:8},()=>Array(8).fill(0));
  for(let i=0;i<24;i++)if(l1[i]>=0&&i<l1[i]){let a=V(i),b=V(l1[i]);ds.join(a,b);mat[a][b]++;if(a!==b)mat[b][a]++}
  let g=ds.groups();for(let L of g){if(L.some(v=>mat[v][v])){if(L.length>2||L.some(v=>mat[v][v]!==1)||L.length===2&&mat[L[0]][L[1]]!==1)return false}
   else {let a=L.map(x=>L.map(y=>mat[x][y]));if(a.flat().some(z=>z>1)||!cube.has(fingerprint(a)))return false}}
  return true;
 }
 const acts=Array.from({length:24},(_,i)=>i),all=Array.from({length:48},(_,i)=>i),pa=[];for(let x of all)for(let j=0;j<3;j++)if(j!==A(x))pa.push(3*x+j);
 const pp=z=>{let x=z/3|0,j=z%3,k=A(x),s=B(x),a=(j+1)%3,other=(k===a?(j+2)%3:a);return 3*H(W(x),other,k===a?1-s:s)+j};
 for(let mat of M){
  const d=DS(8),edges=[];for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<mat[4*i+j];k++){d.join(i,4+j);edges.push([i,4+j])}
  const G=d.groups();if(!allowedSizes.has(G.map(g=>g.length).sort((a,b)=>a-b).join(',')))continue;
  const port=Array.from({length:8},()=>[]);for(let e=0;e<edges.length;e++){let[v,w]=edges[e];port[v].push(2*e);port[w].push(2*e+1)}
  const key=mat.join('');
  for(let bits=0;bits<256;bits++){
   C.rotations++;
   const fr=port.map((p,v)=>bits>>v&1?p:[...p].reverse()),dn=new Int8Array(24),nd=new Int8Array(24);
   for(let v=0;v<8;v++)for(let k=0;k<3;k++){let n=N(v,k),d=fr[v][k];dn[d]=n;nd[n]=d}
   const l0=Int8Array.from({length:24},(_,i)=>dn[nd[i]^1]);
   const low=trav(24,x=>{let y=l0[x];return N(V(y),(K(y)+2)%3)},acts);
   const shape=G.map(g=>{let L=low.filter(f=>g.includes(V(f[0]))).map(f=>f.length).sort((a,b)=>a-b);return g.length+"|"+(2+g.length/2-L.length)/2+":"+L.join(',')}).sort().join(';');let id=shapes.get(shape);if(!id)continue;
   let F=low.map(f=>{let p=f.map(x=>nd[x]),i=p.indexOf(Math.min(...p));return f.slice(i).concat(f.slice(0,i))}).sort((a,b)=>nd[a[0]]-nd[b[0]]);
   let P=F.map(f=>f.map(x=>N(V(x),(K(x)+2)%3))),LF=F.map(f=>norm(f.map(x=>H(V(x),K(x),0))));
   let f2=F.flatMap((f,i)=>f.length===2?[i]:[]),f4=F.flatMap((f,i)=>f.length===4?[i]:[]),f6=F.flatMap((f,i)=>f.length===6?[i]:[]);
   if([f2,f4,f6].some(x=>x.length!==2)||new Set(P.flat()).size!==24)throw Error("rim roster");
   const inc=new Map([...f2,...f6].map(i=>[LF[i],F[i].length])),mirror=new Map;
   // The residual port for the own selected-axis direction of an outgoing square side is mirrored to its
   // neighboring corner's incoming selected-axis port; keep exact native physical dart indexing.
   for(let i of f4)for(let j=0;j<4;j++){let x=F[i][j],y=F[i][(j+1)%4],a=3*H(V(x),K(P[i][j]),1)+K(x),b=3*H(V(y),K(P[i][(j+1)%4]),1)+K(l0[x]);if(mirror.has(a)||mirror.has(b)||a===b)throw Error("mirror distinctness");mirror.set(a,b);mirror.set(b,a)}
   const ports=[...mirror.keys()],c=C.rows[id],flags=[];if(ports.length!==16)throw Error("port total");c.ribbon++;
   for(let phase=0;phase<24;phase++){
    let s2=phase/12|0,rv=(phase%12)/6|0,s6=phase%6;
    let l1=new Int8Array(24).fill(-1);for(let [g,r,k] of [[f2,0,s2],[f6,rv,s6]]){let [i,j]=g,L=F[i].length;for(let a=0;a<L;a++){let x=P[i][a],y=P[j][(k+(r?L-a:a))%L];l1[x]=y;l1[y]=x}}
    c.phases++;if(!upper(l1)){flags.push(0);continue}c.up++;
    let mm=Int8Array.from(all,x=>{let y=(B(x)?l1:l0)[N(W(x),A(x))];return y<0?-1:H(V(y),K(y),B(x))}),pm=new Int16Array(144).fill(-1),d=DS(24),ec=0;
    for(let z of pa){let x=z/3|0,j=z%3,y=mm[x];if(y<0)continue;let j2=(A(y)+(j===(A(x)+1)%3?2:1))%3,w=3*y+j2;pm[z]=w;d.join(3*W(x)+j,3*W(y)+j2)}
    const PC=d.groups(),which=new Int8Array(24);PC.forEach((g,i)=>g.forEach(x=>which[x]=i));const g=PC.map(x=>({n:x.length,e:0,r:0,marks:0,I:[],ports:0}));
    for(let z of pa)if(pm[z]>=0&&z<pm[z])g[which[3*W(z/3|0)+z%3]].e++;
    let rims=[],seen=new Set,ppseen=new Set;
    for(let z0 of pa)if(pm[z0]>=0&&!seen.has(z0)){let z=z0,f=[],L=[];do{if(seen.has(z))throw Error("partial walk");seen.add(z);f.push(z);z=pp(pm[z]);while(pm[z]<0){if(ppseen.has(z))throw Error("dup port");ppseen.add(z);L.push(z);z=pp(z)}}while(z!==z0);let q=g[which[3*W(z0/3|0)+z0%3]];q.r++;q.ports+=L.length;
     if(L.length===0){let lev=f.map((z,i)=>B(z/3|0)+B(pm[f[(i+f.length-1)%f.length]]/3|0));if(lev.some(x=>x!==lev[0]))throw Error("level");let key=norm(f.map(z=>z/3|0));if(lev[0]===0&&inc.has(key))q.I.push(inc.get(key));if(lev[0]===2&&f.length===1)q.marks++;}
    }if(ports.some(x=>!ppseen.has(x)))throw Error("missed port");
    if(g.some(q=>2-q.n+q.e-q.r!==0)){flags.push(1);continue}c.planar++;
    if(g.some(q=>!q.I.length&&!q.ports)){flags.push(2);continue}c.closed++;
    let L=g.flatMap((q,i)=>q.I.includes(2)?[i]:[]);if(L.length!==2||g.some(q=>q.I.includes(2)&&q.I.length!==1)){flags.push(3);continue}c.leaf++;
    let forced=Array(g.length).fill(-1);forced[L[0]]=0;forced[L[1]]=1;for(let i=0;i<g.length;i++)if(g[i].I.includes(6))forced[i]=2;
    let choices=forced.flatMap((q,i)=>q<0?[i]:[]),markPass=0,mirrorPass=0,As=[];
    for(let a=0;a<3**choices.length;a++){let lab=forced.slice(),z=a;for(let i of choices){lab[i]=z%3;z=z/3|0}let counts=[0,0,0];for(let i=0;i<g.length;i++)counts[lab[i]]+=g[i].marks;if(counts[0]>2||counts[1]>2||counts[2]>4)continue;markPass++;
      let group=z=>which[3*W(z/3|0)+z%3],classes=new Map,ds=DS(g.length);for(let u of ports){let v=group(u),w=group(mirror.get(u)),k=3*lab[v]+lab[w];if(classes.has(k))ds.join(v,classes.get(k));else classes.set(k,v)}
      if(ds.groups().length!==3||ds.groups().some(q=>q.some(i=>lab[i]!==lab[q[0]])))continue;mirrorPass++;As.push(lab.join(''));
    }
    if(markPass)c.mark++;
    if(!mirrorPass){flags.push(markPass?5:4);if(id===40&&markPass){let k=JSON.stringify([g.map(q=>[q.n,q.I.slice().sort((a,b)=>a-b).join(','),q.marks,q.ports]).sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b))),markPass]);diag[k]=(diag[k]||0)+1}continue}
    flags.push(6);c.mirror++;passing.push([id,key,bits,phase,As])
   }
   if(flags.length!==24)throw Error("phase count");registry.push([id,key,bits,flags.join('')])
  }
 }
 return{C,registry,passing,diag,cubeFingerprints:cube.size};
}
return run();