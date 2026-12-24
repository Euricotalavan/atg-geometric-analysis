# An actual strong genus-three SU(2)-cyclic homology-sphere diagram has at least twenty-nine contacts

R496/R497. Let a strongly irreducible genus-three Heegaard splitting present a closed integral homology sphere whose every \(SU(2)\) representation is reducible. Then every genuine complete meridian diagram for that splitting has at least **29** contacts. This includes simply connected originals. It is not a finite-group bound without the \(SU(2)\)-cyclic guard, and does not assert a sharp example.

## 1. The genuine conditions at contact number twenty-eight

The [actual twenty-seven-contact theorem](poincare-r03-twenty-seven-actual-genus-three-contacts-cannot-pass-both-minimum-cuts-and-opposite-interface-tests.md) gives at least 28 contacts for this exact class. A hypothetical 28-contact complete diagram is therefore globally contact-minimal within the **same actual splitting**. It has no same-spot wave and every cut separating a spot mate pair in either scar graph has capacity at least the old degree of that pair: the actual smaller separating cut would give a one-slot replacement disk in the same real bank, strictly lowering contacts, by that theorem's physical cut lemma. For each subset the threshold is the largest degree of a mate pair it separates. Each individual true rim has the old no-bridge requirement in the other bank. Every actual two-contact pair has opposite signs by the established coherent-pair veto, and its true selected complement is connected by the established actual two-contact interface obstruction, as used in the 27-contact theorem. No case with nonzero signed entry at a two-contact intersection is silently discarded outside that hypothesis.

The [actual unsigned shape theorem](poincare-r03-twenty-eight-actual-genus-three-contacts-have-twenty-six-necessary-unsigned-shapes.md) supplies exactly the containing 26 normalization types: 17 with one off-diagonal odd entry and nine with three, none with five. For clarity, these are obtained by making an actual odd matching diagonal, starting from \((3,2,2;2,3,2;2,2,3)\), choosing \(k=1,3,5\) odd off-diagonal increments and distributing the remaining \(7-k\) excess contacts in pairs. Unimodularity mod two and both bank rim minima ≥8 give before signed labels the exact counts \((990,156,17),(270,78,9),(0,0,0)\), before rim bound, after rim bound, and after the stated actual relabeling symmetries. At each unsigned type orient the paired diagonal positively, keep all signed matrices of determinant \(\pm1\) with zero at its count-two entries, and quotient only by simultaneous matched permutations, signs, and a legal bank interchange. An unsigned normalization is not chosen uniquely from an actual diagram.

## 2. Complete physical enumeration, with only necessary speed gates

For each row word use every cyclic signed necklace with the true counts. Try every positive first-scar rotation anchored on one named dart at each positive spot; the matching contact order at its mate is the required reverse. The one global reflection is fixed by an anchored successor/predecessor comparison at a single scar of degree at least three. Subsequent placements use the exact actual old face walks, physical matched gaps and all allowed linear orders in the same gap. The two old slot-order prunes only reject alternating endpoints in a disk, including the required reverse orders at distinct sides of a paired gap. Legality of the final ribbon sphere is verified by its true Euler walk. After each color is placed, testing that color's complement ignores other colors only by the exact restriction of the real rotation to its own darts; genuine pair topology is not inferred from an unsigned word.

Three extra safe early gates are used. The [actual two-color completion bound](poincare-r03-two-actual-rim-colors-give-a-safe-opposite-minimum-cut-bound-before-the-third-color.md) relaxes unplaced opposite words to all order-preserving shuffles with their exact remaining signed counts. Its independent per-cut maxima bound, from above, every legal labelled completion. Similarly an unopened first-bank word list gives a separate exact maximum for each first-bank cut; summing these maxima with the already fixed first-bank profiles is an upper bound, even though different maximizing words need not be compatible. This can only reject a branch below the required threshold. The [actual final-gap projection](poincare-r03-actual-third-rim-gap-placements-determine-the-opposite-cut-register-before-any-labelled-ordering.md) rejects opposite signs in a single filled same-color gap, and otherwise reads the exact final three opposite words before making **any** choices of order of same-sign labelled endpoints in a gap. This changes no actual topology test. Finally the optional simple-graph shortcut contracts each real scar disk to its true vertex and collapses parallel arcs. Any selected partial or complete true word collection has a planar such simplification if realizable. The code rejects a \(K_{3,3}\) on the six vertices, a \(K_5\) on five vertices, or a \(K_5\) after contracting one existing edge. Each is impossible by planarity preservation under deletion/contraction and the ordinary Euler inequalities for those two graphs. This is only a negative test, not a replacement for the actual paired rotations or their Euler walk.

