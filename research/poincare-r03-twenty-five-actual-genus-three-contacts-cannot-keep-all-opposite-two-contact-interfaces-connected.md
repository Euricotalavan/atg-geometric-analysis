# Twenty-five actual genus-three contacts cannot keep all opposite two-contact interfaces connected

Every genuine strongly irreducible genus-three Heegaard splitting of an \(\mathrm{SU}(2)\)-cyclic integral homology sphere has **at least 26 physical contacts in every actual complete meridian diagram**. In particular this is necessary in a simply connected original. The proof is an exact \(25\)-contact obstruction on both actual disk cuts. It does not force genus three or a minimal diagram of this size, and it does not assert this bound for every finite original group.

## 1. Complete matched unsigned enumeration

Suppose the actual total is \(25\). In both genuine scar cuts, a loop would give a [real one-slot wave improvement](poincare-r03-every-actual-strong-heegaard-polygon-register-has-an-unavoidable-planar-angle-deficit.md#2-the-missing-4pi-is-geometric-and-native-rectangles-can-proliferate) preserving the same strong splitting and the original group, contrary to the [existing lower bound \(25\)](poincare-r03-twenty-four-actual-genus-three-contacts-force-a-disconnected-two-contact-interface.md). Also a true two-contact entry in this genus cannot be coherent by [the actual coherent obstruction](poincare-r03-every-actual-coherent-two-contact-pair-in-a-homology-sphere-has-nonseparating-feet.md): the named disks of a complete system are nonseparating, and the resulting sphere quotient forbids an \(\mathrm{SU}(2)\)-cyclic strong original. Thus \(U_{ij}=0\) whenever the physical \(n_{ij}=2\). Every such opposite pair must furthermore have connected genuine complementary surface, by [the actual zero-slope connectedness theorem](poincare-r03-an-actual-genus-three-opposite-two-contact-pair-must-have-connected-complement-under-su2-cyclicity.md). These are restrictions on the original, not on an auxiliary finite image.

In \(n_{ij}=2+B_{ij}+2s_{ij}\), \(B=\overline U\) is the true modulo-two register and \(s_{ij}\ge0\). Choose **any** perfect matching in \(B\), guaranteed by its odd determinant, and name it diagonal by actual disk labels. The number \(k\) of remaining odd entries is \(0,2\), or \(4\) because the physical excess is \(4=k+2\sum s_{ij}\). The replay goes through all six-position off-diagonal subsets of size \(k\), discards those making the determinant even, and distributes exactly \((4-k)/2\) integral units to the \(s\)-matrix, allowing repeated positions. It obtains respectively \(45,108,9\) raw shapes and \(8,11,2\) representatives after simultaneous matched permutations and optionally interchanging banks. When \(k=4\) we do not assume the odd matching is unique: every possible actual diagram has one of the enumerated choices, and retaining duplicated markings would not invalidate the obstruction.

For each such shape, take all signed matrices with the given physical magnitudes and with zero at two-contact positions, make the signed diagonal entries positive by actual rim orientations, and keep integral determinant \(\pm1\). Normalize by the appropriate shape-preserving simultaneous label permutations, matched sign changes and bank transposes as in the preceding exact count. These operations preserve genuine geometries and only change their names and conventions. All these matrix tests precede, rather than substitute for, the physical cut test.

## 2. All true first rotations, and early actual complement testing

Read the actual meridians as correctly signed cyclic necklaces in the first cut. Keep the connected bridge-free individual old cut condition and absence of scar loops; use the exact theta test when a row is light. Start with a shortest row of the given unsigned shape. If it is light, its single spanning theta has the usual two opposite mirror rotations, so keep one. In each of the **three other shapes** the starting row is not light. Here take **all** cyclic orders on its three positive scars, anchoring one fixed positive dart per scar. The true opposite-scar mate map \(J\) reverses these orders on the three negative scars. Retain one representative of simultaneous reflection by using the first positive scar with at least three flags and comparing the distinct successor and predecessor of that anchor. Reflection preserves planar face counts and each actual complement component count. Check planarity by the true Euler face count: the individual graph is connected, spans six scars and has as many edges as its row contact total. Thus this exhausts the actual starting embeddings in the sphere without treating independently oriented negative scars as freely selectable.

Insert the two other colors by the [exact optimized face-gap method](poincare-r03-twenty-three-actual-genus-three-contacts-leave-only-the-coherent-two-trefoil-path.md), which checks face agreement at both ends of each real arc and then the full Euler face count after insertion. Immediately after a color is inserted in a planar position, restrict the rotation to that color and check its actual opposite two-contact pairs. The single-color graph has already cut the true old sphere into its \(n_i-4\) genuine face regions. For each of its named \(2\)-contact columns, keep that opposite disk cut and restore the other two with the genuine reversed \(J\)-matched intervals: if a positive interval is between flags \(p,q\), the corresponding face merge is between the face of \(I(p)\) and the face of \(I(J(q))\). These intervals are the two actual sides of the restored annular gaps on the old level. Thus their connected-component count is that of the actual complement of the two true rims. The early check does not presume that later insertions preserve arbitrary faces: it restricts to the **same one color** and the unchanged relative cyclic orders of those very flags, and all later insertions preserve that order and occurrence matching. Hence a discovered disconnected complement cannot be repaired by adding the other colors. This permits discarding it at that stage rather than computing unrelated complete rotations.

For terminal planar orders read the true opposite-bank words from the three final positive scars and check their individual-color cut and no-loop conditions. The following are all runs; the executable register checks each unsigned shape separately. The grouped signed types are summed per chosen marking.

| Extra odd entries \(k\) | signed arrays before/after last normalization | first rotation trials / planar | first-color disconnection vetoes | second rotation trials / planar | second-color disconnection vetoes | final rotation trials / planar | completing true opposite-cut pass |
|---|---|---|---:|---|---:|---|---:|
| \(0\) | \(86/29\) | \(312/312\) | \(312\) | \(0/0\) | \(0\) | \(0/0\) | \(0\) |
| \(2\) | \(428/97\) | \(1600/784\) | \(568\) | \(6124/126\) | \(54\) | \(640/6\) | \(0\) |
| \(4\) | \(304/37\) | \(2592/678\) | \(192\) | \(14796/274\) | \(68\) | \(5116/82\) | \(0\) |

In all 18 shapes having a light row the first actual rotation already exhibits a genuine disconnected two-contact pair. The remaining three use the full first rotation procedure, with first trial/planar counts \(1096/280,\ 1180/312,\ 1412/366\), respectively. After the genuine face and complement cuts, their terminal opposite-color tests reject every candidate. Thus the actual diagram at \(25\) does not exist in the stated class. Smaller totals were already excluded by the cited bounds.

## 3. Exact executable certificate

The code has the prior unpruned directed-path \(23\) rotation control, and an unpruned then pruned \(24\) shape control. It independently constructs the complete \(25\) unsigned list from the parity decomposition before obtaining the 21 per-shape signed and physical count records. All rotations and face incidence computations use exact small integers.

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
 const tally=[0,0,0,0,0,0,0], survivors=[];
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
       if(config.connected&&joined(J,r2)!==-1){veto[2]++;return;}
       const aw=[];aw[r0]=a;aw[r1]=b;aw[r2]=c;
       survivors.push({w:aw,bw,M,J});
      });
     }
    });
   }
  }
  }
 }
 return {N,tally,veto,initialTrial,initialPlanar,mat:mat.length,raw:ct.raw,["light"]:[rowsAt,lcols],rorder,groups:grp.size,survivors};
}

