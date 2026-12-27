/* R639. Complete necessary source-ribbon enumeration with a low/middle projection-guard derivative of an actual one-normalized-component,
   exactly-two-triple boundary chart. No geometric realization claimed.
   Normalized parameter slots j=0,...,5. + occurrence j, - occurrence 6+j.
   Each slot contributes an incoming dart 2o and outgoing dart 2o+1.
   Real pair-curve local cyclic or transitive triangle specifies the old source vertices
   (each a pair of parametrized occurrences). At each vertex precisely two oriented
   crossing rotations alternate its two branches. All 2^6 rotations are enumerated.
   Connected source graph has V=6,E=12; in a genuine old sphere its face count is 8.
   k on each interval j->j+1 alternates, so both choices kbit are checked.
   Each actual rim collar of a source region has constant face label 1+k1+k2.
   Digon counted only when its two corner target values differ and its normalized arcs differ.
   New derivative: identify face-side components across k0 edges, assign each real triple source vertex to its unique non-high component; verify each lifted edge has both endpoints in that component. Count actual paired image-arc collisions and same-target triple preimage collisions in each closed component. No isolated additions enumerated; their inability to split a connected triple-bearing graph collar is separate geometric proof. Output is counts of necessary marked finite states, NOT isotopy types. */
const permutations3=x=>[[x[0],x[1],x[2]],[x[0],x[2],x[1]],[x[1],x[0],x[2]],
                        [x[1],x[2],x[0]],[x[2],x[0],x[1]],[x[2],x[1],x[0]]];