## 3. Final actual records and repeatable coverage

All 26 types are exhausted. The \((k,i)\) indices use zero-based order of the replay's unsigned list for each \(k\). All 17 rows for \(k=1\) have zero terminal survivors. For \(k=3\) the corresponding nine terminal counts are **0, 0, 0, 0, 0, 0, 0, 0, 4**, without imposing any additional unproved topological or analytic filter after the physical tests. In the only row with terminal survivors, \(k=3,i=8\), the **four actual** rotations, their signs and exact real meridian words are exactly those in the [four independent true SU(2) witnesses](poincare-r03-four-actual-twenty-eight-contact-cut-survivors-have-exact-nonabelian-su2-witnesses.md). The supplied exact interval witnesses on two and signed unit quaternions on two veto every one under the \(SU(2)\)-cyclic guard. The finite library of complete physical rotations neither counts isotopy classes nor claims realizability of each unsigned type.

The standalone replay includes the exact old N25/N26 physical controls with new tests off, and a named N27 control function with the safe optimizations on (run e.g. for rows \(1,3,4,8\) in its \(k=4\) list). To replay just selected new rows, give the triples \([k,\mathrm{first},\mathrm{pastLast}]\) to the final verifier; in particular \(k=3, i=2\) is a longer run. Accepted records include all physical signed coordinates and dart labels, not just matrix counts; a permanent output from a differently oriented arithmetic normalization does not replace any necessary physical test. For the longest row \(k=3,i=2\), the original replay with only the two-color prefix gate, not the newer final-gap, first-word or simple-graph gates, had 804 raw signed matrices and 201 normalized matrices in 102 two-row classes. Exactly two complete physical records reached the other-bank minimum-cut test, and that test rejected both. No late disconnected record and no survivor remained. An independent stricter speed implementation also exhausted all of its 201 signed matrices in the six disjoint chunks \([0,32),[32,64),[64,96),[96,128),[128,160),[160,201)\), with no terminal record in any chunk. These counts are physical ribbon records or trial counts as stated, not counts of closed manifold types. Excluding every 28-contact diagram in this exact class establishes the bound.

~~~js
const iv={'x':'X','y':'Y','z':'Z','X':'x','Y':'y','Z':'z'};
const arr=["x","y","z","X","Y","Z"];
function neck(s){for(let i=1;i<s.length;i++)if(s[i]===s[0]&&s>s.slice(i)+s.slice(0,i))return false;return true;}
function single(w,marked='x'){
 let edges=[...w].map((a,i)=>[a,iv[w[(i+1)%w.length]]]);
 const V=Object.fromEntries(arr.map(a=>[a,[]]));
 edges.forEach(([a,b],j)=>{V[a].push(j);V[b].push(j);});
 if(V[marked].length!==3||V[iv[marked]].length!==3||arr.some(x=>![2,3].includes(V[x].length)))return null;
 const ep=Array(edges.length).fill(-1), paths=[];
 for(let k=0;k<3;k++){
   let a=marked,i=V[marked][k],p=[];
   while(true){
     if(ep[i]!==-1)return null; ep[i]=k;p.push(i);const e=edges[i];const b=e[e[0]===a?1:0];
     if(b===iv[marked])break;
     if(b===marked||V[b].length!==2)return null;
     i=V[b].find(j=>j!==i);a=b;
   }
   paths.push(p);
 }
 if(ep.includes(-1))return null;
 const M=[];
 for(let i=0;i<w.length;i++)if(w[i].toLowerCase()===marked){
   const before=(i+w.length-1)%w.length;
   if(w[i]===marked)M[ep[i]]=ep[before];else M[ep[before]]=ep[i];
 }
 let inv=0;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)inv+=M[i]>M[j];if(inv%2)return null;
 return {w,paths:paths.map(a=>a.length).sort(),p:M};
}

