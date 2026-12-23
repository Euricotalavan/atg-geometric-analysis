# The actual six-crossing trace has a six-strip word chart and two-contact rims

Let \(\Sigma\) be the original closed oriented genus-two surface, and let \(c\) be an actual oriented filling circle with zero original integral homology and exactly six ordinary double points, without other multiple points or shared stretches. Assume no genuine disk face is a monogon or a digon, as holds for the geodesics in the [actual six-double roster](poincare-r03-six-double-genus-two-filling-traces-have-an-explicit-majorization-gap.md), §1. The same \(\Sigma\) then has two embedded actual triangular caps and six physical long edges between them. There are six registered paths \(x_i\) between their actual centers. The conclusions are:

1. The original surface cap relations and the original circle give the three alternating relations in the [six-arc rank-two statement](poincare-r03-six-long-arc-marked-relations-force-two-actual-arc-labels-to-agree-in-rank-two.md), with consistent markings, regardless of which genuine six-double chart occurs.
2. Each \(x_i x_j^{-1}\) for \(i\ne j\) has a true simple essential representative \(y_{ij}\) on the original surface. Two such rims have geometric intersection at most two.
3. Consequently, if \(c\) dies on both sides of an actual genus-two Heegaard splitting, that original splitting has distance at most two. No assertion is made that a six-crossing class is supplied, or that a distance-two pair is weakly reducing.

## 1. The literal signed cap and original trace words

Use the notation and the finite three-row oriented roster of the six-double theorem. The six letters \(a,b,c_0,d,e,f\) are the long edges, in increasing order of their temporal indices \(i\in\mathbb Z/12\), with the actual first cap chosen to contain the forward initial vertex of the first long edge. Use lowercase for a long edge traversed from that cap to the other, and uppercase for its inverse; the letter \(c\) in the strings below means \(c_0\), not the original curve. The two closed triangles are genuinely embedded and disjoint, with the following vertex sets. The other two face words are read after deleting the triangle edges.
\[
\begin{array}{c|r|c|c|l|c|c}
\text{visit word}&\text{mask}&\text{first cap}&\text{other cap}
 &\text{long temporal indices}&\text{original}&\text{other faces}\\ \hline
012032435415&20&035&124&0,2,4,6,8,10&
 aBcDeF&aDcFeB,\ AdEbCf\\
012034135245&18&035&124&0,2,4,6,8,10&
 aBcDeF&aDcFeB,\ EbCfAd\\
012340521435&25&014&235&1,3,5,7,9,11&
 aBcDeF&dAbEfC,\ aFcBeD
\end{array}
\]
For a literal signed check, the remaining-face dart lists in these three rows are respectively
\[
\begin{array}{l}
(0,21,12,8,5,20,16,13,4),\quad(3,6,15,19,22,7,11,14,23),\\
(0,12,8,20,16,4),\quad(2,19,22,7,18,11,14,23,10,3,6,15),\\
(0,17,5,16,9,21,8,1,13),\quad(2,15,22,10,23,6,18,7,14).
\end{array}
\]
They are the cycles of rotation following edge reversal in the actual roster. For a retained dart \(h\), its start label is the \(\lfloor h/2\rfloor\)-th temporal visit; its edge is \(h/2\) if \(h\) is even, and \((h-1)/2-1\bmod12\) otherwise. That start label determines its sign by the two cap sets in the table. A reversal of surface orientation reverses the oriented face boundaries, and does not change their unoriented filling relations or the registered oriented original walk. The last row's two words are cyclic permutations of inverse words from the first row, and the middle row's second word is a cyclic permutation of the first row's second.

Choose true spokes from each cap center to the actual long-edge endpoints, using disjoint radial spokes to distinct endpoints; different long edges may use the same endpoint spoke before a parallel push. An oriented long edge with its actual spokes is \(x_i\) from the first center to the other. Collapse each actual closed triangular disk in its disjoint slightly larger collared disk. The quotient is homeomorphic to the original surface (radially collapse the inner disk and rescale the outer annulus), and the quotient projection is homotopic to this collared homeomorphism, fixed outside the two larger disks. The true quotient graph is a two-vertex six-edge graph, and the two remaining faces are still true disk cells whose boundary words are the displayed circuits. In particular the original surface group is exactly this graph group with precisely those two (possibly based-conjugated) face words killed. The original \(c\) becomes its displayed walk, because its original triangle segments were the old actual cap boundary edges. This uses a physical collapse, not an arbitrary substitution of two caps by labels.

For precise group basing, take \(x_f\) as the graph tree. The label standing for \(x_i\) in a group at the first center is \(x_i x_f^{-1}\), so \(f=1\); a negative-start walk based at the other center is based at the first by \(x_f\). A positive-negative pair of labels then evaluates to the actual \(x_i x_j^{-1}\); the two face words can be cyclically restarted or inverted without changing their identity. Thus each true quotient of the original surface group killing \(c\) satisfies the exact three alternating relations of the rank-two statement, and the label differences generate every such target because the graph inclusion is onto. In particular, an actual genus-two handlebody map gives the requisite onto rank-two free target.

## 2. True rims and the original distance consequence

In the quotient any two distinct true edges form a simple circle. If that circle bounded a disk, the other true edges on its disk side would cut the disk into complementary bigons (if none lies there, the disk is itself a bigon). Both other actual face circuits in the table have six long sides. This is impossible. Pull the circle back on the original surface as a rim: place one strand in each of its two actual long-edge strips and connect their respective ends by an embedded chord through each true cap. This is a genuine essential simple circle carrying the class \(x_i x_j^{-1}\), by the same collared collapse and the contractibility of the two true caps. For two such circles, use separate parallel strands in shared long-edge strips and choose distinct boundary feet in both enlarged cap disks. The two chords in each cap meet at most once (take ordinary straight chords after an oriented disk chart sends the distinct feet to the circle). Outside the two caps the strands are disjoint. Thus \(i(y_{ij},y_{k\ell})\le2\) as claimed, including any matching or shared labels.

Apply the separately proved six-arc algebra theorem to each true handlebody. On that side, two different real labels agree, so their actual essential rim belongs to the true kernel. Dehn's lemma gives its actual meridian disk. For the resulting opposite meridians, coincident circles have distance zero and disjoint circles have distance at most one. Otherwise take the above transverse representatives with at most two crossings. Their connected regular neighborhood \(N\) has Euler characteristic minus the number of crossings, hence \(\chi(N)\ge -2=\chi(\Sigma)\); all its complementary components cannot be disks. At least one boundary circle of \(N\) is essential: if all were inessential, their disk sides must lie outside \(N\) since \(N\) contains essential rims. These outside disks are pairwise disjoint, because each is disjoint from the interior of the connected \(N\) and each is attached along a different boundary circle of \(N\). Capping \(N\) with them would be a compact embedded boundaryless surface in the connected \(\Sigma\), hence all of \(\Sigma\), contradicting the Euler inequality and the nonempty set of rims. A genuine essential boundary circle of \(N\) is disjoint from both opposite meridians, supplying an actual path of length at most two in the original curve graph.