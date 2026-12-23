# The actual genus-two cuff height chart at twelve has three trace components

Use an actual genus-two integral-homology-sphere Heegaard splitting of distance at least three and a nontrivial actual common-kernel class \(c\) with its actual essential two-contact cuff. The minimum generic self-intersection count of \(c\) is at least **fourteen**. In the reflected crossing-minimal chart supplied by the preceding theorem, the twelve-crossing equality type with a cuff cannot be the trace of one parameter circle. Together with [the no-cuff exclusion](poincare-r03-the-actual-genus-two-k-four-six-chart-has-no-one-component-twelve-crossing-trace.md), this gives at least thirteen for all nontrivial common-kernel classes in the stated actual genus-two scope. No claim about an upper bound, forced cuff, or general genus descent follows.

## 1. Recover the actual reflection and every allowable cyclic order

By the [actual twelve-crossing theorem](poincare-r03-one-actual-two-contact-cuff-forces-one-parallel-bundle-and-twelve-crossings-in-genus-two.md), if the displayed class has a cuff then its minimum crossing count is even, at least twelve. In the hypothetical equality choose the genuinely equivariant crossing-minimal chart of the [marked height theorem](poincare-r03-genus-two-twelve-crossing-equality-has-two-actual-marked-dual-height-types.md). Label the \(A\) part by \(0,\ldots,4\), with \(A_0=\{0\}\) and the four vertices of \(A_2\) labeled \(1,2,3,4\). Label \(B_1=\{5,6,7\}\), with \(5\) its unique fixed vertex, and \(B_3=\{8,9\}\). The real simple incidences are all cross adjacencies except \(0\) to \(8,9\); the full dual has an extra \(0\)–\(5\) edge. The two \(0\)–\(5\) edges separately correspond to the two actual primal intersections with the fixed \(b\), and each is fixed under reflection. Ordinary single adjacencies are carried to their marked target by the vertex permutation. Thus, relabeling only within the indicated height classes, the vertex action is
\[
                     (1\ 2)(3\ 4)(6\ 7)(8\ 9),
\]
fixing \(0,5\). Its action \(I\) on each oriented edge-end dart is prescribed by the endpoints and by fixing both doubled edges separately. One may choose the embedded dual equivariantly: for pairs of genuine disk faces choose stars by reflection, and in each fixed disk face take its center on the actual fixed arc and the two fixed spokes on that arc, reflecting the other spokes. Equivalently the reflection acts on the genuine edge darts and local cyclic orders of the dual cell structure itself. Either description keeps the same 24 physical primal edges.

Number the two darts of each edge \(2e,2e+1\), so \(\tau(d)=d\mathbin{\mathrm{xor}}1\) reverses it. The positive cyclic order on outgoing darts of each vertex is encoded by its successor \(R\). At a nonfixed vertex any cyclic order occurs among the enumerated candidates; at its partner the order is forced to be the reversed \(I\)-image, namely \(R(I(n))=I(d)\) whenever \(R(d)=n\). At a fixed vertex the same identity constrains a single cyclic order. In particular its two fixed darts must be opposite: in any cycle of length \(2k\) rooted at a fixed dart, the reversing action sends offset \(j\) to \(-j\bmod 2k\), fixing only offsets 0 and \(k\). Enumerating cyclic permutations rooted at one selected dart per vertex introduces no omissions (only avoids rotating the same list). For representatives \(0,5,1,3,6,8\) the resulting choices are \(2,8,24,24,24,6\). In particular the count at the fixed degree-six vertex chooses which one in each of two nonfixed pairs belongs to the first half (four possibilities) and their relative order (two); the other half is forced. This supplies every actual oriented embedding with the named involution.

The face permutation is \(\phi=R\circ\tau\). Each actual square is an orbit of length four; its corner labels are the source vertices of its darts. It has exactly one extreme corner slot in \(A_0\cup B_3\) by the physical height theorem. The reflection carries the face of dart \(d\) to that of \(\tau I(d)\), since it reverses the side of the oriented edge. No actual primal crossing is fixed, because all resolved multiple disks are paired off the fixed cuff and the only points on that cuff in the trace are the two regular contacts. Therefore no actual face orbit is fixed. The computation keeps exactly these constraints, without discarding a genuine chart for any property of its unmarked presentation.

## 2. True straight traversal and exact replay

