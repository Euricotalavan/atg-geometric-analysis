// R634 actual known ramified-unknot double boundary-side rim test.
// Input 'INPUT' is the literal concat of the four R633 archived marked bank parts.
function runComplement(row){
 const {ps,labels:lv}=row,n=ps.length,N=lv.length;
 const P=ps.map(p=>p.map(e=>lv[e[0]]===1?e:e.slice().reverse()));
 const l1=lv.map((j,i)=>j===1?i:-1).filter(i=>i>=0);
 const rims=Array.from({length:N},()=>[]);
 P.forEach(([[A,F],[B,G]],k)=>{rims[A].push([k,'A']);rims[F].push([k,'F']);rims[B].push([k,'B']);rims[G].push([k,'G'])});
 const required=new Set;
 P.forEach(([[A,F],[B,G]])=>{if(rims[A].length===1&&rims[B].length===1){required.add(A);required.add(B)}});
 const uf=n=>{let p=Array.from({length:n},(_,i)=>i);return{r(i){while(p[i]!==i)i=p[i];return i},j(i,j){i=this.r(i);j=this.r(j);if(i===j)return false;p[i]=j;return true}}};
 const T=uf(2*N);
 P.forEach(([[A,F],[B,G]])=>{T.j(2*A,2*B);T.j(2*F+1,2*G+1);T.j(2*A+1,2*G);T.j(2*B+1,2*F)});
 const sides={};for(let s=0;s<2*N;s++)(sides[T.r(s)]??=[]).push(s);
 const low=uf(2*N);for(let s=0;s<2*N;s++)low.j(s,T.r(s));l1.forEach(F=>low.j(2*F,2*F+1));
 const basePerms=[];for(let swap=0;swap<2;swap++)for(let a=0;a<2;a++)for(let b=0;b<2;b++)basePerms.push([2*swap+a,2*swap+1-a,2*(1-swap)+b,2*(1-swap)+1-b]);
 const rank=v=>{let p=new Map(),r=0;for(let x of v)while(x){let k=x.toString(2).length-1;if(p.has(k))x^=p.get(k);else{p.set(k,x);r++;break}}return r};
 let totals={supports:0,gauges:0,rim:0,witness:null,dist:{},passingSupports:[]};
 for(let mask=0;mask<1<<l1.length;mask++){
   const br=new Set(l1.filter((F,i)=>mask>>i&1));if([...required].some(F=>!br.has(F)))continue;
   if(new Set([...br].map(F=>low.r(2*F))).size>1)continue;
   totals.supports++;
   const maps={},slots=[];
   for(let F of l1)for(let i=0;i<rims[F].length;i++){
      const [k,role]=rims[F][i], key=k+','+role;
      if(br.has(F))maps[key]=[0,0,0,0];else if(!i)maps[key]=[0,1,2,3];else slots.push(key)
   }
   const go=depth=>{
   if(depth<slots.length){for(let q of basePerms){maps[slots[depth]]=q;go(depth+1)}return}
   totals.gauges++;
   // Each internal face copy is a true pair of side nodes.
   const nodes=[],idx={},edges=[],faceRims=[];
   const addnode=(s,k,ext)=>{let i=nodes.length;nodes.push({s,k,ext});idx[s+','+k+','+ext]=i;return i};
   const get=(s,k,ext=0)=>idx[s+','+k+','+ext], fi={};
   for(let F=0;F<N;F++){
     const nc=lv[F]===2?2:br.has(F)?1:4;
     for(let i=0;i<nc;i++){let loN=addnode(2*F,i,0),hiN=addnode(2*F+1,i,0);
       fi[F+','+i]=edges.length;edges.push([loN,hiN]);faceRims.push([])}
     for(let z=0;z<2;z++)addnode(2*F,z,1)
   }
   let seam=[],S=uf(nodes.length), rm={};
   function add(a,b,keyA,keyB){
      if(a===undefined||b===undefined)throw Error('node');
      let i=seam.length;seam.push([a,b]);S.j(a,b);
      if(keyA){if(rm[keyA]!==undefined)throw Error('dupA');rm[keyA]=i}
      if(keyB){if(rm[keyB]!==undefined)throw Error('dupB');rm[keyB]=i}
   }
   const sq=[];
   const eq=uf(2*n+2),PLUS=2*n,MINUS=2*n+1;
   for(let k=0;k<n;k++){
    const [[A,F],[B,G]]=P[k], mf=maps[k+',A'],mg=maps[k+',B'];
    for(let z=0;z<2;z++){
      const af=mf[2+z],bf=mg[2+z], ae=mf[z],be=mg[z],
        f=z,g=1-z,sym=2*k+z,end=z===0?PLUS:MINUS;
      const key=(role,roleZ,side)=>[k,role,roleZ,side].join(',');
      // max, lateral AG/BF, min, true through c and true ending labels.
      add(get(2*F+1,f),get(2*G+1,g),key('F',z,1),key('G',z,1));
      add(get(2*A+1,af),get(2*G,g),key('A',2+z,1),key('G',z,0));
      add(get(2*B+1,bf),get(2*F,f),key('B',2+z,1),key('F',z,0));
      add(get(2*A,af),get(2*B,bf),key('A',2+z,0),key('B',2+z,0));
      add(get(2*A+1,ae),get(2*G,z,1),key('A',z,1),null);
      add(get(2*B+1,be),get(2*F,z,1),key('B',z,1),null);
      add(get(2*A,ae),get(2*B,z,1),key('A',z,0),null);
      add(get(2*B,be),get(2*A,z,1),key('B',z,0),null);
      for(const [role,i,F0,symbol,rZ] of [['F',f,F,sym,z],['G',g,G,sym,z],['A',af,A,sym,2+z],['B',bf,B,sym,2+z],['A',ae,A,end,z],['B',be,B,end,z]]){
        faceRims[fi[F0+','+i]].push([symbol,rm[key(role,rZ,0)],rm[key(role,rZ,1)]]);
      }
      sq.push([[fi[G+','+g],-1],[fi[A+','+af],-1],[fi[B+','+bf],1],[fi[F+','+f],1]]);
    }
   }
   for(let a of faceRims){if(!a.length)throw Error('emptyface');for(let r of a)eq.j(a[0][0],r[0])}
   const c=new Set(Array.from({length:2*n+2},(_,i)=>eq.r(i)).filter(x=>x!==eq.r(MINUS))).size;
   // D actual boundary seam rank; every face rim except one.
   const stars=Array(nodes.length).fill(0n);seam.forEach(([a,b],i)=>{let k=1n<<BigInt(i);stars[a]^=k;stars[b]^=k});
   let cols=[];for(let a of faceRims)for(let [sym,x,y]of a.slice(0,-1)){if(x===undefined||y===undefined)throw Error('rim');cols.push((1n<<BigInt(x))^(1n<<BigInt(y)))}
   const sr=rank(stars),rankD=rank([...stars,...cols])-sr,kerD=cols.length-rankD;
   // Direct columnwise R' check both in the independent face-rim basis and
   // after the genuine two-side seam map. Omitted rim equals sum of all others.
   const R=Array(2*n+1).fill(0n),DR=Array(2*n+1).fill(0n);let off=0;
   for(const a of faceRims){
     const k=a.length-1;
     for(let j=0;j<a.length;j++){
       const [sym,x,y]=a[j];if(sym===MINUS)continue;
       if(j<k)R[sym]^=1n<<BigInt(off+j);
       else for(let t=0;t<k;t++)R[sym]^=1n<<BigInt(off+t);
       DR[sym]^=(1n<<BigInt(x))^(1n<<BigInt(y))
     }off+=k;
   }
   if(rank(R)!==2*n+1-c)throw Error("equality kernel mismatch");
   // Check each genuine R' column separately, not just aggregate ranks.
   if(DR.some(v=>rank([...stars,v])!==sr))throw Error("D R' not zero");

   totals.dist[kerD+','+(2*n+1-c)]=(totals.dist[kerD+','+(2*n+1-c)]||0)+1;if(kerD<2*n+1-c)throw Error('D kills not R '+kerD+','+(2*n+1-c)); if(kerD!==2*n+1-c)return;
   totals.rim++;
   totals.passingSupports.push({br:[...br],maps:JSON.parse(JSON.stringify(maps)),c,kerD});if(!totals.witness)totals.witness={br:[...br],maps:JSON.parse(JSON.stringify(maps)),c,kerD};
   };go(0);
 }
 return totals;
}

