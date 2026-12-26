"use strict";
// Exact actual degree-two branched parent. Point labels u_0,...,u_7 are 1,...,8.
// Source: the real northern fan and same six turns as the actual old parent.
const turns = [1,1,-2,1,4,-3];
const banks = [[0,0,1,1,2,2,3,3],[0,1,1,2,2,3,3,0]];
const w=[3,4,5], wd=[7,8,1], t=[2], u=[6];
const surfaceBases = [[[4,3],[5,3]],[[8,7],[1,7]],[[...w,...t],[...t,...w],[...u,...t]]];
const inverse = a => a.slice().reverse().map(x=>-x);
function reduce(a, cyclic=false) {
  const v=[];
  for (const x of a) { if (v.at(-1)===-x) v.pop(); else v.push(x); }
  if (cyclic) {
    let i=0,j=v.length;
    while (j-i>1 && v[i]===-v[j-1]) {i++;j--;}
    return v.slice(i,j);
  }
  return v;
}
function half(a,i,sgn) {
  const x=i+1,y=(i+1)%8+1;
  const A=sgn>0?[x,y,-x]:[y], B=sgn>0?[x]:[-y,x,y];
  return reduce(a.flatMap(k=>{
    const z=Math.abs(k)===x?A:Math.abs(k)===y?B:null;
    return z?(k>0?z:inverse(z)):[k];
  }));
}
function turn(a,s) {
  const i=Math.abs(s)-1,sgn=Math.sign(s);
  return half(half(a,i,sgn),i+4,-sgn);
}
const transport = a => turns.reduce(turn,a);
function bankRead(a,bank) {
  const v=[];
  for (const k of a) {
    const j=bank[Math.abs(k)-1];
    if (v.length&&v.at(-1)===j) v.pop(); else v.push(j);
  }
  if (v.length%2) throw Error("an actual surface basis word must be even");
  return reduce(v.map((k,i)=>i%2?-k:k).filter(Boolean));
}
const spell = a => a.map(x=>x>0?"abcde"[x-1]:"ABCDE"[-x-1]).join("");
function canon(a) {
  const v=reduce(a,true); if (!v.length) return "";
  return [v,inverse(v)].flatMap(x=>x.map((_,i)=>spell(x.slice(i).concat(x.slice(0,i))))).sort()[0];
}
function core(words) {
  let next=1; const edges=[];
  for (const w of words) {
    let a=0;
    for (let i=0;i<w.length;i++) {
      const b=i+1===w.length?0:next++;
      edges.push(w[i]>0?[a,w[i],b]:[b,-w[i],a]);
      a=b;
    }
  }
  const par=Array.from({length:next},(_,i)=>i);
  function find(i) { while (i!==par[i]) {par[i]=par[par[i]];i=par[i];} return i; }
  for (let change=true;change;) {
    change=false; const met=new Map();
    for (const [u,l,v] of edges) for (const [x,s,y] of [[u,l,v],[v,-l,u]]) {
      const k=find(x)+"/"+s, r=find(y);
      if (!met.has(k)) met.set(k,r);
      else { const q=find(met.get(k)); if (q!==r) {par[q]=r;change=true;} }
    }
  }
  const g=new Map();
  const put=(x,s,y)=>{
    if(!g.has(x))g.set(x,new Map());
    const m=g.get(x);
    if(m.has(s)&&m.get(s)!==y)throw Error("not folded");
    m.set(s,y);
  };
  for(const [u,s,v] of edges){const a=find(u),b=find(v);put(a,s,b);put(b,-s,a);}
  // Prune tails only after folding. Move the basepoint if needed: the tests
  // use rank or conjugacy-invariant intersections.
  for(let change=true;change;){
    change=false;
    for(const [a,m] of g)if(m.size===1){
      const [s,b]=[...m][0];g.get(b).delete(-s);g.delete(a);change=true;
    }
  }
  const e=[...g.values()].reduce((a,m)=>a+m.size,0)/2;
  return {g,v:g.size,e,r:e-g.size+1};
}
function product(P,Q,offDiagonal) {
  const T=new Map();
  for(const [a,A] of P)for(const [b,B] of Q){
    if(offDiagonal&&a===b)continue;
    const m=new Map();
    for(const [s,x] of A)if(B.has(s)){
      const y=B.get(s);
      if(offDiagonal&&x===y)throw Error("a folded off-diagonal component entered the diagonal");
      m.set(s,x+","+y);
    }
    T.set(a+","+b,m);
  }
  const vertices=T.size, edges=[...T.values()].reduce((a,m)=>a+m.size,0)/2;
  let components=0; const nontrivial=[];
  for(const k of T.keys()){
    components++;
    const q=[k], paths=new Map([[k,[]]]), seenEdges=new Set(), generators=[];
    for(let j=0;j<q.length;j++){
      const a=q[j], p=paths.get(a);
      for(const [s,b] of T.get(a)){
        const edge=s>0?a+"/"+s+"/"+b:b+"/"+(-s)+"/"+a;
        if(seenEdges.has(edge))continue;
        seenEdges.add(edge);
        if(!paths.has(b)){paths.set(b,p.concat(s));q.push(b);}
        else generators.push(canon([...p,s,...inverse(paths.get(b))]));
      }
    }
    for(const a of q)T.delete(a);
    const rank=seenEdges.size-q.length+1;
    if(rank!==generators.length || generators.includes(""))throw Error("bad product basis");
    if(rank)nontrivial.push({vertices:q.length,rank,generators});
  }
  return {vertices,edges,components,nontrivial};
}

