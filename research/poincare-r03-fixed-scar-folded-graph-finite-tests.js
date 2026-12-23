// Finite marked subgroup computations. The fixtures below are ABSTRACT graphs,
// not claimed to arise from strongly irreducible Heegaard splittings.
const letters = g => Array.from({length:2*g}, (_,i)=>i<g?i+1:-(i-g+1));
const inv = w => [...w].reverse().map(a=>-a);
function reduce(w) {
  const r=[];
  for (const a of w) { if (r.length && r[r.length-1]===-a) r.pop(); else r.push(a); }
  return r;
}
function foldedCore(g, generators) {
  const alphabet=letters(g), edge=[];
  let n=1;
  for (const raw of generators) {
    const w=reduce(raw);
    let v=0;
    w.forEach((a,i)=>{const z=i===w.length-1?0:n++;edge.push([v,a,z],[z,-a,v]);v=z});
  }
  const p=Array.from({length:n},(_,i)=>i);
  function root(i) { while (p[i]!==i) { p[i]=p[p[i]]; i=p[i]; } return i; }
  let changed;
  do {
    changed=false;
    const dict=new Map();
    for (const [v,a,z] of edge) {
      const k=root(v)+":"+a, d=root(z);
      if (!dict.has(k)) dict.set(k,d);
      else {
        const q=root(dict.get(k));
        if (q!==d) {p[d]=q; changed=true;}
      }
    }
  } while(changed);
  const adj=new Map();
  for (let i=0;i<n;i++) if (root(i)===i) adj.set(i,new Map());
  for (const [v,a,z] of edge) adj.get(root(v)).set(a,root(z));
  const b=root(0);
  let leaves;
  do {
    leaves=[];
    for (const [v,t] of adj) if (v!==b && t.size<=1) leaves.push(v);
    for (const v of leaves) {
      if (!adj.has(v)) continue;
      for (const [a,z] of adj.get(v)) adj.get(z)?.delete(-a);
      adj.delete(v);
    }
  } while (leaves.length);
  const list=[b], ix=new Map([[b,0]]);
  for (let i=0;i<list.length;i++) for (const a of alphabet) {
    const z=adj.get(list[i]).get(a);
    if (z!==undefined&&!ix.has(z)){ix.set(z,list.length);list.push(z);}
  }
  return {g, alphabet, adj:list.map(v=>new Map([...adj.get(v)].map(([a,z])=>[a,ix.get(z)])))};
}
function offDiagonal(G) {
  const {adj,alphabet}=G,n=adj.length, seen=new Set(),out=[];
  const key=(x,y)=>x*n+y;
  for (let x=0;x<n;x++) for (let y=0;y<n;y++) {
    if(x===y||seen.has(key(x,y))) continue;
    const shell=[[x,y]],here=new Set([key(x,y)]);seen.add(key(x,y));
    let oriented=0;
    for(let i=0;i<shell.length;i++) {
      const [s,t]=shell[i];
      for(const a of alphabet){
        const u=adj[s].get(a),v=adj[t].get(a);
        if(u===undefined||v===undefined)continue;
        if(u===v)throw Error("a folded product cannot merge distinct vertices");
        oriented++;
        const k=key(u,v);
        if(!here.has(k)){here.add(k);seen.add(k);shell.push([u,v])}
      }
    }
    if(oriented%2)throw Error("missing inverse edge");
    out.push({vertices:shell.length,rank:1+oriented/2-shell.length,swapped:here.has(key(y,x))});
  }
  return out;
}
function primitiveWord(w) {
  for(let p=1;p<=w.length;p++) if(w.length%p===0&&w.every((a,i)=>a===w[i%p]))return w.slice(0,p);
  throw Error("empty root");
}
function wordAction(G,w) {
  return G.adj.map((_,v)=>{let z=v;for(const a of w){z=G.adj[z]?.get(a)??-1;if(z<0)break}return z});
}
function period(t,v) {
  let z=t[v],d=1;
  if(z<0)return 0;
  for(;z!==v&&d<=t.length;d++){z=t[z];if(z<0)return 0;}
  return z===v?d:0;
}
// Find one cyclically reduced label with a specified period predicate at v,
// outside every forbidden positive-root power language. BFS is finite:
// (partial bijection, first letter, last letter, small regular DFA states).
function languageWitness(G,v,predicate,forbidden=[]) {
  const a=G.alphabet,n=G.adj.length;
  const todo=[{t:G.adj.map((_,x)=>x),first:0,last:0,s:forbidden.map(()=>0),from:-1,letter:0}];
  const hash=x=>x.t.join(",")+"/"+x.first+"/"+x.last+"/"+x.s.join(",");
  const seen=new Set([hash(todo[0])]);
  for(let i=0;i<todo.length;i++){
    const q=todo[i];
    if(q.first!==0&&q.first!==-q.last&&predicate(period(q.t,v))&&q.s.every(s=>s!==0)){
      const w=[];
      for(let k=i;todo[k].from>=0;k=todo[k].from)w.push(todo[k].letter);
      return w.reverse();
    }
    for(const b of a) {
      if(b===-q.last)continue;
      const z={t:q.t.map(x=>x<0?-1:G.adj[x].get(b)??-1),
        first:q.first||b,last:b,
        s:q.s.map((s,j)=>s<0||forbidden[j][s]!==b?-1:(s+1)%forbidden[j].length),from:i,letter:b};
      if(z.t[v]<0)continue; // Undefined at v cannot return after any extension.
      const k=hash(z);
      if(!seen.has(k)){seen.add(k);todo.push(z)}
    }
  }
  return null;
}
function actualOrbitTour(G,v,u) {
  const r=primitiveWord(u),p=period(wordAction(G,r),v),w=Array.from({length:p},()=>r).flat();
  if(p<2)throw Error("witness has a trivial ambient-root return");
  const starts=[];
  let z=v;
  for(const a of w){starts.push(z);z=G.adj[z].get(a);}
  if(z!==v)throw Error("orbit failed to close");
  return {v,starts,w,p};
}
function recordTour(G,tour,blocked) {
  const {starts,w}=tour,n=w.length,key=[];
  for(let k=0;k<n;k++){
    const s=starts[k],plus=[...w.slice(k),...w.slice(0,k)],minus=inv(plus);
    for(const l of [plus,minus]){
      key.push(s+":"+l.join(","));
      const r=primitiveWord(l),str=r.join(",");
      if(!blocked[s].has(str))blocked[s].set(str,r);
    }
  }
  return key.sort()[0];
}
function highRoster(G) {
  const blocked=G.adj.map(()=>new Map()),roster=[],seen=new Set();
  // Termination of this loop for actual no-twist q>=3 scars is supplied
  // by the geometric finite-contact theorem. Do not use it as an arbitrary
  // group-theoretic finite-roster assertion on unfamiliar synthetic graphs.
  for(;;){
    let pick=null;
    for(let v=0;v<G.adj.length;v++){
      const u=languageWitness(G,v,x=>x>=3,[...blocked[v].values()]);
      if(u){pick=actualOrbitTour(G,v,u);break;}
    }
    if(!pick)break;
    const k=recordTour(G,pick,blocked);
    if(seen.has(k))throw Error("phase deletion failed");
    seen.add(k);roster.push(pick);
  }
  let square=null;
  for(let v=0;v<G.adj.length;v++){
    const u=languageWitness(G,v,x=>x===2,[...blocked[v].values()]);
    if(u){square=actualOrbitTour(G,v,u);break;}
  }
  return {high:roster,square};
}
function check(ok,why){if(!ok)throw Error(why)}
const a=1,b=2,c=3;
const H=foldedCore(2,[[a,a],[b,b,b]]);
const A=highRoster(H);
check(A.high.length===1&&A.high[0].p===3,"H high roster");
check(A.square&&A.square.p===2,"H square");
const twisting=offDiagonal(foldedCore(2,[[a,a],[b],[a,b,-a]])).filter(x=>x.rank>=2);
check(twisting.length===1&&twisting[0].swapped,"twisted synthetic control");
const twoLids=offDiagonal(foldedCore(3,[[a],[b],[c,a,-c],[c,b,-c]])).filter(x=>x.rank>=2);
check(twoLids.length===2&&twoLids.every(x=>!x.swapped),"two distinct synthetic lids control");
const P=foldedCore(3,[[a,b,a,b],[b,a,b,a,b,a],[c]]);
const S=highRoster(P);
check(S.high.length===1&&S.high[0].p===3,"phase control high roster");
check(S.square&&S.square.p===2,"phase control same ambient cyclic group different internal return");
const D=foldedCore(2,[[a,a,a,a],[b]]);
const Draw=languageWitness(D,0,p=>p===2);
check(Draw&&actualOrbitTour(D,0,Draw).p===4,"nonmaximal power gives raw period2, true exponent4");
const Dra=highRoster(D);
check(Dra.high.length===1&&Dra.high[0].p===4&&!Dra.square,"exact phase deletion blocks false square");
// Caution: overlapping cusp data alone does not force a rank-preserving
// gluing. This subgroup is abstract and lacks the true surface boundary
// relation: the two oppositely conjugate cuff candidates are independent
// in its own H1. It is NOT a genuine marked scar in the proposed sense.
const p=[a,b,b,a,-b];
const M=foldedCore(2,[[a],p,[b,...p,-b]]);
const mo=offDiagonal(M).filter(x=>x.rank>0);
check(M.adj.length===6&&1+M.adj.reduce((z,x)=>z+x.size,0)/2-M.adj.length===3,"cusp control rank");
check(M.adj[0].get(b)!==0&&mo.length===2&&mo.every(x=>x.rank===1&&!x.swapped),"only the ordered cusp-pair controls");
check(!M.adj.some((_,v)=>languageWitness(M,v,x=>x>=2)),"abstract cusp control rootclosed");
// Actual ribbon sphere control; the companion note justifies the geometric
// rim gluings and the actual primitive omitted disk, not the runner alone.
const actualEdges=[[0,a,1],[1,a,2],[2,a,3],[3,b,2],[2,b,3],[3,a,4],[4,a,5],[5,b,6],[6,b,0]];
const actualAdj=Array.from({length:7},()=>new Map());
for(const [v,z,w] of actualEdges){actualAdj[v].set(z,w);actualAdj[w].set(-z,v);}
const actual={g:2,alphabet:[a,b,-a,-b],adj:actualAdj}, actualP=[2,5,6,7,8,0,1,4,3];
const actualTape=actualEdges.map(edge=>edge[1]);
check(actualTape.every((z,i)=>z===actualTape[actualP[i]]),"actual matched positive tape");
for(const a0 of [a,b]){
  const start=actualTape.indexOf(a0);let n0=1,v=actualP[start];
  while(v!==start){v=actualP[v];n0++;}
  check(n0===actualTape.filter(z=>z===a0).length,"actual geometric meridian fibre connected");
}
const ac=offDiagonal(actual).filter(x=>x.rank>0);
check(ac.length===3&&ac.every(x=>x.rank===1)&&ac.filter(x=>x.swapped).length===1,"actual residual overlap pattern");
const ar=highRoster(actual);
check(ar.high.length===0&&ar.square&&ar.square.p===2,"actual primitive window square");
const ag=[[a,a,a,b,-a,-a],[a,a,b,-a,-a,-a],[a,a,a,a,a,b,b]];
const ag2=foldedCore(2,[...ag,[a,a]]);
check(ag2.adj.length===1&&ag2.adj[0].size===4,"actual connector a^2 generates the full rose");
JSON.stringify({actualSphereControl:{overlaps:ac,square:ar.square.p,afterConnectorRank:2},cuspCountercontrol:{rank:3,afterAdjoiningB:2,components:mo,rootClosed:true},nonmaximal:{rawPeriod:2,trueExponent:4,squareAfterDeletion:null},rankTwo:{high:A.high.map(t=>t.p),square:A.square.p},
  swapped:twisting,exchanged:twoLids,phases:{high:S.high.map(t=>t.p),square:S.square.p}});
