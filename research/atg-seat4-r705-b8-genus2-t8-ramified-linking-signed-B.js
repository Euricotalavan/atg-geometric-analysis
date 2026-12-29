// R705 independent winding B: trace oriented signed lower rims (no input physical rims),
// lower chamber flood-fill, branch pair sign coloring, exact integer signed equalities.
function run(reps){
 const results=[];
 for(const rep of Object.values(reps)){
  const m=rep.mate,v=x=>x/6|0,k=x=>x%6>>1,s=x=>x&1,h=(v,k,s)=>6*v+2*k+s,c=x=>(x&1)+(x>>1&1)+(x>>2&1);
  const H=Array.from({length:48},(_,i)=>i),arcs=H.filter(x=>s(x)&&x<m[x]);
  function tr(x,a){let i=k(x),j=k(m[x]);return a===i?j:a===(i+1)%3?(j+2)%3:(j+1)%3}
  function maskMove(x,b){return [0,1,2].reduce((r,i)=>r|((b>>i&1)<<tr(x,i)),0)}
  // Independent lower octant chamber graph flood, using actual local edge sectors and signed sheet transport.
  const adj=Array.from({length:64},()=>[]);
  for(const x of H)if(x<m[x])for(let b=0;b<8;b++)if((b>>k(x)&1)===s(x)){
   let a=8*v(x)+b,z=8*v(m[x])+maskMove(x,b);adj[a].push(z);adj[z].push(a)
  }
  const lid=new Int8Array(64).fill(-1);for(let a=0;a<64;a++)if(lid[a]<0){lid[a]=a;let q=[a];while(q.length)for(let z of adj[q.pop()])if(lid[z]<0)lid[z]=a,q.push(z)}
  // Oriented lowest/median/upper rim walks directly from own signed ray mate.
  const rims=[];
  for(let d=0;d<3;d++){
   const act=H.filter(x=>d===1||s(x)===d/2),seen=new Set;
   const next=x=>{let y=m[x];return d===1?h(v(y),(k(y)+1)%3,1-s(y)):h(v(y),(k(y)+2)%3,s(y))};
   for(let a of act)if(!seen.has(a)){
    let f=[],x=a;do{if(seen.has(x))throw Error("rim cycle");seen.add(x);f.push(x);x=next(x)}while(x!==a);
    const corners=f.map((x,i)=>{let y=m[f[(i+f.length-1)%f.length]],j=3-k(x)-k(y),b=(s(x)<<k(x))|(s(y)<<k(y));if(v(x)!==v(y)||k(x)===k(y)||c(b)!==d)throw Error("real selected sector");return {x,j,b,v:v(x)}});
    rims.push({d,f,key:f.join(','),corners});
   }
  }
  const marks=rims.filter(F=>F.d===2&&F.f.length===1).map(F=>{let a=F.corners[0];return {key:F.key,v:a.v,j:a.j,m2:lid[8*a.v+a.b],m3:lid[8*a.v+7]}});
  if(marks.length!==8)throw Error("eight marks");
  const g=Array.from({length:8},()=>[]);
  for(const x of marks)for(const d of ["m2","m3"]){
   let others=marks.filter(y=>y[d]===x[d]&&y.v!==x.v);if(others.length!==1)throw Error("one branch arc per chamber");g[x.v].push(others[0].v)
  }
  const vs=Array(8).fill(0);vs[0]=1;const q=[0];while(q.length){let a=q.pop();for(const b of g[a]){if(vs[b]===0)vs[b]=-vs[a],q.push(b);else if(vs[b]!==-vs[a])throw Error("K orientation parity")}}
  if(vs.some(x=>x===0))throw Error("K disconnected");
  const branchCycle=[0];let last=0,mode="m3";do{const a=marks.find(z=>z.v===last),b=marks.find(z=>z[mode]===a[mode]&&z.v!==last);last=b.v;mode=mode==="m3"?"m2":"m3";if(last!==0)branchCycle.push(last)}while(last!==0);
  const rows=[];
  for(const F of rims){
   const visited=new Set,inside=[0,1,2].filter(a=>F.corners[0].b>>a&1);
   for(const a of inside)if(!visited.has(a)){
    let l=a,coeff=Array(12).fill(0),track=[];do{
     visited.add(l);
     for(const z of F.corners){if(!(z.b>>l&1))throw Error("corner selected inside transport");track.push([z.x,l]);if(l===k(z.x)&&s(z.x)){let x=Math.min(z.x,m[z.x]),i=arcs.indexOf(x);coeff[i]+=z.x===x?1:-1}l=tr(z.x,l)}
    }while(l!==a);
    let mark=F.d===2&&F.f.length===1;if(track.length!==F.f.length*(mark?2:1))throw Error("branch disk degree");rows.push({face:F.key,track,coeff,rhs:mark?vs[F.corners[0].v]:0})
   }
  }
  // Independent exact signed relation propagation (rows here have ≤2 nonzero unit coefficients).
  const u=Array.from({length:13},(_,i)=>i),sg=Array(13).fill(1),val=Array(13).fill(0),known=Array(13).fill(false);
  // Simpler explicit graph of constraints w_i = ±w_j and anchored values from one-variable rows, no Gaussian arithmetic.
  const rel=Array.from({length:12},()=>[]),w=Array(12).fill(null),todo=[],anchors=[];
  for(let ri=0;ri<rows.length;ri++){let r=rows[ri],J=r.coeff.map((a,j)=>a?j:-1).filter(j=>j>=0);
   if(J.length===0){if(r.rhs!==0)throw Error("zero row");continue}
   if(J.some(j=>Math.abs(r.coeff[j])!==1))throw Error("nonunit relation");
   if(J.length===1){let a=J[0],x=r.rhs/r.coeff[a];if(w[a]!==null&&w[a]!==x)throw Error("inconsistent anchor");if(w[a]===null)w[a]=x,todo.push(a),anchors.push([ri,a,x])}
   else if(J.length===2&&r.rhs===0){let [a,b]=J,z=-r.coeff[a]*r.coeff[b];rel[a].push([b,z,ri]);rel[b].push([a,z,ri])}
   else throw Error("unexpected exact relation pattern")
  }
  const steps=[];while(todo.length){let a=todo.shift();for(const [b,z,ri] of rel[a]){let val=z*w[a];if(w[b]===null){w[b]=val;todo.push(b);steps.push([ri,a,b,val])}else if(w[b]!==val)throw Error("conflicting signed cycle")}}
  if(w.some(x=>x===null)||rows.some(r=>r.coeff.reduce((a,c,j)=>a+c*w[j],0)!==r.rhs))throw Error("actual relation not fully solved");
  const con=arcs.map((x,i)=>[x,m[x],vs[v(x)],w[i],vs[v(x)]*w[i]]).filter(z=>v(z[0])!==v(z[1]));
  if(con.length!==4||con.some(z=>vs[v(z[0])]!==-vs[v(z[1])]))throw Error("actual J connector signs");
  results.push({example:rep.example,PS:arcs,marks,branchCycle,vs,rows,anchors,steps,w,con,lambda:con.reduce((s,e)=>s+e[4],0)})
 }
 return results;
}
return run(reps);