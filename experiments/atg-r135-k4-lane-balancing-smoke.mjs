// Finite bookkeeping test only, for the R135 generalized K4 twist.
// Scalar matrices over F2 check the global slot-count and fixed-map architecture;
// a separate two-by-two test catches the bad transpose. No spectral claim by code.
const assert=(cond,why)=>{if(!cond)throw new Error(why)};
const bit=(v,k)=>(v>>>k)&1;
const nV=4,nE=6,dV=3,D=2;
const eds=[];
for(let i=0;i<nV;i++)for(let j=i+1;j<nV;j++)eds.push((i+j)%2===0?[j,i]:[i,j]);
const orders=[[2,0,1],[4,0,3],[3,5,1],[5,2,4]];
const ord=orders.map(a=>new Map(a.map((e,j)=>[e,j])));
orders.forEach((a,v)=>assert(a.length===dV&&a.every(i=>eds[i].includes(v)),"bad incidence"));
const words=[[1,0,1],[1,1,0],[0,1,1],[0,0,1]].map((b,i)=>({b,i}));
const type=[0,0,1,2,3]; // one repeat, three other tags
const counts=words.map(({i})=>type.filter(j=>j===i).length);
const group=D**(nE-dV), blocks=type.length*D**nE;
const desired=(c,ei)=>{const [u,v]=eds[ei]; return words[c].b[ord[u].get(ei)]*words[c].b[ord[v].get(ei)]};
const shuffle=(a,key)=>{a=[...a];let x=key;
  for(let i=a.length-1;i>0;i--){x=(Math.imul(x,1664525)+1013904223)>>>0;
    const j=x%(i+1);[a[i],a[j]]=[a[j],a[i]];} return a;};
const key=(mt,c)=>mt*words.length+c;
const bin=Array.from({length:nV},()=>new Map());
const layout=Array.from({length:nV},(_,v)=>{
  const row=[];for(let mt=0;mt<D**dV;mt++)for(let g=0;g<group;g++){
    const w=shuffle(type,1+104729*v+8191*mt+59*g);
    for(const c of w){const p=row.length; row.push({ct:c,mt});
      const k=key(mt,c),bu=bin[v].get(k)??[];bu.push(p);bin[v].set(k,bu);}
  }
  return row;
});
for(let v=0;v<nV;v++){
  assert(layout[v].length===blocks,"different page counts");
  for(let mt=0;mt<D**dV;mt++)for(let c=0;c<words.length;c++)
    assert(bin[v].get(key(mt,c)).length===group*counts[c],"wrong physical count");
}
const slotTuple=(c,all,v)=>orders[v].reduce((t,ei,j)=>{
  const p=bit(all,ei), inHead=eds[ei][1]===v;
  return t|((p^(inHead?desired(c,ei):0))<<j);
},0);
const match=[];
const count=Array.from({length:nV},()=>new Map());
for(let all=0;all<2**nE;all++)for(const c of type){
  const positions=[];
  for(let v=0;v<nV;v++){
    const mt=slotTuple(c,all,v), k=key(mt,c), bu=bin[v].get(k);
    count[v].set(k,1+(count[v].get(k)??0));
    assert(bu&&bu.length,"global-to-physical multiplicity exceeded");
    positions.push(bu.shift());
  }
  match.push({c,all,positions});
}
assert(match.length===blocks,"global term count");
for(let v=0;v<nV;v++){
  assert(new Set(match.map(m=>m.positions[v])).size===blocks,"not a page bijection");
  for(const [k,bu] of bin[v])assert(bu.length===0&&count[v].get(k)===group*counts[k%words.length],"wrong symbolic count");
}
const anchor=Array.from({length:nV-1},()=>Array(blocks));
for(const row of match)for(let v=1;v<nV;v++)anchor[v-1][row.positions[0]]=row.positions[v];
for(const p of anchor)assert(p.every(x=>Number.isInteger(x))&&new Set(p).size===blocks,"failed reindexing page 1");
let checked=0;
for(const {c,positions} of match)for(const [ei,[u,v]] of eds.entries()){
  const U=layout[u][positions[u]],V=layout[v][positions[v]];
  const A=bit(U.mt,ord[u].get(ei)),B=bit(V.mt,ord[v].get(ei));
  assert(U.ct===c&&V.ct===c,"wrong local tag");
  assert((A^B)===desired(c,ei),"wrong coefficient");checked++;
}
// Rank 2 check in F2, u,v asymmetric even though scalar K4 case can't see transpose.
const u=[1,0],v=[1,1]; let wrongTranspose=0;
for(let mask=0;mask<16;mask++){
  const P=[[bit(mask,0),bit(mask,1)],[bit(mask,2),bit(mask,3)]];
  const W=u.map(x=>v.map(y=>x*y)); const Q=P.map((r,i)=>r.map((x,j)=>x^W[i][j]));
  const A=[[1,0,...P[0]],[0,1,...P[1]]],B=[[Q[0][0],Q[1][0],1,0],[Q[0][1],Q[1][1],0,1]];
  const wrong=[[...Q[0],1,0],[...Q[1],0,1]];
  const mul=(a,b)=>a.reduce((z,x,k)=>z^(x*b[k]),0);
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){
    assert(mul(A[i],B[j])===W[i][j],"rank-2 wrong coefficient");
    if(mul(A[i],wrong[j])!==W[i][j])wrongTranspose++;
  }
}
assert(wrongTranspose>0,"missing negative control");
console.log({K4_edges:nE,degree:dV,matrixTuplesPerPage:D**dV,groupsPerTuple:group,
 wordsPerPage:D**nE,independentWordsTotal:nV*D**nE,blocksPerPage:blocks,relativePermutations:anchor.length,
 edgeBlockCoefficientsChecked:checked,rank2WrongTransposeRejectedEntries:wrongTranspose});
