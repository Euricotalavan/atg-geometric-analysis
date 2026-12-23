# An actual six-crossing chart gives five marked handlebodies and true genus-one destabilizations

Use the [actual six-crossing chart](poincare-r03-six-crossing-traces-have-actual-six-strip-word-chart-and-two-contact-rims.md) on the original oriented closed genus-two surface \(\Sigma\), including its no-monogon/no-digon hypothesis. The six paths between the two actual triangular cap centers have labels \(a,b,c,d,e,f\) as in that chart; here \(c\) as a letter is not the old entire trace, which we denote by \(\gamma\). There are exactly five whole genus-two handlebodies marked by this particular \(\Sigma\) in which \(\gamma\) dies. Among the 25 ordered gluings of these marked handlebodies, five same-index pairs are actual identity doubles, 18 distinct-index pairs are original genus-two stabilizations of a genus-one splitting of \(S^3\), and the other two ordered pairs stabilize a genus-one lens splitting of order three (unoriented type \(L(3,1)\)). In particular every original integral-homology-sphere pair carrying this six-crossing common-kernel chart is stabilized. This does not supply the chart in an arbitrary splitting.

## 1. The five full marked targets, not just five necessary shadows

The real chart gives the graph and the two face words \(aDcFeB,\ AdEbCf\) up to cyclic choice or inversion, along with the real trace \(aBcDeF\). Uppercase is inverse. Use \(f\) as the physical spanning-tree path to identify the six labels with based group elements, \(f=1\), and take the five remaining labels as generators of the graph group. The surface relations are exactly the first two face words; the trace is the third word. Thus the true images of the label differences generate every marked handlebody target, and the exact [six-word algebra theorem](poincare-r03-six-long-arc-marked-relations-force-two-actual-arc-labels-to-agree-in-rank-two.md), §§1–3, applies without changing the original surface mark.

In its first normalized phase the equalities are \(a=b,\ c=f,\ d=e\), not only \(c=f\): the actual phase identities \(R=1,\ S=Q^{-1}\) give the others by \(a=PQRS\). In its second phase \(a=c=e\): \(R=Q,\ S=Q^{-2}P^{-1}Q^{-1}\) gives \(PQRS=Q^{-1}\). The same signed permutations and common renormalizations in that theorem preserve **equality of named arc labels** in both directions. Their orbits on these two partitions are precisely
\[
 \{ab/cf/de,\ ad/bc/ef,\ af/be/cd\},\qquad
 \{a/bdf/c/e,\ ace/b/d/f\}.
\]
For a finite complete check, use the original 36 signed relator symmetries (the runner of that theorem). For each accepted permutation \(p\), regardless of its uniform-inversion bit, append the following two partition strings to separate sets:
~~~js
const blocks = [["ab","cf","de"],["ace","b","d","f"]];
for (let i=0;i<blocks.length;i++) {
  const key = blocks[i].map(w=>[...w].map(x=>p["abcdef".indexOf(x)])
      .sort().join("")).sort().join("/");
  partitionSets[i].add(key);
}
~~~
Initialize `partitionSets` to two empty sets before the outer symmetry loop. Their displayed sorted contents are the two orbit lists. The normalization of \(f\) and the global simultaneous inversion do not have to be realized by a homeomorphism of \(\Sigma\); after transporting the equalities back, every label is again its actual original strip.

