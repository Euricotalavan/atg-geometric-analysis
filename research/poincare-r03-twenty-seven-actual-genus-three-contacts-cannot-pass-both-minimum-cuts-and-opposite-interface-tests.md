# Twenty-seven contacts cannot support an actual strongly irreducible genus-three SU(2)-cyclic diagram

Let a strongly irreducible Heegaard splitting of genus three present an integral homology sphere whose every \(SU(2)\) representation is reducible. Then **every actual complete meridian diagram for that splitting has at least 28 contacts**. This includes a simply connected original but is not an arbitrary finite-group statement. There is no claim that any particular contact count is attained.

## 1. The full physical cuts give degree thresholds at exactly twenty-seven

The [actual twenty-six-contact exclusion](poincare-r03-twenty-six-actual-genus-three-contacts-still-force-a-forbidden-disconnected-two-contact-interface.md) gives the lower bound 27 under the present hypotheses. A hypothetical diagram with exactly 27 is therefore **globally** contact-minimal within its same actual splitting. In particular it has no same-scar loop (a one-slot wave would strictly reduce contacts), and one-slot contact minimality holds in **both** banks. A two-contact pair has opposite signs by the actual coherent-pair veto and has connected actual complement by the actual disconnected-pair \(SU(2)\)-cyclic obstruction; both inputs are as linked in the preceding exact exclusion. Every genuine rim has at least eight contacts by the [analytic seven-contact exclusion](poincare-r03-a-strong-genus-three-su2-cyclic-homology-sphere-has-no-actual-seven-contact-meridian-rim.md). Each actual pair of meridians meets at least twice by strong irreducibility and the genuine one-hit cancellation criterion.

