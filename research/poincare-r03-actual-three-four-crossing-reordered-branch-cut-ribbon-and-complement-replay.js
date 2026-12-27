// R628 actual n=3,4 reordered oriented two-arc ribbon / integral complement replay.
// Normalized first sign positive; global reversal also independently replayed.
// No claim of upper meridian-sheet occurrence.
function ribbon(n, order, signs) {
  const m=n+1, B=[0,...order,n+1];
  const rotate={0:[1,m+1],[n+1]:[-m,-2*m]}, tail={}, head={};
  for(let i=0;i<m;i++){
    tail[i+1]=i; head[i+1]=i+1;
    tail[m+i+1]=B[i]; head[m+i+1]=B[i+1];
  }
  for(let i=1;i<=n;i++){
    const j=B.indexOf(i), ap=i+1, am=-i, bp=m+j+1, bm=-(m+j);
    rotate[i]=signs[i-1]==='+'?[ap,bp,am,bm]:[ap,bm,am,bp];
  }
  const arrival=e=>e>0?head[e]:tail[-e];
  const next=e=>{
    const l=rotate[arrival(e)], i=l.indexOf(-e);
    if(i<0)throw Error("missing actual half edge");
    return l[(i+l.length-1)%l.length];
  };
  const index={}, walks=[];
  for(let i=1;i<=2*m;i++)for(const e of [i,-i])if(!(e in index)){
    let w=e, c=[];
    do{if(w in index)throw Error("non-cycle"); index[w]=walks.length; c.push(w); w=next(w)}while(w!==e);
    walks.push(c);
  }
  if(walks.flat().length!==4*m)throw Error("missing edge side");
  // Independent cuff-constant equations: positive A edge has D coefficient +1,
  // positive B edge has coefficient -1.
  const potential=[0];
  let valid=true;
  for(let iter=0;iter<=walks.length;iter++)for(let e=1;e<=2*m;e++){
    const a=index[e], b=index[-e], delta=e<=m?1:-1;
    if(a===b)valid=false;
    if(potential[a]!==undefined&&potential[b]!==undefined&&potential[a]-potential[b]!==delta)valid=false;
    if(potential[a]!==undefined&&potential[b]===undefined)potential[b]=potential[a]-delta;
    if(potential[b]!==undefined&&potential[a]===undefined)potential[a]=potential[b]+delta;
  }
  for(let j=0;j<walks.length;j++)if(potential[j]===undefined)throw Error("dual disconnected");
  // Independent height-compatible test, not computed from the cuff potentials.
  const h=[];let ha=0,hb=0,height=true;
  for(let i=0;i<n;i++){h.push(ha);ha+=signs[i]==='+'?1:-1}
  for(const i of order){if(hb!==h[i-1])height=false;hb+=signs[i-1]==='+'?1:-1}
  if(ha!==hb || height!==valid)throw Error("height/cuff discrepancy");
  const g=(2+n-walks.length)/2;
  if(!Number.isInteger(g)||g<0)throw Error("nonorientable or malformed ribbon");
  const big=walks.map((w,i)=>w.length===2?i:-1).filter(i=>i>=0);
  return {order,signs,g,walks,potential,big,valid};
}
function partitions(r) {
  const b=r.walks.length, all=Array.from({length:b},(_,i)=>i), gN=r.g, p=r.potential;
  if(gN>2)return [];
  const pairs=[];
  for(let i=0;i<b;i++)for(let j=i+1;j<b;j++)if(p[i]===p[j])pairs.push([i,j]);
  const groups=[[]];
  if(gN<=1)for(const P of pairs)groups.push([P]);
  if(gN===0){
    for(let i=0;i<b;i++)for(let j=i+1;j<b;j++)for(let l=j+1;l<b;l++)
      if(p[i]===p[j]&&p[i]===p[l])groups.push([[i,j,l]]);
    for(let i=0;i<pairs.length;i++)for(let j=i+1;j<pairs.length;j++)
      if(pairs[i].every(x=>!pairs[j].includes(x)))groups.push([pairs[i],pairs[j]]);
  }
  const out=[];
  for(const group of groups){
    const P=group.concat(all.filter(i=>!group.some(Q=>Q.includes(i))).map(i=>[i])).sort((a,b)=>a[0]-b[0]);
    const d=b-P.length, gC=2-gN-d;
    if(gC<0)continue;
    // A literal two-edge cuff cannot be a singleton disk.
    const lower=P.map(Q=>Q.length===1&&r.big.includes(Q[0])?1:0);
    const remaining=gC-lower.reduce((a,b)=>a+b,0);
    if(remaining<0)continue;
    const alloc=(i,v,rem)=>{
      if(i===P.length){if(rem===0)out.push(P.map((Q,i)=>[Q,lower[i]+v[i]]));return}
      for(let x=0;x<=rem;x++)alloc(i+1,v.concat(x),rem-x);
    };
    alloc(0,[],remaining);
  }
  return out;
}
const permutations=a=>a.length===0?[[]]:a.flatMap((x,i)=>permutations(a.filter((_,j)=>j!==i)).map(p=>[x,...p]));
for(const n of [3,4]){
  const natural=Array.from({length:n},(_,i)=>i+1), admissible=[], counts={all:0,height:0,feasible:0,feasibleRowsPlus:0,plusPartitions:0,minusRows:0,minusPartitions:0};
  for(const order of permutations(natural))for(let z=0;z<2**n;z++){
    if(order.every((x,i)=>x===natural[i]))continue;
    counts.all++;
    const signs=Array.from({length:n},(_,i)=>(z>>i)&1?"+":"-").join("");
    const r=ribbon(n,order,signs);
    if(!r.valid)continue;
    counts.height++;
    const components=partitions(r);
    if(!components.length)continue;
    counts.feasible++;
    if(signs[0]==='+'){
      counts.feasibleRowsPlus++;counts.plusPartitions+=components.length;
      admissible.push({...r,components});
    }else{counts.minusRows++;counts.minusPartitions+=components.length}
  }
  if(counts.feasibleRowsPlus!==counts.minusRows||counts.plusPartitions!==counts.minusPartitions)throw Error("global reversal mismatch");
  if(n===3&&(counts.feasibleRowsPlus!==1||counts.plusPartitions!==8))throw Error("n3 roster");
  if(n===4&&(counts.feasibleRowsPlus!==6||counts.plusPartitions!==8))throw Error("n4 roster");
  console.log(JSON.stringify({n,counts,admissible}));
}
