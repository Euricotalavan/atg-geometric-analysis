# An original genus-two common-null trace with at most three double points forces reduction

Let \(A\cup_\Sigma B\) be an actual genus-two Heegaard splitting of an integral homology sphere. Suppose a nontrivial original common-kernel class has an oriented immersed-circle representative \(c\) with at most three ordinary transverse double points, no other multiple points, and no shared edge intervals. Then the original splitting is weakly reducible or has a genuine one-hit destabilization. In particular such a class cannot occur on a strongly irreducible least-genus genus-two splitting. No metric or filling assumption on this trace is needed. The proof does not force a low-contact representative in any given splitting.

## 1. The only remaining physical small ribbon

For an embedded \(c\) the actual two Dehn disks have the same essential rim, giving weak reduction. Hence write \(1\le q\le3\) for the actual number of double points, and let \(R\) be a small actual connected regular neighborhood of its trace. The original integral class of \(c\) is zero by the actual homology-sphere Heegaard marking. Triangulate the actual surface with the trace as a subgraph. An integral 2-chain bounding the trace is constant on each actual component of its complement, and the two bank heights differ by 1 on every oriented edge. In the four local sectors at a transverse crossing the heights are \(h,h+1,h+1,h+2\), in the true cyclic order with the two middle values opposite. Thus at least three distinct complementary components, and at least three boundary circuits of \(R\), are required. Since \(\chi(R)=-q\) this gives genus at most one for \(R\), and genus one is only possible when \(q=3\).

Cap all its inessential rims by their actual exterior disks in \(\Sigma\), producing a connected embedded essential subsurface \(U\) carrying the same circle. Each such disk is exterior: if its side contained the connected \(R\), the original \(c\) would be null. Exterior disks for different rims are disjoint, since a nested disk would contain a rim that has a collar in the connected \(R\). In particular every cap used is an actual complement component, and no component of the remaining complement has positive Euler characteristic. A regular trace ribbon has the same complementary components as the trace: passing from the ribbon boundary toward the graph adds the indicated collars, not connections between distinct regions.

If \(U\) is planar with at most three rims, both original inclusions from it have kernel (the carried original nontrivial \(c\) suffices), so [relative Loop](poincare-r03-a-real-once-holed-torus-compressing-on-both-sides-forces-original-stabilization-or-weak-reduction.md) on the **same** \(U\) gives two peripheral meridians. Their rims can be made disjoint in the real rim collars, giving weak reduction. If \(U\) is a once-holed torus, the [actual one-rim carrier theorem](poincare-r03-a-real-once-holed-torus-compressing-on-both-sides-forces-original-stabilization-or-weak-reduction.md), §§1–2, gives the desired original conclusion. We may now assume the splitting is strongly irreducible and neither case occurs.

Since the complement of \(U\) has nonpositive Euler characteristic and \(\chi(\Sigma)=-2\), one has \(\chi(U)\ge-2\). Its other possibilities are a planar four-holed sphere or a twice-holed torus. In the latter case the remaining complement is a single actual annulus; genus one forces \(q=3\) and \(R\) has three rims, so exactly one genuine complementary disk was capped. This gives only two old complementary regions, impossible by the crossing heights. For the planar four-holed case the remaining complement consists of exactly two actual annuli. If \(q=2\), no disk was capped and again there are only two regions. The sole case left is \(q=3\), with planar four-holed \(U\) and precisely one old cap disk. Thus the true complement of the trace has exactly three regions: the two actual cuff annuli and that one disk.

## 2. The annular bank registration and the exact marked word

The three actual region heights must all be distinct, and every crossing sees these same low, middle, and high levels. Along temporal traversal the low and high edge types alternate, because the actual temporal branch through an ordinary crossing changes type; the other branch changes type in the opposite sense. Write the temporal visits as \(E_j,O_j\), \(j\bmod3\), with \(E_j\) paired at its physical crossing with \(O_{\pi(j)}\). The two visits at a crossing have opposite temporal parity. As in the [actual extreme-face phase calculation](poincare-r03-five-crossing-nullhomologous-genus-two-filling-traces-are-two-actual-complementary-pentagons.md), §1, the two extreme-bank successor permutations are \(\pi^{-1}\) and \(\pi^{-1}s^{-1}\) for the shift \(s(j)=j+1\). This follows by applying edge reversal and then the true cyclic rotation \((E_j^+,O_{\pi(j)}^+,E_j^-,O_{\pi(j)}^-)\), or reversing the common orientation convention. It counts actual bank circuits even when an actual region has two rims. The two permutations have the same sign because \(s\) is a 3-cycle.

If one extreme were the actual disk and the other an annulus, these permutations would have respectively one and two cycles on three letters, with opposite signs, a contradiction. Thus the middle region is the genuine disk, and the two extreme regions are precisely the two genuine annuli. Each extreme has two bank cycles, so \(\pi\) is a transposition. Cyclic relabeling makes it \((01)\), giving the exact old visit word \(0,1,1,0,2,2\).

