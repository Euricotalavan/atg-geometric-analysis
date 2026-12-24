# The all-coherent off-diagonal branch cannot attain genus-three contact equality

There is no actual strongly irreducible genus-three Heegaard diagram of an integral homology sphere with exactly \(21=3(2\cdot3+1)\) physical contacts in which **each of the six off-diagonal named opposite pairs** has its two contact signs equal. The names are in the true matching of the [colored equality structure](poincare-r03-actual-strong-homology-sphere-diagrams-have-monochromatic-cut-bounds-and-an-exact-theta-equality.md). This is an exact finite result on actual arc rotations and both disk cuts; it does not assume that a real original has a diagram of this total.

In combination with [the actual connected opposite-sign exclusion](poincare-r03-signed-scar-rotation-excludes-the-connected-opposite-two-contact-branch-at-genus-three-equality.md) and [the actual disconnected opposite-sign zero-sphere obstruction](poincare-r03-a-disconnected-extremal-genus-three-two-contact-interface-forces-an-actual-zero-surgery-sphere.md), this sharpens the genuine lower bound to \(22\) in **every** strongly irreducible genus-three \(\mathrm{SU}(2)\)-cyclic integral homology sphere, including a hypothetical simply connected one. No genus-three splitting or low total is asserted to be forced.

## 1. Exactly two signed matrix types and the physical single-color words

In the contact matching at total \(21\), each diagonal has three contacts and all other pairs have two. Orient the named curves so the true diagonal entries of the signed intersection matrix are positive (\(1\) or \(3\)). Their off-diagonal entries in this coherent branch are all \(\pm2\). Test all \(2^3\cdot 2^6\) such matrices and retain the true homology-sphere condition \(\det=\pm1\). The exact test in §3 gives 36 signed matrices. Each has precisely one magnitude-three diagonal, which may be relabelled to index \(2\) (using indices \(0,1,2\)). Simultaneous row-and-column signs preserve the positive diagonal and may make the two off-diagonal entries in row \(0\) positive. Testing also the exchange of indices \(0,1\), the two physical sign types are
\[
 U_+=\begin{pmatrix}1&2&2\\2&1&2\\2&2&3\end{pmatrix},\qquad
 U_-=\begin{pmatrix}1&2&2\\-2&1&-2\\2&2&3\end{pmatrix}.
\]
All operations here are allowed choices of the actual names and rim orientations, not arbitrary operations on the homogeneous presentation.

Cut along the actual three \(B_j\) to their six signed scars. For the purpose of listing one physical \(A_i\) word, temporarily write \(x\) for its matching letter and \(y,z\) for the other two in their label order, and normalize each off-diagonal sign to plus. Read inverses in uppercase. The cyclic multiset is \(xxx\,yy\,zz\) for its diagonal-three case, and \(xxX\,yy\,zz\) for its diagonal-one case. Enumerate cyclic necklaces by their minimum rotation, retaining reversals as distinct wherever they are distinct words. Restore the actual two off-diagonal signs when fitting that row to \(U_\pm\).

The actual single-color graph is a spanning theta with branch scars \(x^+,x^-\) by the real equality theorem. Each physical letter occurrence contributes one arc between its outgoing scar and the incoming scar of the next occurrence; the two endpoint flags at an occurrence give its actual opposite-scar identification. A theta embedded in the oriented cut sphere has opposite cyclic orders of its three named branch paths at the two branch scars. The actual opposite-scar identification also reverses the boundary order on those scars. Consequently on the three path names its occurrence permutation, compared to the same-path identification, must be even. Walking the three true degree-two chains and testing this permutation retains exactly eight diagonal-three words and twelve diagonal-one words. This test, including both path orientations, is explicit in the replay. Interior degree-two scars have only one cyclic order. No orientation of one individual word is chosen after imposing the actual signed matrix.

## 2. Exhaust the actual common cut rotations and then the opposite cuts

Denote by \(I\) the pairing of the two endpoint flags of a genuine color arc, and by \(J\) the pairing of the two flags at one actual old crossing. The two flags of \(I\) belong to an edge in the cut sphere. The two \(J\)-flags sit on opposite scars of the same disk, and give exactly one old crossing. In particular an actual rotation order on a positive scar forces the cyclic **reverse** of its \(J\)-image on the negative scar. A spherical dictionary thus consists of three positive-scar cyclic orders, not six independent orders. For a connected active arc graph, face walks are the cycles of \(R\circ I\), where \(R\) advances to the next flag in the specified local rotation. At every stage used below the first color already spans all six scars, hence the active graph remains connected. Six vertices with \(7,14,21\) edges need respectively \(3,10,17\) face walks to embed in the sphere with these rotations.

