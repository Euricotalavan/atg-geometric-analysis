# The actual native order-three parent has an exact odd binary epimorphism roster

Keep the genuine exceptional \(P(3,2)\), with its specified odd action in the actual product-strip normalization. The onto binary representations of this real parent for which that based action is conjugation by a projective involution have 32 target-inner conjugacy classes. Their genuine \(W\)-core orders and counts are
\[
\begin{array}{c|rrrrr}
 \text{core order in }2I &2&3&5&6&10\\\hline
 \text{classes}&4&4&16&4&4 .
\end{array}
\]
If a genuinely equivariant actual **unit-charge** cap has finite nontrivial original group, its literal surviving parent class belongs to this roster and the real restoring core has order \(3,5,6\), or \(10\). In particular it has order three or five projectively. This does not assert that any row survives the two genuine opposite meridians, or that any such cap is realized.

## 1. The actual palindrome and the actual odd crossing

Use the same physical invariant strip model and the same common basepoint as in the [literal order-five elliptic action calculation, §1](poincare-r03-the-actual-order-five-annulus-and-elliptic-actions-permute-the-native-finite-meridian-roster.md#1-identify-both-automorphisms-in-the-same-actual-hnn-words), with actual feet now \((1,0),(2,3)\). The invariant lines in the capped torus again share the actual half-lattice point \(z=(1/2,1/2)\) (the mod-two directions are horizontal and vertical). Remove the small origin disk. The positive horizontal and vertical lines based at \(z\) give \(x,y\), a genuine geometric basis. The actual upper cyclic word is \(B=xy^2xy\): this is the true primitive slope with two horizontal crossings and upper-lid offset \(\lceil 3/2\rceil=2\) at the subsequent crossing, from the [literal marked positive foot basis, §1](poincare-r03-the-actual-opposite-lid-product-parent-has-a-unique-essential-annulus-outside-the-two-unit-residues.md#1-fold-the-actual-four-holed-interface-with-the-boundary-basepoint-retained). Its based-word paragraph uses the primitive foot and true offsets before the later nonunit annulus hypothesis. The actual elliptic \(j\) inverts both based axes and reverses the upper based simple loop at \(z\). Therefore that actual reduced based word is palindromic: its image under \(j\) inverts each letter, whereas inversion reverses their order as well. The cyclic word has precisely one palindromic rotation, namely
\[
                        B_*=yxyxy=(xy)^{-1}B(xy).
\]

The actual \(j\)-fixed crossing \(s_0\) is obtained from the vertical \(z\)-interval and the true \(s=0\) line across \(W\), exactly as in that product model. Its direction is chosen so the genuine based HNN identification is \(s_0 x s_0^{-1}=B_*\). The actual annular full twist has a product collar fixing the basepoint and the real vertex group; choose its sign so its actual crossing word is \(T_E(s_0)=s_0 x\). The half-turn \(j\) fixes \(s_0\) and inverts the vertex basis; this is visible on both actual fixed crossing segments. The genuine odd action \(r=T_Ej\) thus has the based marks
\[
       r(x)=x^{-1},\qquad r(y)=y^{-1},\qquad r(s_0)=s_0x .
\]
In the real square collar it is the odd endpoint twist interchanging the two fixed arc pairings of the [actual quotient construction, §1](poincare-r03-every-actual-odd-opposite-lid-product-parent-has-a-single-arc-solid-torus-quotient.md#1-actual-primitive-annuli-and-the-two-selectable-fixed-arc-pairings). All other odd powers \(T_E^{2k+1}j\) in this specified normalization are conjugate by \(T_E^k\), since the physical \(j\) reverses the twist longitude and preserves the normal interval. That conjugacy fixes \(x\) and transports the actual marks. None of this needs an intrinsic classification of homeomorphisms of the exceptional parent.

If an actual odd extending cap gives a finite nontrivial original, its genuine downstairs branch is the \((3,5)\)-torus knot up to mirror by the [actual knot-cover finite recognition](poincare-r03-an-actual-knot-double-cover-with-integral-sphere-homology-has-finite-group-only-for-the-unknot-or-three-five-torus-knot.md). In the [genuine marked torus-knot orbifold model, §2](poincare-r03-a-finite-opposite-auxiliary-cannot-hide-an-injected-unit-order-five-exceptional-cap.md#2-a-finite-original-would-make-q-trivial), the true branch isotropy induces conjugation on \(2I\) by a projective nonidentity involution; any binary conjugator \(T\) above it has \(T^2=-I\). The restriction of an original epimorphism to the actual parent is onto because \(Y\) attaches the two real cap meridian relations and the last ball. Its triple \((X,Y_1,S_0)\) must consequently satisfy the actual parent relation and the three actual compatibilities
\[
 \begin{split}
 S_0XS_0^{-1}&=Y_1XY_1XY_1,\\
 T X T^{-1}&=X^{-1},\qquad T Y_1 T^{-1}=Y_1^{-1},\qquad
 T S_0 T^{-1}=S_0 X,\qquad T^2=-I .
 \end{split}
\]

## 2. Exact finite parent counts and their restricted use

The following replay enumerates determinant-one matrices over \(\mathbb F_5\), all 30 actual lifts of projective involutions, and then every parent triple satisfying the exact conditions above. Generation is verified by full right-multiplication closure in the actual matrix group. Each fixed parent triple is counted twice in this enumeration: two conjugators for the same action differ by an element centralizing its onto triple, hence differ by the center \(\{\pm I\}\), and both signs have the same square. Its target-inner orbit has length \(120/2=60\). Dividing the raw counts by \(120\) gives the table. In particular neither one arbitrary lift sign nor a projective representative is used as a substitute for the full actual binary screen.

~~~js
const ks=a=>a.join("");
const even=a=>a.reduce((n,v,i)=>n+a.slice(i+1).filter(w=>w<v).length,0)%2===0;
const perm=a=>a.length?a.flatMap((v,i)=>perm(a.filter((_,j)=>i!==j)).map(b=>[v,...b])):[[]];
const s5={
 G:perm([0,1,2,3,4]).filter(even), I:[0,1,2,3,4], x:[2,3,4,0,1],
 mul:(a,b)=>b.map(i=>a[i]), inv:a=>a.map((_,i)=>a.indexOf(i)),
 scalar:g=>ks(g)==="01234",
};
const md=n=>(n%5+5)%5;
const spin={
 G:[], I:[1,0,0,1], x:[1,1,0,1],
 mul:([a,b,c,d],[e,f,g,h])=>[md(a*e+b*g),md(a*f+b*h),md(c*e+d*g),md(c*f+d*h)],
 inv:([a,b,c,d])=>[d,md(-b),md(-c),a],
 scalar:g=>ks(g)==="1001"||ks(g)==="4004",
};
for(let a=0;a<5;a++)for(let b=0;b<5;b++)for(let c=0;c<5;c++)for(let d=0;d<5;d++)
 if(md(a*d-b*c)===1)spin.G.push([a,b,c,d]);


const G=spin.G,I=spin.I, N=[4,0,0,4];
const idx=new Map(G.map((g,i)=>[ks(g),i])),at=g=>idx.get(ks(g)),id=at(I),nin=at(N);
const table=G.map(g=>G.map(h=>at(spin.mul(g,h)))),inv=G.map(g=>at(spin.inv(g)));
const invs=G.map((g,i)=>i).filter(i=>table[i][i]===nin);
const ord=i=>{let h=id;for(let k=1;k<=120;k++){h=table[h][i];if(h===id)return k;}};
const gens=(x,y,s)=>{const q=[id],w=new Set(q);for(let j=0;j<q.length;j++)for(const z of [x,y,s]){const a=table[q[j]][z];if(!w.has(a)){w.add(a);q.push(a)}}return q.length===120;};
const hits=new Map();
for(const t of invs)for(let x=0;x<120;x++) {
 if(table[table[t][x]][inv[t]]!==inv[x])continue;
 for(let y=0;y<120;y++){
  if(table[table[t][y]][inv[t]]!==inv[y])continue;
  const b=table[table[table[table[y][x]][y]][x]][y];
  for(let s=0;s<120;s++){
   if(table[table[s][x]][inv[s]]!==b)continue;
   if(table[table[t][s]][inv[t]]!==table[s][x])continue;
   if(!gens(x,y,s))continue;
   const k=ord(x);hits.set(k,(hits.get(k)||0)+1);
  }
 }
}
const expected=[[2,480],[3,480],[5,1920],[6,480],[10,480]];
if(invs.length!==30||JSON.stringify([...hits].sort((a,b)=>a[0]-b[0]))!==JSON.stringify(expected))
  throw Error("roster");
console.log(expected.map(([ord,n])=>[ord,n,n/120]));

~~~

The actual word \(x\) follows the old \(W\)-longitude and represents the true restoring core after \(\mu\)-filling. At charge one the [finite-original \(Q=1\) argument, §1](poincare-r03-the-actual-order-three-vertical-base-quotient-distinguishes-three-and-five-divisible-product-orders.md#1-preserve-the-actual-order-three-marks-the-s3-quotient-vanishes) uses only the old based sector relation and perfect opposite auxiliary. If the core had order two in the actual \(2I\), it would be the nontrivial central element, and quotienting by its normal closure would leave \(A_5\), not \(Q=1\). So the order-two rows are not available on this unit-charge branch. This result only screens representations of the parent; simultaneous annihilation of the actual opposite meridian system is a separate topological restriction.