const popcount=x=>{let n=0;while(x){n+=x&1;x>>=1;}return n;};
function localVertices(x,type){
  // Cyclic tournament: each + occurrence matches a - occurrence in one of the two 3-cycles.
  if(type==="C")return [1,2].map(s=>x.map((i,j)=>[i,6+x[(j+s)%3]]));
  // Transitive tournament, edges a=(source -> middle), b=(source -> sink),
  // c=(middle -> sink). Source vertex plus-self a,b; sink minus-self b,c;
  // middle mutual c+,a-. The six choices assign the three actual parameter slots.
  return permutations3(x).map(([a,b,c])=>[[a,b],[6+b,6+c],[c,6+a]]);
}
const outgoing=o=>2*o+1,incoming=o=>2*o;
const successor=o=>(o<6?0:6)+(o%6+1)%6;
const predecessor=o=>(o<6?0:6)+(o%6+5)%6;
// Normalized interval index of an actual dart; the two real lifts share that interval index.
const interval=d=>d%2?Math.floor(d/2)%6:predecessor(Math.floor(d/2))%6;
// Edge reversal sends an outgoing dart to incoming dart of next occurrence, and vice versa.
const reverse=d=>d%2?incoming(successor(Math.floor(d/2))):outgoing(predecessor(Math.floor(d/2)));
function check(p,q,vertices,rotationMask,kbit){
  const rotation=Array(24), vertexOf=Array(12);
  for(let v=0;v<6;v++){
    const [a,b]=vertices[v];vertexOf[a]=v;vertexOf[b]=v;
    const ring=((rotationMask>>v)&1)
      ?[outgoing(a),outgoing(b),incoming(a),incoming(b)]
      :[outgoing(a),incoming(b),incoming(a),outgoing(b)];
    for(let i=0;i<4;i++)rotation[ring[i]]=ring[(i+1)%4];
  }
  // Each cycle of this standard dart permutation is an actual oriented face-rim trace
  // of the regular neighborhood. In an actual sphere there are no positive-genus complements.
  const used=new Set(),faces=[];
  for(let d=0;d<24;d++)if(!used.has(d)){
    const f=[];let u=d;
    do{f.push(u);used.add(u);u=rotation[reverse(u)];}while(u!==d);
    faces.push(f);
  }
  if(faces.length!==8)return {sphere:false};
  const faceLabels=faces.map(f=>f.map((d,i)=>1+(interval(d)+kbit)%2+
                                                  (interval(f[(i+1)%f.length])+kbit)%2));
  if(faceLabels.some(v=>v.some(x=>x!==v[0])))return {sphere:true,constant:false};
  let highCross=0,lowCross=0;
  const pSet=new Set(p);
  for(let i=0;i<6;i++)if(pSet.has(i)!==pSet.has((i+1)%6)){
    if((i+kbit)%2)highCross++;else lowCross++;
  }
  let highDigon=0,mixedDigon=0,lowDigon=0,highMonogon=0,lowMonogon=0;
  const actualDigons=[],actualMonogons=[];
  for(let i=0;i<faces.length;i++){
    const f=faces[i],label=faceLabels[i][0];
    if(f.length===1){
      if(label===3)highMonogon++;
      if(label===1)lowMonogon++;
      actualMonogons.push({face:i,label,darts:f});
    }
    if(f.length!==2)continue;
    const v0=vertexOf[Math.floor(f[0]/2)],v1=vertexOf[Math.floor(f[1]/2)];
    // v0,v1 are actual distinct source crossings over DISTINCT target triples.
    // The two sides are distinct normalized regular arcs.
    if(v0===v1||(v0<3)===(v1<3)||interval(f[0])===interval(f[1]))continue;
    if(label===3)highDigon++;
    else if(label===2)mixedDigon++;
    else lowDigon++;
    actualDigons.push({face:i,label,darts:f,intervals:f.map(interval),vertices:[v0,v1]});
  }

  const faceOf=Array(24);
  faces.forEach((f,i)=>f.forEach(d=>faceOf[d]=i));
  const lab=faceLabels.map(x=>x[0]);
  const parent=faces.map((_,i)=>i);
  const find=x=>parent[x]===x?x:(parent[x]=find(parent[x]));
  const merge=(a,b)=>{a=find(a);b=find(b);if(a!==b)parent[b]=a};
  for(let d=0;d<24;d++)if(d<reverse(d) && (interval(d)+kbit)%2===0)merge(faceOf[d],faceOf[reverse(d)]);
  const byRoot=new Map();
  lab.forEach((x,i)=>{if(x===3)return;let r=find(i);if(!byRoot.has(r))byRoot.set(r,{faces:[],verts:[],badArc:[],badTriple:[]});byRoot.get(r).faces.push(i)});
  const uOfV=Array(6);
  for(let v=0;v<6;v++){
    const [a,b]=vertices[v], ff=[2*a,2*a+1,2*b,2*b+1].map(d=>faceOf[d]).filter(f=>lab[f]!==3).map(find);
    if(new Set(ff).size!==1)throw Error('vertex sector not connected');
    uOfV[v]=ff[0];byRoot.get(ff[0]).verts.push(v)
  }
  for(let v=0;v<6;v++)for(let w=v+1;w<6;w++)if((v<3)===(w<3)&&uOfV[v]===uOfV[w])byRoot.get(uOfV[v]).badTriple.push([v,w]);
  for(let i=0;i<6;i++){
    const j=(i+1)%6;
    if(uOfV[vertexOf[i]]!==uOfV[vertexOf[j]]||uOfV[vertexOf[i+6]]!==uOfV[vertexOf[j+6]])throw Error("Actual lifted edge endpoints lie on different closed low components");
    const u=uOfV[vertexOf[i]],v=uOfV[vertexOf[i+6]];
    if(u===v)byRoot.get(u).badArc.push(i)
  }
  const components=[...byRoot.values()];
  const inj=components.filter(x=>!x.badArc.length&&!x.badTriple.length);
  const pattern=components.map(x=>[x.verts.length,x.faces.filter(f=>lab[f]===1).length,x.faces.filter(f=>lab[f]===2).length,x.badTriple.length,x.badArc.length].join('/')).sort().join(';');
  const key=[highCross,lowCross,highDigon,mixedDigon,lowDigon,highMonogon,lowMonogon,inj.length,pattern].join(",");
  return {sphere:true,constant:true,key,faces,faceLabels:faceLabels.map(x=>x[0]),actualDigons,actualMonogons,components};
}
const summary={};
for(const [typeP,typeQ] of [["C","C"],["C","T"],["T","T"]]){
  const out={baseCases:0,sphereBaseCases:0,kChoicesExamined:0,sphereKChoices:0,
             constantLabelCases:0,rows:{},witnesses:{}};
  for(let mask=0;mask<64;mask++)if(popcount(mask)===3){
    const p=[],q=[];
    for(let i=0;i<6;i++)((mask>>i)&1?p:q).push(i);
    for(const mp of localVertices(p,typeP))for(const mq of localVertices(q,typeQ)){
      const vertices=mp.concat(mq);
      for(let rotationMask=0;rotationMask<64;rotationMask++){
        out.baseCases++;
        for(let kbit=0;kbit<2;kbit++){
          out.kChoicesExamined++;
          const r=check(p,q,vertices,rotationMask,kbit);
          if(kbit===0&&r.sphere)out.sphereBaseCases++;
          if(r.sphere)out.sphereKChoices++;
          if(!r.constant)continue;
          out.constantLabelCases++;
          out.rows[r.key]=(out.rows[r.key]||0)+1;
          if(!out.witnesses[r.key])out.witnesses[r.key]={p,q,vertices,rotationMask,kbit,
             faces:r.faces,faceLabels:r.faceLabels,actualDigons:r.actualDigons,actualMonogons:r.actualMonogons, lowComponents:r.components};
        }
      }
    }
  }
  summary[typeP+typeQ]=out;
}
for(const type of ["CC","CT","TT"])console.log(JSON.stringify({type,...summary[type]}));