Begin with color \(2\) (the diagonal-three row), then color \(0\), then color \(1\). For color \(2\) cyclically order its positive branch flags in either prescribed order; the two possibilities differ by global reflection of the sphere, all other active scars having degree two. We may keep one of the two. Indeed reversing all the local rotations preserves the face number and still makes the \(J\)-matched orders reverse. It also merely reverses the cyclic words later read at the positive scars in the opposite-bank test; reversing a word without changing its signs swaps all plus/minus labels in that word's undirected Whitehead graph. Thus every opposite cut size is preserved, as is the signed matrix in the initial register. Using one of the two first rotations cannot discard a potential passing case, even before making any interpretation of a mirror as an operation on the original manifold.

Add each candidate color \(0\) word by inserting its positive flags into all three old cyclic lists, holding the old relative cyclic orders. Fix the first old flag as an anchor, permute all new flags, and interleave. The real negative order is forced by \(J\). There are \(24\cdot6\cdot12=1,728\) such finite choices for each of the \(8\cdot12\) first-two word pairs, and each true simultaneous embedding restricts to one such record. Keep exactly the planar ones.

For each of these planar records, an insertion-gap on a positive scar between consecutive old flags \(p,q\) is in the actual old face of the incoming flag \(I(p)\). The matched negative gap between \(J(q),J(p)\) is in the old face of \(I(J(q))\). For a candidate third-color occurrence, choose its positive gap; this already supplies its required negative gap. The outgoing and incoming face values are given by its true sign. A new actual cut arc between two occurrences has its interior disjoint from the old graph, so its outgoing and next incoming faces must be identical. Thus an exact necessary restriction is the cycle of face equalities around the **actual** third-color word, including the last-to-first equality. Enumerate all these finite assignments, and all orders of the selected new flags in each positive gap. Once again the negative orders are determined by true \(J\)-matching. Add the final edges and check the full \(17\)-face condition. This recovers every physical simultaneous rotation that could come from the actual diagram; the test need not suppose that an arbitrary compatible face choice by itself is sufficient.

Finally the actual cyclic order of \(B_j\)'s crossings is precisely the list of old occurrences visible on \(j^+\). Read there the corresponding \(A\)-name and crossing sign. The \(B\)-word in the opposite cut uses these signs or their global reversals according to boundary convention, which only interchanges opposite scar labels and leaves the undirected cut test unchanged. As in the old theorem, every single \(B_j\) color graph must be connected and bridgeless. Test **every** nontrivial signed-scar cut for that cyclic word against the lower bound two, not just a combined intersection matrix. The results for each normalized matrix are:

| type | first-two orders | first-two planar | last-color gap cycles | final orders | final planar | opposite cut pass |
|---|---:|---:|---:|---:|---:|---:|
| \(U_+\) | 165,888 | 6 | 6 | 8 | 6 | 0 |
| \(U_-\) | 165,888 | 6 | 0 | 0 | 0 | 0 |

For an additional check, in every one of the six final planar rows \(B_2\) already fails by a **zero** cut: its recorded opposite word is \(zyxzyxz\) or \(zxyzxyz\). In the first the scar subset \(\{x^+,y^-\}\) is disconnected from the rest, and in the second so is \(\{y^+,x^-\}\), in the sign convention of the recorded words. These are actual opposite-bank weak-disk certificates by the monochromatic geometric cut lemma, not measurements on a synthetic graph detached from the physical occurrences. The \(U_-\) row is stopped before constructing a final level. Thus the whole coherent equality branch is impossible.

## 3. Self-contained exact replay

The first section validates the matrix list using true allowed signs and permutations. The local theta and actual inserted-gap arrays below use one integer for each old occurrence and two dart integers for each actual arc. The terminal assertions also check the six actual opposite-color zero cuts.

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
function uniq(k){
 const out=[];
 const slots=k===3?[3,2,2,0]:[2,2,2,1];
 function rec(m,s){
  if(s.length===7){if(neck(s)){const q=single(s);if(q)out.push(q);}return;}
  for(let i=0;i<m.length;i++)if(m[i]){m[i]--;rec(m,s+arr[i]);m[i]++;}
 }rec(slots,"");return out;
}
const mats=[[1,2,2,2,1,2,2,2,3],[1,2,2,-2,1,-2,2,2,3]];