Use one new necessary gate before any final topology test: in **each** complete six-scar graph, every cut separating a marked mate pair must have capacity at least the actual contact count at that pair. This is the [true separating disk of the exact routing theorem, §1](poincare-r03-actual-strong-heegaard-scar-pairs-have-an-exact-two-lane-routing-obstruction.md#1-a-true-separating-scar-cut-is-a-genuine-one-slot-disk-replacement). Briefly, if some cut separating the two spots \(j^+,j^-\) has less than the actual diagonal spot degree \(m_j\), a minimum cut for that pair can be chosen with connected induced sides. Take the true regular neighborhood in the cut sphere of one induced side. The other connected side is in one complementary disk, whose rim meets the actual arcs exactly at the ends of the cut strips. Push the disk into the actual cut ball and restore only old handle \(j\). The two spots are on different sides, so this disk cuts the resulting spotted solid torus back to a ball and is an actual replacement for \(B_j\), keeping the other two old disks. It strictly lowers contacts. The symmetric statement for the other bank follows by exchanging the two real systems; there is no assumption that simultaneous routes can be embedded or of low congestion.

For a single cyclic word \(w\), its cut profile records, for each nontrivial subset of the six spots modulo complementation, how many of its actual arc edges cross that cut. Three such profiles sum to the full capacity. For a subset the threshold is the largest of the actual degrees of the pairs it separates, or zero if it separates none. Thus one can apply this combined threshold to the three first-bank words **before** enumerating all third-color insertions: the capacity depends only on the ordered word and actual signs, not available rotations. The second-bank test uses the real words only **after** completing the full actual ribbon register. This is stronger than the old single-color zero/one-contact cut guards. It is used here only because a hypothetical 27-contact diagram at this stage is a proved minimum, not on arbitrary nonminimum diagrams.

## 2. The 25 unsigned types and all genuinely paired rotations

Write the unsigned counts as \(N=2+B+2S\), with \(B\) the reduction modulo two of the actual signed intersection matrix. The latter is integral unimodular. Choose a perfect matching of ones in \(B\) and make it the diagonal by relabeling the actual disks. On the six off-diagonal entries choose \(k\) to be odd; here \(k\in\{0,2,4,6\}\) and the remaining \(6-k\) excess contacts come in pairs placed in the nine entries. Test the actual parity determinant, require all six rim sums to be at least eight, and identify only simultaneous matched permutations and interchange of the actual banks. The three counts (before rim bound, after rim bound, normalized) are
\[
 (165,6,3),\quad (540,108,12),\quad (81,81,10),\quad (0,0,0)
\]
for the listed \(k\). There is no restriction to a unique matching. In any chosen unsigned row of this list keep every actual signed matrix with positive diagonal (orient the paired disks), signed sum zero at a two-contact entry, and determinant \(\pm1\), then quotient by just the actual symmetries of the unsigned shape and matched sign changes. For run time a shape can be transposed if this reduces its largest row length. This only exchanges the banks, including the cut thresholds.

The [previous all-positive-rotation proof](poincare-r03-twenty-five-actual-genus-three-contacts-cannot-keep-all-opposite-two-contact-interfaces-connected.md#2-all-true-first-rotations-and-early-actual-complement-testing) provides the exact physical ribbon procedure. Each real rim gives a signed cyclic necklace with no adjacent inverse letters (no same-scar loop). For the first color every positive order at each scar is tried, with one anchor flag per scar and the paired negative rotation determined in reverse order by the actual contact matches. The one global reflection is fixed by choosing the anchored successor smaller than the anchored predecessor at a scar of degree at least three. This never fixes an individual shape's full rotations by an assumed mirror on a single color. Subsequent colors try all legal matched gaps in the existing actual disk faces, then all orders within each positive gap, with the negative order again the reverse induced by the same matching. The orientable Euler calculation checks that the resulting connected ribbon graph caps to the sphere. Connectivity at every stage follows from the actual required single-color graph connectivity and the common six vertices.

Two speed implementations have only geometric necessary conditions. A backward dynamic program discards a partial word placement when no **sequence of faces** could close it to its initial face, independently of rotations. Also, in a single old disk face, two new arcs with endpoints in four **distinct** old gap slots cannot have alternating endpoints in its actual circular boundary order. We reject such a partial placement as soon as this is seen. Slots are read as the two incident old face darts at the actual matched gaps; the cyclic order uses the fixed old ribbon data, not the scratch rotation that later insertions can modify. No decision is made from alternating order if any slots coincide; true permutations within those slots are still tried. Both speed tests merely reject impossible planar insertions. With the new minimum-cut guard disabled, the optimized code verifies the old N25 control and all three N26 actual planar and complementary counts, including the four true \(A_3,B_1\) disconnections; timing-only pre-planarity counts are immaterial.

After a color has been inserted, deleting the other colors from the rotations leaves its exact one-color graph. For a chosen two-contact partner the true complement components are obtained by merging its individual disk faces across every actual matched gap for the **other** two scars. This restricted calculation is unchanged by later colors. A disconnection excludes that choice under the true \(SU(2)\)-cyclic veto. At completion check the entire other cut and its three actual words; an accepted register would have to pass the new cut thresholds in both banks and connectedness at every actual opposite pair. 

In the supplied fast replay, there is one further optional within-gap speed test. Fix two inserted endpoints in the same old gap slot and suppose their other endpoints lie at **distinct other** slots on that old face boundary. The two endpoints in the common slot must occur in the reverse order of those two destinations, as read cyclically from the common slot; otherwise the two real arcs alternate on that disk boundary. The same condition on the other member of the matched scar pair orders the same endpoints with the opposite interval orientation. The fast code therefore generates all linear extensions of the required order constraints from both actual slots of each pair. When either destination is the common slot or the destinations are the same slot, this test enforces no order. All such unresolved cases still run the complete positive rotation and the full Euler check. The actual slot indices come from the old orientable face walks and the array bound in this calculation (at most 27 contacts) makes the predecessor-face integer bit masks exact. This test changes preplanarity trial counts only.

## 3. Exact terminal counts and complete independent replay format

The 25 normalized shapes are all checked, without discarding any arithmetically realizable matrix at the actual signed and orientation-filter stages. After the first-bank minimum cut and the usual single-color no-loop/connectivity/bridge checks in the full other-bank cut, there are exactly **18** complete physical ribbon records. The actual other-bank minimum cut rejects **12** of them. The remaining six have genuinely disconnected opposite two-contact complements as read with their original physical scar matches. They occur in the \(k=4\) shapes numbered \(1,3,4\) from zero in the sorted list, at the respective named pairs \((2,1),(3,2),(2,1)\) in the run's chosen orientation, twice each. The explicit remaining opposite-cut failures have counts \(2,2,6,2\) in \(k=4\) shapes \(2,6,7,8\), respectively. Each of these failure tests is necessary for a real diagram with the required original \(SU(2)\) condition. Hence no actual 27-contact diagram of that kind exists, proving the claimed bound. These are finite physical register counts, not assertions of different isotopy classes.

The self-contained JavaScript below repeats the complete search. It first independently checks one old \(25\)-contact control and the three old \(26\)-contact controls with the newly justified minimum-cut gate disabled. It then verifies the exact table, with each row in the order: signed matrices before/after normalization; their two-row classes; all first rotation trials and planar first rotations; planar second/third insertions; complete records reaching the other-bank minimum cut; the three actual disconnected-complement rejection counts; the two minimum-cut rejection counts; and surviving complete records. The first cut rejection count counts rejected third words at the tested planar two-color installations, not distinct fully embedded diagrams. Only the final accepted metric is used to prove the bound. For an independent replay in slices, replace the last `verify()` call by, for instance, `verify([4],7,10)` to replay exactly that range while retaining all old controls.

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
    if(((canClose(i)[k+1]>>>a[4])&1)&&(k===0||chordOK(k-1,k)))path(k+1,a[4],i);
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
 function fullCut(A,B,C,threshold){for(let m=1;m<32;m++)if(A[m]+B[m]+C[m]<threshold[m])return false;return true;}
 function BW(P){return P.map(q=>q.map(d=>{const k=which[d],r=ID[k];return arr[r+(sign[k]>0?0:3)];}).join(""));}
 const grp=new Map();
 for(const M of mat){
  const key=[r0,r1].flatMap(r=>M.slice(r*3,r*3+3)).join();
  if(!grp.has(key))grp.set(key,[]);grp.get(key).push(M);
 }
 const tally=[0,0,0,0,0,0,0], survivors=[], fenced=[];
 let initialTrial=0,initialPlanar=0; const veto=[0,0,0], minVeto=[0,0];
 for(const fullM of grp.values()){
  const base=fullM[0];
  for(const a of wordsFor(base,r0)){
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
    let allowed,dead=0;
    const W=loadRow(r1,b);
    gap(Q,F0,r1,W,H=>{
     if(H===null){tally[0]++;return;}
     tally[1]++;
     const [f1,F1]=FC(H,darts[1]);if(f1!==faceWant[1])return;tally[2]++;
     if(config.connected&&joined(H,r1)!==-1){veto[1]++;return;}
     if(!allowed){
      allowed=[];
      const pa=config.mincut?profile(a):null,pb=config.mincut?profile(b):null;
      const need=[];
      if(config.mincut)for(let m=1;m<32;m++)if(tr[m]>pa[m]+pb[m])need.push([m,tr[m]-pa[m]-pb[m]]);
      need.sort((a,b)=>b[1]-a[1]);
      for(const M of fullM){
       const all=wordsFor(M,r2),ws=need.length?all.filter(c=>{
        const p=profile(c);for(const [m,q] of need)if(p[m]<q)return false;
        return true;
       }):all;
       dead+=all.length-ws.length;allowed.push([M,ws]);
      }
     }
     minVeto[0]+=dead;
     for(const [M,ws] of allowed)for(const c of ws){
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
 return {N,tally,veto,minVeto,initialTrial,initialPlanar,mat:mat.length,raw:ct.raw,["light"]:[rowsAt,lcols],rorder,groups:grp.size,survivors,fenced};
}

const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const shape0=[3,2,2,2,3,2,2,2,3], off=[1,2,3,5,6,7];
function keyShape(a){
 const R=sigma.flatMap(p=>[false,true].map(t=>act(a,p,t,[1,1,1]).join(",")));
 return R.sort()[0];
}

const permit=N=>M=>M.every((x,i)=>N[i]!==2||x===0);
function kind(k){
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
  add(seed,(6-k)/2,0);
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
for(let i=0;i<C.length;i++){
 const N=C[i],R=doShape(N,false,{keep:permit(N),connected:true,interleave:true,mincut:false,gapOrder:true});
 const v=[R.raw,R.mat,R.groups,R.initialTrial,R.initialPlanar,R.tally[2],R.tally[5],R.tally[6],...R.veto,R.fenced,R.survivors.length];
 if(!eq(v,controls[i]))throw Error("N25/N26 optimized physical control "+i+" "+JSON.stringify(v));
}
const shapes=[0,2,4,6].map(k=>{const [a,b,z]=kind(k);return [k,a,b,z.length]});
if(!eq(shapes,[[0,165,6,3],[2,540,108,12],[4,81,81,10],[6,0,0,0]]))throw Error("complete unsigned grid");
const want={"0":[[17,5,4,9732,704,0,0,0,120,0,0,0,0,0],[73,7,7,18432,1240,138,0,0,264,28,0,8358,0,0],[1,1,1,3072,288,32,0,0,48,0,0,1920,0,0]],"2":[[220,29,12,31368,2088,822,20,0,456,208,0,422524,0,0],[220,29,10,2740,700,306,6,0,160,84,0,337342,0,0],[56,14,3,780,194,4,0,0,32,0,0,11540,0,0],[56,14,5,10764,780,0,0,0,120,0,0,0,0,0],[56,14,9,2508,646,260,0,0,160,100,0,50212,0,0],[44,8,4,1096,280,126,2,0,64,54,0,57424,0,0],[228,57,26,6956,1756,702,38,0,352,164,0,680690,0,0],[240,39,16,4468,1152,400,8,0,288,108,0,236040,0,0],[16,3,2,548,140,104,0,0,32,8,0,33786,0,0],[56,10,6,1812,484,156,0,0,160,44,0,65038,0,0],[64,16,9,2508,646,264,4,0,160,60,0,74996,0,0],[236,59,23,50988,3648,520,16,0,600,182,0,110642,0,0]],"4":[[200,17,4,1180,312,130,22,0,96,34,0,358996,0,0],[192,48,31,8452,2154,1284,24,2,480,0,2,677450,0,0],[200,32,20,5732,1496,800,2,2,416,0,0,409532,2,0],[192,48,28,7588,1928,1090,24,2,416,0,2,677450,0,0],[192,48,28,7588,1928,1090,24,2,416,0,2,677450,0,0],[200,30,6,1644,420,176,26,0,96,54,0,604318,0,0],[200,32,17,4868,1270,676,4,2,352,0,0,413872,2,0],[672,168,37,9676,2414,1406,132,6,416,0,0,3762098,6,0],[200,32,20,5732,1496,800,2,2,416,0,0,409532,2,0],[672,91,30,8640,2260,1222,50,0,640,0,0,1915394,0,0]]};
const fences={"4:1":[[2,1],[2,1]],"4:3":[[3,2],[3,2]],"4:4":[[2,1],[2,1]]};
function verify(K=[0,2,4],lo=0,hi=Infinity){
 const total=[0,0,0,0];
 for(const k of K){
  const z=kind(k)[2];
  for(let i=lo;i<Math.min(hi,z.length);i++){
   const N=bankFor(z[i]), R=doShape(N,false,{keep:permit(N),connected:true,interleave:true,mincut:true,gapOrder:true});
   const v=reduced(R);
   if(!eq(v,want[k][i]))throw Error("actual stage "+k+" "+i+" "+JSON.stringify(v));
   if(!eq(R.fenced,fences[k+":"+i]||[]))throw Error("actual opposite pair "+k+" "+i);
   if(R.survivors.length)throw Error("actual true surviving register");
   total[0]++; total[1]+=R.tally[6]; total[2]+=R.minVeto[1]; total[3]+=R.veto[2];
   console.log(k,i,N,v,R.fenced);
  }
 }
 if(total[0]===25&&!eq(total,[25,18,12,6]))throw Error("physical terminal totals");
 console.log("total",total);
}
verify();

~~~
