# The actual three-contact theta block has a simultaneous marked pants-word register

Keep the real handlebody \(Q\), the two actual compressed pants \(P_a,P_b\), and the three genuine cuff annuli of the [three-contact theta chart](poincare-r03-the-no-two-contact-twenty-nine-branch-has-a-marked-three-contact-theta-block.md). All four actual cyclic/sign possibilities have the simultaneous marked register below in a single free group \(F(x,y)=\pi_1(Q)\). The two actual pants are \(\pi_1\)-injective in \(Q\). All three marked cuff classes are root-free, and nonzero powers of different cuffs cannot be conjugate in \(Q\). Orient all three cuffs as the boundary of the same pants: they sum to zero and they generate an index-three sublattice of \(H_1(Q)\) in the coherent case, and the entire lattice in the mixed case. This is not an assertion that the whole genus-two boundary injects, that the actual original complement is of any particular type, or that its original group is infinite.

## 1. Derive one based register for both genuine pants

Retract the actual collar and the two opposite thickenings of the true disk handles onto \(N\) with the actual two disk cores attached. The surface \(N\) retracts onto the original two-rim graph \(a\cup b\). Label its vertices \(0,1,2\) in the oriented \(a\)-order. Choose the actual first two \(a\) arcs as a based spanning tree from vertex \(0\); the remaining \(a\) arc gives the actual \(a\)-loop killed by its own disk. Thus in the resulting fundamental group all three \(a\) arcs have identity word relative to the chosen tree, with no change of their geometric placement. Write \(B=(0,1,2)\) or \((0,2,1)\) for the directed \(b\)-order and let \(x,y,z\) be its three successive oriented edges with those same tree accesses. The genuine \(b\)-disk kills \(xyz\), so \(z=(xy)^{-1}\) and the two remaining based edges \(x,y\) form the claimed free basis. These are simultaneous marked graph coordinates, not different free bases in the two pants.

For \(P_a\), cut \(N\) open along the actual \(a\), and cap its two real scar disks. The remaining \(b\) arcs cone inside the two distinct scar disks to a true theta or dumbbell graph, a spine of \(P_a\): the three complementary collar regions abut exactly the three actual cuff rims. At a vertex with \(a,b\) sign \(s_i\), an outgoing \(b\) points to side \(s_i\) of oriented \(a\) and an incoming \(b\) comes from side \(-s_i\). Thus the edge \(i\to j\) in this graph goes from scar side \(s_i\) to side \(-s_j\), using its actual word \(x,y,z\). The scars can be based at the two copies of vertex \(0\), with the actual oriented \(a\)-arcs as accesses within the cap disks; their labels are trivial in \(Q\). Choose the first real spanning arc as tree access between the two scar centres. For a remaining oriented edge of label \(w\) from \(v\) to \(v'\), its based loop reads \(p_v w p_{v'}^{-1}\), with \(p\) the just chosen spanning access. Short connections wholly in a scar disk change no word or phase.

For \(P_b\) do the same construction with the actual \(b\) cut and its two new scar disks. The actual \(a\)-edge \(i\to j\) goes from side \(-s_i\) of \(b\) to side \(s_j\). Keep the common ambient \(F(x,y)\) marking by using the true oriented \(b\)-prefix \(g_i\) from \(0\) to \(i\) along each copy of the compressed circle. These paths lie on the scar boundaries and are homotopic to the chosen accesses in the actual cap disks. The label of this \(a\) edge in \(Q\) is consequently \(g_i g_j^{-1}\), since the old tree-based \(a\)-edge labels are identity. The product of the three \(b\) labels is one, so passing the based start side of the \(b\)-circle adds no phase. This again gives a true graph spine of \(P_b\); choose its first actual spanning edge as tree access and compute the two other loops by the same formula. The two based pants subgroups are thus supplied in the same ambient markings (and each would naturally be simultaneously conjugated if its boundary-to-ambient base path were changed).

The ambient conjugacy class of each true cuff is read directly from the genuine boundary orbit of the original \(a\cup b\) ribbon graph: use label \(1\) on each \(a\) edge, \(x,y,z\) on the successive \(b\) edges, and the inverse label on reverse darts. The orientation in these rows is consistently induced from the one actual oriented boundary circuit convention. It reverses all the classes if the ambient convention is reversed. This also records the **labelled** orbit lengths of the real physical cuffs, including the mixed octagon, independently of the basis chosen in either compressed pants.

## 2. Exact lists and integral consequences

Use capital letters for group-letter inverses. All registers are in the preceding common \(x,y\) marking. Lists of cuff words use the actual increasing-first-dart orbit traversal from the replay, not a re-matching of cuff labels between the two pants.
\[
\begin{array}{c|c|l|l|l}
 b\text{ order}&\text{signs along }a&P_a\text{ generators}&P_b\text{ generators}&
 \text{actual cuff words}\\\hline
012&+++& yX,\ YXX& xY,\ xyx& XYX,\ xY,\ xyy\\
012&++-& y,\ xYXX& xYX,\ yx& XYxYX,\ xy,\ y\\
021&+++& yX,\ YXX& xyy,\ xxy& YYX,\ yX,\ xxy\\
021&++-& x,\ YXyxy& xyX,\ Yxy& YxyxYX,\ X,\ y .
\end{array}
\]
In each mixed row the first displayed cuff is the actual octagon and the other two are the specified bigons. The exact single-edge constituents were identified in the [actual cap proof](poincare-r03-the-actual-three-contact-theta-block-has-an-exact-single-edge-constituent-roster.md); the present words require no new standardization of their attaching annuli or cap balls.

