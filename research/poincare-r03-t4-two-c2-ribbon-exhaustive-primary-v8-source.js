
function t4Run(){
 const parts=[[0,1],[0,2],[0,3]];
 const hh=(v,k,s)=>6*v+2*k+s, vh=h=>Math.floor(h/6), kh=h=>Math.floor(h%6/2), sh=h=>h%2;
 const pp=(v,i,k,s)=>18*v+6*i+2*k+s, vp=p=>Math.floor(p/18), ip=p=>Math.floor(p%18/6), kp=p=>Math.floor(p%6/2), sp=p=>p%2;
 const allL=Array.from({length:24},(_,i)=>i), neg=allL.filter(h=>sh(h)===0),pos=allL.filter(h=>sh(h)===1);
 const allP=[];for(let v=0;v<4;v++)for(let i=0;i<3;i++)for(let k=0;k<3;k++)if(k!==i)for(let s=0;s<2;s++)allP.push(pp(v,i,k,s));
 function permutations(a){const out=[];function rec(i){if(i===a.length){out.push(a.slice());return;}for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];rec(i+1);[a[i],a[j]]=[a[j],a[i]];}}rec(0);return out;}
 const perm=permutations([0,1,2,3,4,5]);
 function rotSet(prev,seq,reverse){
   if(reverse)seq=seq.slice().reverse();
   for(let j=0;j<seq.length;j++)prev[seq[j]]=seq[(j+seq.length-1)%seq.length];
 }
 function comps(H,mate,V,n){
    const parent=Array.from({length:n},(_,i)=>i);
    function root(v){while(parent[v]!==v){parent[v]=parent[parent[v]];v=parent[v];}return v;}
    for(const h of H){let a=root(V(h)),b=root(V(mate[h]));if(a!==b)parent[b]=a;}
    const lab=Array.from({length:n},(_,v)=>root(v));const vs={};for(let v=0;v<n;v++)(vs[lab[v]]??=[]).push(v);
    const es={};for(const h of H)if(h<mate[h])es[lab[V(h)]]=(es[lab[V(h)]]||0)+1;
    return {lab,vs,es};
 }
 function circles(H,mate,prev,V,cc){
    let seen=new Set(),list=[];
    for(const h of H)if(!seen.has(h)){
      let cur=h,a=[];while(!seen.has(cur)){if(cur===undefined||cur===-1)throw Error('missing face');seen.add(cur);a.push(cur);cur=prev[mate[cur]];}
      if(cur!==h)throw Error('face not closed');
      list.push({a,c:cc.lab[V(h)]});
    }return list;
 }
 function ribbon(H,mate,prev,V,n){
    const C=comps(H,mate,V,n),F=circles(H,mate,prev,V,C);
    const R={};for(const f of F)(R[f.c]??=[]).push(f);
    let stats=Object.keys(C.vs).map(key=>{let Vn=C.vs[key].length,En=C.es[key],rf=R[key]||[];return {c:Number(key),v:Vn,e:En,r:rf.length,g:(2-Vn+En-rf.length)/2,lens:rf.map(f=>f.a.length).sort((a,b)=>a-b)};});
    return {C,F,stats};
 }
 function keyCycle(a){let m=Math.min(...a),i=a.indexOf(m);return a.slice(i).concat(a.slice(0,i)).join(',');}
 function eq(a,b){return a.length===b.length&&a.every((x,i)=>x===b[i]);}
 const stats={input:0,T1:0,T1Theta:0,T1TwoRims:0,T1FourRims:0,T3:0,T2:0,T1ThetaT2:0,T1TwoRimsT2:0,T1FourRimsT2:0,physicalValid:0,projection:0,planar:0,componentCount:0,shortSeparate:0};
 let rejects={dConstant:0,projMismatch:0,projMissing:0,physicalNotPlanar:0,compMismatch:0,shortTogether:0};
 let survivors=[],flags=[];
 // lower y+--z+ loops and x+ connecting pairs
 const upper=Array(24).fill(-1);
 for(let v=0;v<4;v++){let a=hh(v,1,1),b=hh(v,2,1);upper[a]=b;upper[b]=a;let c=hh(v,0,1),d=hh(v^1,0,1);upper[c]=d;}
 for(let pi=0;pi<parts.length;pi++){
  let A=parts[pi],B=[0,1,2,3].filter(v=>!A.includes(v)),H=A.flatMap(v=>[0,1,2].map(k=>hh(v,k,0))),K=B.flatMap(v=>[0,1,2].map(k=>hh(v,k,0)));
  for(let mi=0;mi<perm.length;mi++){
   let mate=upper.slice();for(let j=0;j<6;j++){let a=H[j],b=K[perm[mi][j]];mate[a]=b;mate[b]=a;}
   for(let eb=0;eb<16;eb++){
    stats.input++;flags.push(0);
    let r0=Array(24).fill(-1),r1=Array(24).fill(-1),r2=Array(24).fill(-1),rp=Array(72).fill(-1);
    for(let v=0;v<4;v++){
     const rev=((eb>>v)&1)===1;
     rotSet(r0,[hh(v,0,0),hh(v,1,0),hh(v,2,0)],rev);
     rotSet(r2,[hh(v,0,1),hh(v,1,1),hh(v,2,1)],rev);
     rotSet(r1,[hh(v,0,1),hh(v,2,0),hh(v,1,1),hh(v,0,0),hh(v,2,1),hh(v,1,0)],rev);
     for(let i=0;i<3;i++){let j=(i+1)%3,k=(i+2)%3;rotSet(rp,[pp(v,i,j,1),pp(v,i,k,1),pp(v,i,j,0),pp(v,i,k,0)],rev);}
    }
    const R0=ribbon(neg,mate,r0,vh,4);let ty='';
    if(R0.stats.length===2&&R0.stats.every(s=>s.v===2&&s.e===3&&s.g===1&&eq(s.lens,[6])))ty='Theta';
    if(R0.stats.length===1&&R0.stats[0].v===4&&R0.stats[0].e===6){let s=R0.stats[0];if(s.g===1&&(eq(s.lens,[4,8])||eq(s.lens,[6,6])))ty='TwoRims';if(s.g===0&&eq(s.lens,[2,2,4,4]))ty='FourRims';}
    if(!ty)continue;flags[flags.length-1]=1;stats.T1++;stats['T1'+ty]++;
    const R2=ribbon(pos,mate,r2,vh,4);
    if(R2.stats.length!==2||!R2.stats.every(s=>s.v===2&&s.e===3&&s.g===0&&eq(s.lens,[1,1,4])))continue;
    stats.T3++;flags[flags.length-1]=2;
    const R1=ribbon(allL,mate,r1,vh,4);
    if(R1.stats.length!==1||R1.stats[0].g!==2||!eq(R1.stats[0].lens,[4,4,4,4,4,4]))continue;
    stats.T2++;flags[flags.length-1]=3;stats['T1'+ty+'T2']++;
    let pmate=Array(72).fill(-1);
    function frame(h){let i=kh(h),flip=((eb>>vh(h))&1)===1,j=(i+1)%3,k=(i+2)%3;return flip?[j,k]:[k,j];}
    for(const h of allL)if(h<mate[h]){
      let m=mate[h],f=frame(h),g=frame(m);for(let z=0;z<2;z++){let a=pp(vh(h),f[z],kh(h),sh(h)),b=pp(vh(m),g[1-z],kh(m),sh(m));if(pmate[a]!==-1||pmate[b]!==-1)throw Error('duplicate physical mate');pmate[a]=b;pmate[b]=a;}
    }
    if(allP.some(p=>pmate[p]<0||pmate[pmate[p]]!==p))throw Error('incomplete mate');
    stats.physicalValid++;flags[flags.length-1]=4;
    const P=ribbon(allP,pmate,rp,p=>3*vp(p)+ip(p),12);
    let lower=[R0,R1,R2], maps=lower.map(D=>new Map(D.F.map(f=>[keyCycle(f.a),f])));
    let seen=[new Set(),new Set(),new Set()],failed=false,shortComps=[];
    for(const f of P.F){
      let levels=f.a.map(p=>sp(pmate[p])+sp(rp[pmate[p]])),d=levels[0];
      if(levels.some(k=>k!==d)){rejects.dConstant++;failed=true;break;}
      let a=f.a.map(p=>hh(vp(p),kp(p),sp(p))),key=keyCycle(a);
      // Need bijection of actual lower oriented boundary walks
      if(!maps[d].has(key)||seen[d].has(key)){rejects.projMismatch++;failed=true;break;}
      seen[d].add(key);
      if(d===0&&ty==='FourRims'&&a.length===2)shortComps.push(f.c);
    }
    if(failed)continue;
    if(seen.some((S,d)=>S.size!==maps[d].size)){rejects.projMissing++;continue;}
    stats.projection++;flags[flags.length-1]=5;
    if(P.stats.some(s=>s.g!==0)){rejects.physicalNotPlanar++;continue;}
    stats.planar++;flags[flags.length-1]=6;
    if(P.stats.length!==R0.F.length/2){rejects.compMismatch++;continue;}
    stats.componentCount++;flags[flags.length-1]=7;
    if(ty==='FourRims'&&(shortComps.length!==2||shortComps[0]===shortComps[1])){rejects.shortTogether++;continue;}
    stats.shortSeparate++;flags[flags.length-1]=8;
    survivors.push({part:A.slice(),match:perm[mi].slice(),eps:eb,type:ty,h0Cycles:R0.F.map(f=>f.a),h1Cycles:R2.F.map(f=>f.a),midCycles:R1.F.map(f=>f.a),physicalStats:P.stats,shortComponents:shortComps,physicalCycles:P.F.map(f=>f.a)});
   }
  }
 }
 return {stats,rejects,flags:flags.join(''),survivors};
}

return t4Run();
