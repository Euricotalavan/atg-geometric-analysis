// Literal exhaustive table for the fixed, marked order-five HNN parent.
function replay(meridians = []) {
  const mod = x => ((x % 5) + 5) % 5;
  const matrices = [];
  for (let a=0; a<5; a++) for (let b=0; b<5; b++)
  for (let c=0; c<5; c++) for (let d=0; d<5; d++)
    if (mod(a*d-b*c) === 1) matrices.push([a,b,c,d]);
  const key = v => v.join("");
  const index = Object.fromEntries(matrices.map((v,i) => [key(v),i]));
  const id = index["1001"], central = index["4004"];
  if (matrices.length !== 120 || id === undefined || central === undefined)
    throw new Error("Incorrect matrix enumeration");
  const mul = matrices.map(([a,b,c,d]) => matrices.map(([e,f,g,h]) =>
    index[key([mod(a*e+b*g),mod(a*f+b*h),mod(c*e+d*g),mod(c*f+d*h)])]));
  const inv = matrices.map(([a,b,c,d]) => index[key([d,mod(-b),mod(-c),a])]);
  const p = matrices.map((_, i) => Math.min(i,mul[central][i]));
  const projId = p[id];
  const ctr = matrices.map(([a,b,c,d]) => mod(a+d));
  const words = meridians.map(w => {
    if (!Array.isArray(w) || !w.every(x => [-3,-2,-1,1,2,3].includes(x)))
      throw new Error("Words must use signed letters 1=a, 2=u, 3=t.");
    return w;
  });
  function power(x,n) { let z=id; while(n--) z=mul[z][x]; return z; }
  function order(x, projective=false) {
    for(let j=1;j<=120;j++) {
      const y=power(x,j);
      if(y===id || projective && y===central) return j;
    }
    throw new Error("Order bound violated");
  }
  function generated(gens) {
    const seen=new Set([id]), todo=[id];
    for(let i=0;i<todo.length;i++) for(const g of gens) {
      const x=mul[todo[i]][g];
      if(!seen.has(x)) { seen.add(x); todo.push(x); }
    }
    return seen.size; // A finite multiplicative submonoid is the subgroup.
  }
  function canonical(triple, projective=false) {
    const enc = ([a,u,t]) => (a*120+u)*120+t;
    let least=Infinity;
    for(let q=0;q<120;q++) {
      const acted=triple.map(x => mul[mul[q][x]][inv[q]]);
      least=Math.min(least,enc(projective ? acted.map(x=>p[x]) : acted));
    }
    return least;
  }
  function evalWord(w,triple) {
    let y=id;
    for(const x of w) {
      const g=triple[Math.abs(x)-1];
      y=mul[y][x>0 ? g : inv[g]];
    }
    return y;
  }
  let total=0;
  const binary=new Map(), projective=new Map(), killedBinary=new Set(), killedProjective=new Set();
  for(let a=0;a<120;a++)for(let u=0;u<120;u++) {
    const b=mul[mul[mul[a][power(u,2)]][a]][power(u,3)];
    if(ctr[b]!==ctr[a])continue; // only discard visibly nonconjugate matrices
    for(let t=0;t<120;t++) {
      if(mul[mul[inv[t]][a]][t]!==b)continue;
      const triple=[a,u,t];
      if(generated(triple)!==120)continue;
      total++;
      const bk=canonical(triple), pk=canonical(triple,true);
      binary.set(bk,triple); projective.set(pk,triple);
      const values=words.map(w=>evalWord(w,triple));
      if(values.every(x=>x===id))killedBinary.add(bk);
      if(values.every(x=>p[x]===projId))killedProjective.add(pk);
    }
  }
  function tally(values) {
    const c={};
    for(const n of values)c[n]=(c[n]||0)+1;
    return c;
  }
  function permStats(map,isp){
 const idOf=x=>canonical(x,isp), conj=([a,u,t])=>[inv[a],inv[u],mul[t][mul[mul[a][power(u,2)]][a]]], twist=([a,u,t])=>[a,u,mul[inv[a]][t]];
 const j=new Map(), T=new Map(), lt=new Map(); const unseen=new Set(map.keys()), components=[];
 const lengthCounts={};const fixed=[];
 for(const [k,v]of map) {j.set(k,idOf(conj(v)));T.set(k,idOf(twist(v)));lt.set(k,order(v[0],isp));}
 const cycSeen=new Set();
 for(const a of map.keys())if(!cycSeen.has(a)){let c=[a];cycSeen.add(a);for(let b=T.get(a);b!==a;b=T.get(b)){c.push(b);cycSeen.add(b)} lengthCounts[c.length]=(lengthCounts[c.length]||0)+1;}
 for(const [k,v]of map){if(!map.has(T.get(k))||!map.has(j.get(k))||j.get(j.get(k))!==k||j.get(T.get(j.get(T.get(k))))!==k)throw Error("bad automorphism");}
 for(let k=0;k<2;k++){
 let a={};for(const [c,v]of map){const d=k?j.get(T.get(c)):j.get(c);if(c===d){const q=lt.get(c);a[q]=(a[q]||0)+1;}}
 fixed.push(a);
 }
 for(const a of map.keys())if(unseen.has(a)){let c=[a];unseen.delete(a);for(let i=0;i<c.length;i++)for(const b of [T.get(c[i]),j.get(c[i])])if(unseen.has(b)){unseen.delete(b);c.push(b)} components.push([lt.get(c[0]),c.length]);}
 return {lengthCounts, fixed, components:components.sort((x,y)=>x[0]-y[0]||x[1]-y[1])};
 }
 return { projective:permStats(projective,true), binary:permStats(binary,false), total, nrBinary:binary.size, nrProjective:projective.size,
    binaryByOrder:tally(binary.values()), projectiveByOrder:tally(projective.values()),
    killedBinary:[...killedBinary].sort((a,b)=>a-b),
    killedProjective:[...killedProjective].sort((a,b)=>a-b) };
}