const perms=a=>a.length<=1?[a]:a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(v=>[x,...v]));
const cyc=Array.from({length:6},(_,i)=>i);
const det=a=>a[0]*(a[4]*a[8]-a[5]*a[7])-a[1]*(a[3]*a[8]-a[5]*a[6])+a[2]*(a[3]*a[7]-a[4]*a[6]);
const sigma=perms([0,1,2]);
const pp=[1,-1];
function act(M,p,t,sg){return p.flatMap((v,i)=>p.map((w,j)=>M[t?w*3+v:v*3+w]*sg[i]*sg[j]));}
function screenM(N,keep=()=>true){
 const sym=[];
 for(const p of sigma)for(const t of [false,true])if(act(N,p,t,[1,1,1]).join()===N.join())
  for(const b of pp)for(const c of pp)sym.push([p,t,[1,b,c]]);
 const M=new Map();let raw=0;
 function rec(A,i){if(i===9){
   if(Math.abs(det(A))!==1||!keep(A))return;raw++;
   const k=sym.map(([p,t,sg])=>act(A,p,t,sg).join()).sort()[0];
   if(!M.has(k))M.set(k,k.split(",").map(Number));return;
  }
  for(let x=i%4===0?1:-N[i];x<=N[i];x+=2)rec([...A,x],i+1);
 }rec([],0);
 return {raw,M:[...M.values()]};
}
function noLoopCut(w){
 const q=[...w].map((x,i)=>[arr.indexOf(x),arr.indexOf(iv[w[(i+1)%w.length]])]);
 if(q.some(([a,b])=>a===b))return false;
 for(let m=1;m<32;m++){
   let h=0;for(const [a,b] of q){h+=(m>>a^m>>b)&1;if(h===2)break;}if(h<2)return false;
 }
 return true;
}
function maxCompletionCuts(old,sym,pos,neg){
 const inv=i=>(i+3)%6, first=old[0], BAD=-100;
 const memo=new Map();
 function visit(i,a,b,last){
  const key=((i*(pos+1)+a)*(neg+1)+b)*6+last;
  if(memo.has(key))return memo.get(key);
  const out=new Int8Array(32);out.fill(BAD);memo.set(key,out);
  if(i===old.length&&!a&&!b){
   if(first!==inv(last))for(let m=1;m<32;m++)out[m]=((m>>last)^(m>>inv(first)))&1;
   return out;
  }
  function one(y,j,c,d){
   if(y===inv(last))return;
   const tail=visit(j,c,d,y), q=inv(y);
   for(let m=1;m<32;m++)if(tail[m]!==BAD){
    const cand=tail[m]+(((m>>last)^(m>>q))&1);
    if(cand>out[m])out[m]=cand;
   }
  }
  if(i<old.length)one(old[i],i+1,a,b);
  if(a)one(sym,i,a-1,b);
  if(b)one(sym+3,i,a,b-1);
  return out;
 }
 return visit(1,pos,neg,first);
}
function doShape(N,quiet=false,config={}){
 const lens=[0,1,2].map(i=>N[3*i]+N[3*i+1]+N[3*i+2]);
 const lcols=[0,1,2].map(i=>N[i]+N[i+3]+N[i+6]);
 const ix=[0,lens[0],lens[0]+lens[1]],L=lens.reduce((a,b)=>a+b,0);
 const ct=screenM(N,config.keep), mat=config.mats||ct.M;
 const rowsAt=[...new Set([0,1,2].filter(i=>lens[i]===7))];
 let rorder=config.rorder||[0,1,2].sort((i,j)=>lens[i]-lens[j]||i-j);
 const [r0,r1,r2]=rorder;

 const tab=new Map();
 function wordsFor(M,r){
   const v=M.slice(3*r,3*r+3), n=N.slice(3*r,3*r+3), k=[r,...v].join(".");
   if(tab.has(k))return tab.get(k);
   const m=Array(6).fill(0), Z=[], R=lens[r];
   for(let j=0;j<3;j++){m[j]=(n[j]+v[j])/2;m[j+3]=n[j]-m[j];}
   function list(w){
    if(w.length===R){
     if(neck(w)&&(R===7?single(w,"xyz"[n.indexOf(3)]):noLoopCut(w)))Z.push(w);
     return;
    }
    const end=w.at(-1);for(let i=0;i<6;i++)if(m[i]&&(!end||arr[i]!==iv[end])&&(w.length!==R-1||!end||arr[i]!==iv[w[0]])){m[i]--;list(w+arr[i]);m[i]++;}
   }
   const start=arr.filter((_,i)=>m[i]).sort()[0],si=arr.indexOf(start);m[si]--;list(start);m[si]++;tab.set(k,Z);return Z;
 }
 const D=Array.from({length:3},(_,r)=>Array.from({length:2*lens[r]},(_,k)=>2*ix[r]+k));
 const ID=Array.from({length:L},(_,k)=>k<ix[1]?0:k<ix[2]?1:2);
 const darts=[D[r0],[...D[r0],...D[r1]],[...D[r0],...D[r1],...D[r2]]];
 const faceWant=darts.map(q=>q.length/2-4);
 const nxt=new Int16Array(2*L), which=new Int16Array(2*L), mate=new Int16Array(2*L);
 const letter=new Int8Array(L), sign=new Int8Array(L);
 function loadRow(row,w){
  const P=[[],[],[]];
  for(let i=0;i<w.length;i++){
   const a=w[i],v=arr.indexOf(a),y=v%3,sg=v<3?1:-1,k=ix[row]+i;
   const out=2*k,inc=2*(ix[row]+(i+w.length-1)%w.length)+1;
   mate[out]=inc;mate[inc]=out;which[out]=k;which[inc]=k;letter[k]=y;sign[k]=sg;
   P[y].push(sg>0?out:inc);
  }
  return P;
 }
 function FC(P,D){
  for(const q of P)for(let i=0;i<q.length;i++){
   const a=q[i],b=q[(i+1)%q.length];nxt[a]=b;nxt[mate[b]]=mate[a];
  }
  const F=new Int16Array(2*L);F.fill(-1);let f=0;
  for(const d of D)if(F[d]<0){let a=d;do{F[a]=f;a=nxt[a^1];}while(a!==d);f++;}
  return [f,F];
 }
 const oldGapCache=new WeakMap();
 function gap(P,F,r,Q,use){
  const pos=Array.from({length:lens[r]});
  Q.flat().forEach(d=>{pos[which[d]-ix[r]]=d;});

  if(!oldGapCache.has(P)){
  const gaps=P.map(q=>q.map((d,k)=>{
   const u=d^1,v=mate[q[(k+1)%q.length]]^1;
   return [F[u],F[v],u,v];
  }));
  // Local old face-order register; the global FC scratch is mutable under callbacks.
  const order=new Int16Array(2*L);order.fill(-1);
  if(config.interleave){
   const R=new Int16Array(2*L); R.fill(-1);
   for(const z of P)for(let j=0;j<z.length;j++){
    const d=z[j],e=z[(j+1)%z.length];R[d]=e;R[mate[e]]=mate[d];
   }
   for(let u=0;u<2*L;u++)if(R[u]>=0&&order[u]<0){
    let d=u,i=0;do{order[d]=i++;d=R[d^1];}while(d!==u);
   }
  }
   oldGapCache.set(P,[gaps,order]);
  }
  const [gaps,order]=oldGapCache.get(P);
  const options=pos.map((d,u)=>{
   const k=ix[r]+u,j=letter[k],sg=sign[k]>0;
   return gaps[j].map(([a,b,U,V],h)=>[j,h,d,sg?b:a,sg?a:b,sg?V:U,sg?U:V]);
  });
  const q=[];
  const early=config.finalOpp&&r===r2, oldBW=early?BW(P):null, slot=early?P.map(a=>new Int8Array(a.length)):null;
  function validateOpp(){
   if(!early)return true;
   const words=oldBW.map((w,j)=>[...w].map((x,h)=>{const d=slot[j][h];return x+(d?arr[r+(d<0?3:0)].repeat(Math.abs(d)):"");}).join(""));
   if(!words.every(noLoopCut)||(config.mincut&&!fullCut(profile(words[0]),profile(words[1]),profile(words[2]),tc))){earlyCut++;return false;}
   return true;
  }
  function chordOK(i,j){
   if(!config.interleave)return true;
   const a=q[i],b=q[j],f=a[4],u=order[a[6]],v=order[b[5]];
   if(u===v)return true;
   const l=Math.min(u,v),h=Math.max(u,v);
   for(let k=0;k<i;k++){
    if(q[k][4]!==f)continue;
    const x=order[q[k][6]],y=order[q[k+1][5]];
    if(x===y||x===u||x===v||y===u||y===v)continue;
    if((l<x&&x<h)!==(l<y&&y<h))return false;
   }
   return true;
  }
  const possible=[];
  function canClose(init){
   if(!possible[init]){
    const ok=new Int32Array(lens[r]+1);
    ok[lens[r]]=1<<init;
    for(let k=lens[r]-1;k>0;k--)for(const o of options[k])
     if((ok[k+1]>>>o[4])&1)ok[k]|=1<<o[3];
    possible[init]=ok;
   }
   return possible[init];
  }
  function path(k,last,init){
   if(k===lens[r]){
    if(last!==init||!chordOK(k-1,0))return;
    use(null);
    if(!validateOpp())return;
    const sets=P.map(q=>q.map(()=>[]));
    q.forEach(([i,h,d],k)=>sets[i][h].push([d,k]));
    function localPerms(S){
      if(S.length<2)return [S.map(([d,k])=>d)];
      const n=q.length, m=S.length;
      const before=Array.from({length:m},()=>Array(m).fill(false));
      for(const side of [1,-1]){
       const slots=S.map(([d,k])=>{
        const out=(sign[ix[r]+k]>0)===(side>0);
        return out?[q[k][6],q[(k+1)%n][5]]:[q[k][5],q[(k+n-1)%n][6]];
       });
       const s=order[slots[0][0]];
       const ranks=slots.map(([own,other])=>{
        if(order[own]!==s)throw Error("same matched gap is one true slot");
        let r=order[other]-s;
        return r<0?r+2*L:r;
       });
       for(let a=0;a<m;a++)for(let b=a+1;b<m;b++)if(ranks[a]&&ranks[b]&&ranks[a]!==ranks[b]){
        if((ranks[a]>ranks[b])===(side>0))before[a][b]=true;else before[b][a]=true;
       }
      }
      const out=[],B=[];
      function next(mask){
       if(B.length===m){out.push(B.map(i=>S[i][0]));return;}
       for(let i=0;i<m;i++)if(!(mask>>>i&1)&&before.every((r,j)=>!r[i]||(mask>>>j&1))){B.push(i);next(mask|1<<i);B.pop();}
      }
      next(0);return out;
    }
    const ops=P.map((q,i)=>q.reduce((u,d,j)=>{const z=config.gapOrder?localPerms(sets[i][j]):perms(sets[i][j].map(y=>y[0]));return u.flatMap(a=>z.map(b=>[...a,d,...b]));},[[]]));
    for(const a of ops[0])for(const b of ops[1])for(const c of ops[2])use([a,b,c]);
    return;
   }
   for(const a of options[k])if(k===0||a[3]===last){
    q[k]=a;
    const i=k===0?a[3]:init;
    if(((canClose(i)[k+1]>>>a[4])&1)&&(k===0||chordOK(k-1,k))){
     if(!early){path(k+1,a[4],i);continue;}
     const j=a[0],h=a[1],s=sign[ix[r]+k],d=slot[j][h];
     if(d*s<0){earlyMixed++;continue;}
     slot[j][h]=d+s;
     path(k+1,a[4],i);
     slot[j][h]=d;
    }
   }
  }
  path(0,-1,-1);
 }

 function joined(P,r){
  const Q=P.map(a=>a.filter(d=>ID[which[d]]===r));
  const [f,F]=FC(Q,D[r]);if(f!==lens[r]-4)throw Error("actual single-color planar restriction");
  for(let remove=0;remove<3;remove++)if(N[3*r+remove]===2){
   const q=[];for(let i=ix[r];i<ix[r]+lens[r];i++)if(letter[i]===remove)q.push(sign[i]);
   if(q.length!==2||q[0]+q[1]!==0)throw Error("genuine opposite 2-count");
   const c=Array.from({length:f},(_,k)=>k);
   for(let j=0;j<3;j++)if(j!==remove){const p=Q[j];for(let k=0;k<p.length;k++){
     const a=F[p[k]^1],b=F[mate[p[(k+1)%p.length]]^1];
     if(c[a]!==c[b]){const target=c[b];for(let i=0;i<f;i++)if(c[i]===target)c[i]=c[a];}
   }}
   if(new Set(c).size>1)return remove;
  }
  return -1;
 }

 const capCache=new Map();
 function profile(w){
  if(capCache.has(w))return capCache.get(w);
  const edges=[...w].map((a,i)=>[arr.indexOf(a),arr.indexOf(iv[w[(i+1)%w.length]])]);
  const out=Array(32).fill(0);
  for(let m=1;m<32;m++){
   let d=0;for(const [a,b] of edges)d+=(m>>a^m>>b)&1;
   out[m]=d;
  }
  capCache.set(w,out);return out;
 }
 function thresholds(deg){
  const out=Array(32).fill(0);
  for(let m=1;m<32;m++)for(let j=0;j<3;j++)
    if((m>>j^m>>(j+3))&1)out[m]=Math.max(out[m],deg[j]);
  return out;
 }
 const tr=thresholds(lcols),tc=thresholds(lens);
 const simpleBit=Array.from({length:6},()=>Array(6).fill(0));let pow=0;
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)simpleBit[i][j]=simpleBit[j][i]=1<<pow++;
 const F5=[];for(let omit=0;omit<6;omit++){let m=0;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(i!==omit&&j!==omit)m|=simpleBit[i][j];F5.push(m);}
 const F33=[];for(let m=1;m<32;m++)if(m.toString(2).split("1").length===4){
   let h=0;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if((m>>i^m>>j)&1)h|=simpleBit[i][j];F33.push(h);
 }
 const smallMask=new Map(),planarMemo=new Int8Array(1<<15);
 function maskOf(w){
  if(smallMask.has(w))return smallMask.get(w);let m=0;
  for(let i=0;i<w.length;i++)m|=simpleBit[arr.indexOf(w[i])][arr.indexOf(iv[w[(i+1)%w.length]])];
  smallMask.set(w,m);return m;
 }
 function planarSimple(m){
  if(planarMemo[m])return planarMemo[m]===1;
  if(F5.some(k=>(m&k)===k)||F33.some(k=>(m&k)===k)){planarMemo[m]=-1;return false;}
  for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)if(m&simpleBit[a][b]){
   const T=[0,1,2,3,4,5].filter(x=>x!==a&&x!==b);
   if(T.every(x=>((m&(simpleBit[x][a]|simpleBit[x][b]))!==0)&&T.every(y=>x===y||(m&simpleBit[x][y])))){
    planarMemo[m]=-1;return false;
   }
  }
  planarMemo[m]=1;return true;
 }
 function fullCut(A,B,C,threshold){for(let m=1;m<32;m++)if(A[m]+B[m]+C[m]<threshold[m])return false;return true;}
 function BW(P){return P.map(q=>q.map(d=>{const k=which[d],r=ID[k];return arr[r+(sign[k]>0?0:3)];}).join(""));}
 const oppMemo=new Map();let preBad=0,preBadWords=0,earlyMixed=0,earlyCut=0;
 function oppPossible(ws,M){const caps=[];for(let j=0;j<3;j++){const w=ws[j],a=(N[3*r2+j]+M[3*r2+j])/2,b=N[3*r2+j]-a,key=w+'|'+a+'|'+b;let p=oppMemo.get(key);if(!p){p=maxCompletionCuts([...w].map(x=>arr.indexOf(x)),r2,a,b);oppMemo.set(key,p);}for(let m=1;m<32;m++)if(p[m]<2)return false;caps.push(p);}return fullCut(caps[0],caps[1],caps[2],tc);}
 const grp=new Map();
 for(const M of mat){
  const key=[r0,r1].flatMap(r=>M.slice(r*3,r*3+3)).join();
  if(!grp.has(key))grp.set(key,[]);grp.get(key).push(M);
 }
 const tally=[0,0,0,0,0,0,0], survivors=[], fenced=[];
 let initialTrial=0,initialPlanar=0; const veto=[0,0,0], minVeto=[0,0];
 const upperCache=new WeakMap();
 function maxProf(ws){
  if(upperCache.has(ws))return upperCache.get(ws);
  const q=Array(32).fill(-100);
  for(const w of ws){const u=profile(w);for(let i=1;i<32;i++)if(u[i]>q[i])q[i]=u[i];}
  upperCache.set(ws,q);return q;
 }
 for(const fullM of grp.values()){
  const base=fullM[0];
  const useMax=config.firstMax&&config.mincut;
  const caps=useMax?fullM.map(M=>maxProf(wordsFor(M,r2))):null;
  for(const a of wordsFor(base,r0)){
   const cutMemo=new Map(),pairMemo=new Map();
   const pa0=useMax?profile(a):null;
   const maxima=useMax?caps.filter(u=>fullCut(pa0,maxProf(wordsFor(base,r1)),u,tr)):null;
   if(useMax&&!maxima.length)continue;
   const orig=loadRow(r0,a);
   let first=[];
   if(lens[r0]===7)first=[orig];
   else {
    const options=orig.map(Q=>perms(Q.slice(1)).map(q=>[Q[0],...q]));
    const p=orig.findIndex(Q=>Q.length>=3);if(p<0)throw Error("first mirror");
    for(const A of options[0])for(const B of options[1])for(const C of options[2]){
      const T=[A,B,C],Q=T[p];if(Q[1]<Q.at(-1))first.push(T);
    }
   }
   for(const Q of first){
    initialTrial++;
    const [f0,F0]=FC(Q,darts[0]);
    if(f0!==faceWant[0]){
     if(lens[r0]===7)throw Error("first theta orientations");
     continue;
    }
    initialPlanar++;
    if(config.connected&&joined(Q,r0)!==-1){veto[0]++;continue;}
    for(const b of wordsFor(base,r1)){
    const ab=config.simpleGraph?maskOf(a)|maskOf(b):0;
    if(config.simpleGraph&&!planarSimple(ab))continue;
    if(useMax){if(!pairMemo.has(b)){const pb=profile(b);pairMemo.set(b,maxima.some(u=>fullCut(pa0,pb,u,tr)));}if(!pairMemo.get(b))continue;}
    let allowed,dead=0;
    const W=loadRow(r1,b);
    gap(Q,F0,r1,W,H=>{
     if(H===null){tally[0]++;return;}
     tally[1]++;
     const [f1,F1]=FC(H,darts[1]);if(f1!==faceWant[1])return;tally[2]++;
     if(config.connected&&joined(H,r1)!==-1){veto[1]++;return;}
     if(!allowed){
      const cached=cutMemo.get(b);
      if(cached){[allowed,dead]=cached;}else{
      allowed=[];
      const pa=config.mincut?profile(a):null,pb=config.mincut?profile(b):null;
      const need=[];
      if(config.mincut)for(let m=1;m<32;m++)if(tr[m]>pa[m]+pb[m])need.push([m,tr[m]-pa[m]-pb[m]]);
      need.sort((a,b)=>b[1]-a[1]);
      for(const M of fullM){
       const all=wordsFor(M,r2),ws=need.length||config.simpleGraph?all.filter(c=>{
        if(config.simpleGraph&&!planarSimple(ab|maskOf(c)))return false;
        const p=need.length?profile(c):null;for(const [m,q] of need)if(p[m]<q)return false;
        return true;
       }):all;
       dead+=all.length-ws.length;allowed.push([M,ws]);
      }
      cutMemo.set(b,[allowed,dead]);
      }
     }
     minVeto[0]+=dead;
     const effective=config.oppPrefix&&config.mincut?allowed.filter(([M,ws])=>{if(!ws.length)return false;const pass=oppPossible(BW(H),M);if(!pass){preBad++;preBadWords+=ws.length;}return pass;}):allowed;
     for(const [M,ws] of effective)for(const c of ws){
      const P=loadRow(r2,c);
      gap(H,F1,r2,P,J=>{
       if(J===null){tally[3]++;return;}
       tally[4]++;
       if(FC(J,darts[2])[0]!==faceWant[2])return;
       tally[5]++;
       const bw=BW(J);if(!bw.every(noLoopCut))return;tally[6]++;
       if(config.mincut&&!fullCut(profile(bw[0]),profile(bw[1]),profile(bw[2]),tc)){minVeto[1]++;return;}
       if(config.connected){const j=joined(J,r2);if(j!==-1){veto[2]++;fenced.push([r2+1,j+1]);return;}}
       const aw=[];aw[r0]=a;aw[r1]=b;aw[r2]=c;
       survivors.push({w:aw,bw,M,J});
      });
     }
    });
   }
  }
  }
 }
 return {N,tally,veto,minVeto,preBad,preBadWords,earlyMixed,earlyCut,initialTrial,initialPlanar,mat:mat.length,raw:ct.raw,["light"]:[rowsAt,lcols],rorder,groups:grp.size,survivors,fenced};
}

