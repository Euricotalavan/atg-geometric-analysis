# A strong genus-two trefoil-surgery homology sphere has exact four-contact common kernel

There is an actual least-genus, strongly irreducible genus-two splitting of the \(+1\) surgery on the right-handed trefoil with a nontrivial original common-kernel class of exactly four ordinary double points. No nontrivial common-kernel class on this actual surface has a generic representative with fewer. The four-crossing trace's true ribbon is planar, the splitting has original Hempel distance two, and the closed manifold has a nontrivial finite fundamental group. Thus the [at-most-three reduction theorem](poincare-r03-an-original-genus-two-common-null-trace-with-at-most-three-double-points-forces-reduction.md) is sharp for integral homology spheres even at least genus; this is not a simply connected counterexample.

## 1. A portable four-lobe construction on a true four-holed sphere

Let \(U\) be an actual four-holed sphere in an original genus-two surface, with complementary annuli joining cuffs \(a,b\) and \(c,d\), all essential. Suppose an original meridian \(\alpha\) on one side partitions \(ab|cd\), and an opposite actual meridian \(\beta\) has the crossed partition \(bc|da\) and satisfies \(i_U(\alpha,\beta)=2\). The cuff names here denote the oriented peripheral classes when basing is specified below. The physical isotopy class of the pair, allowing a homeomorphism of \(U\) that preserves the named cuffs, is modeled by adjacent pair rims \(a,b\) and \(b,c\) in a row of four disks deleted from a sphere. To see the marked assertion, cut along \(\alpha\). The two arcs of \(\beta\) lie one in each actual pair of pants, have both ends on the \(\alpha\) bank, and separate its two other cuffs: a boundary-parallel arc would be a bigon contradicting minimality. Cutting each pants along its arc gives two annuli, one for each named cuff. The actual \(\alpha,\beta\) ribbon has the corresponding four annular regions, with cyclic ports determined by their cuff names. Match its two crossing disks, four strips and four cuff-labelled annuli to those of the stated adjacent-pair model. Equivalently match the two marked return-arc pants first and identify their two \(\alpha\)-banks with matching endpoints. This sends the two true rims simultaneously; it does not replace the original handlebody marks independently.

Here is an explicit four-lobe trace for that planar model. Take temporal visits \(0,0,1,1,2,2,3,3\), and at visits \(p,q\) of each crossing use the original cyclic order \((2p,2q,2p+1,2q+1)\). Dart \(2i\) is forward edge \(i\) and dart \(2i+1\) is backward edge \(i-1\) modulo eight. The walk stays on its ordinary transverse branch, with the two edges of each branch opposite in this rotation. Thicken the actual rotating graph by a disk at each vertex and a band at each edge, using the oriented rotations, and place the connected immersed circle in that ribbon with true transverse double points. Using edges \(1,3,5\) as the physical spanning tree, the edges \(0,2,4,6,7\) in their true temporal directions are \(a,b,c,d,e\). Edge reversal followed by the true rotation gives four actual monogon circuits with darts \(0,4,8,12\) and words \(a,b,c,d\). The two nonmonogon circuits (their words written with uppercase inverse letters) are \((1,13,9,5)\), \(\texttt{E}\); \((2,7,6,11,10,15,14,3)\), \(\texttt{BCDeA}\). The following exact replay records all six bank circuits.

~~~js
const w=[0,0,1,1,2,2,3,3],N=8,D=16;
const edgeLabels=["a","","b","","c","","d","e"];
const flip=d=>(d+(d%2?13:3))%D;
const edge=d=>d%2?((d-1)/2+N-1)%N:d/2;
const rot=[],seen=new Set(),out=[];
for(let j=0;j<4;j++){
 const p=w.indexOf(j),q=w.lastIndexOf(j),r=[2*p,2*q,2*p+1,2*q+1];
 r.forEach((d,k)=>rot[d]=r[(k+1)%4]);
}
for(let s=0;s<D;s++)if(!seen.has(s)){
 let d=s,a=[],b="";
 do{
  seen.add(d);a.push(d);
  const l=edgeLabels[edge(d)];b+=d%2?l.toUpperCase():l;
  d=rot[flip(d)];
 }while(d!==s);
 out.push([a,b]);
}
console.log(JSON.stringify(out));
~~~

Cap precisely those two nonmonogon banks by disks. The resulting true genus-zero, four-boundary surface is \(U\) with its marked four cuff collars; the monogons have a real linear joining tree \(1,3,5\). The boundary of a neighborhood of two adjacent cuff loops and their joining tree edge is the corresponding adjacent-pair rim. Hence \(ab\) and \(cb\) represent the true \(ab|cd\) and \(bc|da\) rims, respectively, up to conjugacy/inversion. The two named rims may be chosen to meet exactly twice by taking the two overlapping adjacent pairs in this physical planar model.

The old circle initially reads \(abcde\). The two real cap relations set \(e=1\) and \(d=(cba)^{-1}\). Thus the actual based class becomes
\[
                  \gamma=abc a^{-1}b^{-1}c^{-1}=[ab,cb],
                  \qquad [x,y]=xyx^{-1}y^{-1}.
\]
The two curves' individually free classes suffice to make the commutator trivial in each corresponding handlebody: one of its actual based factors becomes trivial, whatever its basing. It is not trivial in \(U\): the abelianization vectors of the two factors are independent in the rank-three cuff lattice \(\langle a,b,c,d\mid a+b+c+d=0\rangle\), whereas commuting elements of a free group lie in one cyclic subgroup. The inclusion of \(U\) into the original surface is injective on \(\pi_1\), by the genuine annular HNN edge identifications along essential cuffs. Its old representative therefore gives the nontrivial common-kernel class with exactly four crossings. This argument uses an actual supplied pair, not an assertion that any original splitting has such a pair.

