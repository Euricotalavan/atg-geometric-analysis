# An actual integral homology sphere theta chart realizes both old-bank turn tests

There is a genuine genus-three Heegaard diagram of an oriented integral homology sphere \(M\) with an actual coherent three-contact pair \(a,b\), its true \(F_{1,3}\) ribbon collar and a connected complementary pants \(S\), for which both actual old banks pass the complete [marked theta turn tests](poincare-r03-the-actual-connected-theta-drill-is-hyperbolic-under-two-marked-old-bank-turn-tests.md). Thus the actual three-cuff drill has complete finite-volume hyperbolic interior. The actual alternate cuff-slope filling is \(L(3,1)\#(S^1\times S^2)\) up to the sign of the lens orientation. The explicit diagram below has **58 raw contacts**. No strong irreducibility, minimality, \(29\)-contact realization, or conclusion about the fundamental group of \(M\) is asserted.

## 1. Construct the real pants and both complete old meridian systems

Start with the coherent oriented \(a,b\) ribbon graph in which each visits the same three vertices in cyclic order \(012\). At vertex \(j\), use outgoing/incoming darts \(4j,4j+1\) on \(a\) and \(4j+2,4j+3\) on \(b\), in positive cyclic order \((4j,4j+2,4j+1,4j+3)\). The three actual cuff boundary paths (reverse each traversed dart and take the next corner) are
\[
       (0,7,1,10),\qquad (2,4,11,5),\qquad (3,9,6,8).
\]
Denote them \(0,1,2\) in that order. This is the genuine ribbon \(N=F_{1,3}\); attach an oriented \(S\) along all its boundaries and keep these labels. Compress \(N\) on the actual \(a\) or \(b\), retaining the true two scar disks. The two compressed ends \(P_a,P_b\) are the respective real pants as in the [actual three-contact collar](poincare-r03-the-no-two-contact-twenty-nine-branch-has-a-marked-three-contact-theta-block.md#2-recognize-the-actual-marked-theta-complement). Each has a two-scar theta spine, by coning the intervals of the other rim to the scars. The true end \(P_a\) has its three \(b\)-intervals running from the positive scar to the negative scar. The true end \(P_b\) has its three \(a\)-intervals running in the opposite scar direction. This is literal from the above coherent corner order.

On each side mark the three oriented intervals of its other rim by the same retained signed sequence
\[
                         (1,\ YYxyx,\ x),
\]
where \(1\) is the empty word and capitals denote inverse crossings. Label the six transverse contacts \(k=0,\ldots,5\) in that listed order. Use endpoint \(2k\) for the forward dart side of its band and \(2k+1\) for the reverse dart side. A positive contact makes the forward endpoint an **exit from \(N\)**, and a negative contact makes the reverse endpoint an exit: in an oriented band the forward traversal follows the side with the ribbon on its right, so the orientation of its transverse strand gives precisely this bookkeeping. The other endpoint is the entrance. Both retained names \(x,y\) have exactly three exits and three entrances. The true cyclic cuff endpoint orders in \(S\) are as follows (starts are crossing-free corners specified in the replay):
\[
\begin{array}{c|ccc}
 &0&1&2\\\hline
 A'&(10)&(9,7,5,3,1)&(11,0,2,4,6,8)\\
 B'&(11)&(0,2,4,6,8)&(9,7,5,3,1,10).
\end{array}
\]
For each retained name sort its three exit labels. Join exit number \(j\) to the partner entrance of exit number \(j+1\bmod3\) in \(A'\), and of exit number \(j-1\bmod3\) in \(B'\). Thus every retained name makes one oriented circle, after adjoining its three true transverse segments in \(N\). The two return involutions, in endpoint order \(0,\ldots,11\), are
\[
\begin{split}
 \tau_A&=(6,2,1,7,9,10,0,3,11,4,5,8),\\
 \tau_B&=(3,7,6,0,11,8,2,1,5,10,9,4).
\end{split}
\]
Here each row lists the values of the involution, not its cycle notation.

For each old bank build the side of \(S\) with disjoint proper returns by gluing one oriented disk for each walk of the permutation \(\sigma\tau\), with \(\sigma\) the oriented successor of the corresponding cuff row. This is the exact [genuine cut-polygon rule](poincare-r03-a-fixed-actual-six-letter-old-bank-register-has-at-most-four-complementary-pants-cuts.md#2-determine-real-disk-faces-and-retain-the-actual-based-marks): at endpoint \(i\) the return side takes it to \(\tau(i)\), then the next genuine cuff interval takes it to \(\sigma\tau(i)\). Both rows give five actual disk faces with connected gluing graph, so yield oriented pants with the three specified boundary circles. In the compressed \(P\) on each shore likewise cut at the six transverse strips; the theta spine cut at its six marks is a forest because just one edge was uncut. Its five connected components are actual disks after thickening in the pants. Assemble the compressed \(P\) and this \(S\) along their three cuff circles. Their combined cut faces glue across every actual cuff interval, and the join graph is connected as checked below. Hence cutting the closed genus-two boundary on its two named, genuinely disjoint retained circles leaves one four-boundary genus-zero surface: it is connected, has those four boundary circles, and has Euler characteristic \(-2\). It is therefore the sphere with the four real scars. Fill its four scars with disks and cap their sphere with a ball; identifying each actual scar pair now reconstructs a genuine handlebody with the named circles its **complete** disk system. Run this separately for \(A',B'\). No free-word realization theorem is used.

Use the fixed labelling of \(N\) to restore the \(a\)-handle to its two true capped scars in \(A'\), \(b\)-handle to its two true capped scars in \(B'\); the interiors of these scar disks miss the retained circles. This recovers two actual genus-three handlebodies with level \(N\cup S\). The original opposite disks are those two real co-cores, whose rims meet coherently three times on \(N\). The same-surface identification of the two versions of \(S\), including the precise annular placement of both return systems, is fixed next. Under this gluing, drilling the three true cuff circles gives the genuine three-pants sector triangle \(A',B',Q\) by the actual collar construction of the [injected triangle proof](poincare-r03-a-connected-actual-three-contact-interface-gives-an-injected-marked-triangle-drill.md#2-drill-actual-collar-sectors-and-track-all-three-restoring-meridians). The construction of its actual spaces uses no strong hypothesis. Injection for this supplied example is proved directly in §3, rather than assumed from the original diagram.

## 2. Realize both old systems on the same \(S\) and compute first homology

Match the \(B'\) endpoints to the \(A'\) endpoints in order \(0,\ldots,11\) by
\[
                   (9,6,7,4,5,2,3,0,1,11,8,10).
\]
This preserves each oriented cuff circle in cyclic order and intertwines the true return involutions. Consequently the two embedded polygon systems have a prescribed homeomorphism carrying the returns to each other (extend the matching through each corresponding genuine disk face). Inside a thinner \(S\), take the \(B'\) returns as actual disjoint parallels of their matched \(A'\) returns, on the left of the oriented \(A'\) returns. Their own orientations may agree or disagree; they are determined by their own exits. The push has negative angular displacement at the \(A'\) exit where the oriented return goes into \(S\), and positive at its entrance. This is a physical parallel of the **whole** return arc, not independent choices at its two ends.

Here are explicit collar coordinates. Angular coordinates are taken modulo the period \(n_i\) on cuff \(i\), increase in the oriented boundary direction of \(S\), and are paired with inward collar coordinate \(r\), so \((\theta,r)\) is positively oriented. On the actual outer boundary walk give consecutive true endpoints of the combined two systems positions \(2,6,10,\ldots\), separating all their rectangles in the indicated corner and band order. On each collar keep each \(A'\) strand radial at the positions below. A \(B'\) entry \(j:p\to q\) travels linearly from outer angular coordinate \(p\) to the indicated **lifted** inner coordinate \(q\); use the same inward parameter interval for every strand. The inner coordinates have precisely the paired \(A'\) endpoints displaced by \(-1\) at the \(A'\) exit, \(+1\) at the \(A'\) entrance, with the shown genuine turns.
\[
\begin{array}{c|r|l|l}
 i&n_i&A'\text{ endpoint: angle}&B'\text{ endpoint: outer to inner angle}\\\hline
0&8&10:6&11:2\to-11\\
1&40&9:22,\ 7:26,\ 5:30,\ 3:34,\ 1:38&
0:2\to-17,\ 2:6\to-13,\ 4:10\to-9,\ 6:14\to-7,\ 8:18\to-3\\
2&48&11:2,\ 0:26,\ 2:30,\ 4:34,\ 6:38,\ 8:42&
9:6\to-45,\ 7:10\to-21,\ 5:14\to-17,\ 3:18\to-15,\ 1:22\to-11,\ 10:46\to-7
\end{array}
\]
In each band the lifted \(B'\) start and end lists are strictly ordered with diameter less than the period, including the cyclic last-to-first inequality. Linear interpolation therefore keeps the \(B'\) strands **mutually disjoint**, also modulo the period. Each transverse meeting with an \(A'\) strand is a genuine single crossing for each translate of its coordinate strictly between the two ends of that \(B'\) strand. The signed crossing of oriented \(A',B'\) is \(-\eta_A\eta_B\operatorname{sign}(q-p)\), where \(\eta=+1\) at an exit from \(N\) and \(-1\) at an entrance: the radial tangents are \(\eta_A\partial_r\) and \(\eta_B(\partial_r+\theta'\partial_\theta)\). In the interior of \(S\) the B returns are the chosen genuine disjoint parallels and do not add crossings. In \(N\), retained \(A'\) contacts are only in transverse \(b\)-bands and retained \(B'\) contacts only in transverse \(a\)-bands, at disjoint rectangles away from the three original vertices. These are the only remaining contacts.

The actual \(3\times3\) signed and raw unsigned matrices in the complete disk orders \((a,x_A,y_A)\), \((b,x_B,y_B)\) are respectively
\[
  \begin{pmatrix}3&3&-1\\-3&-2&2\\1&2&1\end{pmatrix},
  \qquad
  \begin{pmatrix}3&3&3\\3&12&10\\3&10&11\end{pmatrix}.
\]
The first row and column use the actual directed interval totals, with opposite signs for \(x_A,y_A\) measured against \(b\), since they were recorded along \(b\). The remaining four entries are the preceding collar counts. The signed determinant is \(+1\), so the actual closed genus-three gluing is an integral homology sphere by the Heegaard \(H_1\) calculation. The second matrix counts **58 raw crossings** of these specific representatives. No minimum is inferred.

## 3. Verify all real vertex turn tests and the alternate fill

Read actual \(P\) paths on the old scar theta spine with the above three real words; paths inside an actual scar are letter-free. Read \(S\) paths on the actual five-face spine, with one dual edge across each actual return. The oriented edge from the face adjacent just before an exit endpoint \(i\) to the face adjacent just before its paired entrance \(\tau(i)\) is the positive letter for that retained name, since the boundary traversal through \(i\) gives exactly that directed transverse crossing. These are based old disk words in a single genuine free basis on each old vertex. Both folds have rank two, so both inclusions of the genuine pants groups inject (a rank-two free group surjecting onto a rank-two free group is an isomorphism). Fold the two spines keeping their original vertex maps. At each actual cuff take the crossing-free corner at the start of the displayed \(P\)-orbit (choose its first tracked dart in the replay). The access in \(P\) goes from here to the adjacent scar. On \(S\) it goes to the face met before the first subsequent contact on that cuff. Both are letter-free across this actual annular passage. Thus the ordered pair of folded vertices is the **actual** cross double coset representative, not a separate change of the two bases. The genuine cuff word closes at both marked vertices, checked literally below.

Each of the old-bank two self-products has empty off-diagonal cycle core. The cross-products each have exactly three cyclic components of rank one, and the three actual cuff access pairs land in three different rank-one components, in cuff order \((2,1,0)\) for \(A'\) and \((1,0,2)\) for \(B'\) with the replay's component numbering. Since each cuff is intrinsically primitive in its injected pants, each such intersection is the **whole** cuff cyclic subgroup: a larger cyclic group inside that pants would make the genuine peripheral element a proper power. These are full tests, including all off-diagonal and mixed components, not three based injections alone. The true \(Q\) passes by the [genuine four-row theta calculation](poincare-r03-the-actual-theta-block-pants-are-malnormal-and-meet-across-exactly-their-three-marked-cuffs.md). Thus the triangle really has all the local hypotheses of the [Bass–Serre and pared proof](poincare-r03-the-actual-connected-theta-drill-is-hyperbolic-under-two-marked-old-bank-turn-tests.md), which needs only these injections and the actual collar sectors. Its conclusion here is a complete finite-volume hyperbolic metric on the three-cusp interior.

The actual cuff collections also give the named alternate filling. In either old bank the three signed interval vectors, in the retained disk basis, are \((0,0),(2,-1),(1,0)\); two directed cuff differences have determinant of magnitude one. Moreover the cuff comparing the first empty interval to the third single \(x\) has **one literal** retained contact, with \(x\). In the actual old cap construction the two theta co-cores at that cuff and any other cuff form a genuine old complementary meridian system. Attach the 2-handle at the literal one-hit rim to cancel the \(x\)-handle. The remaining handlebody is a solid torus; the last attaching slope has winding one in magnitude since the actual signed old cap determinant is a unit. This gives the closed old cap \(S^3\) geometrically by the two actual handle cancellations and final ball. The actual coherent \(Q\)-cap is \(L(3,1)\) up to sign from the two real three-contact meridians. The [genuine three-cuff slab decomposition](poincare-r03-three-true-cuff-fillings-of-the-connected-theta-drill-split-off-its-marked-companion-caps.md#1-cut-the-actual-longitudinal-fillings-into-marked-vertex-caps) now gives precisely \(L(3,1)\#(S^1\times S^2)\) on these alternative slopes. None of these fills is silently identified with \(M\).

## 4. Standalone replay of this one constructed chart

This verifies the two actual cut systems and folded graphs, the labelled simultaneous gluing, and the true signed/raw counts. It does not search for a chart or test strong irreducibility.

~~~js
const flip=x=>x===x.toLowerCase()?x.toUpperCase():x.toLowerCase();
const rg=["x","y","X","Y"];
function theta(B,s=[1,1,1],tracked=2){
 const A=[0,1,2],r=[],mate=[],bidx=[],bd=[];
 for(let j=0;j<3;j++){
  const [ao,ai,bo,bi]=[4*j,4*j+1,4*j+2,4*j+3],L=s[j]>0?[ao,bo,ai,bi]:[ao,bi,ai,bo];
  L.forEach((d,k)=>r[d]=L[(k+1)%4]);
 }
 for(const [O,p,q] of [[A,0,1],[B,2,3]]) for(let i=0;i<3;i++){
  const u=4*O[i]+p,v=4*O[(i+1)%3]+q;mate[u]=v;mate[v]=u;
  if(p===tracked){bidx[u]=bidx[v]=i;bd[u]=0;bd[v]=1;}
 }
 const Fs=[],allF=[],seen=new Set();
 for(let d=0;d<12;d++) if(!seen.has(d)){
  let u=d,F=[];do{seen.add(u);F.push(u);u=r[mate[u]];}while(u!==d);
  const a=F.findIndex(v=>bidx[v]!==undefined);if(a<0)throw Error("no true b corner");
  allF.push(F);Fs.push(F.slice(a).concat(F.slice(0,a)));
 }
 const O=tracked===2?B:A, ps=tracked===2?1:-1;
 const P=O.map((i,k)=>[ps*s[i]<0?1:0,ps*s[O[(k+1)%3]]>0?1:0]);
 return {Fs,allF,bidx,bd,P};
}
function dsu(n){const u=Array.from({length:n},(_,i)=>i),find=i=>u[i]===i?i:(u[i]=find(u[i]));return {u,find,join:(a,b)=>{a=find(a);b=find(b);if(a!==b)u[b]=a;}};}
function cycles(p){
 const a=Array(p.length).fill(-1), O=[];
 for(let i=0;i<p.length;i++) if(a[i]===-1){
  let j=i,V=[];do{if(a[j]>=0)throw Error("not perm");a[j]=O.length;V.push(j);j=p[j];}while(j!==i);O.push(V);
 }return {a,O};
}
function rank(ad){return ad.reduce((s,a)=>s+a.filter(x=>x>=0).length,0)/2-ad.length+1;}
function fold(n,W){
 let m=n,E=[];for(let [a,b,w] of W) {
  if(w.length===0){E.push([a,-1,b]);continue;}
  for(let i=0;i<w.length;i++){
   const t=i===w.length-1?b:m++,d=rg.indexOf(w[i]);if(d<0)throw Error("letter");
   E.push([a,d,t],[t,(d+2)%4,a]);a=t;
  }
 }
 const {u,find,join}=dsu(m);
 for(const [a,l,b] of E)if(l<0)join(a,b);
 let A;
 for(;;){
  A=Array.from({length:m},()=>[-1,-1,-1,-1]);let go=false;
  for(const [a,l,b] of E)if(l>=0){
   const i=find(a),j=find(b),t=A[i][l];
   if(t>=0&&find(t)!==j){join(t,j);go=true;break;}
   A[i][l]=j;
  }
  if(!go)break;
 }
 const roots=[...new Set(u.map((_,i)=>find(i)))],ids=new Map(roots.map((v,i)=>[v,i]));
 const ad=roots.map(v=>A[v].map(w=>w<0?-1:ids.get(find(w))));
 return {ad,raw:Array.from({length:n},(_,i)=>ids.get(find(i))),rank:rank(ad)};
}
function product(A,B,off=false){
 const p=A.length,q=B.length,V=p*q,R=Array(V).fill(-1),comp=[];
 if(off&&p!==q)throw Error("self only");
 for(let t=0;t<V;t++)if(R[t]===-1&&(!off||Math.floor(t/q)!==t%q)){
  const stack=[t],verts=[];let darts=0;R[t]=comp.length;
  for(let k=0;k<stack.length;k++){
   const x=stack[k],i=Math.floor(x/q),j=x%q;verts.push(x);
   for(let l=0;l<4;l++){
    const a=A[i][l],b=B[j][l];if(a<0||b<0)continue;
    if(off&&a===b)throw Error("bad core diagonal");
    ++darts;const y=a*q+b;if(R[y]<0){R[y]=comp.length;stack.push(y);}
   }
  }
  comp.push({rank:darts/2-verts.length+1,verts});
 }
 return {R,comp,id:(a,b)=>R[a*q+b]};
}
function prepare(th,W) {
 const pos=th.P;let pid=2, z=0;
 const e=W.map(w=>[...w].map(l=>({l,k:z++})));
 const pseg=e.map(a=>Array.from({length:a.length+1},()=>pid++));
 const pg=dsu(pid);
 for(let i=0;i<3;i++){pg.join(pos[i][0],pseg[i][0]);pg.join(pos[i][1],pseg[i].at(-1));}
 if(z!==6)throw Error("six");
 const endpoint=[],starts=[],pcomp=[];
 for(const F of th.Fs){
  let f=[];
  for(const d of F) {
   const id=th.bidx[d];if(id===undefined)continue;
   const rev=th.bd[d],A=e[id],ks=rev?[...A.keys()].reverse():[...A.keys()];
   for(const k of ks){
    const v=A[k],l=rev?flip(v.l):v.l;
    f.push(2*v.k+rev);
    endpoint[2*v.k+rev]={l,exit:l===l.toLowerCase(),name:l.toLowerCase(),edge:id,k,rev,seg:pg.find(pseg[id][k+rev])};
   }
  }
  if(!f.length)return null;
  const d=F[0], id=th.bidx[d],rev=th.bd[d]; if(id===undefined)throw Error("corner");
  starts.push([pos[id][rev],f[0]]);
  pcomp.push(f);
 }
 const sigma=Array(12);
 for(const f of pcomp) for(let i=0;i<f.length;i++)sigma[f[i]]=f[(i+1)%f.length];
 if(sigma.some(x=>x===undefined))throw Error("miss endpoint");
 const P=fold(2,W.map((w,i)=>[...pos[i],w]));
 if(P.rank!==2)return null;
 return {P,endpoint,sigma,starts,pcomp,pg,pc:[...new Set(pg.u.map((_,i)=>pg.find(i)))]};
}
function full(W,u,order){
 const {P,endpoint,sigma,starts,pcomp,pc}=u,tau=Array(12);
 const connect=(a,b)=>{if(tau[a]!==undefined||tau[b]!==undefined||endpoint[a].exit===endpoint[b].exit||endpoint[a].name!==endpoint[b].name)throw Error("arc");tau[a]=b;tau[b]=a;};
 for(let j=0;j<2;j++){
  const L=endpoint.map((p,i)=>[p,i]).filter(([p,i])=>p.exit&&p.name===rg[j]).map(([p,i])=>i);
  if(L.length!==3)throw Error("arc labels");
  const d=order[j]?2:1;
  for(let i=0;i<3;i++) connect(L[i],L[(i+d)%3]^1);
 }
 const Sfaces=cycles(tau.map(v=>sigma[v]));
 if(Sfaces.O.length!==5)return {cut:false};
 const sedges=endpoint.map((p,i)=>[p,i]).filter(([p,i])=>p.exit).map(([p,i])=>[Sfaces.a[i],Sfaces.a[tau[i]],p.name]);
 const sg=dsu(5); for(const [a,b] of sedges)sg.join(a,b);
 if(new Set(sg.u.map((_,i)=>sg.find(i))).size!==1)return {cut:false};
 const join=dsu(pc.length+5);
 for(let i=0;i<12;i++)join.join(pc.indexOf(endpoint[i].seg),pc.length+Sfaces.a[i]);
 if(new Set(join.u.map((_,i)=>join.find(i))).size!==1)return {cut:true,physical:false};
 const S=fold(5,sedges);
 if(S.rank!==2)return {cut:true,physical:true,inject:false};
 const ap=product(P.ad,P.ad,true).comp.map(x=>x.rank).filter(Boolean),as=product(S.ad,S.ad,true).comp.map(x=>x.rank).filter(Boolean);
 const ps=product(P.ad,S.ad), cross=ps.comp.map(x=>x.rank).filter(Boolean);
 const marks=starts.map(([i,j])=>ps.id(P.raw[i],S.raw[Sfaces.a[j]]));
 const marksRank=marks.map(i=>ps.comp[i].rank);
 for(let i=0;i<starts.length;i++){
  const [p,j]=starts[i],f=pcomp[i];
  if(f[0]!==j)throw Error("wrong starting gap");
  let a=P.raw[p],b=S.raw[Sfaces.a[j]];
  for(const v of f){const l=rg.indexOf(endpoint[v].l);a=P.ad[a]?.[l];b=S.ad[b]?.[l];if(a===undefined||b===undefined||a<0||b<0)throw Error("actual cuff word lift");}
  if(a!==P.raw[p]||b!==S.raw[Sfaces.a[j]])throw Error("cuff did not close in both spines");
 }
 if(marksRank.some(n=>n<1))throw Error("physical cuff word broken: "+JSON.stringify({W,order,starts,pcomp,sedges,P,S,marks,marksRank}));
 const pass=!ap.length&&!as.length&&cross.length===3&&cross.every(n=>n===1)&&new Set(marks).size===3;
 return {cut:true,physical:true,inject:true,pass,ap,as,cross,marks,marksRank,sedges,P,S,Sfaces,pcomp,tau};
}
const ck=(x,s)=>{if(!x)throw Error(s);},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const B=[0,1,2],W=["","YYxyx","x"], A=theta(B,[1,1,1],2),C=theta(B,[1,1,1],0);
const za=prepare(A,W),wa=prepare(C,W),a=full(W,za,[0,0]),b=full(W,wa,[1,1]);
ck(eq(A.allF,C.allF)&&eq(A.allF,[[0,7,1,10],[2,4,11,5],[3,9,6,8]]),"real cuff orbits");
ck(eq(a.pcomp,[[10],[9,7,5,3,1],[11,0,2,4,6,8]])&&eq(b.pcomp,[[11],[0,2,4,6,8],[9,7,5,3,1,10]]),"corner-start tracks");
ck(eq(a.tau,[6,2,1,7,9,10,0,3,11,4,5,8])&&eq(b.tau,[3,7,6,0,11,8,2,1,5,10,9,4]),"genuine return pairs");
ck(za.pc.length===5&&wa.pc.length===5,"five compressed disks each");
ck(a.pass&&b.pass&&eq(a.marks,[2,1,0])&&eq(b.marks,[1,0,2]),"actual old turn products");
const iso=[9,6,7,4,5,2,3,0,1,11,8,10], turns=[-2,-1,-1], expN=[8,40,48];
ck(new Set(iso).size===12&&iso.every((u,i)=>a.tau[u]===iso[b.tau[i]]),"actual return-preserving parallel map");
function fullDartEndpoints(th,u,F,d){
 const id=th.bidx[d],rev=th.bd[d];if(id===undefined)return [];
 return u.endpoint.map((z,i)=>[z,i]).filter(([z,i])=>z.edge===id&&z.rev===rev)
          .sort(([z],[w])=>(z.k-w.k)*(rev?-1:1)).map(([z,i])=>[F,i]);
}
const E=[[[11,2,-11]],[[0,2,-17],[2,6,-13],[4,10,-9],[6,14,-7],[8,18,-3]],[[9,6,-45],[7,10,-21],[5,14,-17],[3,18,-15],[1,22,-11],[10,46,-7]]];
const E0=[[[10,6]],[[9,22],[7,26],[5,30],[3,34],[1,38]],[[11,2],[0,26],[2,30],[4,34],[6,38],[8,42]]];
const signed=W.join("").split("").reduce((u,l)=>(u[rg.indexOf(l)%2]+=l===l.toLowerCase()?1:-1,u),[0,0]);
const M=[[3,...signed],[-signed[0],0,0],[-signed[1],0,0]],N=[[3,3,3],[3,0,0],[3,0,0]];
for(let f=0;f<3;f++){
 const F=A.allF[f].flatMap(d=>fullDartEndpoints(A,za,0,d).concat(fullDartEndpoints(C,wa,1,d)));
 const n=4*F.length, outerA=[],outerB=[];
 F.forEach(([k,i],j)=>(k?outerB:outerA).push([i,4*j+2]));
 ck(n===expN[f]&&eq(outerA,E0[f])&&eq(outerB,E[f].map(v=>v.slice(0,2))),"actual combined outer rim");
 const sa=new Map(outerA),target=[];let last=-Infinity;
 for(const [j,p] of outerB){
  const i=iso[j];
  let q=sa.get(i)+(za.endpoint[i].exit?-1:1);ck(Number.isFinite(q),"actual label match");
  while(q<=last)q+=n;
  last=q;
  target.push([j,p,q+turns[f]*n]);
 }
 ck(eq(target,E[f])&&target.at(-1)[2]-target[0][2]<n,"true parallel marks and noncrossing turns");
 for(const [j,p,q] of target)for(const [i,k] of outerA){
  ck((p-k)%n&&(q-k)%n,"transverse nonendpoint crossing");
  const t=Math.floor((Math.max(p,q)-k)/n)-Math.floor((Math.min(p,q)-k)/n);
  if(!t)continue;
  const u=za.endpoint[i],w=wa.endpoint[j],ia=rg.indexOf(u.name)+1,ib=rg.indexOf(w.name)+1;
  M[ia][ib]+=(u.exit?-1:1)*(w.exit?1:-1)*Math.sign(q-p)*t;N[ia][ib]+=t;
 }
}
const det=M=>M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1])-M[0][1]*(M[1][0]*M[2][2]-M[1][2]*M[2][0])+M[0][2]*(M[1][0]*M[2][1]-M[1][1]*M[2][0]);
ck(eq(M,[[3,3,-1],[-3,-2,2],[1,2,1]])&&det(M)===1,"actual original integral homology");
ck(eq(N,[[3,3,3],[3,12,10],[3,10,11]])&&N.flat().reduce((a,b)=>a+b,0)===58,"actual raw contacts");
console.log({pants:[a.P.rank,a.S.rank,b.P.rank,b.S.rank],turns:[a.cross,b.cross],M,N});

~~~