// Before the lift, A=(x,y,z); C=(X,Y,P_0,Q_0), [X,Y]=1.
// The even C point read moves the genuine r_0 through consecutive factors.
const cPoints=[[4],[],[1],[3],[3],[1,2],[2],[4]];
const degreeA=[0,1,1,0],degreeC=[0,1,0,1,0];
const shA=[[0,0,2,4],[0,1,3,5]],shC=[[0,0,1,2,4],[0,0,1,3,5]];
const parity=(a,d)=>a.reduce((s,x)=>s^d[Math.abs(x)],0);
const oldA=a=>bankRead(a,banks[0]);
const oldC=a=>{
  if(a.length%2)throw Error("C actual point input not even");
  return reduce(a.flatMap((k,i)=>cPoints[Math.abs(k)-1].map(x=>i%2?-x:x)));
};
const image=(w,rows)=>reduce(w.flatMap(x=>x>0?rows[x-1]:inverse(rows[-x-1])));
const pairs=[[0,0],[0,1],[0,2],[1,1],[1,2],[2,2]];
function schreier(word,degree,table,start=0){
  let s=start; const out=[];
  for(const x of word){
    const a=Math.abs(x), t=s^degree[a];
    const letter=x>0?table[s][a]:-table[t][a];
    if(letter)out.push(letter);
    s=t;
  }
  if(s!==start)throw Error("unclosed path on the actual sheet");
  return reduce(out);
}
function sourceBasis(degs){
  if(!degs.every(x=>x===1))throw Error("this actual source should be connected and have first generator odd");
  const b=degs.map((_,i)=>[i+1]), cos=[[],[1]];
  return cos.flatMap((u,s)=>b.map((v,i)=>reduce([...u,...v,...inverse(cos[s^degs[i]])]))).filter(w=>w.length);
}
function same(a,b){return JSON.stringify(a)===JSON.stringify(b);}
function run(){
  // Test the real C commutation on both sheets and true branch meridian.
  for(const s of [0,1]){
    if(schreier([1,2,-1,-2],degreeC,shC,s).length)throw Error("native peripheral commutator survived");
    if(schreier([1,1],degreeC,shC,s).length)throw Error("native branch meridian survived");
    if(!same(schreier([2],degreeC,shC,s),[1]))throw Error("old longitude basis change");
  }
  const edges=surfaceBases.map(b=>{
    const transported=b.map(transport), a=transported.map(oldA), c=transported.map(oldC);
    const degs=a.map(v=>parity(v,degreeA));
    if(!same(degs,c.map(v=>parity(v,degreeC))))throw Error("bank degree marks disagree");
    const basis=sourceBasis(degs);
    return {degs,basis,A:basis.map(v=>schreier(image(v,a),degreeA,shA)),
      C:basis.map(v=>schreier(image(v,c),degreeC,shC))};
  });
  const rimWords=[w,wd].map(w=>transport([...w,...w]));
  const bank=(B,old,degree,table,expected,componentSizes)=>{
    const graphs=edges.map(e=>core(e[B]));
    const sizes=graphs.map(q=>[q.v,q.e,q.r]);
    if(!same(sizes,expected))throw Error("actual covered subgroup ranks/graph sizes changed");
    const per=rimWords.map(r=>[0,1].map(s=>canon(schreier(old(r),degree,table,s))));
    if(per.flat().some(x=>!x)||new Set(per.flat()).size!==4)throw Error("four true labeled lifted cuff classes not distinct");
    const products=pairs.map(([i,j])=>product(graphs[i].g,graphs[j].g,i===j));
    for(let i=0;i<products.length;i++){
      const p=products[i].nontrivial, label=i===2?0:i===4?1:-1;
      if(label<0){if(p.length)throw Error("unexpected genuine offdiagonal/mixed subgroup");continue;}
      if(p.length!==2||p.some(v=>v.rank!==1||v.generators.length!==1))throw Error("wrong genuine mixed rank");
      if(!same(p.map(v=>v.generators[0]).sort(),per[label].slice().sort()))throw Error("not the four actual marked peripheral cyclic intersections");
      if(!same(p.map(v=>v.vertices).sort((a,b)=>a-b),componentSizes[label]))throw Error("genuine mixed component size changed");
    }
    return {sizes,markedLiftWords:per,products};
  };
  const A=bank("A",oldA,degreeA,shA,[[26,28,3],[17,19,3],[43,47,5]],[[28,28],[18,20]]);
  const C=bank("C",oldC,degreeC,shC,[[36,38,3],[40,42,3],[76,80,5]],[[38,38],[42,42]]);
  return {turns,surfaceBases,pairs,actualSources:edges.map(e=>({degs:e.degs,basis:e.basis,A:e.A.map(spell),C:e.C.map(spell)})),A,C};
}
module.exports={run};
