// R635 genuine mixed complementary D/MV filter. INPUT is literal concatenation
// of four original-bank archive JSONL files; SMOOTH is literal concat of six
// successful-smoothing archive parts. The D test uses a necessary superset of
// actual signed markings. No failure of sufficient smoothing alone is a veto.
function runMixedComplement(row,allowEmpty=false){
 const {ps,labels:lv,types}=row,n=ps.length,N=lv.length;
 const n0=types.filter(t=>t===1).length,m=2*n0,throughIndex={};let ti=0;
 types.forEach((t,k)=>{if(t===1)throughIndex[k]=ti++});
 const P=ps.map((p,k)=>p.map(e=>lv[e[0]]===types[k]?e:e.slice().reverse()));
 const l1=lv.map((j,i)=>j===1?i:-1).filter(i=>i>=0);
 const rims=Array.from({length:N},()=>[]);
 P.forEach(([[A,F],[B,G]],k)=>{rims[A].push([k,'A']);rims[F].push([k,'F']);rims[B].push([k,'B']);rims[G].push([k,'G'])});
 const required=new Set;
 P.forEach(([[A,F],[B,G]],k)=>{if([A,F].some(i=>rims[i].length===1)&&[B,G].some(i=>rims[i].length===1)){
   if(types[k]!==1||rims[A].length!==1||rims[B].length!==1){if(!allowEmpty)throw Error("bad fixed-min terminal in archive");return}
   required.add(A);required.add(B)
 } });
 const uf=n=>{let p=Array.from({length:n},(_,i)=>i);return{r(i){while(p[i]!==i)i=p[i];return i},j(i,j){i=this.r(i);j=this.r(j);if(i===j)return false;p[i]=j;return true}}};
 const T=uf(2*N);
 P.forEach(([[A,F],[B,G]])=>{T.j(2*A,2*B);T.j(2*F+1,2*G+1);T.j(2*A+1,2*G);T.j(2*B+1,2*F)});
 const sides={};for(let s=0;s<2*N;s++)(sides[T.r(s)]??=[]).push(s);
 const low=uf(2*N);for(let s=0;s<2*N;s++)low.j(s,T.r(s));l1.forEach(F=>low.j(2*F,2*F+1));
 const basePerms=[];for(let swap=0;swap<2;swap++)for(let a=0;a<2;a++)for(let b=0;b<2;b++)basePerms.push([2*swap+a,2*swap+1-a,2*(1-swap)+b,2*(1-swap)+1-b]);
 const rank=v=>{let p=new Map(),r=0;for(let x of v)while(x){let k=x.toString(2).length-1;if(p.has(k))x^=p.get(k);else{p.set(k,x);r++;break}}return r};
 let totals={supports:0,gauges:0,rim:0,witness:null,dist:{},passSupport:{},noMerges:0,connected:0,H1:0,H1Support:{},H1witness:null,dualDist:{}};
 for(let mask=0;mask<1<<l1.length;mask++){
   const br=new Set(l1.filter((F,i)=>mask>>i&1));if(!allowEmpty&&!br.size)continue;if([...required].some(F=>!br.has(F)))continue;
   if(new Set([...br].map(F=>low.r(2*F))).size>1)continue;
   totals.supports++;
   const maps={},slots=[];
   for(let F of l1)for(let i=0;i<rims[F].length;i++){
      const [k,role]=rims[F][i], key=k+','+role;
      if(br.has(F))maps[key]=[0,0,0,0];else if(!i)maps[key]=[0,1,2,3];else slots.push({key,domain:basePerms})
   }
   for(let k=0;k<n;k++)if(types[k]===2)for(let role of ['A','B'])slots.push({key:k+','+role,domain:[[0,1],[1,0]]});
   const go=depth=>{
   if(depth<slots.length){let {key,domain}=slots[depth];for(let q of domain){maps[key]=q;go(depth+1)}return}
   totals.gauges++;
   // Each internal face copy is a true pair of side nodes.
   const nodes=[],idx={},edges=[],faceRims=[];
   const addnode=(s,k,ext)=>{let i=nodes.length;nodes.push({s,k,ext});idx[s+','+k+','+ext]=i;return i};
   const get=(s,k,ext=0)=>idx[s+','+k+','+ext], fi={};
   for(let F=0;F<N;F++){
     const nc=lv[F]===3?0:lv[F]===2?2:br.has(F)?1:4;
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
   const eq=uf(m+2),PLUS=m,MINUS=m+1;
   for(let k=0;k<n;k++){
    const [[A,F],[B,G]]=P[k], mf=maps[k+',A'],mg=maps[k+',B'];
    if(types[k]===2){
      for(let z=0;z<2;z++){
        const a=mf[z],b=mg[z],end=z===0?PLUS:MINUS;
        const key=(role,roleZ,side)=>[k,role,roleZ,side].join(',');
        add(get(2*A+1,a),get(2*G,z,1),key('A',z,1),null);
        add(get(2*B+1,b),get(2*F,z,1),key('B',z,1),null);
        add(get(2*A,a),get(2*B,z,1),key('A',z,0),null);
        add(get(2*B,b),get(2*A,z,1),key('B',z,0),null);
        for(let [role,F0,i]of [['A',A,a],['B',B,b]])faceRims[fi[F0+','+i]].push([end,rm[key(role,z,0)],rm[key(role,z,1)]]);
      }continue
    }
    for(let z=0;z<2;z++){
      const af=mf[2+z],bf=mg[2+z], ae=mf[z],be=mg[z],
        f=z,g=1-z,sym=2*throughIndex[k]+z,end=z===0?PLUS:MINUS;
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
   const c=new Set(Array.from({length:m+2},(_,i)=>eq.r(i)).filter(x=>x!==eq.r(MINUS))).size;
   // D actual boundary seam rank; every face rim except one.
   const stars=Array(nodes.length).fill(0n);seam.forEach(([a,b],i)=>{let k=1n<<BigInt(i);stars[a]^=k;stars[b]^=k});
   let cols=[];for(let a of faceRims)for(let [sym,x,y]of a.slice(0,-1)){if(x===undefined||y===undefined)throw Error('rim');cols.push((1n<<BigInt(x))^(1n<<BigInt(y)))}
   const sr=rank(stars),rankD=rank([...stars,...cols])-sr,kerD=cols.length-rankD;
   // Direct columnwise R' check both in the independent face-rim basis and
   // after the genuine two-side seam map. Omitted rim equals sum of all others.
   const R=Array(m+1).fill(0n),DR=Array(m+1).fill(0n);let off=0;
   for(const a of faceRims){
     const k=a.length-1;
     for(let j=0;j<a.length;j++){
       const [sym,x,y]=a[j];if(sym===MINUS)continue;
       if(j<k)R[sym]^=1n<<BigInt(off+j);
       else for(let t=0;t<k;t++)R[sym]^=1n<<BigInt(off+t);
       DR[sym]^=(1n<<BigInt(x))^(1n<<BigInt(y))
     }off+=k;
   }
   if(rank(R)!==m+1-c)throw Error("equality kernel mismatch");
   // Check each genuine R' column separately, not just aggregate ranks.
   if(DR.some(v=>rank([...stars,v])!==sr))throw Error("D R' not zero");

   totals.dist[kerD+','+(m+1-c)]=(totals.dist[kerD+','+(m+1-c)]||0)+1;if(kerD<m+1-c)throw Error('D kills not R '+kerD+','+(m+1-c)); if(kerD!==m+1-c)return;
   totals.rim++;
   const bkey=[...br].sort((a,b)=>a-b).join(",");totals.passSupport[bkey]=(totals.passSupport[bkey]||0)+1;
   if(!totals.witness)totals.witness={br:[...br],maps:JSON.parse(JSON.stringify(maps)),c,kerD};
   if(c!==0)return;
   totals.noMerges++;
   const rootList=[...new Set(nodes.map((_,i)=>S.r(i)))],toV=new Map(rootList.map((x,i)=>[x,i])),V=rootList.length;
   const E=edges.map(([lo,hi])=>[toV.get(S.r(lo)),toV.get(S.r(hi))]),T0=uf(V),nonTree=[];
   E.forEach(([a,b],i)=>{if(!T0.j(a,b))nonTree.push(i)});
   if(new Set(Array.from({length:V},(_,i)=>T0.r(i))).size!==1)return;
   totals.connected++;
   for(let q of sq){let div=Array(V).fill(0);for(let [e,s]of q){let [u,v]=E[e];div[u]-=s;div[v]+=s}if(div.some(x=>x))throw Error("actual complementary square does not close")}
   const r=nonTree.length;
   function det(A){if(!A.length)return 1n;if(A.length===1)return BigInt(A[0][0]);let d=0n;for(let i=0;i<A.length;i++)d+=(i%2?-1n:1n)*BigInt(A[0][i])*det(A.slice(1).map(row=>row.filter((_,j)=>j!==i)));return d}
   function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
   function choose(n,k,s=0,p=[]){if(!k)return [p];let out=[];for(let i=s;i<=n-k;i++)out.push(...choose(n,k-1,i+1,[...p,i]));return out}
   const M=nonTree.map(e=>sq.map(q=>q.filter(([f])=>f===e).reduce((s,[_,v])=>s+v,0)));let d=0n;
   if(r<=sq.length)for(let cols of choose(sq.length,r)){d=gcd(d,det(M.map(row=>cols.map(j=>row[j]))));if(d===1n)break}
   let key=r+','+d.toString();totals.dualDist[key]=(totals.dualDist[key]||0)+1;
   if(d!==1n)return;
   totals.H1++;totals.H1Support[bkey]=(totals.H1Support[bkey]||0)+1;
   if(!totals.H1witness)totals.H1witness={br:[...br],maps:JSON.parse(JSON.stringify(maps)),c,r,V,nE:E.length};

   };go(0);
 }
 return totals;
}

const trees0=INPUT.trimEnd().split("\n").map(JSON.parse),old=trees0.pop().totals;
const smooth=SMOOTH.trimEnd().split("\n").map(JSON.parse),st=smooth.pop();
if(trees0.length!==77||old.configs!==129||smooth.length!==58||st.recognizedMixed!==16)throw Error("wrong exact archives");
const sp=new Set(smooth.filter(x=>x.witness).map(x=>x.code+"|"+x.row));
if(sp.size!==16)throw Error("wrong mixed sufficient hits");
let records=[];
for(const t of trees0)for(let j=0;j<t.rows.length;j++){
 const row=t.rows[j];
 if(row.types.every(t=>t===1)||sp.has(t.code+"|"+j))continue;
 records.push({code:t.code,row:j,labels:row.labels,types:row.types,result:runMixedComplement({ps:t.p,labels:row.labels,types:row.types})})
}
if(records.length!==48)throw Error("wrong residual marked rows");
const Dv=new Set(records.filter(r=>!r.result.rim).map(r=>r.code+"|"+r.row));
const H1v=new Set(records.filter(r=>r.result.rim&&r.result.noMerges===r.result.rim&&!r.result.H1).map(r=>r.code+"|"+r.row));
const complete=trees0.filter(t=>t.rows.every((r,j)=>r.types.every(s=>s===1)||sp.has(t.code+"|"+j)||Dv.has(t.code+"|"+j)||H1v.has(t.code+"|"+j)));
const oldComplete=trees0.filter(t=>t.rows.every((r,j)=>r.types.every(s=>s===1)||sp.has(t.code+"|"+j)));
const totals={inputMarked:129,inputOriginals:77,oldK0:65,oldMixedSmooth:16,oldComplete:oldComplete.length,
 tested:records.length,gauges:records.reduce((s,x)=>s+x.result.gauges,0),DPass:records.reduce((s,x)=>s+x.result.rim,0),
 noMergeDP:records.reduce((s,x)=>s+x.result.noMerges,0),graphConnectedDP:records.reduce((s,x)=>s+x.result.connected,0),squareH1Pass:records.reduce((s,x)=>s+x.result.H1,0),
 Dveto:Dv.size,extraH1veto:H1v.size,handledMarked:65+16+Dv.size+H1v.size,completeOriginals:complete.length,additionalOriginals:complete.filter(t=>!oldComplete.includes(t)).map(t=>t.code),remainingOriginals:trees0.filter(t=>!complete.includes(t)).map(t=>t.code)};
const control1=runMixedComplement({ps:[[[0,1],[0,2]]],labels:[1,2,2],types:[1]},true);
const controlMixed=runMixedComplement({ps:[[[1,3],[2,4]],[[0,1],[0,5]],[[0,2],[0,6]]],labels:[1,2,2,3,3,2,2],types:[2,1,1]},true);
if(!control1.passSupport[""]||!controlMixed.H1Support[""])throw Error("positive known chart type lost");
console.log(JSON.stringify({control1,controlMixed,records,totals}));
