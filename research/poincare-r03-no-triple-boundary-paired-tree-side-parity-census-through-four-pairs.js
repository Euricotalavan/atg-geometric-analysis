
// Paired boundary dual-tree side-parity census, n=0,...,4.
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
  // Known-sphere controls: actual star immersion balls can be built by
  // the target-side tree-of-balls construction described in the proof.
  for(let n=0;n<=4;n++) {
    const p=star(n);
    if(parityWitness(p,'even'))throw Error('known star control fails '+n);
    if(!reductions(p).some(q=>q.length===0))throw Error('star reduction fails '+n);
  }
  if(!parityWitness(pathPairs('ABAB'),'sphere')) throw Error('ABAB veto failed');
  if(parityWitness(pathPairs('AABB'),'even')) throw Error('AABB sanity check fails');
  console.log('controls: embedded and paired-leaf stars 0..4 pass; ABAB excluded; AABB passes parity');
  const trees=treesThrough(9);
  console.log(JSON.stringify({unlabelledTrees:[...trees].map(([n,a])=>[n,a.length])}));
  for(let n=0;n<=4;n++){
    const all=diagrams(trees.get(2*n+1));
    const stats={n,all:all.size,originalSphere:0,originalClosedExtra:0,originalEvenExtra:0,
      impossibleSphere:0,impossibleClosedExtra:0,impossibleEvenExtra:0,
      recognizedByLe2:0,strictConsecutiveTag:0,openBeyondTags:0,
      openByResidual:{}};
    const examples={sphere:null,closedExtra:null,evenExtra:null};
    const residual=new Map;
    for(const [code,p] of all){
      const states=reductions(p);
      const origS=parityWitness(p,'sphere'),origC=parityWitness(p,'closed'),origE=parityWitness(p,'even');
      if(origS)stats.originalSphere++;
      else if(origC)stats.originalClosedExtra++;
      else if(origE)stats.originalEvenExtra++;
      const found={};
      for(const mode of ['sphere','closed','even']) for(const q of states){
        const w=parityWitness(q,mode);
        if(w){found[mode]={code,p,remaining:q,w};break;}
      }
      if(found.sphere){
        stats.impossibleSphere++;if(!examples.sphere)examples.sphere=found.sphere;continue;
      }
      if(found.closed){
        stats.impossibleClosedExtra++;if(!examples.closedExtra)examples.closedExtra=found.closed;continue;
      }
      if(found.even){
        stats.impossibleEvenExtra++;if(!examples.evenExtra)examples.evenExtra=found.even;continue;
      }
      const min=states.reduce((a,b)=>a.length<=b.length?a:b);
      if(min.length<=2){stats.recognizedByLe2++;continue;}
      // Exact structural tag, distinct from an unconditional recognition
      // count unless the separate consecutive-path theorem is supplied.
      if(states.some(q=>strictConsecutive(q))){stats.strictConsecutiveTag++;continue;}
      stats.openBeyondTags++;
      stats.openByResidual[min.length]=(stats.openByResidual[min.length]||0)+1;
      const c=canonicalPartial(min);
      if(!residual.has(c))residual.set(c,{code:c,pairs:min,multiplicity:0});
      residual.get(c).multiplicity++;
    }
    if(stats.impossibleSphere+stats.impossibleClosedExtra+stats.impossibleEvenExtra+
       stats.recognizedByLe2+stats.strictConsecutiveTag+stats.openBeyondTags!==all.size)
      throw Error('not a partition');
    console.log(JSON.stringify(stats));
    console.log(JSON.stringify({n,examples}));
    console.log(JSON.stringify({n,uniqueOpenResiduals:residual.size,
      residual:[...residual.values()].sort((a,b)=>a.code.localeCompare(b.code))}));
  }
})();
