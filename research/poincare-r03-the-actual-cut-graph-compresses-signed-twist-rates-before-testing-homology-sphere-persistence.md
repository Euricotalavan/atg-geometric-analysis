# The actual cut graph compresses signed twist rates before testing homology-sphere persistence

Take a genuine oriented level \(\Sigma=A\cap B_0\) of an integral homology sphere and actual disjoint oriented twist curves \(c_1,\ldots,c_m\) on it, with nonzero signed rates \(k_e\) calibrated to the same ambient handedness. Parallel curves may still be distinct. Let \(Y_t\) be the actual marked multitwist family with rates \(tk_e\), as in the [actual framing criterion](poincare-r03-a-persistent-actual-same-handed-multitwist-of-integral-homology-spheres-has-zero-framed-linking-matrix.md), but do not require one sign. Write \(G\) for the true full surface-framed linking matrix at \(t=0\), up to that theorem's one common sign.

Form the actual dual graph \(\Gamma\) of the cut \(\Sigma\mid\bigcup_e c_e\): vertices are real cut components, and each curve gives an edge oriented in its positive transverse direction, possibly a loop. Put \(K=\operatorname{diag}(k_e)\). The restriction of \(\sum_e k_e x_e^2\) to the real cycle space of \(\Gamma\) is the **effective rate form**. In the basis from any spanning tree, write its integral symmetric matrix as \(W\), with positive, negative and zero indices \(p,q,z\). If infinitely many actual \(Y_t\) are integral homology spheres, then:
\[
 \operatorname{rank}G\le 2\min(p,q)+2z .
\]
In particular an effective positive or negative definite form forces the whole true framed linking matrix to vanish, even with twists of both geometric handedness. In that definite case the following are equivalent: infinitely many actual homology-sphere members, every actual member an integral homology sphere, and \(G=0\). If the cycle rank is zero, \(G\) is already zero independently of the rates. This is a homology test for actual marked families, not a geometric cancellation of their twists.

## 1. The true circle classes in the cut graph basis

At every real cut component the signed flux of an oriented closed level cycle \(x\) across the actual boundary curves sums to zero. Thus its list of signed intersections with the \(c_e\) is an integral cycle of \(\Gamma\). Conversely an oriented graph circuit can be followed on the level: cross its successive actual curve collars in the indicated directions and join the consecutive feet by paths in the interiors of the corresponding real cut components. This is a closed level path with exactly the indicated signed intersection vector. No simplicity or mutual disjointness of these auxiliary paths is required. In particular this works for each fundamental cycle of a spanning tree, including a loop edge. Those cycles form an integral basis: invert the operation by first taking the flow coordinates on the nontree edges, leaving a flow on the tree, which is zero by removing leaf vertices. The actual intersection map from \(H_1(\Sigma;\mathbb Z)\) is therefore onto the integral cycle lattice in these coordinates.

Let \(Z\) be the \(m\times r\) integer matrix with these fundamental cycles as columns, each normalized to have coefficient \(1\) on its own nontree edge and zero on the others. Let \(d_1,\ldots,d_r\) be the actual curve classes of the nontree edges in the corresponding order. They are an integral basis of a primitive sublattice: the intersection functionals with the \(d_j\) are jointly onto \(\mathbb Z^r\), so they have dual integral classes; unimodularity of the level intersection form then gives a direct summand. For every \(e\) the actual signed identity is
\[
 [c_e]=\sum_j Z_{ej}d_j.
\]
Indeed for every level cycle the two sides have identical intersections by the flow-coordinate formula, and the level intersection pairing is nondegenerate. In particular a graph bridge has zero surface class. Reversing a curve orientation reverses the corresponding graph edge and changes the nontree basis orientation if appropriate, but leaves the quadratic edge weight unchanged. Changing the tree only changes the cycle basis by an integral invertible matrix.

In the true complementary meridian coordinates let \(U_0,V_0\) be the first- and second-bank coordinates of the \(d_j\). Then the full coordinates are \(U=U_0Z^{\mathsf T}\), \(V=V_0Z^{\mathsf T}\). The actual framing and the effective rate form consequently satisfy
\[
 H=U_0^{\mathsf T}V_0=H^{\mathsf T},\qquad
 G=ZHZ^{\mathsf T},\qquad
 W=Z^{\mathsf T}KZ .
\]
In particular \(H\) is symmetric by the actual disjointness of the retained curves, and \(\operatorname{rank}G=\operatorname{rank}H\): \(Z\) is injective and \(Z^{\mathsf T}\) is onto in these coordinates. All displayed lattice matrices before any real diagonalization are integral.

## 2. The effective determinant and the singular case

Use the actual determinant calculation in the framing criterion (its transvection and determinant steps do not need the common sign), followed by the rectangular determinant identity. For one common orientation sign \(\epsilon\),
\[
 \det(I_g+\epsilon t VKU^{\mathsf T})
 =\det(I_g+\epsilon t V_0 WU_0^{\mathsf T})
 =\det(I_r+\epsilon t WH).
\]
The left side is the genuine handlebody-attaching determinant. Its value at zero is \(1\), so infinite integral homology-sphere members are equivalent to constancy with value \(1\), and hence to nilpotence of \(WH\).

Keeping the actual integer calculation above unchanged, use a real change of basis only for the signature estimate: write \(W=P\operatorname{diag}(W_*,0_z)P^{\mathsf T}\) with \(P\) invertible and \(W_*\) symmetric invertible of signature \((p,q)\). Write \(H'=P^{\mathsf T}HP\) in blocks, with \(H_{**}\) the first diagonal block. The matrix \(WH\) is similar to the upper block matrix with top row \((W_*H_{**}, W_*H'_{*0})\) and bottom row zero. In particular it is nilpotent exactly when \(W_*H_{**}\) is nilpotent. This block is self-adjoint for \(W_*^{-1}\), by the same calculation as the [indefinite signature proof](poincare-r03-mixed-handed-actual-twist-rates-bound-the-rank-of-the-framed-linking-matrix-along-persistent-homology-sphere-lines.md). That proof gives \(\operatorname{rank}H_{**}\le 2\min(p,q)\), with the empty block interpreted as zero. Adding the \(z\) remaining rows and \(z\) remaining columns increases the rank by at most \(2z\), proving the full estimate. Equivalently the sharper support bound is
\[
 \operatorname{rank}(WHW)\le 2\min(p,q)
\]
because \(WHW\) is congruent to the block \(W_*H_{**}W_*\) and a zero block. Thus in the semidefinite case one has \(WHW=0\) and \((WH)^2=0\), but one cannot infer \(G=0\) when \(W\) is singular. In the definite case the entire \(H\) vanishes, and conversely \(G=0\) implies constant determinant, as asserted.

For a genuine graph shape where the test differs from the raw handedness test, take a genus-two level cut into two pairs of pants along their three actual common rims. Its dual graph has two vertices with three edges, orientable from one to the other. Give one edge rate \(-1\) and the other two rates \(3,3\). Taking the negative edge for the tree gives \(W=3I_2-\left(\begin{smallmatrix}1&1\\1&1\end{smallmatrix}\right)\), which is positive definite, despite the mixed physical handedness and the absence of parallel rims. This is an example of an effective test, not an assertion of persistence for an arbitrary embedding of the level. In particular neither its graph collapse nor the general homology identities identify geometric twist maps, surgery slopes, simply connected members, or arbitrary unbounded diagram families.
