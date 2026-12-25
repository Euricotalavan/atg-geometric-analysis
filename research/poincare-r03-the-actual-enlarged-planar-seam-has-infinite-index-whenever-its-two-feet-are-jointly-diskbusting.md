# The actual enlarged planar seam has infinite index whenever its two feet are jointly diskbusting

Use the genuine unchanged old bank \(H=A_0\) or \(B_0\), its actual enlarged four-cuff seam \(S^+\), and its two actual complementary annular feet of the [enlarged seam theorem](poincare-r03-each-actual-reduced-planar-bank-is-the-quotient-of-one-unchanged-bank-by-an-enlarged-four-cuff-seam.md). If the two actual feet are jointly diskbusting in this bank, then \(\pi_1(S^+)\) injects with **infinite index**, including when the actual reduced residue is two. More generally, for a connected four-cuff seam in an arbitrary handlebody with exactly two annular complement components, an injective seam image of index two would force the sum of the two genuine foot classes to vanish in the old mod-two homology.

This is a statement about the enlarged seam separately in an unchanged old bank, not a claim that either pair is always diskbusting or that the two enlarged seams are a common surface.

## 1. The marked deck test in the actual old handlebody

Write \(G=\pi_1(H)\) and suppose the injected subgroup \(K\) from the actual connected \(S^+\) has index two. It is normal. Choose one oriented true boundary circle \(x_i\) of each complementary annulus and call its other \(S^+\)-oriented boundary circle \(y_i\), for \(i=1,2\). Base their loops by paths in \(S^+\). A directed true spanning arc through annulus \(i\), based across the same seam, gives a group element \(t_i\) taking \(x_i\) to \(y_i^{-1}\) by conjugacy, after choosing its direction accordingly. The minus orientation is because they are induced boundary orientations on the two ends of the same complementary annulus. Only the mod-two cycle identity will matter.

In \(H_1(K;\mathbb F_2)=H_1(S^+;\mathbb F_2)\), the four actual boundary classes have exactly their total sum as a relation. In particular \([x_i]\ne[y_i]\). If \(t_i\in K\), the exhibited true conjugacy would identify them in that homology. Thus each \(t_i\) represents the nontrivial coset, and the nontrivial deck action \(\tau\) on \(H_1(K;\mathbb F_2)\), computed by conjugation by any coset representative, interchanges \([x_i]\) and \([y_i]\) for each \(i\). Different nontrivial coset representatives give the same action after abelianization. The total boundary relation gives
\[
    \tau([x_1]+[x_2])=[y_1]+[y_2]=[x_1]+[x_2].
\]

Every deck-fixed class in \(H_1(K;\mathbb F_2)\) pushes to zero in \(H_1(G;\mathbb F_2)\). Indeed choose a true free basis \(z_0,z_1,\ldots,z_{r-1}\) of \(G\) in which only \(z_0\) has nontrivial coset. Starting with any basis and one odd member, multiplying each other odd member by this basis element gives the required one by Nielsen changes. The index-two Schreier basis is
\[
 z_0^2,\qquad z_j,\qquad z_0z_jz_0^{-1}\quad (1\le j<r),
\]
as follows from the two-vertex covering of its based rose using the edge \(z_0\) as tree. The action fixes the square class and interchanges the two classes for each \(j\); in the reverse direction the extra conjugation is by \(z_0^2\in K\). Over \(\mathbb F_2\) its entire fixed subspace is spanned by that square class and the pairwise class sums. Each maps to zero in \(H_1(G;\mathbb F_2)\), since the two summands have the same image and a square has even abelianization. This proves the stated mod-two foot obstruction for the supplied actual boundary marks. The sum is unchanged if a different end or orientation of either annular foot is selected.

## 2. Apply the actual signed old foot sum

By the exact signed foot identifications in the enlarged seam theorem, in \(A_0\) the two actual annular core classes can be read as \(u_B,\beta-u_B\) in its old integral homology, with sum the actual opposite selected meridian class \(\beta\). On \(B_0\) the sum is the indicated \(\alpha\). The selected class here is primitive already in its actual full meridian Lagrangian because its genuine disk is nonseparating. It belongs to the true cut-back direct summand on the opposite bank, since the two selected classes have algebraic intersection zero in their actual planar neighbourhood. It remains primitive in that direct summand, so its mod-two image is nonzero. This contradicts the necessary vanishing from §1.

The actual diskbusting criterion makes \(S^+\) injective. The rank calculation for this genuine boundary surface says any finite index would be two. Since that case is now excluded, the index is infinite. The argument continues to apply to any physically cut-down old handlebody still containing the same two feet with connected four-cuff complementary seam, provided their signed sum remains nonzero mod two; for instance when it survives in a free-factor summand of the old first homology. No injection of the other bank or of the associated reduced quotient in the original is used.