
// Full marked source-square/permutation/rim census, abstract and true fixed-p HMT rows, n=0,...,4.
// No geometry is inferred from a formal tree that merely passes.
(function () {
  const permsCache = new Map([[0,[[]]]]);
  function perms(n) {
    if (permsCache.has(n)) return permsCache.get(n);
    const r=[];
    for (const p of perms(n-1)) for (let i=0;i<n;i++)
      r.push([...p.slice(0,i),n-1,...p.slice(i)]);
    permsCache.set(n,r); return r;
  }
  function centers(adj) {
    let d=adj.map(a=>a.length), leaves=d.map((v,i)=>v<=1?i:-1).filter(i=>i>=0);
    let left=d.length;
    while (left>2) {
      left-=leaves.length;
      const next=[];
      for (const i of leaves) for (const j of adj[i]) if (--d[j]===1) next.push(j);
      leaves=next;
    }
    return leaves;
  }
  function enc(adj,edgeColors,perm) {
    function root(v,p) {
      return '('+adj[v].filter(w=>w!==p)
        .map(w=>(edgeColors ? String(perm[edgeColors[v+','+w]]) : '')+root(w,v))
        .sort().join('')+')';
    }
    return centers(adj).map(v=>root(v,-1)).sort()[0];
  }
  function treesThrough(N) {
    const out=new Map([[1,[[[]]]]]);
    for (let n=2;n<=N;n++) {
      const m=new Map;
      for (const a of out.get(n-1)) for (let v=0;v<a.length;v++) {
        const b=a.map(x=>x.slice());
        b.push([v]); b[v].push(a.length);
        m.set(enc(b,null,null),b);
      }
      out.set(n,[...m.values()]);
    }
    return out;
  }
  function pairings(a) {
    if (!a.length) return [[]];
    const r=[];
    for (let i=1;i<a.length;i++)
      for (const p of pairings(a.slice(1,i).concat(a.slice(i+1))))
        r.push([[a[0],a[i]],...p]);
    return r;
  }
  function canonical(adj,pairs) {
    const edgeColors={};
    pairs.forEach((p,k)=>p.forEach(([v,w])=>{
      edgeColors[v+','+w]=k; edgeColors[w+','+v]=k;
    }));
    let best=null;
    for (const p of perms(pairs.length)) {
      const c=enc(adj,edgeColors,p);
      if (best===null || c<best) best=c;
    }
    return best;
  }
  function diagrams(trees) {
    const all=new Map;
    for (const a of trees) {
      const es=[];
      for (let v=0;v<a.length;v++) for (const w of a[v]) if (v<w) es.push([v,w]);
      for (const pp of pairings(es.map((_,i)=>i))) {
        const ps=pp.map(p=>p.map(i=>es[i]));
        const code=canonical(a,ps);
        if (!all.has(code)) all.set(code,ps);
      }
    }
    return all;
  }
  // Every reachable actual terminal-pair deletion, not merely a greedy reduction.
  function reductions(pairs) {
    const out=[], seen=new Set;
    function rec(p) {
      const key=JSON.stringify(p);
      if (seen.has(key)) return;
      seen.add(key); out.push(p);
      const deg={};
      for (const pair of p) for (const [v,w] of pair) {
        deg[v]=(deg[v]||0)+1; deg[w]=(deg[w]||0)+1;
      }
      for (let i=0;i<p.length;i++)
        if (p[i].every(([v,w])=>deg[v]===1||deg[w]===1))
          rec(p.filter((_,j)=>i!==j));
    }
    rec(pairs); return out;
  }
  function vertices(pairs) { return [...new Set(pairs.flat(2))].sort((a,b)=>a-b); }
  function parityWitness(pairs,mode) {
    if (!pairs.length) return null;
    const labels=vertices(pairs), n=labels.length;
    const ids=Object.fromEntries(labels.map((v,i)=>[v,i]));
    const ps=pairs.map(p=>p.map(e=>e.map(v=>ids[v])));
    const adj=Array.from({length:n},()=>[]);
    ps.forEach((p,k)=>p.forEach(([v,w])=>{adj[v].push([w,k]);adj[w].push([v,k]);}));
    for (let cut=0;cut<(1<<pairs.length);cut++) for (let r=0;r<2;r++) {
      const x=Array(n).fill(-1), que=[0]; x[0]=r;
      for (let h=0;h<que.length;h++) for (const [w,k] of adj[que[h]])
        if (x[w]<0) {x[w]=x[que[h]]^((cut>>k)&1); que.push(w);}
      if (que.length!==n) throw Error('not a connected tree');
      const selected=x.map((v,i)=>v?i:-1).filter(i=>i>=0);
      if (!selected.length || selected.length===n) continue;
      const edges=[], constraints=[];
      let valid=true;
      for (const p of ps) {
        const all=p.flat(), s=all.filter(v=>x[v]), u=all.filter(v=>!x[v]);
        if (s.length===0) for (let i=1;i<4;i++) constraints.push([u[0],u[i],0]);
        else if (s.length===2) {
          edges.push(s);
          const sameTrueEdge=p.some(e=>e.every(v=>x[v]));
          constraints.push([u[0],u[1],sameTrueEdge?1:0]);
        } else if (s.length===4) {
          if (mode!=='even') {valid=false; break;}
        } else throw Error('cut-bit propagation did not give even incidences');
      }
      if (!valid) continue;
      if (mode==='sphere') {
        if (edges.length!==selected.length-1) continue;
        const reach=new Set([selected[0]]);
        for (let t=0;t<n;t++) for (const [v,w] of edges)
          if (reach.has(v)||reach.has(w)) {reach.add(v);reach.add(w);}
        if (reach.size!==selected.length) continue;
      }
      const g=Array.from({length:n},()=>[]);
      for (const [v,w,b] of constraints) {g[v].push([w,b]);g[w].push([v,b]);}
      const y=Array(n).fill(-1);
      for (let v=0;v<n;v++) if (!x[v]&&y[v]<0) {
        y[v]=0; const q=[v];
        for (let h=0;h<q.length;h++) for (const[w,b]of g[q[h]]) {
          const expected=y[q[h]]^b;
          if (y[w]<0) {y[w]=expected;q.push(w);}
          else if (y[w]!==expected) return {
            selected:selected.map(i=>labels[i]),
            constraints:constraints.map(([v,w,b])=>[labels[v],labels[w],b])
          };
        }
      }
    }
    return null;
  }
  function pathPairs(s) {
    const labels=[...new Set(s)], m=new Map(labels.map(k=>[k,[]]));
    [...s].forEach((k,i)=>m.get(k).push([i,i+1]));
    return [...m.values()];
  }
  function star(n) {return Array.from({length:n},(_,i)=>[[0,2*i+1],[0,2*i+2]]);}
  function strictConsecutive(p) {
    if (!p.length) return true;
    const v=vertices(p), d=new Map(v.map(k=>[k,[]]));
    p.forEach((pair,k)=>pair.forEach(([i,j])=>{
      d.get(i).push([j,k]); d.get(j).push([i,k]);
    }));
    if (v.some(k=>d.get(k).length>2)) return false;
    let a=v.find(k=>d.get(k).length===1), prev=-1, word=[];
    while (true) {
      const edge=d.get(a).find(([b,k])=>b!==prev);
      if(!edge)break;
      word.push(edge[1]);prev=a;a=edge[0];
    }
    return word.length===2*p.length &&
      word.every((k,i)=> i%2===0 ? k===word[i+1] : true);
  }
  function canonicalPartial(pairs) {
    const vs=vertices(pairs);
    if(!vs.length)return '()';
    const ids=Object.fromEntries(vs.map((v,i)=>[v,i]));
    const ps=pairs.map(p=>p.map(e=>e.map(v=>ids[v])));
    const adj=Array.from({length:vs.length},()=>[]);
    ps.forEach(p=>p.forEach(([v,w])=>{adj[v].push(w);adj[w].push(v);}));
    return canonical(adj,ps);
  }

  // Independent multiplicity-side graph and source k=0 filters.
  // The preceding unlabelled-tree, pairing, all-reduction and parity
  // routines are reproduced from the independently checked R632 side-parity
  // census raw (same canonical representatives). New functions follow.
  function components(N,edges) {
    const adj=Array.from({length:N},()=>[]);
    edges.forEach(([a,b])=>{adj[a].push(b);adj[b].push(a)});
    const ids=Array(N).fill(-1), parts=[];
    for(let i=0;i<N;i++)if(ids[i]<0){
      let q=[i], id=parts.length;ids[i]=id;
      for(let h=0;h<q.length;h++)for(const j of adj[q[h]])if(ids[j]<0){ids[j]=id;q.push(j)}
      parts.push(q);
    }
    const ec=Array(parts.length).fill(0);
    edges.forEach(([a,b])=>{if(ids[a]!==ids[b])throw Error('bad comp');ec[ids[a]]++});
    return {ids,parts,genus:parts.map((q,i)=>1-q.length+ec[i])}
  }
  function assignLevels(pairs){
    if(!pairs.length)return [{labels:[],types:[]}];
    const vs=vertices(pairs), ids=Object.fromEntries(vs.map((v,i)=>[v,i]));
    const ps=pairs.map(p=>p.map(e=>e.map(v=>ids[v])));
    const N=vs.length, n=pairs.length, adj=Array.from({length:N},()=>[]);
    ps.forEach((p,k)=>p.forEach(([a,b])=>{adj[a].push([b,k]);adj[b].push([a,k])}));
    const out=[];
    for(let mask=0;mask<(1<<n);mask++)for(let root=1;root<=3;root++){
      const lv=Array(N).fill(0),types=Array.from({length:n},(_,k)=>1+((mask>>k)&1));
      lv[0]=root;let q=[0],ok=true;
      for(let h=0;h<q.length&&ok;h++)for(const [v,k] of adj[q[h]])if(!lv[v]){
        let t=types[k],x=lv[q[h]];
        if(x!==t&&x!==t+1){ok=false;break}
        lv[v]=2*t+1-x;q.push(v)
      }
      if(ok&&q.length===N)out.push({labels:lv,types,ps,vs})
    }
    return out;
  }
  function sideTest(row){
    const {labels:lv,ps,types}=row, N=lv.length,n=ps.length;
    function ord(e,t){return lv[e[0]]===t?e:e.slice().reverse()}
    const S=[];
    ps.forEach((p,k)=>{
      const [a,f]=ord(p[0],types[k]),[b,g]=ord(p[1],types[k]);
      S.push([2*a,2*b],[2*f+1,2*g+1],[2*a+1,2*g],[2*b+1,2*f]);
    });
    const B=components(2*N,S);
    const counts=B.parts.map(q=>{
      const z=q.map(i=>lv[i>>1]-1+(i&1));
      if(z.some(a=>a!==z[0]))throw Error('inconsistent ordinary side counts');
      return z[0]
    });
    if(B.parts.length!==n+2)return {side:false, positive:false, B, counts};
    if(B.genus.reduce((a,b)=>a+b,0)!==n)throw Error('wrong genus');
    const pos=counts.map((a,i)=>a>0?i:-1).filter(i=>i>=0), map=Object.fromEntries(pos.map((v,i)=>[v,i])), E=[];
    for(let F=0;F<N;F++)if(lv[F]>=2){
      let a=map[B.ids[2*F]],b=map[B.ids[2*F+1]];
      if(a===undefined||b===undefined)throw Error('face crossing zero count');
      E.push([a,b])
    }
    const P=components(pos.length,E);
    return {side:true,positive:P.parts.length===1,B,counts}
  }
  function k0Test(row){
    const {labels:lv,ps,types}=row,N=lv.length;
    if(types.some(t=>t!==1))return {apply:false,tree:true,forest:false};
    const V2=lv.map((v,i)=>v===2?i:-1).filter(i=>i>=0);
    const ids=Object.fromEntries(V2.map((x,i)=>[x,i]));
    const Tp=[],G2=[],D=[];
    function ord(e){return lv[e[0]]===1?e:e.slice().reverse()}
    ps.forEach(p=>{
      const [a,f]=ord(p[0]),[b,g]=ord(p[1]);
      Tp.push([a,g],[b,f]);G2.push([ids[f],ids[g]]);
      D.push([2*ids[f],2*ids[g]+1],[2*ids[g],2*ids[f]+1])
    });
    const A=components(N,Tp),B=components(V2.length,G2),C=components(2*V2.length,D);
    const M=A.parts.length+C.parts.length, E=V2.map((v,i)=>[A.ids[v],A.parts.length+C.ids[2*i+1]]);
    const Q=components(M,E);
    return {apply:true,tree:Q.parts.length===1&&E.length===M-1,forest:A.genus.every(x=>x===0)&&B.genus.every(x=>x===0), cT:A.parts.length,cG:B.parts.length,cDouble:C.parts.length,cQ:Q.parts.length,sourceBetti:Q.genus.reduce((a,b)=>a+b,0)}
  }
  function test(p){
    if(!p.length)return {empty:true,rows:[{empty:true}],nLevel:1,nSide:1,nPos:1,nAll:1,nk0:1,nMixed:0,nAllK1:0,nForest:1};
    const all=assignLevels(p), reps=[];
    let nSide=0,nPos=0,nk0=0,nMixed=0,nAllK1=0,nForest=0;
    for(const r of all){
      const s=sideTest(r);
      if(!s.side)continue;
      nSide++;
      if(!s.positive)continue;
      nPos++;
      const b=k0Test(r);if(!b.tree)continue;
      if(b.apply){nk0++;if(b.forest)nForest++}
      else if(r.types.every(t=>t===2))nAllK1++;
      else nMixed++;
      reps.push({labels:r.labels,vs:r.vs,types:r.types,counts:s.counts,genera:s.B.genus,k0:b})
    }
    return {nLevel:all.length,nSide,nPos,nAll:reps.length,nk0,nMixed,nAllK1,nForest,rows:reps}
  }

  // Full actual source-sheet register. 
  // For arbitrary homology-ball source use the rim-budget merge constraint.
  // For the genuine HMT fixed projection additionally use at least one k0
  // (Cappell-Shaneson), even full3 boundary permutations (p_*Delta), no merge.
  const ringRank=vectors=>{let piv=new Map(),r=0;for(let x of vectors)while(x){
    let k=x.toString(2).length-1;
    if(piv.has(k))x^=piv.get(k);else{piv.set(k,x);r++;break}
  }return r};
  function uf(N){const p=Array.from({length:N},(_,i)=>i);return{
    root(i){while(p[i]!==i){i=p[i]}return i},
    join(x,y){x=this.root(x);y=this.root(y);if(x===y)return false;p[x]=y;return true}
  }}
  function det(M){
    const n=M.length;if(!n)return 1n;
    if(n===1)return BigInt(M[0][0]);
    let r=0n;
    for(let j=0;j<n;j++)r+=(j&1?-1n:1n)*BigInt(M[0][j])*det(M.slice(1).map(x=>x.filter((_,k)=>k!==j)));
    return r
  }
  const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a};
  function choose(n,k,s=0,p=[]){
    if(!k)return [p];let out=[];
    for(let j=s;j<=n-k;j++)out.push(...choose(n,k-1,j+1,[...p,j]));
    return out
  }
  function freeReduce(w,cyclic=true){
    const a=[];for(const x of w){if(a.length&&a.at(-1)===-x)a.pop();else a.push(x)}
    if(cyclic)while(a.length>1&&a[0]===-a.at(-1)){a.shift();a.pop()}
    return a
  }
  // This is only a witness of a trivial presentation, never a nontriviality
  // test when the elimination does not finish.
  function tietzeOnceOccurs(rank,relators){
    let R=relators.map(w=>freeReduce(w)).filter(w=>w.length),gens=new Set(Array.from({length:rank},(_,i)=>i+1));
    while(true){
      let pick=null;
      for(let j=0;j<R.length&&!pick;j++){
        const c={};R[j].forEach(x=>c[Math.abs(x)]=(c[Math.abs(x)]||0)+1);
        for(const [g,n] of Object.entries(c))if(n===1){pick={j,g:+g};break}
      }
      if(!pick)break;
      const {j,g}=pick,w=R[j],k=w.findIndex(x=>Math.abs(x)===g),v=w.slice(k+1).concat(w.slice(0,k)),
        word=w[k]>0?v.slice().reverse().map(x=>-x):v;
      gens.delete(g);
      R=R.filter((_,i)=>i!==j).map(u=>freeReduce(u.flatMap(x=>x===g?word:x===-g?word.slice().reverse().map(y=>-y):[x]))).filter(x=>x.length)
    }
    return gens.size===0
  }
  function terminalMin(row,withLow){
    const {ps,labels:lv,types}=row,N=lv.length,deg=Array(N).fill(0);
    ps.forEach(p=>p.forEach(([a,b])=>{deg[a]++;deg[b]++}));
    // An actual paired terminal consists of two different terminal disks.
    // The fixed-p min theorem only permits k0, both terminal faces low.
    const s=sideTest(row), low=s.counts.map((d,i)=>d<=1?i:-1).filter(i=>i>=0);
    const ids=Object.fromEntries(low.map((v,i)=>[v,i])), E=[];
    for(let v=0;v<N;v++)if(lv[v]===1)E.push([ids[s.B.ids[2*v]],ids[s.B.ids[2*v+1]]]);
    const L=components(low.length,E), must=[];
    for(let i=0;i<ps.length;i++)if(ps[i].every(e=>e.some(v=>deg[v]===1))){
      if(types[i]!==1||!ps[i].every(e=>e.some(v=>deg[v]===1&&lv[v]===1)))return false;
      const disks=ps[i].map(e=>e.find(v=>deg[v]===1&&lv[v]===1));
      const a=s.B.ids[2*disks[0]],b=s.B.ids[2*disks[1]];
      if(a!==b||s.counts[a]!==0)throw Error('actual paired-terminal min quadrant misidentified');
      must.push(L.ids[ids[a]]);
    }
    return !withLow || must.every(c=>c===must[0])
  }
  function evaluate(row,mode,record=false){
    const {ps,labels:lv,types}=row,n=ps.length,N=lv.length;
    const result={gauge:0,even:0,cover:0,tree:0,homology:0,rim:0,tietze:0,witness:null};
    if(!n){result.gauge=result.even=result.cover=result.tree=result.homology=result.rim=result.tietze=1;return result}
    if(mode!=='general'&&types.every(t=>t===2))return result;
    if((mode==='physicalMin'||mode==='physicalMinLabels')&&!terminalMin(row,mode==='physicalMin'))return result;
    const pord=ps.map((p,k)=>p.map(e=>lv[e[0]]===types[k]?e:e.slice().reverse()));
    const slots=[],first={};let nb=0;
    // One actual through rim at each k1 high ray. Re-number the two
    // actual internal copies independently per level3 face, fixing its
    // first such incidence to copy 1; this is a gauge, not a restriction.
    for(let i=0;i<n;i++)if(types[i]===2)for(let j=0;j<2;j++){
      const F=pord[i][j][1],isFirst=first[F]===undefined;
      if(isFirst)first[F]=true;
      slots.push({i,j,F,bit:isFirst?-1:nb++})
    }
    const nodeSide=Array.from({length:2*N},(_,s)=>{
      const j=lv[s>>1],l=1-(s&1);
      return Array.from({length:j-l},(_,i)=>i+l)
    });
    const index=Array.from({length:2*N},()=>({})),nodeLabel=[];
    for(let s=0;s<2*N;s++)for(const i of nodeSide[s]){index[s][i]=nodeLabel.length;nodeLabel.push([s,i])}
    const id=(s,i)=>index[s][i];
    const fixedEdges=[];
    for(let F=0;F<N;F++)for(let i=1;i<lv[F];i++)
      fixedEdges.push({F,i,lo:id(2*F,i),hi:id(2*F+1,i)});
    const eMap=Object.fromEntries(fixedEdges.map((e,i)=>[e.F+','+e.i,i]));
    // Exact target boundary graph components, including count-zero.
    const B=uf(2*N);
    pord.forEach(p=>{const [A,F]=p[0],[B0,G]=p[1];
      B.join(2*A,2*B0);B.join(2*F+1,2*G+1);B.join(2*A+1,2*G);B.join(2*B0+1,2*F)});
    const bc={};for(let s=0;s<2*N;s++){const k=B.root(s);if(!bc[k])bc[k]=[];bc[k].push(s)}
    result.gauge=1<<nb;
    for(let mask=0;mask<(1<<nb);mask++){
      const q=Array.from({length:n},()=>[null,null]);
      for(const s of slots)q[s.i][s.j]=1+(s.bit<0?0:((mask>>s.bit)&1));
      // Match all genuine quadrant sheet occurrences. Record actual
      // boundary seam edge index with BOTH original rim occurrence roles.
      const signGraph=Array.from({length:N},()=>[]),seamEdges=[],rimMap={};
      const U=uf(nodeLabel.length);
      function m(a,i,b,j,t,ra,rb){
        const x=id(a,i),y=id(b,j);
        if(x===undefined||y===undefined)throw Error('bad quadrant bijection '+[a,i,b,j]);
        U.join(x,y);
        const l=seamEdges.length;seamEdges.push([x,y]);
        const ka=t+','+ra+','+a+','+i,kb=t+','+rb+','+b+','+j;
        if(rimMap[ka]!==undefined||rimMap[kb]!==undefined)throw Error('duplicated actual rim side');
        rimMap[ka]=rimMap[kb]=l
      }
      const sq=[];
      for(let t=0;t<n;t++){
        const [A,F]=pord[t][0],[B0,G]=pord[t][1], k=types[t]-1;
        // F0 and G0 are different original boundary germs. cf and cg
        // are the corresponding ending lifts of the other boundary germ.
        const cf=k?3-q[t][0]:1,cg=k?3-q[t][1]:1;
        m(2*F+1,0,2*G+1,cg,t,'F','G');m(2*F+1,cf,2*G+1,0,t,'F','G');
        m(2*A+1,0,2*G,cg,t,'A','G');m(2*B0+1,0,2*F,cf,t,'B','F');
        if(k){
          const qf=q[t][0],qg=q[t][1];
          // full3 maximum face edge permutation odd exactly for qf=qg.
          const sign=(qf===qg)?1:0;
          signGraph[F].push([G,sign]);signGraph[G].push([F,sign]);
          m(2*A,1,2*B0,1,t,'A','B');m(2*F+1,qf,2*G+1,qg,t,'F','G');
          m(2*A+1,1,2*G,qg,t,'A','G');m(2*B0+1,1,2*F,qf,t,'B','F');
          sq.push([[eMap[A+',1'],1],[eMap[G+','+qg],1],[eMap[F+','+qf],-1],[eMap[B0+',1'],-1]]);
        }
      }
      let odd=false,sc=Array(N).fill(-1);
      for(let v=0;v<N;v++)if(lv[v]===3&&sc[v]<0){
        sc[v]=0;let Q=[v];
        for(let j=0;j<Q.length;j++)for(const [w,s]of signGraph[Q[j]]){
          let b=sc[Q[j]]^s;if(sc[w]<0){sc[w]=b;Q.push(w)}else if(sc[w]!==b)odd=true
        }
      }
      if(mode!=='general'&&odd)continue;
      result.even++;
      // Binary boundary seam stars, and actual two-side rim columns.
      const stars=Array(nodeLabel.length).fill(0n);
      seamEdges.forEach(([u,v],i)=>{stars[u]^=1n<<BigInt(i);stars[v]^=1n<<BigInt(i)});
      const rims=Array.from({length:N},()=>[]);
      for(let t=0;t<n;t++){
        const [A,F]=pord[t][0],[B0,G]=pord[t][1];
        rims[A].push([t,'A']);rims[F].push([t,'F']);rims[B0].push([t,'B']);rims[G].push([t,'G'])
      }
      const columns=[];
      for(const E of fixedEdges){
        const rr=rims[E.F];
        // all rim generators except one (the actual sum relation)
        for(let k=0;k<rr.length-1;k++){
          const [t,role]=rr[k],a=rimMap[t+','+role+','+(2*E.F)+','+E.i],
            b=rimMap[t+','+role+','+(2*E.F+1)+','+E.i];
          if(a===undefined||b===undefined)throw Error('missing marked boundary-side rim');
          columns.push((1n<<BigInt(a))^(1n<<BigInt(b)))
        }
      }
      const rankD=ringRank([...stars,...columns])-ringRank(stars),kerD=columns.length-rankD;
      // Actual boundary cover orbits on each chamber. A 3-sheet boundary
      // orbit type (1,2) alone allows a full-chamber merge; the rim-kernel
      // theorem requires exactly one in the uniform all-k1 row, none else.
      const residual=[];
      for(const sides of Object.values(bc)){
        const s=sides[0],ids0=nodeSide[s].map(i=>U.root(id(s,i)));
        const o=[...new Set(ids0)];
        if(ids0.length===3&&o.length===2)residual.push(o)
      }
      if(mode!=='general'&&residual.length)throw Error('even full3 boundary cannot have a transposition orbit');
      const groups={};for(const s of slots){if(!groups[s.F])groups[s.F]=[];groups[s.F].push(q[s.i][s.j])}
      const uniform=Object.values(groups).every(a=>a.every(x=>x===a[0]));
      const needMerge=types.every(t=>t===2)&&uniform;
      // For the genuine fixed projection all-k1 was already discarded;
      // no arbitrary choice among odd full3 monodromies is introduced.
      const mergeChoices=needMerge?residual.map((_,i)=>i):[-1];
      for(const z of mergeChoices){
        result.cover++;
        const cover=uf(nodeLabel.length);
        for(let i=0;i<nodeLabel.length;i++)cover.join(i,U.root(i));
        if(z>=0)cover.join(...residual[z]);
        const reps=[...new Set(nodeLabel.map((_,i)=>cover.root(i)))],
          vr=Object.fromEntries(reps.map((x,i)=>[x,i]));
        const edges=fixedEdges.map(e=>[vr[cover.root(e.lo)],vr[cover.root(e.hi)]]);
        const nV=reps.length,nE=edges.length,T=uf(nV),cut=[];
        edges.forEach(([a,b],i)=>{if(!T.join(a,b))cut.push(i)});
        const comps=new Set(reps.map((_,i)=>T.root(i))).size;
        if(comps!==1)continue;
        result.tree++;
        // Every actual through square is a closed oriented walk.
        for(const col of sq){
          let div=Array(nV).fill(0);
          for(const [i,e] of col){if(i===undefined)throw Error('missing square face');
            const [u,v]=edges[i];div[u]-=e;div[v]+=e}
          if(div.some(x=>x))throw Error('actual square walk does not close')
        }
        const r=cut.length;
        // Project integral graph cycles to non-tree edge coordinates, an
        // integral isomorphism. The square matrix image has full integral
        // index 1 precisely when gcd of its maximal minors is 1.
        if(r>sq.length)continue;
        const M=cut.map(i=>sq.map(col=>col.filter(([j])=>j===i).reduce((s,[_,e])=>s+e,0)));
        let g=0n;
        for(const cs of choose(sq.length,r)){
          g=gcd(g,det(M.map(row=>cs.map(c=>row[c]))));if(g===1n)break
        }
        if(g!==1n)continue;
        result.homology++;
        if(kerD!==sq.length-(needMerge?1:0))continue;
        result.rim++;
        const relators=sq.map(col=>col.filter(([e])=>cut.includes(e)).map(([e,s])=>s*(cut.indexOf(e)+1)));
        const trivial=tietzeOnceOccurs(r,relators);
        if(trivial)result.tietze++;
        if(!result.witness&&record)result.witness={mask,merge:z,q,nV,nE,r,kerD,rankD,relators,tietze:trivial};
      }
    }
    return result
  }
  function runRows(p,mode,record=false){
    if(!p.length)return {rows:1,passing:1,gauge:1,even:1,cover:1,tree:1,homology:1,rim:1,tietze:1,witness:null};
    let all={rows:0,passing:0,gauge:0,even:0,cover:0,tree:0,homology:0,rim:0,tietze:0,witness:null};
    for(const row of assignLevels(p)){
      const s=sideTest(row);if(!s.side||!s.positive)continue;
      const a=k0Test(row);if(!a.tree)continue;
      all.rows++;
      const b=evaluate(row,mode,record);
      for(const k of ['gauge','even','cover','tree','homology','rim','tietze'])all[k]+=b[k];
      if(b.rim){all.passing++;if(!all.witness&&b.witness)all.witness={labels:row.labels,vs:row.vs,types:row.types,...b.witness}}
    }
    return all
  }
  function addTotals(out,z){for(const k of ['rows','passing','gauge','even','cover','tree','homology','rim','tietze'])out[k]=(out[k]||0)+z[k]}
  function emptyTotals(){return {rows:0,passing:0,gauge:0,even:0,cover:0,tree:0,homology:0,rim:0,tietze:0}}
  // Known or separate actual chart controls.
  for(let n=1;n<=4;n++)if(!runRows(star(n),'hmt').rim)throw Error('star control fails');
  if(!runRows(pathPairs('ABCABC'),'hmt').rim)throw Error('ABCABC control fails');
  // AABBCC is excluded by a separate geometric theorem, not assumed here
  // to be excluded by these purely combinatorial necessary filters.
  const trees=treesThrough(9), summaries=[];
  for(let n=0;n<=4;n++){
    const all=diagrams(trees.get(2*n+1)), generalCache=new Map;
    const gen=(p)=>{const k=JSON.stringify(p);if(!generalCache.has(k))generalCache.set(k,runRows(p,'general'));return generalCache.get(k)};
    const stats={n,nTrees:all.size,originalGeneral:emptyTotals(),originalHMT:emptyTotals(),priorParityOpen:0,priorParityOpenGeneralExcluded:0,priorParityOpenHMTExcludedOnlyOriginal:0,priorParityOpenHMTRemaining:0,priorParityOpenPhysicalMinLabelsExcluded:0,priorParityOpenPhysicalMinExtraLowExcluded:0,priorParityOpenPhysicalMinExcluded:0,priorParityOpenPhysicalMinRemaining:0,
      originalGeneralImpossible:0,originalHMTImpossible:0,afterAnyTerminalGeneralImpossible:0};
    const ex={general:null,hmt:null,physicalMin:null},residual=new Map;
    for(const [code,p] of all){
      const a=gen(p),b=runRows(p,'hmt');
      addTotals(stats.originalGeneral,a);addTotals(stats.originalHMT,b);
      if(!a.rim)stats.originalGeneralImpossible++;
      if(!b.rim)stats.originalHMTImpossible++;
      const states=reductions(p);
      const bad=states.find(q=>!gen(q).rim);
      if(bad!==undefined)stats.afterAnyTerminalGeneralImpossible++;
      if(states.some(q=>parityWitness(q,'even')))continue;
      const min=states.reduce((a,b)=>a.length<=b.length?a:b);
      if(min.length<=2||states.some(q=>strictConsecutive(q)))continue;
      stats.priorParityOpen++;
      const c=canonicalPartial(min);
      if(!residual.has(c))residual.set(c,{code:c,pairs:min,multiplicity:0,
        standaloneGeneral:runRows(min,'general',true),standaloneHMT:runRows(min,'hmt',true)});
      residual.get(c).multiplicity++;
      if(bad!==undefined){stats.priorParityOpenGeneralExcluded++;if(!ex.general)ex.general={code,p,state:bad};continue}
      if(!b.rim){stats.priorParityOpenHMTExcludedOnlyOriginal++;if(!ex.hmt)ex.hmt={code,p};continue}
      stats.priorParityOpenHMTRemaining++;
      const labelsOnly=runRows(p,'physicalMinLabels');
      if(!labelsOnly.rim){stats.priorParityOpenPhysicalMinLabelsExcluded++;stats.priorParityOpenPhysicalMinExcluded++;if(!ex.physicalMin)ex.physicalMin={code,p};continue}
      const d=runRows(p,'physicalMin');
      if(!d.rim){stats.priorParityOpenPhysicalMinExtraLowExcluded++;stats.priorParityOpenPhysicalMinExcluded++;if(!ex.physicalMin)ex.physicalMin={code,p}}
      else stats.priorParityOpenPhysicalMinRemaining++;
    }
    const res=[...residual.values()].sort((a,b)=>a.code.localeCompare(b.code));
    const q={stats,examples:ex,standaloneResidualTotals:{
      nRecords:res.length,standaloneGeneralExcluded:res.filter(a=>!a.standaloneGeneral.rim).length,
      standaloneHMTExcluded:res.filter(a=>!a.standaloneHMT.rim).length,
      standaloneGeneral:emptyTotals(),standaloneHMT:emptyTotals()},residual:res};
    for(const a of res){addTotals(q.standaloneResidualTotals.standaloneGeneral,a.standaloneGeneral);addTotals(q.standaloneResidualTotals.standaloneHMT,a.standaloneHMT)}
    if(stats.priorParityOpenGeneralExcluded+stats.priorParityOpenHMTExcludedOnlyOriginal+stats.priorParityOpenHMTRemaining!==stats.priorParityOpen)throw Error('bad partition');
    if(stats.priorParityOpenPhysicalMinLabelsExcluded+stats.priorParityOpenPhysicalMinExtraLowExcluded!==stats.priorParityOpenPhysicalMinExcluded||stats.priorParityOpenPhysicalMinExcluded+stats.priorParityOpenPhysicalMinRemaining!==stats.priorParityOpenHMTRemaining)throw Error('bad min partition');
    console.log(JSON.stringify(q));summaries.push({stats,standaloneResidualTotals:q.standaloneResidualTotals})
  }
  console.log(JSON.stringify({summaries}));
})();