## 2. The real pair on a \(+1\) trefoil filling

Take the exterior \(X\) of the right-handed trefoil drawn on the standard genus-one torus of \(S^3\). Removing its product knot collar leaves two solid tori \(V_1,V_2\) joined along the genuine complementary annulus \(G\) of that torus; the depression on either original torus is just a boundary collar. Insert a product \(G\times[-1,1]\) between the two sides, with each real copy of \(G\) on \(\partial V_i\). If \(G=S^1\times I\), cut its circle factor into two closed arcs \(J,J'\) with common endpoints. Then
\[
 A=V_1\cup\bigl((J\times I)\times[-1,1]\bigr)\cup V_2
\]
is an actual genus-two handlebody: the middle rectangular product is a genuine 1-handle attached along disks to different solid tori. Its disk at height zero has essential separating rim \(\alpha\). The other block \((J'\times I)\times[-1,1]\), viewed as \((J'\times[-1,1])\times I\), attaches exactly along \(\partial(J'\times[-1,1])\times I\). Indeed its two top/bottom rectangles lie in the true \(V_i\) boundaries, and its two remaining attachment rectangles are the two shared banks with the actual 1-handle. Thus it is the genuine 2-handle with attaching rim \(\beta=\partial(J'\times[-1,1])\times\{1/2\}\), and \(A[\beta]\) is the original trefoil exterior \(X\).

Choose the two original \(E_i\) to be the complementary annuli to the copies of \(G\) on the cut solid tori, in the original \(\partial A\) and off the 1-handle feet. Their cores retain the original nonmeridional torus slopes of windings 2 and 3, respectively, and are essential on \(\partial A\). Their exterior \(U\) is the actual four-holed sphere; cutting it along \(\alpha\) produces two pants, one per \(V_i\). On each one the true \(\beta\) arc is the midline of the remaining \(J'\times I\) rectangle plus the bank collars, and separates its two \(E_i\) cuffs. At the two shared side banks of the 1-handle the true \(\beta\) crosses its belt rim \(\alpha\) once each. These are all their crossings. Consequently the actual \(U\) marking satisfies §1 (choose the names within each annular pair to make this crossed partition \(bc|da\)); intersection 2 is minimal because the partitions cross in a four-holed sphere.

Now fill \(X\) by an actual solid torus of slope \(\mu+\lambda\) in the original trefoil meridian and longitude. In the closed manifold the complementary side of \(A\) is that solid torus with the reversed 2-handle, a genuine 1-handle. Hence it is a genuine genus-two handlebody \(B\), in which the disk dual to that 1-handle has actual rim \(\beta\) on \(\partial A\). This is an original Heegaard pair, not just a surgery presentation.

## 3. Least genus, strong irreducibility, and exact crossing minimum

The \(+1\) slope kills the generator of \(H_1(X)\); the closed \(M\) is an integral homology sphere. [Moser, Proposition 3.1, printed pp. 740–741](https://msp.org/pjm/1971/38-3/pjm-v38-n3-p17-s.pdf#page=6) identifies its genuine Seifert base as \(S^2(2,3,5)\) (her notation is \((p,q)=(1,-1)\)). The orbifold quotient of the actual fundamental group is the noncyclic icosahedral triangle group. For clarity, the finite spherical cover used here does not invoke any general three-dimensional recognition theorem. Pull back the genuine circle fibration over the degree-60 icosahedral orbifold cover \(S^2\to S^2(2,3,5)\). This is an honest cover of total spaces: in each local fibered solid torus the cyclic group rotates both the transverse disk and the circle with relatively prime weight, so the product upstairs covers freely. The pullback is an oriented circle bundle over \(S^2\); its Euler number is nonzero, since the original rational Euler number is nonzero by the abelianized Seifert presentation and \(H_1(M)=0\), and is multiplied by the cover degree. A nonzero Euler circle bundle over \(S^2\) is covered by the Hopf \(S^3\), for example by the fiberwise power map. In particular \(\pi_1(M)\) is finite and noncyclic, and \(M\) is irreducible. For the latter assertion, lift any actual embedded sphere to the finite \(S^3\) cover and choose an innermost complementary ball among all lifted spheres by Schoenflies. Its interior is disjoint from deck translates; the boundary stabilizer is trivial since that sphere projects homeomorphically. The ball projects to an actual ball bounded by the original sphere.

Because a closed genus-one splitting has cyclic fundamental group, the actual splitting in §2 is of least genus two. It is irreducible as a splitting: a common reducing rim would be separating (its integral class belongs to both complementary original meridian Lagrangians), and a genuine reducing sphere would cut the genus-two splitting into two genus-one capped splittings, one of them of \(M\) since the sphere bounds a ball. This contradicts its noncyclic group. A finite fundamental group admits no injective positive-genus surface subgroup, so this irreducible \(M\) is non-Haken. The primary [Casson–Gordon weak reduction theorem](https://doi.org/10.1016/0166-8641(87)90092-7) therefore makes this irreducible splitting strongly irreducible. The true annular core disjoint from \(\alpha,\beta\) gives a length-two curve-graph path, so its original distance is exactly two. Apply §1 for the witness, and the independently proved [at-most-three obstruction](poincare-r03-an-original-genus-two-common-null-trace-with-at-most-three-double-points-forces-reduction.md) for the strict exclusion of smaller generic contact counts on this same splitting. Thus four is an attained sharp minimum here.
