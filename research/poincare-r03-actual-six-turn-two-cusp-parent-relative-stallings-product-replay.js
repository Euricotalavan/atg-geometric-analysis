"use strict";
// Exact old six-turn mark. Point generators are u_0,...,u_7, encoded by 1,...,8.
// In the true upper parity group, positive bank generators are x,y,z.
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
const spell = a => a.map(x=>x>0?"xyz"[x-1]:"XYZ"[-x-1]).join("");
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
function run(){
  const pairs=[[0,0],[0,1],[0,2],[1,1],[1,2],[2,2]];
  const result=banks.map((bank,i)=>{
    const words=surfaceBases.map(b=>b.map(a=>bankRead(transport(a),bank)));
    const graphs=words.map(core);
    const peripheral=[w,wd].map(a=>canon(bankRead(transport([...a,...a]),bank)));
    const products=pairs.map(([x,y])=>product(graphs[x].g,graphs[y].g,x===y));
    const sizes=graphs.map(({v,e,r})=>[v,e,r]);
    const expected=i===0?[[16,17,2],[10,11,2],[26,28,3]]:[[20,21,2],[13,14,2],[33,35,3]];
    if(JSON.stringify(sizes)!==JSON.stringify(expected))throw Error("actual cut subgroup ranks changed");
    for(let j=0;j<products.length;j++){
      const v=products[j].nontrivial, p=j===2?0:j===4?1:-1;
      if(p<0&&v.length!==0)throw Error("an unexpected conjugacy intersection");
      if(p>=0&&(v.length!==1||v[0].rank!==1||v[0].generators[0]!==peripheral[p]))throw Error("incorrect primitive boundary class");
    }
    if(products[2].nontrivial[0].vertices!==(i===0?34:42) ||
       products[4].nontrivial[0].vertices!==(i===0?22:28))throw Error("physical mixed component changed");
    return {bank:i===0?"A":"B", words:words.map(a=>a.map(spell)), sizes, peripheral, products};
  });
  return {turns,surfaceBases,pairs,result};
}
module.exports={run};