Here is the explicit ribbon registration; uppercase letters in a word denote inverses. Use old temporal edges \(0,3\) as the actual spanning tree of the three-vertex graph; label edges \(1,2,4,5\) by \(a,b,c_0,d\) in temporal direction (the replay denotes \(c_0\) by the letter \(c\), and the whole trace by \(\gamma\)). Its based word is \(abcd\) in letter notation. At each vertex try the two actual alternating transverse rotations; as in the earlier roster, a set mask bit \(j\) takes \((2p,2q+1,2p+1,2q)\) instead of \((2p,2q,2p+1,2q+1)\), where \(p,q\) are its two visits. The actual five circuits with exactly three distinct integer heights occur only at mask 2 and its mirror 5. At mask 2, in the convention of the prior roster, they are
\[
\begin{array}{c|r|c}
\text{actual dart circuit}&\text{height}&\text{old tree word}\\\hline
 (0,4)&0&b\\
 (1,9)&-2&d^{-1}\\
 (2,3,6,11,10,7)&-1&a\,c_0^{-1}d\,b^{-1}\\
 (5)&-2&a^{-1}\\
 (8)&0&c_0
\end{array}
\]
For an exact exhaustive replay, use the following six-visit runner. It emits only masks 2 and 5 with the registered bank words and heights. The mirror reverses actual face words and exchanges the height directions, preserving the same old bank pairings.

~~~js
const w=[0,1,1,0,2,2], N=6, D=12, edges=["","a","b","","c","d"];
const flip=d=>(d+(d%2?9:3))%D;
const edge=d=>d%2?((d-1)/2+N-1)%N:d/2;
const inverse=x=>x.toLowerCase()===x?x.toUpperCase():x.toLowerCase();
for(let m=0;m<8;m++){
 const rot=[];
 for(let j=0;j<3;j++){
   const p=w.indexOf(j),q=w.lastIndexOf(j);
   const row=(m>>j&1)?[2*p,2*q+1,2*p+1,2*q]:[2*p,2*q,2*p+1,2*q+1];
   row.forEach((d,k)=>rot[d]=row[(k+1)%4]);
 }
 const face=Array(D).fill(-1),cycles=[];
 for(let j=0;j<D;j++)if(face[j]<0){
   let d=j,s=[];
   do{face[d]=cycles.length;s.push(d);d=rot[flip(d)];}while(d!==j);
   cycles.push(s);
 }
 if(cycles.length!==5)continue;
 const h=cycles.map(()=>null);h[0]=0;let ok=true;
 for(let k=0;k<6;k++)for(let d=0;d<D;d+=2){
   const a=face[d],b=face[flip(d)];
   if(h[a]!==null&&h[b]!==null){if(h[a]-h[b]!==1)ok=false;}
   else if(h[a]!==null)h[b]=h[a]-1;
   else if(h[b]!==null)h[a]=h[b]+1;
 }
 if(ok&&!h.includes(null)&&new Set(h).size===3)
   console.log(m,cycles,h,cycles.map(s=>s.map(d=>
     d%2?inverse(edges[edge(d)]):edges[edge(d)]).join("")));
}
~~~

Therefore the cuff banks of one **actual** annulus are \(a^{-1},d^{-1}\) and those of the other are \(b,c_0\), using the chosen tree for their conjugacy markings. In \(U\) only the genuine middle disk is capped, so its actual relation gives \(d=c_0 a^{-1}b\). The original trace thus has the actual word
\[
                             \gamma=a b c_0^2 a^{-1} b
\]
in this marked \(\pi_1(U)\). No annulus has been filled as a disk, and the peripheral words are used below as their actual conjugacy classes.

## 3. Parity in the genuine separating-disk quotient

By the [original paired-rim carrier theorem](poincare-r03-a-real-four-holed-genus-two-carrier-forces-a-paired-meridian-and-has-an-exact-one-hit-test.md), §§1–2, one original side has a genuine paired separating meridian \(\alpha\) in \(U\); its true kernel on \(\pi_1(U)\) is exactly the normal closure of \(\alpha\). The quotient is the free product of the two actual capped pants annulus groups. Its factors generate a free group of rank two, which injects into that handlebody group by the original nonzero cuff powers. The old \(a,d\) classes in this quotient are conjugates of opposite primitive core generators in the first factor; the old \(b,c_0\) classes are conjugates of opposite primitive core generators in the second. This follows from the two physical cuff banks in the table: each capped pants annulus identifies its two *oriented boundary* classes in opposite directions. The signs in the table reverse both of \(a,d\) together and neither of \(b,c_0\), which preserves this comparison. This step does not assert that the various paths to those annuli are one common conjugating path.

Choose the two actual primitive factor generators with signs making the degree-one vectors of \(a,b\) equal to \(X,Y\) in the faithful rational exponential expansion of the [rank-two pentagon algebra](poincare-r03-five-cyclic-word-relations-force-a-zero-generator-in-the-actual-rank-two-free-target.md), §2. Then \(c_{0,1}=-Y\). The degree-two logarithm coefficients of \(b,c_0\) in the bracket \([X,Y]\) are integers: each is an actual conjugate of \(\exp(Y)\) or \(\exp(-Y)\), and conjugation in degree two adds the bracket of that signed linear form with the integral degree-one vector of the conjugating word. For the word \(a b c_0^2 a^{-1}b\), the degree-two logs of \(a,a^{-1}\) cancel and the remaining individual terms are \(2(b_2+c_{0,2})\). The ordered degree-one input list is \(X,Y,-2Y,-X,Y\); half the sum of its pair brackets is \(-[X,Y]\). Therefore the total degree-two logarithm is
\[
                         2(b_2+c_{0,2})-[X,Y]\ne0,
\]
by integral parity. So the genuine original trace does not die in this actual injective quotient and cannot be common-null. This contradiction removes the only remaining small ribbon. The result is an original weak reduction or destabilization under the stated trace hypothesis, not a claim that arbitrary marked splittings have such a trace.