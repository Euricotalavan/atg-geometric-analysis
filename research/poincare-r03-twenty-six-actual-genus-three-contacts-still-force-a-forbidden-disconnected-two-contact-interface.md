# Twenty-six actual genus-three contacts still force a forbidden disconnected two-contact interface

Let an \(\mathrm{SU}(2)\)-cyclic integral homology sphere have a genuine strongly irreducible genus-three Heegaard splitting. Then **every complete meridian diagram of this actual splitting has at least \(27\) physical contacts**. The result also applies when the actual group is trivial. It is not a bound for all finite groups and does not force the splitting genus.

## 1. Exactly three physical unsigned shapes

Suppose the total is \(26\). The [already verified bound \(26\)](poincare-r03-twenty-five-actual-genus-three-contacts-cannot-keep-all-opposite-two-contact-interfaces-connected.md) means that a physical scar loop is impossible: the genuine one-slot wave replacement would keep the actual splitting and original, and strictly lower this total. A two-contact entry has opposite signs by the [actual coherent-quotient obstruction](poincare-r03-every-actual-coherent-two-contact-pair-in-a-homology-sphere-has-nonseparating-feet.md), using that every member of a complete disk system is nonseparating. Each of its real two-rim complementary surfaces is connected by the [zero-framed nonseparating-sphere veto](poincare-r03-an-actual-genus-three-opposite-two-contact-pair-must-have-connected-complement-under-su2-cyclicity.md). The [analytic no-light theorem](poincare-r03-a-strong-genus-three-su2-cyclic-homology-sphere-has-no-actual-seven-contact-meridian-rim.md) gives at least eight physical contacts on **each** actual meridian, in either bank. Thus the sorted three row totals and, independently, the sorted three column totals are \((8,9,9)\): the only other possibility is \((8,8,10)\), whose all-even totals give a nonzero null vector on the corresponding side of the unimodular signed matrix modulo two.

As in the \(25\)-contact proof write \(N=2+B+2S\) entrywise, with \(B=\overline U\) the modulo-two reduction of the actual signed intersection matrix \(U\), and \(S\) integral nonnegative. Choose any odd perfect matching of \(B\), and name it diagonal by actual disk labels. With \(k\) remaining odd entries, the excess above \(21\) is \(5=k+2\sum S_{ij}\). Thus \(k=1,3,5\). View the off-diagonal entries of \(B\) as arrows. If \(k=1\), the sole arrow is from the only even row to the only even column: these both have total eight, and the two \(+2\) increments must pair the remaining two rows with the remaining two columns. This gives the two residual matchings below. If \(k=3\), a directed two-cycle soaks up two arrows, and there are then exactly two terms in the determinant modulo two (the identity and that two-cycle). A directed three-cycle also gives exactly two terms. Thus the three arrows form an acyclic orientation of the three edges. In that transitive orientation the baseline row totals are \(9,8,7\), and its column totals \(7,8,9\) in compatible order. The sole \(+2\) goes at the sink row/source column. If \(k=5\), removing one arrow from the full six-arrow digraph leaves two directed two-cycles and one directed three-cycle; with the identity this is again zero determinant modulo two. These are exhaustive because there are no other cycle types on three vertices. No assertion of uniqueness of the chosen matching is needed.

After matched permutations and possible interchange of the banks, the three shapes are therefore
\[
 \mathrm I=\begin{pmatrix}3&2&3\\2&5&2\\4&2&3\end{pmatrix},\qquad
 \mathrm {II}=\begin{pmatrix}3&2&3\\4&3&2\\2&4&3\end{pmatrix},
 \qquad
 \mathrm {III}=\begin{pmatrix}3&2&3\\3&3&3\\2&4&3\end{pmatrix}.
\]
The executable register independently obtains these lists by direct generation. It starts with \(270,54,0\) matched unsigned arrays after the modulo-two determinant test, and respectively \(12,6,0\) have both sorted total lists \((8,9,9)\).

## 2. Exact total on both actual cuts

