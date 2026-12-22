/*
 * Six-cycle independent check, only metric-free integer combinatorics.
 * Node 18+: node poincare-six-ribbon-independent-corner-sewing-dec22.mjs
 * --ledger: output all 240 (ordinary and mirror) JSON lines,
 * including distinct cuff masks, their signed labels, and selected cuff
 * numbers for every planar word. JSON indices are zero based.
 *
 * In contrast to a dart permutation, sew all left/right ribbon sides
 * as directed edges joining the 12 wedge corners, then take disjoint
 * set components. The direction only supplies the signed edge-label sum.
 */

function require(test, message) { if (!test) throw Error(message); }
const lift = {1:[1,0],2:[0,1],3:[-1,-1],"-1":[0,0],"-2":[0,0],"-3":[0,0]};
function* permutations(a, prefix=[]){
  if (!a.length) { yield prefix; return; }
  for (let i=0;i<a.length;i++)
    yield* permutations(a.filter((_,j)=>j!==i), [...prefix,a[i]]);
}
function cuffs(word, mirror){
  const parent=Array.from({length:12},(_,i)=>i);
  const outDegree=Array(12).fill(0), inDegree=Array(12).fill(0);
  function find(a){while(parent[a]!==a)a=parent[a];return a;}
  function join(a,b){const A=find(a),B=find(b);if(A!==B)parent[B]=A;}
  // A corner r means the wedge immediately counterclockwise after ray r.
  // Ordinary CCW ray slots: +out, -out, +in, -in.
  function corner(visit, outgoing, previous) {
    let ray=(outgoing?0:2)+(visit<0?1:0);
    if(mirror)ray=(4-ray)%4;
    return 4*(Math.abs(visit)-1)+(ray+(previous?3:0))%4;
  }
  const sewn=[];
  function attach(a,b,dx,dy){
    join(a,b);++outDegree[a];++inDegree[b];
    sewn.push({a,b,dx,dy});
  }
  for(let j=0;j<word.length;j++){
    const a=word[j],b=word[(j+1)%word.length];
    const dx=lift[b][0]-lift[a][0],dy=lift[b][1]-lift[a][1];
    // With surface on left, right side runs forward, left side backward.
    attach(corner(a,true,true),corner(b,false,false),dx,dy);
    attach(corner(b,false,true),corner(a,true,false),-dx,-dy);
  }
  require(outDegree.every(x=>x===1)&&inDegree.every(x=>x===1),"bad corner degrees");
  const comps=new Map();
  for(let i=0;i<12;i++){
    const r=find(i);
    if(!comps.has(r))comps.set(r,{corners:[],vector:[0,0]});
    comps.get(r).corners.push(i);
  }
  for(const {a,b,dx,dy} of sewn){
    require(find(a)===find(b),"cross-component side");
    const f=comps.get(find(a));f.vector[0]+=dx;f.vector[1]+=dy;
  }
  const ans=[...comps.values()].sort((a,b)=>a.corners[0]-b.corners[0]);
  require(ans.reduce((x,c)=>x+c.vector[0],0)===0&&
          ans.reduce((y,c)=>y+c.vector[1],0)===0,"uncancelled cuff sum");
  return ans;
}
function subsets(c){
  const result=[];
  for(let m=1;m<(1<<c.length)-1;m++){
    let x=0,y=0,cuffs=[];
    for(let j=0;j<c.length;j++)if(m&(1<<j)){x+=c[j].vector[0];y+=c[j].vector[1];cuffs.push(j);}
    result.push({mask:m,cuffs,vector:[x,y]});
  }
  return result;
}
function witness(c){
  const s=subsets(c);
  const a=s.filter(({vector:[x,y]})=>Math.abs(x)===1&&y===0);
  const b=s.filter(({vector:[x,y]})=>x===0&&Math.abs(y)===1);
  const options=[];
  for (const A of a) for(const B of b) if(!(A.mask&B.mask)) options.push([A,B]);
  const score=([A,B])=>A.cuffs.length+B.cuffs.length;
  options.sort((u,v)=>score(u)-score(v)||u[0].mask-v[0].mask||u[1].mask-v[1].mask);
  return options[0]??null;
}
function histogram(counts,key){counts[key]=(counts[key]??0)+1;}
function run(mirror,ledger){
  const genera={}, witnessSizes={}, maskTotalSizes={};
  let count=0;
  for(const p of permutations([-1,2,-2,3,-3])){
    const word=[1,...p],cc=cuffs(word,mirror);
    const g=(5-cc.length)/2;
    require([0,1,2].includes(g),"invalid genus: "+word);
    const pair=g===0?witness(cc):null;
    if(g===0){
      require(pair!==null,"no disjoint pure cuffs: "+JSON.stringify({word,cc}));
      const [A,B]=pair;
      require(Math.min(A.cuffs.length,B.cuffs.length)===1,"unexpected no singleton witness");
      histogram(witnessSizes,A.cuffs.length+","+B.cuffs.length);
      histogram(maskTotalSizes,A.cuffs.length+B.cuffs.length);
    }
    histogram(genera,g);
    if(ledger)console.log(JSON.stringify({mirror,word,g,cc,pair}));
    ++count;
  }
  require(count===120,"missing word");
  require(genera[0]===42&&genera[1]===66&&genera[2]===12,"genus histogram mismatch");
  require(maskTotalSizes[2]===26&&maskTotalSizes[3]===8&&maskTotalSizes[4]===8,"witness histogram mismatch");
  return {mirror,count,genera,witnessSizes,maskTotalSizes};
}
const ledger=typeof process!=="undefined"&&process.argv.includes("--ledger");
const results=[run(false,ledger),run(true,ledger)];
if(!ledger)console.log(JSON.stringify(results));