For each of the five resulting literal patterns, now in the original \(f=1\) basing, the three words have the following unique onto map up to target free basis. The symbols \(u,v\) in each row are an ordinary free basis of that row's target.
\[
\begin{array}{c|l|cccccc}
\text{type}&\text{equal labels}&a&b&c&d&e&f\\ \hline
 A&b=d=f &v^{-1}u^{-1}&1&u&1&v&1\\
 B&a=d,\ b=c,\ e=f &u&v&v&u&1&1\\
 C&a=f,\ b=e,\ c=d &1&u&v&v&u&1\\
 D&a=b,\ c=f,\ d=e &u&u&1&v&v&1\\
 E&a=c=e &u&v&u&u^2v^{-1}u&u&1
\end{array}
\]
To check exhaustion and uniqueness, each matching leaves just two labels besides the identity after \(f=1\). For \(A\) the true trace forces \(a=e^{-1}c^{-1}\); for \(E\) it forces \(d=a^2b^{-1}a\). Thus in each pattern the two indicated elements must generate the whole actual \(F_2\). An onto endomorphism of \(F_2\) is an isomorphism, so their names indeed give a free basis. Conversely direct substitution in all three original words makes each row an onto homomorphism from the surface. No accidental further equality occurs in any row, already by comparing its abelianization vectors. By [Jaco, Lemma 4.1, printed pp.373–374](https://doi.org/10.1090/S0002-9947-1969-0253340-0) these surface epimorphisms are realized by genuine genus-two handlebodies with the actual marking. [Biringer–Johnson–Minsky, Lemma 4.2, physical pp.15–16](https://arxiv.org/pdf/1011.0021#page=15) gives uniqueness for equal marked kernels; equivalently one may extend the positive marking over a complete disk system and remaining ball. The distinct patterns have distinct kernels because their named two-edge rim classes die exactly for the stated label equalities.

## 2. Physical opposite one-hit rim pairs

The actual orders of the six strips at the two cap centers, up to a simultaneous reversal, are
\[
            (a,d,c,f,e,b),\qquad (a,d,e,b,c,f).
\]
To verify the orders, take the true face circuits \(aDcFeB\) and \(AdEbCf\). After arriving along a dart, the new dart is the rotation-successor of its reverse. At the first cap the first circuit gives \(d\mapsto c,\ f\mapsto e,\ b\mapsto a\), and the second gives \(a\mapsto d,\ e\mapsto b,\ c\mapsto f\). At the other cap they give \(a\mapsto d,\ c\mapsto f,\ e\mapsto b\) and \(d\mapsto e,\ b\mapsto c,\ f\mapsto a\), respectively. The chart's third case reverses both boundary words, reversing both cyclic orders. The second case only restarts a circuit. All alternation tests are unchanged.

Write \(ij\) for the actual simple rim with two named strips \(i,j\) and chords in the two genuine cap disks. In every distinct-type pair the following table gives opposite meridians. Each chosen pair uses disjoint strip labels, and their chord ends alternate in exactly the indicated cap and not the other.
\[
\begin{array}{c|c|c}
 \text{opposite types}&\text{actual rims}&\text{alternating cap}\\ \hline
 A,B&bd,\ ef&2\\
 A,C&bd,\ af&1\\
 A,D&bf,\ de&1\\
 A,E&bd,\ ac&1\\
 B,C&bc,\ af&1\\
 B,D&bc,\ de&1\\
 B,E&bc,\ ae&1\\
 C,D&af,\ de&1\\
 C,E&af,\ ce&1\\
 D,E&ab,\ ce&2
\end{array}
\]
These are exact tests in the two displayed cyclic orders: for endpoints \(i,j\) of one chord, exactly one of the other endpoints must lie in its cyclic open interval to alternate. The two physical strips for one rim are disjoint from the two strips for the other. Draw disjoint chords in the cap with nonalternating endpoints and chords meeting transversely once in the alternating cap. This gives actual representatives of the old simple essential classes with exactly one intersection. Their own equality row puts each one in its original handlebody kernel, so Dehn's lemma gives the two **actual opposite disks**. The one crossing has algebraic sign \(1\) or \(-1\), hence these disks are nonseparating on both sides.

Choose thin closed disk neighborhoods on those sides. They are balls whose old annular footprints meet in precisely one small closed square. Their union along that square is a ball; it meets the original splitting surface in the once-holed torus given by the two annuli joined at the square. Cutting each original handlebody along its disk leaves an actual solid torus, since the disk is nonseparating. Replacing that punctured torus inside the ball by an equatorial disk attaches a ball along a disk to each cut side. Both new sides are solid tori, and the original genus-two splitting has actually destabilized to this genus-one splitting of the same manifold.

## 3. The precise genus-one outputs

If the two types coincide, equal marked kernels give their actual identity double, which is \(\#^2(S^1\times S^2)\) by doubling a separating disk and the two resulting solid tori. In particular this is not an integral homology sphere.

For different types the two solid tori just constructed may be recognized by their actual glued \(H_1\). In the true original surface, \([b],[c],[d],[e]\) form an integral basis: after \(f=1\), the five graph generators have the one abelian relation \([a]=[b]-[c]+[d]-[e]\); the other face relation is its negative. They therefore give the following matrices of the five original marked boundary maps on \(H_1\), with rows for \(u,v\):
\[
\begin{array}{c|cc}
 A&(0,1,0,0)&(0,0,0,1)\\
 B&(0,0,1,0)&(1,1,0,0)\\
 C&(1,0,0,1)&(0,1,1,0)\\
 D&(1,0,0,0)&(0,0,1,1)\\
 E&(0,1,3,1)&(1,0,-1,0).
\end{array}
\]
The actual Mayer–Vietoris cokernel uses the corresponding stacked rows with one overall side sign, which does not change the order. The absolute determinants for \((AB,AC,AD,AE,BC,BD,BE,CD,CE,DE)\) are respectively
\((1,1,1,3,1,1,1,1,1,1)\).
Thus the stabilized genus-one output is the ordinary meridian–longitude exchange \(S^3\) except for \(A,E\) in either side order. In that case the gluing of the two genuine solid tori has longitude coefficient of absolute value three. The other slope coefficient is coprime to three, hence \(\pm1\) modulo three; meridian twists and, for the unoriented statement, orientation reversal give the ordinary lens type \(L(3,1)\). This recognizes only actual genus-one gluings; no inference from arbitrary simply connected or finite-group closed manifolds is used.