Within a face orbit, the four darts list the four primal half-edges around that actual crossing in cyclic order. The primal trace goes straight through a crossing, so opposite side darts are joined in the same trace component, using their dual **edge** numbers. For a second check, a directed traversal written on one side dart \(d\) goes to the opposite side \(\phi^2(d)\) in this square and then across that primal edge to the adjoining square, giving the permutation \(d\mapsto\tau\phi^2(d)\). Its cycles are the two directed traversals of each true straight component. This rule uses the actual cyclic square slots, not an arbitrary assignment of component joins.

The exact finite result is 1,327,104 oriented rotation lists, 32 with all square/height constraints, and the same 32 after the reflection fixed-face test. Each of these 32 has three straight-trace components, with the two directed traversals of lengths 4, 4, and 16. In particular no genuine chart on this list is the trace of a single parameter circle. This excludes twelve in the cuff case, and evenness gives fourteen.

```javascript
const iv=[0,2,1,4,3,5,7,6,9,8], extreme=[1,0,0,0,0,0,0,0,1,1];
const E=[], D=Array.from({length:10},()=>[]), V=[];
for(let a=0;a<5;a++)for(let b=5;b<10;b++)if(a!==0||b<8)E.push([a,b,0]);
E.push([0,5,1]);
for(let e=0;e<E.length;e++){const [a,b]=E[e];D[a].push(2*e);D[b].push(2*e+1);V.push(a,b);}
const EI=new Map(E.map((e,j)=>[e.join(),j]));
const I=new Uint8Array(48);
for(let e=0;e<24;e++){const[a,b,k]=E[e],f=EI.get([iv[a],iv[b],k].join());if(f===undefined)throw Error("not an involution");I[2*e]=2*f;I[2*e+1]=2*f+1;}
function orders(a){const first=a[0],other=a.slice(1),out=[];function go(k){
  if(k===other.length){out.push([first,...other]);return;}
  for(let j=k;j<other.length;j++){[other[k],other[j]]=[other[j],other[k]];go(k+1);[other[k],other[j]]=[other[j],other[k]];}
}go(0);return out;}
const reps=[0,5,1,3,6,8],R=new Uint8Array(48);
const ord=reps.map(v=>orders(D[v]).filter(o=>v!==iv[v]||o.every((d,i)=>I[d]===o[(o.indexOf(I[o[0]])-i+o.length)%o.length])));
const F=new Int8Array(48),P=new Uint8Array(24);let tests=0,quad=0,allowed=0;const hist={},roster={};
function find(e){while(P[e]!==e)e=P[e];return e;}
function check(forbidFixed=true){
  tests++;F.fill(-1);for(let j=0;j<24;j++)P[j]=j;
  let face=0;for(let i=0;i<48;i++)if(F[i]<0){let co=0,j=i;const side=[];
    do{if(F[j]>=0||side.length>=4)return;F[j]=face;side.push(j);co+=extreme[V[j]];j=R[j^1];}while(j!==i);
    if(side.length!==4||co!==1)return;
    P[find(side[0]>>1)]=find(side[2]>>1);P[find(side[1]>>1)]=find(side[3]>>1);
    face++;
  }
  quad++;if(forbidFixed)for(let d=0;d<48;d++)if(F[d]===F[I[d]^1])return;
  allowed++;let count=0;for(let j=0;j<24;j++)if(P[j]===j)count++;
  const seen=new Uint8Array(48), lengths=[];
  const phi=d=>R[d^1];for(let d=0;d<48;d++)if(!seen[d]){let n=0;for(let j=d;!seen[j];j=phi(phi(j))^1){seen[j]=1;n++;}lengths.push(n);}
  if(lengths.length!==2*count)throw Error("trace counts disagree");
  lengths.sort((a,b)=>a-b);const label=lengths.join(",");
  roster[label]=(roster[label]||0)+1;hist[count]=(hist[count]||0)+1;
}
function go(k){
 if(k===reps.length){check();return;}
 const v=reps[k];
 for(const o of ord[k]){
  for(let j=0;j<o.length;j++){const d=o[j],n=o[(j+1)%o.length];R[d]=n;if(v!==iv[v])R[I[n]]=I[d];}
  go(k+1);
 }
}
go(0);
const out={sizes:ord.map(o=>o.length),tests,quad,allowed,hist,roster};
const expected={sizes:[2,8,24,24,24,6],tests:1327104,quad:32,allowed:32,
                hist:{3:32},roster:{"4,4,4,4,16,16":32}};
if(JSON.stringify(out)!==JSON.stringify(expected))throw Error(JSON.stringify(out));
return out;
```