Apply the genuine [two-bank rotation and restored scar-interval procedure](poincare-r03-twenty-five-actual-genus-three-contacts-cannot-keep-all-opposite-two-contact-interfaces-connected.md#2-all-true-first-rotations-and-early-actual-complement-testing). Orient actual rims to make the signed diagonal positive and keep integral determinant \(\pm1\), with signed entry zero at each two-contact position. The final signed normalization uses only symmetries of the chosen unsigned array, simultaneous matched sign switches and optional bank interchange. Words are signed cyclic necklaces. The actual individual-color cuts must be connected and bridge-free on the six scars, with no scar loop. In all three shapes the first row has length eight. In particular it is **not** the light theta from the old proof: replay all first positive-scar cyclic orders, with one distinguished flag per scar, and let the actual pairing reverse each cyclic order on its negative mate. The simultaneous global reflection quotient retains one of the two orders by using the anchored successor and predecessor at one positive scar of degree at least three. Only then test the full true Euler face count. The procedure subsequently inserts the other two colors by all compatible face gaps and tests their actual Euler face count. After each planar insertion, its single-color paired-scar interval merges already detect any actual disconnected opposite-two-contact complement for that color, independently of later insertions. The full other-bank cut words are also tested before the last such merge check. This exhausts the physical signs, all starting rotations rather than a first planar embedding, and the true negative-scar matching, not independent arbitrary negative rotations.

The counts are the following. A rotation trial is an actual rotation chosen after interval compatibility, not the number of gap assignments. “Both cuts” records the complete planar rotations whose other-bank cut words meet the no-loop and single-color connectivity/bridge guards, before the last complementary-component test.

| Shape | signed as oriented / normalized | first trials / planar | first disconnections | second trials / planar | second disconnections | third trials / planar | both cuts | final disconnections |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| I | 14 / 5 | 548 / 140 | 32 | 14736 / 4 | 0 | 0 / 0 | 0 | 0 |
| II | 72 / 11 | 2508 / 646 | 160 | 123528 / 238 | 60 | 614 / 14 | 0 | 0 |
| III | 192 / 32 | 5500 / 1442 | 416 | 145472 / 698 | 0 | 2782 / 60 | 4 | 4 |

All four terminal disconnections in III occur at the actual pair \(A_3,B_1\) in these matched coordinates. Consequently no real diagram with the required connected opposite interfaces remains. This contradiction completes the announced bound. It uses the actual physical complement tests under the original \(\mathrm{SU}(2)\)-cyclic condition; the four terminal witnesses are not an independent all-finite obstruction at total \(26\).

## 3. Self-contained integer replay

The certificate includes an old \(25\)-contact all-first-rotations control. The arithmetic is entirely exact. Its negative-scar mate construction and old-level interval merges are the same as the independently verified genuine \(25\)-contact calculation.

~~~js
const iv={'x':'X','y':'Y','z':'Z','X':'x','Y':'y','Z':'z'};
const arr=["x","y","z","X","Y","Z"];
function neck(s){return [...s].every((_,i)=>s<=s.slice(i)+s.slice(0,i));}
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
    for(let i=0;i<6;i++)if(m[i]){m[i]--;list(w+arr[i]);m[i]++;}
   }
   list("");tab.set(k,Z);return Z;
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
 function gap(P,F,r,Q,use){
  const pos=Array.from({length:lens[r]});
  Q.flat().forEach(d=>{pos[which[d]-ix[r]]=d;});
  const gaps=P.map(q=>q.map((d,k)=>[F[d^1],F[mate[q[(k+1)%q.length]]^1]]));
  const options=pos.map((d,u)=>{
   const k=ix[r]+u,j=letter[k],sg=sign[k]>0;
   return gaps[j].map(([a,b],h)=>[j,h,d,sg?b:a,sg?a:b]);
  });
  const q=[];
  function path(k,last,init){
   if(k===lens[r]){
    if(last!==init)return;
    use(null);
    const sets=P.map(q=>q.map(()=>[]));
    q.forEach(([i,h,d])=>sets[i][h].push(d));
    const ops=P.map((q,i)=>q.reduce((u,d,j)=>{const z=perms(sets[i][j]);return u.flatMap(a=>z.map(b=>[...a,d,...b]));},[[]]));
    for(const a of ops[0])for(const b of ops[1])for(const c of ops[2])use([a,b,c]);
    return;
   }
   for(const a of options[k])if(k===0||a[3]===last){q[k]=a;path(k+1,a[4],k===0?a[3]:init);}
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
 function BW(P){return P.map(q=>q.map(d=>{const k=which[d],r=ID[k];return arr[r+(sign[k]>0?0:3)];}).join(""));}
 const grp=new Map();
 for(const M of mat){
  const key=[r0,r1].flatMap(r=>M.slice(r*3,r*3+3)).join();
  if(!grp.has(key))grp.set(key,[]);grp.get(key).push(M);
 }
 const tally=[0,0,0,0,0,0,0], survivors=[], fenced=[];
 let initialTrial=0,initialPlanar=0; const veto=[0,0,0];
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
    const W=loadRow(r1,b);
    gap(Q,F0,r1,W,H=>{
     if(H===null){tally[0]++;return;}
     tally[1]++;
     const [f1,F1]=FC(H,darts[1]);if(f1!==faceWant[1])return;tally[2]++;
     if(config.connected&&joined(H,r1)!==-1){veto[1]++;return;}
     for(const M of fullM)for(const c of wordsFor(M,r2)){
      const P=loadRow(r2,c);
      gap(H,F1,r2,P,J=>{
       if(J===null){tally[3]++;return;}
       tally[4]++;
       if(FC(J,darts[2])[0]!==faceWant[2])return;
       tally[5]++;
       const bw=BW(J);if(!bw.every(noLoopCut))return;tally[6]++;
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
 return {N,tally,veto,initialTrial,initialPlanar,mat:mat.length,raw:ct.raw,["light"]:[rowsAt,lcols],rorder,groups:grp.size,survivors,fenced};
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
    const a=[0,1,2].map(i=>N[3*i]+N[3*i+1]+N[3*i+2]).sort();
    const b=[0,1,2].map(i=>N[i]+N[i+3]+N[i+6]).sort();
    if(a.join()!=="8,9,9"||b.join()!=="8,9,9")return;
    kept++;const key=keyShape(N);rep.set(key,key.split(",").map(Number));return;
   }
   for(let i=lo;i<9;i++){const c=[...N];c[i]+=2;add(c,n-1,i);}
  }
  add(seed,(5-k)/2,0);
 }
 return [raw,kept,[...rep.keys()].sort().map(a=>rep.get(a))];
}
const k1=kind(1),k3=kind(3),k5=kind(5);
if(!eq([k1,k3,k5],[
 [270,12,[[3,2,3,2,5,2,4,2,3],[3,2,3,4,3,2,2,4,3]]],
 [54,6,[[3,2,3,3,3,3,2,4,3]]],[0,0,[]]]))throw Error("physical shape count");
const control=[3,2,3,3,3,2,3,3,3], ref=doShape(control,false,{keep:permit(control),connected:true});
if(ref.initialTrial!==1412||ref.initialPlanar!==366||ref.tally[5]!==44||ref.tally[6]!==0)
 throw Error("N25 revised normalization");
const expect=[
 [14,5,2,548,140,188,14736,4,0,0,0,0,32,0,0,0],
 [72,11,9,2508,646,4156,123528,238,30,614,14,0,160,60,0,0],
 [192,32,19,5500,1442,10658,145472,698,140,2782,60,4,416,0,4,0],
];
for(const [i,N] of [...k1[2],...k3[2]].entries()){
 const r=doShape(N,false,{keep:permit(N),connected:true});
 const v=[r.raw,r.mat,r.groups,r.initialTrial,r.initialPlanar,...r.tally,...r.veto,r.survivors.length];
 if(!eq(v,expect[i]))throw Error("actual case "+i+" "+v);
 if(!eq(r.fenced,i===2?[[3,1],[3,1],[3,1],[3,1]]:[]))throw Error("actual opposite labels");
 console.log(N,v,r.fenced);
}

~~~