The three abelianized cuff vectors add to zero in each row and are individually primitive. Any pair is independent, with determinant of absolute value three in the coherent rows and one in the mixed rows. This proves the claimed lattice indices and rules out conjugacy of nonzero powers of distinct marked cuffs, as their abelianizations could not agree. A proper power would have divisible integral abelianization, so each marked cuff is root-free. On either boundary pants choose any two of its actual peripheral loops with based accesses; their images have these independent abelianizations in \(Q\). The group generated by their images is noncyclic and generated by two elements in the actual free group of \(Q\), hence free of rank two. The surjection of the genuine pants free group of rank two onto this subgroup is an isomorphism (finite-rank free groups are Hopfian). Thus both **actual** boundary pants inject even though the full boundary of this handlebody does not.

## 3. Standalone marked four-case replay

~~~js

const flip=x=>x===x.toLowerCase()?x.toUpperCase():x.toLowerCase();
const inv=s=>[...s].reverse().map(flip).join("");
const red=s=>[...s].reduce((a,x)=>a.at(-1)===flip(x)?a.slice(0,-1):a+x,"");
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const ck=(x,s)=>{if(!x)throw Error(s);};
function chart(B,sign){
 const A=[0,1,2],r=[],e=[],label=[],g=[], bw=['x','y','YX'];
 let w='';for(let i=0;i<3;i++){g[B[i]]=w;w=red(w+bw[i]);}
 ck(w==='','actual b cap relation');
 const aw=A.map(i=>red(g[i]+inv(g[(i+1)%3])));
 function pants(O,L,orient){
  const E=O.map((i,j)=>[orient*sign[i],-orient*sign[O[(j+1)%3]],L[j]]);
  const sp=E.find(a=>a[0]!==a[1]);ck(sp,'spanning real scar arc');
  const p=new Map([[sp[0],""],[sp[1],sp[2]]]);
  return E.filter(a=>a!==sp).map(([v,w,c])=>red(p.get(v)+c+inv(p.get(w))));
 }
 for(let j=0;j<3;j++){
  const [ao,ai,bo,bi]=[4*j,4*j+1,4*j+2,4*j+3];
  const R=sign[j]>0?[ao,bo,ai,bi]:[ao,bi,ai,bo];
  R.forEach((d,k)=>r[d]=R[(k+1)%4]);
 }
 for(const [O,p,q,L] of [[A,0,1,['','','']],[B,2,3,bw]])for(let i=0;i<3;i++){
  const a=4*O[i]+p,b=4*O[(i+1)%3]+q;e[a]=b;e[b]=a;label[a]=L[i];label[b]=inv(L[i]);
 }
 const cuffs=[],used=new Set();
 for(let d=0;d<12;d++)if(!used.has(d)){
  let x=d,O=[];
  do{ck(!used.has(x),'broken true corner');used.add(x);O.push(x);x=r[e[x]];}while(x!==d);
  cuffs.push([O.length,red(O.map(d=>label[d]).join(''))]);
 }
 return {A:pants(B,bw,1),B:pants(A,aw,-1),cuffs};
}
const test=[[0,1,2],[0,2,1]].flatMap(B=>[[1,1,1],[1,1,-1]].map(s=>chart(B,s)));
const expected=[
 {A:["yX","YXX"],B:["xY","xyx"],cuffs:[[4,"XYX"],[4,"xY"],[4,"xyy"]]},
 {A:["y","xYXX"],B:["xYX","yx"],cuffs:[[8,"XYxYX"],[2,"xy"],[2,"y"]]},
 {A:["yX","YXX"],B:["xyy","xxy"],cuffs:[[4,"YYX"],[4,"yX"],[4,"xxy"]]},
 {A:["x","YXyxy"],B:["xyX","Yxy"],cuffs:[[8,"YxyxYX"],[2,"X"],[2,"y"]]}
];
ck(same(test,expected),'actual chart table');
const ab=w=>[...['x','y']].map(l=>[...w].reduce((s,a)=>s+(a===l)-(a===flip(l)),0));
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
for(let i=0;i<4;i++){
 const P=test[i].cuffs.map(([_,w])=>ab(w));
 ck(P.every(a=>gcd(...a)===1),'nonprimitive cuff');
 ck(P[0].every((x,j)=>x+P[1][j]+P[2][j]===0),'directed pants sum');
 for(let j=0;j<3;j++){const a=P[j],b=P[(j+1)%3];ck(Math.abs(a[0]*b[1]-a[1]*b[0])===(i%2?1:3),'incorrect marked index');}
}
console.log(test);

~~~
