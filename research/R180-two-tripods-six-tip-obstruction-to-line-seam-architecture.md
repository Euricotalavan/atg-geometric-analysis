# Six tips obstruct all separated full-line bank architectures

This is a geometric limitation of separated **full straight-line** seam constructions, not a spectral nonexistence claim for the target. Let \(T_\star\) be the three-arm unit tripod. In \(T_\star\times_2 T_\star\) take the six unit tips \(A_1,A_2,A_3\) in the first factor and \(B_1,B_2,B_3\) in the second (the other coordinate is the central vertex). Their within-triple pairwise distances are 2 and every crossed distance is \(\sqrt2\). This table has positive maximum-error distance from all finite embeddings into spaces \(T\times_2\mathbb R\) for real trees \(T\). It is inclusion-minimal for this table: delete any one mark and the remaining intact triple can be put in the horizontal real-tree factor and the other two tips on the opposite vertical unit rays.

## Exact exclusion by two centered tripods

Assume an exact copy in \(T\times_2\mathbb R\), a CAT(0) space. Let O be the midpoint of \(A_1,A_2\). The squared CAT(0) midpoint inequality gives
\[
 d(B_i,O)^2\le\tfrac12(2+2)-1=1.
\]
Since \(d(B_i,B_j)=2\), the triangle inequality forces \(d(B_i,O)=1\) for every i and O the midpoint of every B pair. Apply the same argument to the midpoint of \(B_1,B_2\) to obtain \(d(A_i,O)=1\) and O the midpoint of every A pair.

Every such three-tip, centered unit tripod in \(T\times_2\mathbb R\) must lie horizontally. To prove this, for tip \(u_i=(x_i,y_i)\) and \(O=(x_0,y_0)\) put \(a_i=d_T(x_i,x_0)\ge0\) and \(b_i=y_i-y_0\). The two vectors \((a_i,b_i)\) and \((a_j,-b_j)\) each have norm one, and the tree triangle inequality and the Euclidean triangle inequality give
\[
 d(u_i,u_j)\le\big|(a_i,b_i)+(a_j,-b_j)\big|\le2.
\]
Distance 2 forces equality, so the two unit vectors coincide. All three pairings imply \(b_i=0\) for each i and \(a_i=1\). Both proposed tripods are therefore in the same horizontal slice, with all six points at tree distance 1 from \(x_0\). The three A paths from \(x_0\) meet one another only at \(x_0\), since all A-pair distances are 2. Any B path has a positive common initial segment with at most one of those three paths, so its distance to at least two A tips is 2, not \(\sqrt2\).

## Uniform gap and architectural consequence

If the six-tip error approached zero in products \(T_n\times_2\mathbb R\), base each factor at the coordinates of the representative of \(A_1\). All marked coordinate sequences are bounded in their respective factors. A pointed ultralimit of the products is the product of the pointed factor ultralimits, directly from the distance formula. The real-line factor stays a line after recentering; the other limit is a real tree because its geodesics are obtained as limits of the factor segments and the tree four-point inequalities are closed. This would realize the six tips exactly, contradicting the preceding result. The gap is therefore strictly positive, though no numerical floor is asserted.

In a finite tree of Euclidean planes whose seams are full straight lines and whose distinct incident seams are disjoint in their actual common pure plane, the seams incident to any one plane are necessarily parallel. Choose longitudinal/transverse Euclidean coordinates in the planes recursively along their adjacency tree. In each gluing the identification along the full line only changes the axial coordinate by an isometry of a line, so it can be put in common signed coordinates without creating a cycle constraint. The Euclidean broken-path metric is then exactly the ℓ² product of a horizontal tree of lines with the common real axial line, by the same path comparison as in the real-tree-times-line positive construction. This applies to the entire finite geometric class, whether or not a pure pricing theorem has been invoked. Thus no sequence of this architecture approximates the six-tip control; it says nothing about compact convex controllers of positive width, other spectral carriers, or the existence of a compatible price on a product of two tripods.