const expected={"0":[[1,1,1,24,24,0,0,0,0,0,0,0,24,0,0,0],[5,3,1,24,24,0,0,0,0,0,0,0,24,0,0,0],[7,4,1,24,24,0,0,0,0,0,0,0,24,0,0,0],[25,6,1,24,24,0,0,0,0,0,0,0,24,0,0,0],[17,5,4,96,96,0,0,0,0,0,0,0,96,0,0,0],[25,6,3,72,72,0,0,0,0,0,0,0,72,0,0,0],[1,1,1,24,24,0,0,0,0,0,0,0,24,0,0,0],[5,3,1,24,24,0,0,0,0,0,0,0,24,0,0,0]],"2":[[16,3,1,24,24,0,0,0,0,0,0,0,24,0,0,0],[24,6,1,24,24,0,0,0,0,0,0,0,24,0,0,0],[16,3,2,48,48,0,0,0,0,0,0,0,48,0,0,0],[56,14,3,72,72,0,0,0,0,0,0,0,72,0,0,0],[24,6,2,48,48,0,0,0,0,0,0,0,48,0,0,0],[56,14,5,120,120,0,0,0,0,0,0,0,120,0,0,0],[16,4,1,24,24,0,0,0,0,0,0,0,24,0,0,0],[16,4,2,48,48,0,0,0,0,0,0,0,48,0,0,0],[80,20,2,48,48,0,0,0,0,0,0,0,48,0,0,0],[80,15,2,48,48,0,0,0,0,0,0,0,48,0,0,0],[44,8,4,1096,280,770,6124,126,20,640,6,0,64,54,0,0]],"4":[[152,13,4,1180,312,780,5732,130,120,1990,38,0,96,34,0,0],[152,24,5,1412,366,984,9064,144,180,3126,44,0,96,34,0,0]]};
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const shape0=[3,2,2,2,3,2,2,2,3], off=[1,2,3,5,6,7];
function keyShape(a){
 const R=sigma.flatMap(p=>[false,true].map(t=>act(a,p,t,[1,1,1]).join(",")));
 return R.sort()[0];
}
function allShapes(){
 let ret={};
 for(const k of [0,2,4]){
  let raw=0;const A=new Map();
  for(let m=0;m<64;m++){
   const set=off.filter((_,i)=>m>>i&1);if(set.length!==k)continue;
   const N=shape0.map((a,i)=>a+Number(set.includes(i)));
   if(!(det(N.map(a=>a%2))&1))continue;
   function add(a,n,lo){
    if(n===0){const key=keyShape(a);A.set(key,key.split(",").map(Number));raw++;return;}
    for(let i=lo;i<9;i++){const t=[...a];t[i]+=2;add(t,n-1,i);}
   }
   add(N,(4-k)/2,0);
  }
  ret[k]={raw,rows:[...A.keys()].sort().map(key=>A.get(key))};
 }
 return ret;
}
const permit=N=>M=>M.every((x,i)=>N[i]!==2||x===0);
const n23=[3,3,2,2,3,3,2,2,3],n24=[3,2,2,2,3,2,3,4,3];
const c23=doShape(n23,false);
const c24=doShape(n24,false,{keep:permit(n24)});
const t24=doShape(n24,false,{keep:permit(n24),connected:true});
if(!eq(c23.tally,[8202,76996,474,210,1343,124,33])||
   !eq(c24.tally,[96,320,48,112,354,100,28])||t24.survivors.length!==0)throw Error("prior controls");
const all=allShapes();
if([all[0].raw,all[2].raw,all[4].raw].join()!=="45,108,9"||
  [all[0].rows.length,all[2].rows.length,all[4].rows.length].join()!=="8,11,2")throw Error("shape completeness");
for(const k of [0,2,4])for(let i=0;i<all[k].rows.length;i++){
 const N=all[k].rows[i],r=doShape(N,false,{keep:permit(N),connected:true});
 const v=[r.raw,r.mat,r.groups,r.initialTrial,r.initialPlanar,...r.tally,...r.veto,r.survivors.length];
 if(!eq(v,expected[k][i]))throw Error("actual shape "+k+":"+i);
 console.log(k,i,N,v);
}

```