const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const shape0=[3,2,2,2,3,2,2,2,3], off=[1,2,3,5,6,7];
function keyShape(a){
 const R=sigma.flatMap(p=>[false,true].map(t=>act(a,p,t,[1,1,1]).join(",")));
 return R.sort()[0];
}

const permit=N=>M=>M.every((x,i)=>N[i]!==2||x===0);
function kind(k,excess=6){
 let raw=0, kept=0;const rep=new Map();
 for(let m=0;m<64;m++){
  const H=off.filter((_,i)=>m>>i&1);if(H.length!==k)continue;
  const seed=shape0.map((x,i)=>x+Number(H.includes(i)));
  if((det(seed.map(x=>x&1))&1)!==1)continue;
  function add(N,n,lo){
   if(n===0){
    raw++;
    const a=[0,1,2].map(i=>N[3*i]+N[3*i+1]+N[3*i+2]);
    const b=[0,1,2].map(i=>N[i]+N[i+3]+N[i+6]);
    if(Math.min(...a,...b)<8) return;
    kept++;const key=keyShape(N);rep.set(key,key.split(",").map(Number));return;
   }
   for(let i=lo;i<9;i++){const c=[...N];c[i]+=2;add(c,n-1,i);}
  }
  add(seed,(excess-k)/2,0);
 }
 return [raw,kept,[...rep.keys()].sort().map(a=>rep.get(a))];
}

