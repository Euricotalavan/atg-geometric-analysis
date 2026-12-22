# A true genus-three topological ribbon control, not a hyperbolic systolic example

This is a consistency control for the algebraic gates in the three-level filling near-equality problem. There is an actual closed genus-three surface with an oriented immersed one-component curve, eight ordinary double vertices, four disk regions and three winding levels, with actual onto Heegaard factor maps that kill the curve. One factor has four all-straddling inverse directions and the other has four entirely internal inverse directions. All four genuine face words are trivial. No statement is made that the curve is a shortest common-kernel projection for a hyperbolic metric, or that the splitting is strongly irreducible. In fact the topological gates below do not test genuine shortestness.

## 1. A literal oriented cellular ribbon

Use sites \(0,\ldots,7\). At site \(i\), give the four outward darts cyclic counterclockwise order \(+{\rm out},-{\rm out},+{\rm in},-{\rm in}\). Pair \(-{\rm out}\) at \(i\) to \(+{\rm in}\) at \(h(i)\) by the high edge, and pair \(+{\rm out}\) at \(i\) to \(-{\rm in}\) at \(\ell(i)\) by the low edge, where
\[
 h=(0\,2\,5\,3\,7\,1\,6\,4),\qquad
 \ell=(0\,1\,2\,3)(4\,5\,6\,7).
\]
Thicken this oriented ribbon and cap its boundary circles with parameter disks. Native visits follow straight through their \(+\) or \(-\) branches; its two-edge permutation on positive visits is \(h\ell=(0\,6\,1\,5\,4\,3\,2\,7)\), one cycle. A face follows the dart pairing and then the previous cyclic dart at the target. The one high face follows \(h\), the two low faces follow \(\ell^{-1}\), and the remaining middle face uses \(h^{-1}\ell=(0\,7\,6\,3\,4\,2\,5\,1)\) on its \(+{\rm out}\) steps, each alternated with one \(+{\rm in}\) step. Thus there are four faces of lengths \(8,4,4,16\). With \(8\) vertices and \(16\) physical edges, the oriented closed surface has Euler characteristic \(-4\), genus three. The local face values to the left of the four outgoing darts are \((1,2,1,0)\). Their unit jump across every oriented native edge is the actual integral winding index (equivalently its weighted oriented 2-chain gives the curve as boundary, with overall sign set by convention).

The curve is essential even before imposing the group labels. For this check only, give the four parameter disks regular Euclidean polygons of side length one of the four stated sizes, glued isometrically along their true edge pairs. The four sector angles at every site consist of a high \(3\pi/4\), a low \(\pi/2\), and two middles \(7\pi/8\). Their total \(3\pi\) is nonpositive cone curvature. The incident straight-through curve branches each cut the link into angles \(13\pi/8\) and \(11\pi/8\), both exceeding \(\pi\). Hence the curve is a closed local geodesic in this auxiliary locally CAT(0) cone metric, so cannot be contractible (Cartan–Hadamard in the universal cover). This is an auxiliary essentiality check, not a hyperbolic or systolic realization.

## 2. Exact group labels and the four actual words

Take free bases \(A,B,C\) and \(x,y,r\). At each site choose its negative visit as reference offset \(1\), and the indicated positive visit offset \(g_i\):
\[
\begin{array}{c|cc}
i&\alpha(g_i)&\beta(g_i)\\\hline
0&A&y^{-1}x\\
1&B&x\\
2&C&x^{-1}\\
3&A^{-1}B^{-1}C^{-1}&x^{-1}y\\
4&A^{-1}&y\\
5&CBA&rx\\
6&C^{-1}&x^{-1}r^{-1}\\
7&B^{-1}&y^{-1}
\end{array}
\]
For a native oriented edge from visit \(\nu\) to visit \(\mu\), give it the literal voltage \(\Delta_\nu^{-1}\Delta_\mu\). The native circle's full product telescopes. On face traversal, a switch entering at the positive visit contributes \(g_i\), and a switch entering at the negative visit contributes \(g_i^{-1}\) to the traveling prefix. Thus the actual high and low words are the \(g_i\)'s on cycles
\[
 (0,2,5,3,7,1,6,4),\qquad (0,3,2,1),\qquad(4,7,6,5),
\]
and the actual middle word uses the \(g_i^{-1}\)'s at the sequence
\[
 (1,7,4,6,7,3,0,4,5,2,3,5,6,1,2,0).
\]
Direct free reduction gives the identity in both coordinates on **all four** words. Therefore the voltage maps extend to the actual surface. The switches generate their joint image: starting at a reference negative visit, transporting along the native circle to the negative visit at any site has word \(1\); the native path there between its negative and positive occurrences then realizes \(g_i\) as a real based loop switch.

The alpha inverse matching is \(0\!-\!4,1\!-\!7,2\!-\!6,3\!-\!5\), all straddlers, and the beta inverse matching is \(0\!-\!3,1\!-\!2,4\!-\!7,5\!-\!6\), all internal. Each uses four distinct nonidentity inverse directions. In the beta formal high-word side pairing, the edge graph has three vertex classes \(\{2,5,7\},\{1,3,6\},\{0,4\}\), indexing formal vertices by the positions immediately before the listed high sides, so the one-face four-edge closed formal surface has genus one. Both beta low words freely vanish on their own original four formal direction symbols. This checks the stated algebraic residual model without using any unproved converse from a signed support to a geodesic.

## 3. Actual handlebody maps and full product

Both coordinate maps are onto. Their joint image is a subdirect product, hence a fiber product over the actual common quotient \(Q\) obtained by identifying the two entries of each displayed pair. It is trivial already by the indicated identifications: \(x=B\) and \(x^{-1}=C\); row \(7\) gives \(y=B\); row \(0\) gives \(A=y^{-1}x=1\); row \(4\) gives \(y=A^{-1}=1\), so also \(B,C,x=1\); row \(5\) finally gives \(r=1\). Thus the joint image is the full direct product \(F_3\times F_3\): no separate factor surjectivity has been silently substituted for full product surjectivity. Equivalently, the abelianized columns \(1,2,3,5,6,7\) of the displayed table have determinant of absolute value one, consistent with the direct quotient argument.

Each surface epimorphism to the rank-three rose is realizable as a marked handlebody epimorphism. Apply the [marked rose-preimage construction](R217-marked-rose-preimages-and-actual-disk-systems.md) to obtain three disjoint kernel circles with independent homology. Cutting along them leaves a connected genus-zero surface with six cuffs. Compress along the circles on one side and cap the resulting sphere: reversing this construction gives a genuine handlebody with their meridian system. Its free group maps onto the prescribed rose group, hence isomorphically by Hopficity. Carry this out separately for the two maps, with the same boundary marking. Van Kampen and the full product image then make the glued closed manifold simply connected: for every element of either free factor, a based surface loop has exactly that coordinate and identity in the other, so each factor generator is killed in the gluing.

This produces genuine topological Heegaard data and an essential immersed common-kernel curve, but does not provide any of the metric and minimality hypotheses needed to refute a systolic reduction theorem. In particular, no inference from these exact face words, full product surjectivity, or auxiliary cone local geodesicity to genuine hyperbolic systolic status is valid.