const all=INPUT.trimEnd().split("\n").map(JSON.parse);let baseline=all.pop().totals;
if(all.length!==77||baseline.configs!==129)throw Error("wrong input");
const records=[];
for(let a of all)for(let j=0;j<a.rows.length;j++){
  const r=a.rows[j];if(!r.types.every(t=>t===1)||r.banks.every(b=>b.g<=1))continue;
  records.push({code:a.code,row:j,labels:r.labels,result:runComplement({ps:a.p,labels:r.labels})})
}
const veto=new Set(records.filter(x=>!x.result.rim).map(x=>x.code+"|"+x.row));
const combined=all.filter(t=>t.rows.every((r,j)=>(r.types.every(s=>s===1)&&r.banks.every(b=>b.g<=1))||veto.has(t.code+"|"+j)));
const old=all.filter(t=>t.rows.every(r=>r.types.every(s=>s===1)&&r.banks.every(b=>b.g<=1)));
const totals={tested:records.length,vetoed:records.filter(x=>!x.result.rim).length,remaining:records.filter(x=>x.result.rim).length,oldRecognizedTrees:old.length,newRecognizedTrees:combined.length,additionalTrees:combined.filter(x=>!old.includes(x)).map(x=>x.code),gaugeAssignments:records.reduce((s,x)=>s+x.result.gauges,0),passingAssignments:records.reduce((s,x)=>s+x.result.rim,0)};
const control=runComplement({ps:[[[0,1],[0,2]]],labels:[1,2,2]});if(!control.rim||control.witness.br.length!==0)throw Error('actual overlapping-ball branchfree positive control');
const passes=records.flatMap(r=>r.result.passingSupports.map(s=>({code:r.code,row:r.row,...s})));
if(passes.length!==totals.passingAssignments||passes.some(s=>s.br.length))throw Error("unexpected nonempty actual branch support");
const allK0Complete=all.filter(t=>t.rows.every(r=>r.types.every(s=>s===1)));
const allK0Marked=all.reduce((s,t)=>s+t.rows.filter(r=>r.types.every(a=>a===1)).length,0);
console.log(JSON.stringify({control,records,totals,passingSupports:passes,allK0Marked,allK0Complete:allK0Complete.length}));