function permutations(a){if(a.length<=1)return [a];return a.flatMap((v,i)=>permutations(a.filter((_,j)=>j!==i)).map(p=>[v,...p]));}
function merges(A,B){
 const ans=[];
 for(const p of permutations(B)){
  function rec(i,j,s){if(i===A.length&&j===p.length){ans.push(s);return;}
    if(i<A.length)rec(i+1,j,[...s,A[i]]); if(j<p.length)rec(i,j+1,[...s,p[j]]);
  } rec(1,0,[A[0]]);
 }
 return ans;
}
function activeDarts(rows){return rows.flatMap(r=>Array.from({length:14},(_,j)=>14*r+j));}
function countFaces(plus,mate,darts,keep=false){
 const succ=new Int16Array(42);
 for(const p of plus){
  for(let i=0;i<p.length;i++){
   const a=p[i], b=p[(i+1)%p.length];succ[a]=b;succ[mate[b]]=mate[a];
  }
 }
 const face=new Int16Array(42);face.fill(-1);let F=0;
 for(const s of darts)if(face[s]===-1){
  let d=s;while(face[d]===-1){face[d]=F;d=succ[d^1];}F++;
 }
 return keep?{F,face}:F;
}
function makeBank(wordByRow,U){
 const mate=new Int16Array(42),crossing=new Int16Array(42),oppName=new Int8Array(21),sg=new Int8Array(21);
 const pos=[[[],[],[]],[[],[],[]],[[],[],[]]];
 for(let row=0;row<3;row++){
  const other=[0,1,2].filter(j=>j!==row), inds=[row,...other];
  for(let i=0;i<7;i++){
   const ch=wordByRow[row][i], col=inds["xyz".indexOf(ch.toLowerCase())], k=row*7+i;
   const sign=(ch===ch.toUpperCase()?-1:1)*Math.sign(U[3*row+col]);
   oppName[k]=col;sg[k]=sign;
   const out=2*k,inc=14*row+2*((i+6)%7)+1;
   mate[out]=inc;mate[inc]=out;crossing[out]=k;crossing[inc]=k;
   pos[row][col].push(sign===1?out:inc);
  }
 }
 return {mate,crossing,oppName,sg,pos};
}
function oppositeCuts(plus,Q){
 for(const cycle of plus){
  const counts=new Int8Array(64);
  for(let i=0;i<cycle.length;i++){
   const a=Q.crossing[cycle[i]],b=Q.crossing[cycle[(i+1)%cycle.length]],j=a/7|0,k=b/7|0;
   if(j===k && Q.sg[a]!==Q.sg[b])return false;
   const u=2*j+Number(Q.sg[a]>0),v=2*k+Number(Q.sg[b]<0);
   for(let S=1;S<63;S++) counts[S]+=Number((S>>u&1)!==(S>>v&1));
  }
  for(let S=1;S<63;S++)if(counts[S]<2)return false;
 }
 return true;
}
function codeCoherent(){
 const small=uniq(1).map(o=>o.w),big=uniq(3).map(o=>o.w), reports=[];
 for(const U of mats){
  let trials=0, partialOK=0, gapChoices=0, fullChecks=0, fullPlane=0, oppositeOK=0;
  const samples=[], second=new Set(), firstZero=new Set(), relativeRejected=[];
  const d0=activeDarts([2]),d1=activeDarts([2,0]),d2=activeDarts([2,0,1]);
  for(const w2 of big) for(const w0 of small){
   const Q=makeBank([w0,small[0],w2],U), init=Q.pos[2].map(a=>[...a].sort((x,y)=>x-y));
   if(countFaces(init,Q.mate,d0)!==3)throw Error("illegal first theta");
   const AB=init.map((a,j)=>merges(a,Q.pos[0][j]));
   for(const p0 of AB[0])for(const p1 of AB[1])for(const p2 of AB[2]){
    trials++;const pos=[p0,p1,p2], F=countFaces(pos,Q.mate,d1,true);
    if(F.F!==10)continue;
    partialOK++;second.add(w2+";"+w0);
    const gap=pos.map(p=>p.map((x,j)=>[F.face[x^1],F.face[Q.mate[p[(j+1)%p.length]]^1]]));
    for(const w1 of small){
     const R=makeBank([w0,w1,w2],U), option=[];
     for(let i=0;i<7;i++){
      const k=7+i,j=R.oppName[k],positive=R.sg[k]===1;
      option[i]=gap[j].map(([a,b],g)=>({j,g,in:positive?b:a,out:positive?a:b, d:positive?2*k:14+2*((i+6)%7)+1}));
     }
     const c=[];
     function choose(i,need,origin){
      if(i===7){
       if(need!==origin)return;
       gapChoices++;
       const bag=pos.map(p=>p.map(()=>[]));
       c.forEach(({j,g,d})=>bag[j][g].push(d));
       const choices=pos.map((p,j)=>{
        const work=[[]];
        let now=work;
        for(let e=0;e<p.length;e++){
         const perms=permutations(bag[j][e]);
         now=now.flatMap(a=>perms.map(b=>[...a,p[e],...b]));
        }
        return now;
       });
       for(const a of choices[0])for(const b of choices[1])for(const c of choices[2]){
        fullChecks++;
        const P=[a,b,c];if(countFaces(P,R.mate,d2)!==17)continue;fullPlane++;
        if(!oppositeCuts(P,R)) {
          const W=P.map(p=>p.map(d=>{const k=R.crossing[d],a="xyz"[k/7|0];return R.sg[k]>0?a:a.toUpperCase();}).join(""));
          const bad=W.map(w=>{const ed=[...w].map((a,i)=>[arr.indexOf(iv[a]),arr.indexOf(w[(i+1)%w.length])]);let min=99,cut=0;for(let v=1;v<63;v++){const m=ed.filter(([a,b])=>((v>>a&1)!==(v>>b&1))).length;if(m<min){min=m;cut=v;}}
             return {w,min,cut,loop:ed.some(([a,b])=>a===b)};});
          relativeRejected.push({words:[w0,w1,w2],bad});
          continue;
        }
        oppositeOK++;
        if(samples.length<8)samples.push({words:[w0,w1,w2],P});
       }
       return;
      }
      for(const o of option[i])if(i===0||o.in===need){
       c[i]=o;choose(i+1,o.out,i===0?o.in:origin);
      }
     }
     choose(0,-1,-1);
    }
   }
  }
  reports.push({U,local:[small.length,big.length],trials,partialOK,pairWords:second.size,gapChoices,fullChecks,fullPlane,oppositeOK,samples,relativeRejected});
 }
 return reports;
}
const M0=[1,2,2,2,1,2,2,2,3], M1=[1,2,2,-2,1,-2,2,2,3];
const det=a=>a[0]*(a[4]*a[8]-a[5]*a[7])-a[1]*(a[3]*a[8]-a[5]*a[6])+a[2]*(a[3]*a[7]-a[4]*a[6]);
function matrixKey(M){
  if([M[0],M[4],M[8]].filter(a=>a===3).length!==1)throw Error("diagonal");
  const words=[];
  for(const p of permutations([0,1,2]))if(M[4*p[2]]===3){
    const A=p.flatMap(i=>p.map(j=>M[3*i+j]));
    const sign=[1,Math.sign(A[1]),Math.sign(A[2])];
    words.push(A.map((v,k)=>v*sign[k/3|0]*sign[k%3]).join(","));
  }
  return words.sort()[0];
}
const raw=[1,2,3,5,6,7], expectedMatrix=new Set([matrixKey(M0),matrixKey(M1)]), gotMatrix=new Set();
let signed=0;
for(let d=0;d<8;d++)for(let e=0;e<64;e++){
 const A=Array(9).fill(0);
 for(let j=0;j<3;j++)A[4*j]=(d>>j&1)?3:1;
 for(let j=0;j<6;j++)A[raw[j]]=(e>>j&1)?2:-2;
 if(Math.abs(det(A))!==1)continue;
 signed++;gotMatrix.add(matrixKey(A));
}
if(signed!==36||gotMatrix.size!==2||[...gotMatrix].some(x=>!expectedMatrix.has(x)))throw Error("matrix roster");
console.log("Signed matrix roster:",signed,[...gotMatrix]);
const result=codeCoherent();
const expected=[[165888,6,6,6,8,6,0],[165888,6,6,0,0,0,0]];
for(let i=0;i<result.length;i++){
 const r=result[i],x=[r.trials,r.partialOK,r.pairWords,r.gapChoices,r.fullChecks,r.fullPlane,r.oppositeOK];
 if(JSON.stringify(x)!==JSON.stringify(expected[i])||r.local.join(",")!=="12,8")throw Error("rotation roster");
 if(r.relativeRejected.some(y=>y.bad[2].min!==0))throw Error("actual opposite disk cut");
 console.log("Rotation roster:",r.U,x,r.relativeRejected.map(y=>[y.words,y.bad[2].w,y.bad[2].cut]));
}
```
