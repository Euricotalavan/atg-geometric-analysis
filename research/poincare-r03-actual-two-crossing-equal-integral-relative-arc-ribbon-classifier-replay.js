// R626 exact finite ribbon walk audit for two actual oriented joining arcs.
// Edges 1,2,3 follow A; edges 4,5,6 follow B.  Negative labels reverse edges.
// The primary note supplies the surface topology and minimality argument.
"use strict";
const target=[1,1,1,-1,-1,-1];
function eq(x,y){return JSON.stringify(x)===JSON.stringify(y)}
function audit(perm,sgn) {
  const edges=[[0,1],[1,2],[2,3],[0,perm[0]],[perm[0],perm[1]],[perm[1],3]];
  const rotation={0:[1,4],3:[-3,-6]};
  for(let v=1;v<=2;v++){
    const af=edges.findIndex((e,k)=>k<3&&e[0]===v)+1;
    const ab=-edges.findIndex((e,k)=>k<3&&e[1]===v)-1;
    const bf=edges.findIndex((e,k)=>k>=3&&e[0]===v)+1;
    const bb=-edges.findIndex((e,k)=>k>=3&&e[1]===v)-1;
    rotation[v]=sgn[v-1]>0?[af,bf,ab,bb]:[af,bb,ab,bf];
  }
  // Traverse a directed edge, then take the cyclic predecessor of its reverse
  // at the next vertex.  This gives the consistently oriented ribbon cuffs.
  const previous={};
  for(const rr of Object.values(rotation))
    for(let i=0;i<rr.length;i++)previous[rr[i]]=rr[(i+rr.length-1)%rr.length];
  const walks=[],seen=new Set();
  for(let k=1;k<=6;k++)for(const h of [k,-k]){
    if(seen.has(h))continue;
    const w=[];let q=h;
    do { if(seen.has(q))throw Error("bad face overlap");
      seen.add(q);w.push(q);q=previous[-q];
    }while(q!==h);
    walks.push(w);
  }
  if(seen.size!==12)throw Error("missing half-edge");
  const chains=walks.map(w=>{const c=Array(6).fill(0);
    for(const h of w)c[Math.abs(h)-1]+=Math.sign(h);return c});
  const sum=target.map((_,j)=>chains.reduce((s,c)=>s+c[j],0));
  if(sum.some(x=>x))throw Error("not all boundary orientations consistent");
  const b=walks.length,g=(4-b)/2; // ribbon graph χ=-2
  const ss=sgn.join(",");
  let coeff=null;
  if(perm[0]===1){
    const table={"-1,-1":[0,-1,-2,-3],"-1,1":[0,-1,-2,0],
                 "1,-1":[0,-1,1,-1],"1,1":[0,-1,1,2]};
    coeff=table[ss];
    if(g!==0||b!==4)throw Error("wrong planar ribbon type");
    const combination=target.map((_,j)=>chains.reduce((s,c,k)=>s+c[j]*coeff[k],0));
    if(!eq(combination,target))throw Error("boundary coefficient audit failed");
  }else{
    if(g!==1||b!==2)throw Error("wrong genus-one ribbon type");
    if(!eq(chains[0],chains[1].map(x=>-x)))throw Error("bad two-boundary relation");
    // D is not even a rational multiple of the first cuff: find a zero
    // coefficient there at an edge on which D has a nonzero coefficient.
    if(!chains[0].some((x,i)=>x===0&&target[i]!==0))
      throw Error("no witnessed nonspan coefficient");
  }
  return {perm,sgn,b,g,walks,chains,coeff};
}
let rows=[];
for(const perm of [[1,2],[2,1]])
  for(const s of [-1,1])for(const t of [-1,1])rows.push(audit(perm,[s,t]));
console.log(JSON.stringify({rows,planar:rows.filter(r=>r.g===0).length,
                            excluded_genus_one:rows.filter(r=>r.g===1).length}));