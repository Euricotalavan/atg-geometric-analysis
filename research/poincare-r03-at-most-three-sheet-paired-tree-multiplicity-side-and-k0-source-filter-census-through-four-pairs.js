
// Paired boundary dual-tree multiplicity/side graph and k0 source census, n=0,...,4.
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
  // Controls: paired-leaf stars have their actual two-sheet normalizations.
  for(let n=1;n<=4;n++){
    let a=test(star(n));if(a.nForest<1||a.nk0<1)throw Error('star known-ball control fails '+n)
  }
  // ABCABC actually has k0 max2, whereas consecutive n=3 acyclic source
  // allows neither k0 nor a priori three-sheet realization by separate theorem.
  if(!test(pathPairs('ABCABC')).nk0)throw Error('ABCABC actual k0 recognition missing');
  const trees=treesThrough(9), summaries=[];
  for(let n=0;n<=4;n++){
    const all=diagrams(trees.get(2*n+1));
    let stats={n,nTrees:all.size,levelRows:0,sideRows:0,positiveRows:0,allRows:0,
      k0Rows:0,mixedRows:0,allK1Rows:0,k0ForestRows:0,noLabelDiagrams:0,noSideDiagrams:0,noPosDiagrams:0,noAllDiagrams:0,
      parityBaselineOpen:0,openNoLevelSomeState:0,openNoSideSomeState:0,openNoPosSomeState:0,openNoAllSomeState:0,openForestRecognizedSomeState:0,remainingOpen:0};
    const examples={noLevel:null,noSide:null,noPos:null,noAll:null,forest:null},residual=new Map;
    const cache=new Map;const memo=p=>{const key=JSON.stringify(p);if(!cache.has(key))cache.set(key,test(p));return cache.get(key)};
    for(const [code,p] of all){
      const r=memo(p);
      stats.levelRows+=r.nLevel;stats.sideRows+=r.nSide;stats.positiveRows+=r.nPos;stats.allRows+=r.nAll;stats.k0Rows+=r.nk0;
      stats.mixedRows+=r.nMixed;stats.allK1Rows+=r.nAllK1;stats.k0ForestRows+=r.nForest;
      if(!r.nLevel)stats.noLabelDiagrams++;
      else if(!r.nSide)stats.noSideDiagrams++;
      else if(!r.nPos)stats.noPosDiagrams++;
      else if(!r.nAll)stats.noAllDiagrams++;
      const states=reductions(p);
      if(states.some(q=>parityWitness(q,'even')))continue;
      const min=states.reduce((a,b)=>a.length<=b.length?a:b);
      if(min.length<=2||states.some(q=>strictConsecutive(q)))continue;
      stats.parityBaselineOpen++;
      const rows=states.map(q=>[q,memo(q)]);
      const find=key=>rows.find(([q,z])=>z[key]===0);
      let bad=find('nLevel');
      if(bad){stats.openNoLevelSomeState++;if(!examples.noLevel)examples.noLevel={code,p,state:bad[0]};continue}
      bad=find('nSide');
      if(bad){stats.openNoSideSomeState++;if(!examples.noSide)examples.noSide={code,p,state:bad[0]};continue}
      bad=find('nPos');
      if(bad){stats.openNoPosSomeState++;if(!examples.noPos)examples.noPos={code,p,state:bad[0]};continue}
      bad=find('nAll');
      if(bad){stats.openNoAllSomeState++;if(!examples.noAll)examples.noAll={code,p,state:bad[0]};continue}
      const recognized=rows.find(([q,z])=>z.nAll>0&&z.nForest===z.nAll);
      if(recognized){stats.openForestRecognizedSomeState++;if(!examples.forest)examples.forest={code,p,state:recognized[0]};continue}
      stats.remainingOpen++;
      const c=canonicalPartial(min);
      if(!residual.has(c))residual.set(c,{code:c,pairs:min,rows:memo(min).rows,multiplicity:0});
      residual.get(c).multiplicity++;
    }
    const rec={stats,examples,residual:[...residual.values()].sort((a,b)=>a.code.localeCompare(b.code))};
    console.log(JSON.stringify(rec));
    summaries.push(stats)
  }
  console.log(JSON.stringify({summaries}));
})();