function bankFor(N){
 const M=act(N,[0,1,2],true,[1,1,1]);
 const mx=a=>Math.max(...[0,1,2].map(i=>a[3*i]+a[3*i+1]+a[3*i+2]));
 return mx(M)<mx(N)?M:N;
}
function reduced(R){
 return [R.raw,R.mat,R.groups,R.initialTrial,R.initialPlanar,R.tally[2],R.tally[5],R.tally[6],...R.veto,...R.minVeto,R.survivors.length];
}


const controls = [[152,24,5,1412,366,144,44,0,96,34,0,[],0],[14,5,2,548,140,4,0,0,32,0,0,[],0],[72,11,9,2508,646,238,14,0,160,60,0,[],0],[192,32,19,5500,1442,698,60,4,416,0,4,[[3,1],[3,1],[3,1],[3,1]],0]];
const C=[[3,2,3,3,3,2,3,3,3],[3,2,3,2,5,2,4,2,3],[3,2,3,4,3,2,2,4,3],[3,2,3,3,3,3,2,4,3]];
const oldF={1:[[2,1],[2,1]],3:[[3,2],[3,2]],4:[[2,1],[2,1]],8:[]};
const OPT={connected:true,interleave:true,mincut:true,gapOrder:true,oppPrefix:true,finalOpp:true,firstMax:true,simpleGraph:true};
const makeOpt=N=>({keep:permit(N),...OPT});
function oldControls(){
 for(let i=0;i<C.length;i++){
  const N=C[i],R=doShape(N,false,{keep:permit(N),connected:true,interleave:true,mincut:false,gapOrder:true});
  const v=[R.raw,R.mat,R.groups,R.initialTrial,R.initialPlanar,R.tally[2],R.tally[5],R.tally[6],...R.veto,R.fenced,R.survivors.length];
  if(!eq(v,controls[i]))throw Error("N25/N26 exact terminal physical control "+i+" "+JSON.stringify(v));
 }
 console.log("old exact four controls passed");
}
function recentControl(i){
 const N=bankFor(kind(4,6)[2][i]),R=doShape(N,false,makeOpt(N));
 if(!eq(R.fenced,oldF[i])||R.survivors.length)throw Error("N27 exact topology control "+i);
 console.log("old genuine N27 cut-passing physical pairs",i,R.fenced);
}
const want8=[{"w":["XYzyZxZxZ","XYzyXyZyxY","XyxYZyzXz"],"bw":["XyzYZxZxY","XyzyxyZYzY","xyZXzXzXY"],"M":[1,0,-2,-1,1,0,-1,1,1],"J":[[17,34,42,25,55,10,51,14,37],[1,32,40,28,6,24,43,35,48,19],[4,22,45,15,50,11,54,7,29]]},{"w":["XZxZxZyzY","XYxyZyXyzY","XzXzyZYxy"],"bw":["XYxZxZYzy","xyzyXYzYZy","XZyxYXzXz"],"M":[1,0,-2,-1,1,0,-1,1,1],"J":[[17,37,4,41,8,55,29,52,22],[12,28,54,24,15,35,46,19,49,32],[1,47,34,14,25,9,40,5,44]]},{"w":["XyxZZZxYz","XZyxzXyyyy","XYzYzXzxY"],"bw":["XYxyZYzxZ","xyZZXZyyyy","XyxzzYzXX"],"M":[1,0,-2,-1,5,0,-1,-3,3],"J":[[17,27,4,24,55,37,52,12,47],[2,22,39,43,13,53,36,34,32,30],[5,26,16,46,42,19,50,9,7]]},{"w":["XzYxZZZxy","XyyyyXzxyZ","XYxzXzYzY"],"bw":["XZxzYZyxY","XZZyxyyyyZ","xyXXXzYzz"],"M":[1,0,-2,-1,5,0,-1,-3,3],"J":[[17,45,6,42,37,55,32,14,27],[3,49,53,34,16,26,24,22,20,39],[2,30,11,9,7,44,35,52,48]]}];
const want2=[]; // Both complete original and final-gap chunk implementations give zero.
function row(k,i){
 const N=bankFor(kind(k,7)[2][i]),R=doShape(N,false,makeOpt(N));
 const known=k===3&&i===8?want8:k===3&&i===2?want2:[];
 if(R.fenced.length||!eq(R.survivors,known))throw Error("actual N28 unexpected terminal "+k+" "+i+" "+JSON.stringify(R));
 console.log(k,i,N,R.raw,R.mat,R.fenced,R.survivors.map(q=>q.w));
 return R.survivors.length;
}
function verify(parts=[[1,0,17],[3,0,9]]){
 const shapes=[1,3,5].map(k=>{const [before,after,l]=kind(k,7);return [k,before,after,l.length];});
 if(!eq(shapes,[[1,990,156,17],[3,270,78,9],[5,0,0,0]]))throw Error("actual unsigned 28 count");
 let m=0,s=0;
 for(const[k,a,b]of parts)for(let j=a;j<b;j++){m++;s+=row(k,j);}
 console.log("finish",m,s);
}

function replayLastChunks(){
 const N=bankFor(kind(3,7)[2][2]),C=screenM(N,permit(N));
 if(C.raw!==804||C.M.length!==201)throw Error("wrong last signed shape");
 const end=[0,32,64,96,128,160,201];
 for(let i=0;i<end.length-1;i++){
  const R=doShape(N,false,{...makeOpt(N),mats:C.M.slice(end[i],end[i+1])});
  if(R.fenced.length||R.survivors.length)throw Error("last physical signed slice "+i);
  console.log("last signed slice",end[i],end[i+1],R.fenced,R.survivors);
 }
}
oldControls();
verify();

~~~
