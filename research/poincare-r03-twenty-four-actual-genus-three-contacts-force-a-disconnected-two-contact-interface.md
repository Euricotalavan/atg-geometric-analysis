# Twenty-four actual genus-three contacts force a disconnected two-contact interface under the no-coherent-pair condition

Let a genuine strongly irreducible genus-three Heegaard splitting of an integral homology sphere have \(24\) physical contacts in two actual complete disk systems. Suppose both actual scar graphs have no loop, and no named opposite pair meeting twice has coherent signs. Then a genuinely opposite-sign two-contact pair has **disconnected actual complementary surface**. In particular every actual complete diagram in a strongly irreducible genus-three \(\mathrm{SU}(2)\)-cyclic integral homology sphere, including a hypothetical simply connected one, has **at least 25 physical contacts**. This is not a \(25\)-contact bound for all finite original groups; such groups need not be \(\mathrm{SU}(2)\)-cyclic.

## 1. The seven physical register types and the necessary signed gate

For the last assertion, every actual disk in a complete system is nonseparating. The [actual coherent-pair obstruction with automatic nonseparating feet](poincare-r03-every-actual-coherent-two-contact-pair-in-a-homology-sphere-has-nonseparating-feet.md) excludes coherent signs at every actual two-contact entry of a strong \(\mathrm{SU}(2)\)-cyclic diagram, not just at pairs of light colors. The actual [one-slot wave criterion](poincare-r03-every-actual-strong-heegaard-polygon-register-has-an-unavoidable-planar-angle-deficit.md#2-the-missing-4pi-is-geometric-and-native-rectangles-can-proliferate), together with the [actual lower bound \(24\) in that class](poincare-r03-twenty-three-actual-genus-three-contacts-leave-only-the-coherent-two-trefoil-path.md), excludes any scar loop at a hypothetical total \(24\). Neither of these restrictions is inferred for arbitrary finite groups.

The [unique odd matching theorem](poincare-r03-near-extremal-actual-strong-heegaard-diagrams-have-a-unique-parity-matching.md) applies at excess three. Name that actual matching diagonal. In \(n_{ij}=2+B_{ij}+2s_{ij}\) the number of extra odd entries is either one or three. With one, place its directed position at \((3,1)\), and add two to one position of
\[
                     N_0=\begin{pmatrix}3&2&2\\2&3&2\\3&2&3\end{pmatrix}.
\]
Up to simultaneous matching labels and interchanging banks, the changed position is one of
\[
                            31,\ 13,\ 22,\ 11,\ 32,\ 12.
\]
Indeed transposition followed by exchanging the names \(1,3\) fixes the directed seed and its three positions \(31,13,22\); it pairs \(11\) with \(33\), \(32\) with \(21\), and \(12\) with \(23\). With three extra odd entries and no \(s\), their directed support is a transitive tournament: there is no opposite arrow pair and no directed three-cycle, by the exact parity theorem. By naming its total order the actual contact matrix is
\[
                     D=\begin{pmatrix}3&3&3\\2&3&3\\2&2&3\end{pmatrix}.
\]
Each displayed shape has a genuine light row.

For each shape orient the odd diagonal entries positively, impose the **actual sign restriction \(U_{ij}=0\) whenever \(n_{ij}=2\)**, and keep determinant \(\pm1\). Normalize by simultaneous matched sign choices, actual simultaneous relabellings and bank transposes preserving that unsigned shape. Interchanging the banks changes signed intersection convention by a global sign, which can be compensated by orienting all disks in one new bank oppositely. These are only choices of real labels, orientation and bank notation. No change of generators or physical curves is being assumed.

## 2. Exact physical counts and the all-pairs scar-gap test

Use the optimized [actual \(23\)-contact ribbon procedure](poincare-r03-twenty-three-actual-genus-three-contacts-leave-only-the-coherent-two-trefoil-path.md#1-exact-unsigned-shapes-and-the-two-stage-physical-rotation-test). Start with a light theta and one of its two mirror-related rotations, using the actual three-path occurrence-parity test. Its genuine cut graph spans all six scars. For each other color enumerate all correctly signed cyclic words, keeping the spanning connected bridgeless cuts and no loop (and the theta condition on any other light color). For both insertions impose the actual face-gap cycle and test the full Euler face count. At each positive scar the entire negative order is forced by opposite-scar matching and reversal, not independently chosen. Read the three genuine opposite meridians and test their single-color cuts and loops as well. Reversing the first mirror choice reverses all cyclic orders but preserves face counts, all opposite cut sizes, and the connectedness of every subsequent cut tested below.

For each resulting physical register inspect **every** pair at a two-contact position, whether light or not. Retain the corresponding one genuine \(A_i\)-color on the real scar sphere. It is connected and spans the six old scars, and therefore has \(n_i-4\) actual complementary face regions, by its Euler count with \(n_i\) edges. Restore every old \(B\)-cut except the selected \(B_j\) through the true opposite-scar gap identifications for this one color. In detail a positive gap between successive flags \(p,q\) lies in the face of \(I(p)\), where \(I\) pairs the ends of a true cut arc. Its negative matched gap lies in the face of \(I(J(q))\), where \(J\) pairs the two true flags at each old occurrence. Join those two actual regions for each restored gap. These are the intervals between real endpoints of \(A_i\) on that restored annulus, so the resulting component count is exactly the component count of the actual complement of \(A_i\cup B_j\) after its corners are rounded. The count does not require the selected color to be a theta. The recorded sign zero implies its two actual signs are opposite; the replay checks those two occurrences individually.

The exact result is below. The last column is the histogram of the **first** disconnected pair in increasing row/column order, using one-based labels. Column pairs is the count of distinct first-two signed rows. The two middle triples count compatible gap cycles, candidate rotations, and planar rotations respectively.

| Shape | raw signed | normalized signed | pairs | second (gap, rotations, planar) | final (gap, rotations, planar) | opposite cuts pass | first actual disconnected pair |
|---|---:|---:|---:|---|---|---:|---|
| \(+2\) at \(31\) | 6 | 3 | 1 | \(96,320,48\) | \(52,404,52\) | 12 | \(12:12\) |
| \(+2\) at \(13\) | 14 | 5 | 3 | \(1512,20800,128\) | \(52,56,52\) | 16 | \(12:8;\ 21:8\) |
| \(+2\) at \(22\) | 4 | 2 | 1 | \(240,18432,16\) | \(4,16,0\) | 0 | none |
| \(+2\) at \(11\) | 4 | 2 | 1 | \(240,18432,16\) | \(8,12,8\) | 0 | none |
| \(+2\) at \(32\) | 20 | 6 | 1 | \(96,320,48\) | \(112,354,100\) | 28 | \(12:20;\ 13:8\) |
| \(+2\) at \(12\) | 20 | 6 | 3 | \(6592,222112,376\) | \(32,32,32\) | 6 | \(13:6\) |
| \(D\) | 64 | 12 | 4 | \(3832,52608,242\) | \(252,512,180\) | 54 | \(21:54\) |

Thus all \(116\) records passing the actual cuts give some real opposite-sign pair with two complementary components. This is a physical complementary-region certificate, not an abstract sign-table obstruction. In the stated \(\mathrm{SU}(2)\)-cyclic case the [actual general two-contact sphere obstruction](poincare-r03-an-actual-genus-three-opposite-two-contact-pair-must-have-connected-complement-under-su2-cyclicity.md) rules out this genuinely disconnected complement. It applies even to the witnesses where one named rim is **not light**, and no assumption of the standard \(S^1\times S^2\) target is made. This gives the asserted lower bound \(25\) together with the earlier bounds for smaller totals.

## 3. Self-contained finite replay

The rotation and face routine is the optimized earlier one. The first embedded control checks the actual complement counter on the eight previous \(22\)-contact terminal registers with their single signed matrix, and the next checks the independent \(23\)-contact directed-path numbers. The final assertions compare the full seven count sequences and the actual pair histograms. All computations are in exact small integers.

```js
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
 if(!rowsAt.length)throw Error("no theta");
 let rorder=config.rorder||[...rowsAt,...[0,1,2].filter(r=>!rowsAt.includes(r))];
 const [r0,r1,r2]=rorder;
 const tab=new Map();
 for(const M of mat){
  for(const r of [0,1,2]){
   const v=M.slice(3*r,3*r+3), n=N.slice(3*r,3*r+3), k=[r,...v].join(".");
   if(tab.has(k))continue;
   const m=Array(6).fill(0), Z=[], R=lens[r];
   for(let j=0;j<3;j++){m[j]=(n[j]+v[j])/2;m[j+3]=n[j]-m[j];}
   function list(w){
    if(w.length===R){
     if(neck(w)&&(R===7&&n[r]===3?single(w,"xyz"[r]):R===7?
          single(w,"xyz"[n.indexOf(3)]):noLoopCut(w)))Z.push(w);
     return;
    }
    for(let i=0;i<6;i++)if(m[i]){m[i]--;list(w+arr[i]);m[i]++;}
   }
   list("");tab.set(k,Z);
  }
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
 function BW(P){return P.map(q=>q.map(d=>{const k=which[d],r=ID[k];return arr[r+(sign[k]>0?0:3)];}).join(""));}
 const grp=new Map();
 for(const M of mat){
  const key=[r0,r1].flatMap(r=>M.slice(r*3,r*3+3)).join();
  if(!grp.has(key))grp.set(key,[]);grp.get(key).push(M);
 }
 const tally=[0,0,0,0,0,0,0], survivors=[];
 for(const fullM of grp.values()){
  const base=fullM[0], kl=(r,M)=>[r,...M.slice(3*r,3*r+3)].join(".");
  for(const a of tab.get(kl(r0,base))){
   const Q=loadRow(r0,a);
   const [f0,F0]=FC(Q,darts[0]);if(f0!==faceWant[0])throw Error("first theta orientations");
   for(const b of tab.get(kl(r1,base))){
    const W=loadRow(r1,b);
    gap(Q,F0,r1,W,H=>{
     if(H===null){tally[0]++;return;}
     tally[1]++;
     const [f1,F1]=FC(H,darts[1]);if(f1!==faceWant[1])return;tally[2]++;
     for(const M of fullM)for(const c of tab.get(kl(r2,M))){
      const P=loadRow(r2,c);
      gap(H,F1,r2,P,J=>{
       if(J===null){tally[3]++;return;}
       tally[4]++;
       if(FC(J,darts[2])[0]!==faceWant[2])return;
       tally[5]++;
       const bw=BW(J);if(!bw.every(noLoopCut))return;tally[6]++;
       const aw=[];aw[r0]=a;aw[r1]=b;aw[r2]=c;
       survivors.push({w:aw,bw,M,J});
      });
     }
    });
   }
  }
 }
 return {N,tally,mat:mat.length,raw:ct.raw,["light"]:[rowsAt,lcols],rorder,groups:grp.size,survivors};
}
function comp(N,R,r,b){
 const L=[0,1,2].map(i=>N[3*i]+N[3*i+1]+N[3*i+2]);
 const start=[0, L[0], L[0]+L[1]][r],end=start+L[r];
 const a=R.w[r], part=R.J.map(q=>q.filter(d=>d>=2*start&&d<2*end));
 const mate=[], next=[], F=[];
 for(let i=0;i<a.length;i++){const k=2*(start+i),l=2*(start+(i+a.length-1)%a.length)+1;mate[k]=l;mate[l]=k;}
 for(const q of part)for(let j=0;j<q.length;j++){const d=q[j],e=q[(j+1)%q.length];next[d]=e;next[mate[e]]=mate[d];}
 let c=0;
 for(let i=2*start;i<2*end;i++)if(F[i]===undefined){let d=i;do{F[d]=c;d=next[d^1];}while(d!==i);c++;}
 if(c!==a.length-4)throw Error("active coloured graph");
 const C=Array.from({length:c},(_,i)=>i);for(let j=0;j<3;j++)if(j!==b){
   const q=part[j];
   for(let k=0;k<q.length;k++){
   const u=F[q[k]^1],v=F[mate[q[(k+1)%q.length]]^1];if(C[u]!==C[v]){const d=C[v];for(let i=0;i<c;i++)if(C[i]===d)C[i]=C[u];}
   }
 }
 return new Set(C).size;
}


const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const control22=doShape([3,2,2,2,3,2,3,2,3],false,{
 mats:[[1,0,0,0,1,0,1,0,1]],rorder:[0,1,2]
});
if(control22.survivors.length!==8||control22.survivors.some(r=>comp(control22.N,r,0,1)!==2))
 throw Error("N22 actual complement control");
const control23=doShape([3,3,2,2,3,3,2,2,3]);
if(!eq(control23.tally,[8202,76996,474,210,1343,124,33]))
 throw Error("N23 optimized rotation control");
const N0=[3,2,2,2,3,2,3,2,3];
const names=["q31","q13","q22","q11","q32","q12","dag"];
const shape=[6,2,4,0,7,1].map(i=>N0.map((n,j)=>n+(j===i?2:0)));
shape.push([3,3,3,2,3,3,2,2,3]);
const checks=[
 [6,3,1,96,320,48,52,404,52,12],
 [14,5,3,1512,20800,128,52,56,52,16],
 [4,2,1,240,18432,16,4,16,0,0],
 [4,2,1,240,18432,16,8,12,8,0],
 [20,6,1,96,320,48,112,354,100,28],
 [20,6,3,6592,222112,376,32,32,32,6],
 [64,12,4,3832,52608,242,252,512,180,54],
];
const claims=[
 "12:12","12:8;21:8","","","12:20;13:8","13:6","21:54",
];
for(let k=0;k<shape.length;k++){
 const N=shape[k], keep=M=>M.every((x,i)=>N[i]!==2||x===0);
 const r=doShape(N,false,{keep});
 const row=[r.raw,r.mat,r.groups,...r.tally];
 if(!eq(row,checks[k]))throw Error("N24 full counts "+names[k]);
 const reg={};
 for(const q of r.survivors){
  const a=[];
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(N[3*i+j]===2){
   if(q.M[3*i+j]!==0)throw Error("coherent sign gate");
   const token="xyz"[j], flags=[...q.w[i]].filter(c=>c.toLowerCase()===token);
   if(flags.length!==2||flags[0]===flags[1])throw Error("physical opposite pair");
   const c=comp(N,q,i,j);
   if(c>2)throw Error("more than two actual ports");
   if(c===2)a.push(""+(i+1)+(j+1));
  }
  if(!a.length)throw Error("no genuine disconnected pair");
  reg[a[0]]=(reg[a[0]]||0)+1;
 }
 const hist=Object.keys(reg).sort().map(a=>a+":"+reg[a]).join(";");
 if(hist!==claims[k])throw Error("actual complement roster "+names[k]);
 console.log(names[k],row,hist);
}

```
