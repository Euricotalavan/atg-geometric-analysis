return function(){
 const cases=[ [2,2,[[0,0],[0,1],[1,0]]],[2,3,[[0,0],[0,1],[1,2]]],[3,2,[[0,0],[1,0],[2,1]]],[3,3,[[0,0],[1,1],[2,2]]] ];
 const outputs=[];
 for(const [p,n,R] of cases){
  const recset=new Set(R.map(([i,j])=>i*n+j));
  const stats={p,n,R,cycles:0,assign:0,coverfail:0,parfail:0,rankfail:0,surv:0,hist:{},records:[]};
  const unplaced=[{sign:1,num:-1},...Array.from({length:p},(_,num)=>({sign:0,num})),...Array.from({length:n},(_,num)=>({sign:1,num}))];
  function evaluate(path){
   stats.cycles++;
   let counts=[p,n];const C=path.map(z=>({...z,label:z.num===-1?'R':z.num===-2?'i'+counts[z.sign]:String(z.num),idx:z.num===-2?counts[z.sign]++:z.num}));
   if(counts[0]!==counts[1])throw Error('unequal counts');
   const m=counts[0],E=Array.from({length:m},()=>Array(m).fill(0));
   for(let k=0;k<C.length;k++){const u=C[k],v=C[(k+1)%C.length];if(u.sign===v.sign)throw Error('not alternating');if(u.num===-1||v.num===-1)continue;let a=u.sign===0?u:v,b=u.sign===0?v:u;E[a.idx][b.idx]=1;}
   const off=[];for(let i=0;i<p;i++)for(let j=0;j<n;j++)if(E[i][j]&&!recset.has(i*n+j))off.push([i,j]);
   for(let code=0;code<27;code++)for(let mask=0;mask<(1<<off.length);mask++){
    stats.assign++;
    const q=[code%3,Math.floor(code/3)%3,Math.floor(code/9)%3,...off.map((_,k)=>(mask>>k)&1)];
    const list=R.concat(off),edges=[];
    for(let k=0;k<list.length;k++)if(q[k])edges.push(list[k][0]*n+list[k][1]);
    let cover=false;for(let i=0;i<p&&!cover;i++)for(let j=0;j<n&&!cover;j++){let anyOutside=false;for(let u of edges)if(Math.floor(u/n)!==i&&u%n!==j)anyOutside=true;if(!anyOutside)cover=true;}
    if(cover){stats.coverfail++;continue;}
    const M=E.map(row=>row.slice());for(let k=0;k<list.length;k++)if(q[k]&1){const [i,j]=list[k];M[i][j]=1-M[i][j];}
    let bad=false;for(let i=0;i<m;i++){let r=0,c=0;for(let j=0;j<m;j++){r+=M[i][j];c+=M[j][i];}if(r%2||c%2||r===0)bad=true;}
    if(bad){stats.parfail++;continue;}
    // All-ones is a left kernel vector from column parity. Rank m-1 iff there is no proper nonzero zero XOR of rows.
    const masks=M.map(row=>row.reduce((acc,bit,j)=>acc|(bit<<j),0));
    let extra=false;for(let s=1;s<(1<<m)-1&&!extra;s++){let z=0;for(let i=0;i<m;i++)if((s>>i)&1)z^=masks[i];if(!z)extra=true;}
    if(extra){stats.rankfail++;continue;}
    stats.surv++;const adj=C[1].num===-1||C[C.length-1].num===-1;const histkey=(adj?'adj':'nonadj')+':'+q.reduce((a,b)=>a+b,0);stats.hist[histkey]=(stats.hist[histkey]||0)+1;
    stats.records.push(JSON.stringify([C.map(z=>(z.sign?'n':'p')+z.label),q]));
   }
  }
  // Enumerate alternating words directly, choosing a next special of required sign or an inactive vertex.
  // Rare vertices are never adjacent to an inactive. Nonrare consecutive specials realize either no gap (opposite sign), one inactive (same sign), or two inactive (opposite sign).
  function extend(path,left,inact){
   if(left.length===0){if(inact!==0||path[path.length-1].sign!==1)return;evaluate(path);return;}
   const nextSign=1-path[path.length-1].sign;
   for(let index=0;index<left.length;index++){let z=left[index];if(z.sign!==nextSign||z.num===-1&&inact>0)continue;extend([...path,z],[...left.slice(0,index),...left.slice(index+1)],0);}
   if(inact<2){
    // Cannot place an inactive next to the last rare special. If any future valid special cannot be reached, the recursion simply stops.
    const last=path[path.length-1];if(last.num!==-1)extend([...path,{sign:nextSign,num:-2}],left,inact+1);
   }
  }
  extend([{sign:0,num:-1}],unplaced,0);
  stats.hist=Object.fromEntries(Object.entries(stats.hist).sort());stats.records.sort();outputs.push(stats);
 }
 return outputs;
}