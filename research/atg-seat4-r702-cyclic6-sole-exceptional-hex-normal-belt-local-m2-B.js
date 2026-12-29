// R702 independent B replay: stubs + DSU instead of direct dart graph traversal for components.
function main(){
 const parts=[];
 for(let i=0;i<=3;i++)for(let j=0;j<=3;j++)for(let k=0;k<=3;k++)if(i+j+k===3)parts.push([i,j,k]);
 const Mlist=[];
 function components(n,links){
  const p=[...Array(n)].map((_,i)=>i);
  function root(x){while(p[x]!==x){p[x]=p[p[x]];x=p[x]}return x}
  for(const [u,v] of links){const x=root(u),y=root(v);if(x!==y)p[y]=x}
  const S={};for(let i=0;i<n;i++)(S[root(i)]??=[]).push(i);
  return Object.values(S);
 }
 for(const x of parts)for(const y of parts)for(const z of parts){
  if(x.some((u,j)=>u+y[j]+z[j]!==3))continue;
  let M=[x,y,z],links=[];
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(M[i][j])links.push([i,j+3]);
  if(components(6,links).length===1)Mlist.push(M);
 }
 const counts={matrices:Mlist.length,rotations:0,threeHex:0,repeatedCorner:0,identityCandidate:0,cyclicParity:0,normalBeltCandidate:0,pass:0},stats={},rows=[];
 for(let mi=0;mi<Mlist.length;mi++){
  const M=Mlist[mi],stubs=Array.from({length:6},()=>[]),at=[],across=[];
  // Label stubs by edge ID and its endpoint, as in the frozen common registry.
  let m=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=M[i][j];k>0;k--){
    stubs[i].push(2*m);stubs[j+3].push(2*m+1);
    at[2*m]=i;at[2*m+1]=j+3;across[2*m]=2*m+1;across[2*m+1]=2*m;m++;
  }
  for(let rot=0;rot<64;rot++){
   counts.rotations++;
   const seen=new Set(),region=[];
   for(let start=0;start<18;start++){
    if(seen.has(start))continue;
    const rim=[];let s=start;
    while(!seen.has(s)){
      seen.add(s);rim.push(s);
      const b=across[s],v=at[b],j=stubs[v].indexOf(b);
      s=stubs[v][(j+(((rot>>v)&1)?2:1))%3];
    }
    if(s!==start)throw Error("noncycle");
    region.push(rim);
   }
   if(region.length!==3||!region.every(x=>x.length===6))continue;
   counts.threeHex++;
   if(region.every(x=>new Set(x.map(d=>at[d])).size===6)){counts.identityCandidate++;continue}
   counts.repeatedCorner++;
   // Solve local alternating companion sign consistency by direct XOR propagation on face sign variables.
   let rf=new Map();region.forEach((a,i)=>a.forEach((d,j)=>rf.set(d,[i,j%2])));
   const val=[undefined,undefined,undefined];
   let good=true;
   for(let i=0;i<3;i++)if(val[i]===undefined){
    val[i]=0;let Q=[i];
    while(Q.length){
     const z=Q.pop();
     for(const d of region[z]){
      let [j,p]=rf.get(d),[k,q]=rf.get(across[d]);
      let want=val[j]^p^q^1;
      if(val[k]===undefined){val[k]=want;Q.push(k)}else if(val[k]!==want)good=false;
     }
    }
   }
   if(!good)continue;counts.cyclicParity++;
   for(let f=0;f<3;f++)for(let a=0;a<6;a++){
    const F=region[f].slice(a).concat(region[f].slice(0,a)),G=region[(f+1)%3],H=region[(f+2)%3];
    // Enumerate all twelve true dihedral phases, then test actual compulsory path (rather than solve phase).
    for(const dir of [1,-1])for(let phase=0;phase<6;phase++){
      const tile=Array(18);
      F.forEach((d,i)=>tile[d]=i);
      G.forEach((d,i)=>tile[d]=6+i);
      H.forEach((d,j)=>{let i=dir*(j-phase);i=((i%6)+6)%6;tile[d]=6+i});
      const v0=tile[across[F[0]]],v3=tile[across[F[3]]];
      if(v0<6||v0!==v3)continue;
      counts.normalBeltCandidate++;
      let links=[];
      for(let i=0;i<9;i++)links.push([tile[2*i],tile[2*i+1]]);
      const C=components(12,links),ex=C.find(v=>v.includes(0));
      if(ex.length!==3||!ex.includes(3))throw Error("compulsory path lost");
      const residual=C.filter(v=>!v.includes(0));
      const type=residual.map(v=>(v.some(i=>i<6)?"P":"C")+v.length).sort().join(",");
      const pass=residual.every(v=>v.some(i=>i<6)?v.length<=4:(v.length===1||v.length===4));
      stats[type]=(stats[type]||0)+1;if(pass)counts.pass++;
      rows.push([mi,rot,f,a,dir,phase,type,pass?1:0]);
    }
   }
  }
 }
 return {counts,stats,rows};
}
return main();
